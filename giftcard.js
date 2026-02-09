
import Stripe from "stripe";
import { CONTACT } from "../../../components/data";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res){
  if(req.method !== "POST") return res.status(405).json({ error:"Method not allowed" });

  const { amount } = req.body || {};
  const a = Number(amount);

  if(!CONTACT.giftAmounts.includes(a)) return res.status(400).json({ error:"Invalid amount" });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const successUrl = `${siteUrl}/success`;
  const cancelUrl  = `${siteUrl}/cancel`;

  try{
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{
        price_data: {
          currency: "eur",
          product_data: {
            name: `Carte cadeau EL GUIR Propreté - ${a}€`,
            description: `Valable ${CONTACT.giftValidity}. Utilisable sur tous les services.`
          },
          unit_amount: a * 100
        },
        quantity: 1
      }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        type: "giftcard",
        amount: String(a),
        validity: CONTACT.giftValidity
      }
    });

    return res.status(200).json({ url: session.url });
  }catch(err){
    console.error(err);
    return res.status(500).json({ error:"Stripe error" });
  }
}
