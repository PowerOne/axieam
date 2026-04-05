export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { name, email, company, countryRegion, partnershipType, message } = req.body ?? {};

  if (!name || !email || !company || !countryRegion || !partnershipType || !message) {
    return res.status(400).json({
      ok: false,
      error: "All required fields must be completed.",
    });
  }

  const allowed = ["Reseller", "Implementation", "Consulting"];
  if (!allowed.includes(String(partnershipType))) {
    return res.status(400).json({ ok: false, error: "Invalid partnership type." });
  }

  const payload = {
    name: String(name).trim(),
    email: String(email).trim(),
    company: String(company).trim(),
    countryRegion: String(countryRegion).trim(),
    partnershipType: String(partnershipType).trim(),
    message: String(message).trim(),
    receivedAt: new Date().toISOString(),
  };

  console.log("[AxiaEAM partner registration]", JSON.stringify(payload, null, 2));

  return res.status(200).json({
    ok: true,
    message: "Thank you — we received your partner registration details.",
  });
}
