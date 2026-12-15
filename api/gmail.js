import { randomBytes } from "node:crypto";

const recipient = "info.qyzen@gmail.com";
const tokenEndpoint = "https://oauth2.googleapis.com/token";
const sendEndpoint = "https://gmail.googleapis.com/gmail/v1/users/me/messages/send";

export class GmailApiError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "GmailApiError";
    this.code = code;
  }
}

export function isGmailApiConfigured() {
  return [
    process.env.GMAIL_OAUTH_CLIENT_ID,
    process.env.GMAIL_OAUTH_CLIENT_SECRET,
    process.env.GMAIL_OAUTH_REFRESH_TOKEN,
  ].every((value) => typeof value === "string" && value.trim());
}

export function getGmailApiFailureMessage(error, fallback) {
  if (!(error instanceof GmailApiError)) return fallback;
  if (["invalid_grant", "invalid_client", "unauthorized_client"].includes(error.code)) {
    return "Gmail OAuth credentials were rejected. Check the client credentials and refresh token in Render.";
  }
  if ([
    "ACCESS_TOKEN_SCOPE_INSUFFICIENT",
    "insufficientPermissions",
    "PERMISSION_DENIED",
    "UNAUTHENTICATED",
  ].includes(error.code)) {
    return "Gmail authorization was rejected. Verify the Gmail API is enabled and re-authorize with the gmail.send permission.";
  }
  return fallback;
}

function encodeHeader(value) {
  const words = [];
  let word = "";
  let byteLength = 0;

  for (const character of value) {
    const characterBytes = Buffer.byteLength(character, "utf8");
    if (byteLength + characterBytes > 42 && word) {
      words.push(`=?UTF-8?B?${Buffer.from(word, "utf8").toString("base64")}?=`);
      word = "";
      byteLength = 0;
    }
    word += character;
    byteLength += characterBytes;
  }

  if (word) {
    words.push(`=?UTF-8?B?${Buffer.from(word, "utf8").toString("base64")}?=`);
  }
  return words.join(" ");
}

function encodeBase64Lines(value) {
  const base64 = Buffer.isBuffer(value)
    ? value.toString("base64")
    : Buffer.from(value, "utf8").toString("base64");
  return base64.match(/.{1,76}/g)?.join("\r\n") || "";
}

function createRawMessage({ senderName, replyTo, subject, text, attachment }) {
  const headers = [
    `From: ${encodeHeader(senderName)} <${recipient}>`,
    `To: ${recipient}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${encodeHeader(subject)}`,
    "MIME-Version: 1.0",
  ];

  if (!attachment) {
    return [
      ...headers,
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      encodeBase64Lines(text),
      "",
    ].join("\r\n");
  }

  const boundary = `----qyzen-${randomBytes(16).toString("hex")}`;
  const fallbackFilename = attachment.filename
    .replace(/[^\x20-\x7E]/g, "_")
    .replace(/["\\]/g, "_");
  const encodedFilename = encodeURIComponent(attachment.filename).replace(/['()*]/g, (character) => (
    `%${character.charCodeAt(0).toString(16).toUpperCase()}`
  ));

  return [
    ...headers,
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    encodeBase64Lines(text),
    `--${boundary}`,
    `Content-Type: ${attachment.contentType}`,
    "Content-Transfer-Encoding: base64",
    `Content-Disposition: attachment; filename="${fallbackFilename}"; filename*=UTF-8''${encodedFilename}`,
    "",
    encodeBase64Lines(attachment.content),
    `--${boundary}--`,
    "",
  ].join("\r\n");
}

async function readJsonResponse(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function throwApiError(response, payload, service) {
  const apiError = payload?.error;
  const code = typeof apiError === "string"
    ? apiError
    : apiError?.status || apiError?.errors?.[0]?.reason || String(response.status);
  const detail = typeof apiError === "object" && apiError !== null
    ? apiError.message
    : "";
  throw new GmailApiError(
    `${service} request failed (HTTP ${response.status}, ${code}${detail ? `: ${detail}` : ""}).`,
    code,
  );
}

async function getAccessToken() {
  const response = await fetch(tokenEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GMAIL_OAUTH_CLIENT_ID.trim(),
      client_secret: process.env.GMAIL_OAUTH_CLIENT_SECRET.trim(),
      refresh_token: process.env.GMAIL_OAUTH_REFRESH_TOKEN.trim(),
      grant_type: "refresh_token",
    }),
    signal: AbortSignal.timeout(20_000),
  });
  const payload = await readJsonResponse(response);
  if (!response.ok) throwApiError(response, payload, "Google OAuth");
  if (typeof payload.access_token !== "string" || !payload.access_token) {
    throw new GmailApiError("Google OAuth response did not include an access token.", "missing_access_token");
  }
  return payload.access_token;
}

export async function sendGmailMessage(message) {
  const accessToken = await getAccessToken();
  const raw = Buffer.from(createRawMessage(message), "utf8").toString("base64url");
  const response = await fetch(sendEndpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw }),
    signal: AbortSignal.timeout(20_000),
  });
  const payload = await readJsonResponse(response);
  if (!response.ok) throwApiError(response, payload, "Gmail send");
}
