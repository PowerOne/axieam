export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { name, email, company, message } = req.body ?? {};

  if (!name || !email || !message) {
    return res.status(400).json({
      ok: false,
      error: "Name, email, and message are required.",
    });
  }

  const payload = {
    name: String(name).trim(),
    email: String(email).trim(),
    company: company ? String(company).trim() : "",
    message: String(message).trim(),
    receivedAt: new Date().toISOString(),
  };

  // Demo: log to server console (replace with email/CRM integration)
  console.log("[AxiaEAM contact]", JSON.stringify(payload, null, 2));

  return res.status(200).json({ ok: true, message: "Thank you — we received your message." });
}
