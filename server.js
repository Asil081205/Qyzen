import { createServer } from "node:http";
import applicationHandler from "./api/application.js";
import contactHandler from "./api/contact.js";

const apiEndpoints = {
  "/api/contact": { handler: contactHandler, maximumRequestBytes: 16 * 1024 },
  "/api/application": { handler: applicationHandler, maximumRequestBytes: 4.5 * 1024 * 1024 },
};

const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
);

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req, maximumBytes) {
  const chunks = [];
  let size = 0;
  let tooLarge = false;

  for await (const chunk of req) {
    size += chunk.length;
    if (size > maximumBytes) {
      tooLarge = true;
      chunks.length = 0;
    } else if (!tooLarge) {
      chunks.push(chunk);
    }
  }

  if (tooLarge) return { error: "Request body is too large.", status: 413 };

  try {
    return { body: JSON.parse(Buffer.concat(chunks).toString("utf8")) };
  } catch {
    return { error: "A valid JSON request body is required.", status: 400 };
  }
}

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true;

  if (!allowedOrigins.has(origin)) {
    respond(res, 403, { error: "This website is not allowed to use the email service." });
    return false;
  }

  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Vary", "Origin");
  return true;
}

async function handleRequest(req, res) {
  const pathname = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`).pathname;

  if (pathname === "/healthz" && req.method === "GET") {
    return respond(res, 200, { status: "ok" });
  }

  const endpoint = apiEndpoints[pathname];
  if (!endpoint) {
    return respond(res, 404, { error: "Not found." });
  }

  if (!setCorsHeaders(req, res)) return;
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }

  if (req.method === "POST") {
    let parsed;
    try {
      parsed = await readJsonBody(req, endpoint.maximumRequestBytes);
    } catch (error) {
      if (req.aborted || res.writableEnded) return;
      console.error("Request body could not be read:", error);
      return respond(res, 400, { error: "The request body could not be read." });
    }

    if (parsed.error) {
      return respond(res, parsed.status, { error: parsed.error });
    }
    req.body = parsed.body;
  }

  await endpoint.handler(req, res);
}

const server = createServer((req, res) => {
  handleRequest(req, res).catch((error) => {
    console.error("API request failed:", error);
    if (!res.headersSent) {
      respond(res, 500, { error: "The server could not process this request." });
    } else if (!res.writableEnded) {
      res.destroy(error instanceof Error ? error : undefined);
    }
  });
});

const port = Number(process.env.PORT || 10000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

server.listen(port, "0.0.0.0", () => {
  console.log(`Qyzen API listening on port ${port}`);
});
