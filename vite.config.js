import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import applicationHandler from "./api/application.js";
import contactHandler from "./api/contact.js";

const apiEndpoints = {
  "/api/contact": { handler: contactHandler, maximumRequestBytes: 16 * 1024 },
  "/api/application": { handler: applicationHandler, maximumRequestBytes: 4.5 * 1024 * 1024 },
};

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function contactApi() {
  return {
    name: "local-contact-api",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = new URL(req.url || "/", "http://localhost").pathname;
        const endpoint = apiEndpoints[pathname];
        if (!endpoint) return next();

        if (req.method !== "POST") {
          return endpoint.handler(req, res);
        }

        let size = 0;
        let tooLarge = false;
        const chunks = [];

        req.on("data", (chunk) => {
          size += chunk.length;
          if (size > endpoint.maximumRequestBytes) {
            tooLarge = true;
            chunks.length = 0;
          } else if (!tooLarge) {
            chunks.push(chunk);
          }
        });

        req.on("end", async () => {
          if (tooLarge) {
            return respond(res, 413, { error: "Request body is too large." });
          }

          try {
            req.body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          } catch {
            return respond(res, 400, { error: "A valid JSON request body is required." });
          }

          await endpoint.handler(req, res);
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "GMAIL_");
  for (const [key, value] of Object.entries(env)) {
    if (!process.env[key]) process.env[key] = value;
  }

  return {
    plugins: [react(), contactApi()],
  };
});
