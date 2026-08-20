import express, { type Request, type Response } from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface BookDemoPayload {
  name?: string;
  phone?: string;
  email?: string;
  organization?: string;
  province?: string;
  city?: string;
  details?: string;
  preferredContact?: "phone" | "email";
}

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const LEAD_NOTIFICATION_EMAIL = process.env.LEAD_NOTIFICATION_EMAIL;
// Must be a verified domain in Resend. Use "onboarding@resend.dev" for initial testing.
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const BRAND_NAME = process.env.BRAND_NAME || "RepuAI";

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function esc(v: string): string {
  return String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildNotificationHtml(d: Required<BookDemoPayload>): string {
  const rows = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Organization", d.organization],
    ["Province/State", d.province],
    ["City", d.city],
    ["Preferred Contact", d.preferredContact],
    ["Details", d.details || "—"],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#64748b;font-size:13px;">${esc(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#0f172a;font-size:14px;font-weight:500;">${esc(v)}</td></tr>`,
    )
    .join("");

  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(15,23,42,0.08);">
    <div style="background:linear-gradient(135deg,#312E81,#2563EB);padding:24px 28px;">
      <h1 style="margin:0;color:#fff;font-size:20px;font-weight:800;">New Demo Request</h1>
      <p style="margin:6px 0 0;color:#cbd5e1;font-size:13px;">A new lead just submitted the demo form.</p>
    </div>
    <table style="width:100%;border-collapse:collapse;">${rows}</table>
  </div>
</body></html>`;
}

function buildConfirmationHtml(name: string): string {
  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(15,23,42,0.08);">
    <div style="background:linear-gradient(135deg,#312E81,#2563EB);padding:32px 28px;">
      <h1 style="margin:0;color:#fff;font-size:22px;font-weight:800;">Thanks, ${esc(name)}!</h1>
      <p style="margin:8px 0 0;color:#dbeafe;font-size:14px;">Your demo request has been received.</p>
    </div>
    <div style="padding:28px;color:#334155;font-size:15px;line-height:1.6;">
      <p style="margin:0 0 14px;">Our team will reach out within <strong>24 hours</strong> at your preferred contact method to schedule your personalized demo.</p>
      <p style="margin:0 0 14px;">In the meantime, if you have any urgent questions, just reply to this email.</p>
      <p style="margin:22px 0 0;color:#64748b;font-size:13px;">— The ${esc(BRAND_NAME)} Team</p>
    </div>
  </div>
</body></html>`;
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json({ limit: "100kb" }));

  app.post("/api/book-demo", async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as BookDemoPayload;

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const organization = (body.organization ?? "").trim();
    const province = (body.province ?? "").trim();
    const city = (body.city ?? "").trim();
    const details = (body.details ?? "").trim();
    const preferredContact = body.preferredContact === "phone" ? "phone" : "email";

    if (!name || !phone || !organization || !province || !city) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: "Invalid email address" });
    }

    if (!resend || !LEAD_NOTIFICATION_EMAIL) {
      console.error(
        "[book-demo] Email not configured. Set RESEND_API_KEY and LEAD_NOTIFICATION_EMAIL env vars.",
      );
      return res.status(500).json({ error: "Email service not configured" });
    }

    const payload = {
      name,
      email,
      phone,
      organization,
      province,
      city,
      details,
      preferredContact,
    } satisfies Required<BookDemoPayload>;

    try {
      const notification = await resend.emails.send({
        from: `${BRAND_NAME} <${RESEND_FROM_EMAIL}>`,
        to: [LEAD_NOTIFICATION_EMAIL],
        replyTo: email,
        subject: `New demo request from ${name} (${organization})`,
        html: buildNotificationHtml(payload),
      });
      if (notification.error) throw notification.error;

      const confirmation = await resend.emails.send({
        from: `${BRAND_NAME} <${RESEND_FROM_EMAIL}>`,
        to: [email],
        subject: `We received your demo request — ${BRAND_NAME}`,
        html: buildConfirmationHtml(name),
      });
      if (confirmation.error) throw confirmation.error;

      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error("[book-demo] send failed:", err);
      return res.status(502).json({ error: "Failed to send email" });
    }
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all non-API routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = Number(process.env.PORT) || 3001;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
