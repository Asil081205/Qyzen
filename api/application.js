import nodemailer from "nodemailer";

const recipient = "info.qyzen@gmail.com";
const maximumResumeBytes = 3 * 1024 * 1024;
const resumeTypes = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};
const fieldLimits = {
  applicationType: 20,
  fullName: 160,
  email: 254,
  phone: 40,
  college: 160,
  domain: 120,
  location: 160,
  role: 120,
  portfolio: 2048,
  linkedin: 2048,
  availabilityDate: 10,
  source: 100,
  motivation: 5000,
  coverLetter: 5000,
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

function isValidDate(value) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function getResume(body) {
  const resume = body.resume;
  if (!resume || typeof resume !== "object" || Array.isArray(resume)) {
    return { error: "Please attach a PDF or Word resume." };
  }

  const { filename, mimeType, contentBase64 } = resume;
  if (typeof filename !== "string" || typeof mimeType !== "string" || typeof contentBase64 !== "string") {
    return { error: "The resume file is invalid. Please choose it again." };
  }

  const safeFilename = filename.trim().replace(/\\/g, "/").split("/").pop();
  const extension = safeFilename.slice(safeFilename.lastIndexOf(".")).toLowerCase();
  const expectedMimeType = resumeTypes[extension];
  if (!safeFilename || safeFilename.length > 180 || !expectedMimeType || (mimeType && mimeType !== expectedMimeType)) {
    return { error: "Resume must be a PDF, DOC, or DOCX file." };
  }

  const maximumBase64Length = Math.ceil(maximumResumeBytes / 3) * 4;
  if (contentBase64.length > maximumBase64Length) {
    return { error: "Your resume must be 3 MB or smaller.", status: 413 };
  }
  if (contentBase64.length === 0 || contentBase64.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(contentBase64)) {
    return { error: "The resume file is invalid. Please choose it again." };
  }

  const content = Buffer.from(contentBase64, "base64");
  if (content.length === 0 || content.toString("base64") !== contentBase64) {
    return { error: "The resume file is invalid. Please choose it again." };
  }
  if (content.length > maximumResumeBytes) {
    return { error: "Your resume must be 3 MB or smaller.", status: 413 };
  }

  return { filename: safeFilename, contentType: expectedMimeType, content };
}

export default async function applicationHandler(req, res) {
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
  if (fields.applicationType && !["job", "internship"].includes(fields.applicationType)) {
    return respond(res, 400, { error: "The application type is invalid." });
  }
  const isInternship = fields.applicationType === "internship";
  const hasRequiredFields = isInternship
    ? fields.fullName && fields.email && fields.phone && fields.college && fields.domain && fields.motivation
    : fields.fullName && fields.email && fields.phone && fields.role && fields.motivation;
  if (!hasRequiredFields) {
    return respond(res, 400, { error: "Complete all required application fields." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return respond(res, 400, { error: "Enter a valid email address." });
  }
  if (!isInternship && /[\r\n]/.test(fields.role)) {
    return respond(res, 400, { error: "The selected role is invalid." });
  }
  if (!isHttpUrl(fields.portfolio) || !isHttpUrl(fields.linkedin)) {
    return respond(res, 400, { error: "Portfolio and LinkedIn links must be valid HTTP or HTTPS URLs." });
  }
  if (!isValidDate(fields.availabilityDate)) {
    return respond(res, 400, { error: "Enter a valid available start date." });
  }

  const resume = getResume(body);
  if (resume.error) {
    return respond(res, resume.status || 400, { error: resume.error });
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const appPassword = process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "");
  if (!smtpUser || !appPassword) {
    return respond(res, 503, {
      error: "Email sending is not configured. Set SMTP_USER and SMTP_APP_PASSWORD on the server.",
    });
  }

  const message = isInternship
    ? [
      "Application type: Internship",
      `Name: ${fields.fullName}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `College / Institution: ${fields.college}`,
      `Interested domain: ${fields.domain}`,
      `Resume: ${resume.filename}`,
      "",
      "Why the applicant wants to join Qyzen:",
      fields.motivation,
    ].join("\n")
    : [
      `Role: ${fields.role}`,
      `Name: ${fields.fullName}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Current location: ${fields.location || "Not provided"}`,
      `Portfolio: ${fields.portfolio || "Not provided"}`,
      `LinkedIn: ${fields.linkedin || "Not provided"}`,
      `Available start date: ${fields.availabilityDate || "Not provided"}`,
      `How they heard about Qyzen: ${fields.source || "Not provided"}`,
      `Resume: ${resume.filename}`,
      "",
      "Why the applicant is interested:",
      fields.motivation,
      "",
      "Cover letter:",
      fields.coverLetter || "Not provided",
    ].join("\n");

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: smtpUser, pass: appPassword },
    });
    await transporter.sendMail({
      from: { name: "Qyzen Careers", address: smtpUser },
      to: recipient,
      replyTo: fields.email,
      subject: isInternship ? "Internship application" : `Job application — ${fields.role}`,
      text: message,
      attachments: [{
        filename: resume.filename,
        content: resume.content,
        contentType: resume.contentType,
      }],
    });
    return respond(res, 200, {
      message: isInternship
        ? "Your internship application has been sent to Qyzen."
        : "Your application has been sent to Qyzen.",
    });
  } catch (error) {
    console.error(
      "Application email delivery failed:",
      error instanceof Error ? error.message : "Unknown SMTP error",
    );
    const authenticationFailed = typeof error === "object"
      && error !== null
      && (("code" in error && error.code === "EAUTH")
        || ("responseCode" in error && error.responseCode === 535));
    return respond(res, 502, {
      error: authenticationFailed
        ? "Gmail rejected the SMTP credentials. Check SMTP_USER and use an App Password generated for that same account."
        : "We couldn't send your application. Please try again or email info.qyzen@gmail.com.",
    });
  }
}
