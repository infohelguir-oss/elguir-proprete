
import Stripe from "stripe";
import { CONTACT } from "../../../components/data";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res){
  if(req.method !== "POST") return res.status(405).json({ error:"Method not allowed" });

  const {
    name, phone, email, address, date, slot, service,
    hours, people, details
  } = req.body || {};

  const h = Number(hours);
  const p = Number(people);

  if(!email || !name || !phone || !address || !date || !slot || !service) {
    return res.status(400).json({ error:"Missing fields" });
  }
  if(!Number.isFinite(h) || h < 1 || h > 24) return res.status(400).json({ error:"Invalid hours" });
  if(!Number.isFinite(p) || p < 1 || p > 10) return res.status(400).json({ error:"Invalid people" });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const successUrl = `${siteUrl}/success`;
  const cancelUrl  = `${siteUrl}/cancel`;

  const totalEstimate = h * p * CONTACT.hourlyRate;
  const remainingEstimate = Math.max(0, totalEstimate - CONTACT.deposit);

  try{
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: email,
      line_items: [{
        price_data: {
          currency: "eur",
          product_data: {
            name: `Acompte réservation (${CONTACT.deposit}€) - ${service}`,
            description: `Date: ${date} | Créneau: ${slot} | Heures: ${h} | Personnes: ${p} | Solde estimé: ${remainingEstimate}€`
          },
          unit_amount: CONTACT.deposit * 100
        },
        quantity: 1
      }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        type: "booking",
        name, phone, address, date, slot, service,
        hours: String(h),
        people: String(p),
        total_estimate: String(totalEstimate),
        remaining_estimate: String(remainingEstimate),
        details: details ? String(details).slice(0, 500) : ""
      }
    });

    return res.status(200).json({ url: session.url });
  }catch(err){
    console.error(err);
    return res.status(500).json({ error:"Stripe error" });
  }
}
