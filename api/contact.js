import {
  getGmailApiFailureMessage,
  isGmailApiConfigured,
  sendGmailMessage,
} from "./gmail.js";

const fieldLimits = {
  firstName: 80,
  lastName: 80,
  email: 254,
  phone: 40,
  company: 120,
  service: 120,
  serviceFocus: 120,
  timeline: 80,
  projectUrl: 2048,
  source: 100,
  budget: 80,
  teamMember: 100,
  message: 5000,
};

function respond(res, status, payload) {
  if (typeof res.status === "function") {
    return res.status(status).json(payload);
  }

  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function parseBody(body) {
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body;
}

function readField(body, field, limit) {
  const value = body[field];
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  return trimmed.length <= limit ? trimmed : null;
}

function isHttpUrl(value) {
  if (!value) return true;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default async function contactHandler(req, res) {
  if (req.method !== "POST") {
    return respond(res, 405, { error: "Method not allowed." });
  }

  const body = parseBody(req.body);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return respond(res, 400, { error: "A valid JSON request body is required." });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return respond(res, 400, { error: "Unable to process this submission." });
  }

  const fields = Object.fromEntries(
    Object.entries(fieldLimits).map(([field, limit]) => [
      field,
      readField(body, field, limit),
    ]),
  );

  if (Object.values(fields).some((value) => value === null)) {
    return respond(res, 400, { error: "One or more fields are invalid or too long." });
  }

  if (!fields.firstName || !fields.email || !fields.message) {
    return respond(res, 400, { error: "Name, email, and message are required." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return respond(res, 400, { error: "Enter a valid email address." });
  }
  if (!isHttpUrl(fields.projectUrl)) {
    return respond(res, 400, { error: "The website or product link must be a valid HTTP or HTTPS URL." });
  }

  if (!isGmailApiConfigured()) {
    return respond(res, 503, {
      error: "Email sending is not configured. Set GMAIL_OAUTH_CLIENT_ID, GMAIL_OAUTH_CLIENT_SECRET, and GMAIL_OAUTH_REFRESH_TOKEN on the server.",
    });
  }

  const fullName = [fields.firstName, fields.lastName].filter(Boolean).join(" ");
  const message = [
    `Name: ${fullName}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || "Not provided"}`,
    `Company: ${fields.company || "Not provided"}`,
    `Service: ${fields.service || "Not specified"}`,
    `Service focus: ${fields.serviceFocus || "Not provided"}`,
    `Preferred start: ${fields.timeline || "Not provided"}`,
    `Website or product: ${fields.projectUrl || "Not provided"}`,
    `Project budget: ${fields.budget || "Not provided"}`,
    `How they heard about Qyzen: ${fields.source || "Not provided"}`,
    fields.teamMember ? `Team member: ${fields.teamMember}` : "",
    "",
    "Message:",
    fields.message,
  ].filter(Boolean).join("\n");

  try {
    await sendGmailMessage({
      senderName: "Qyzen Website",
      replyTo: fields.email,
      subject: "Website enquiry",
      text: message,
    });
    return respond(res, 200, { message: "Your message has been sent to Qyzen." });
  } catch (error) {
    console.error(
      "Contact email delivery failed:",
      error instanceof Error ? error.message : "Unknown Gmail API error",
    );
    return respond(res, 502, {
      error: getGmailApiFailureMessage(
        error,
        "We couldn't send your message. Please try again or email info.qyzen@gmail.com.",
      ),
    });
  }
}
