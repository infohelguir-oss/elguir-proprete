
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  // Pour démarrer: on log simplement la demande (visible dans les logs Vercel).
  // Ensuite on peut brancher un service email (Resend/Sendgrid) si tu veux.
  console.log("NEW QUOTE:", req.body);
  return res.status(200).json({ ok: true });
}
