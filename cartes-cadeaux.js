
import Layout from "../components/Layout";
import { CONTACT } from "../components/data";
import { useState } from "react";

export default function GiftCards(){
  const [status, setStatus] = useState("");

  async function buy(amount){
    setStatus("Redirection vers le paiement…");
    try{
      const res = await fetch("/api/checkout/giftcard", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ amount })
      });
      const data = await res.json();
      if(!data.url) throw new Error("no url");
      window.location.href = data.url;
    }catch{
      setStatus("❌ Paiement impossible. Réessaie plus tard.");
    }
  }

  return (
    <Layout title="Cartes cadeaux">
      <section className="section">
        <div className="container">
          <h1>Cartes cadeaux</h1>
          <p className="muted">
            Offrez une prestation de nettoyage. Paiement sécurisé en ligne. Carte digitale envoyée par email.
            <br />
            <strong>Validité : {CONTACT.giftValidity}</strong>.
          </p>

          <div className="cards">
            {CONTACT.giftAmounts.map(a => (
              <div className="card" key={a}>
                <h3>Carte {a}€</h3>
                <p className="muted">Utilisable sur tous les services EL GUIR Propreté.</p>
                <button className="btn" onClick={()=>buy(a)}>Acheter</button>
              </div>
            ))}
          </div>

          <div className="muted" style={{ marginTop: 14 }}>{status}</div>

          <div className="notice" style={{ marginTop: 16 }}>
            <strong>Comment ça marche ?</strong>
            <div className="muted" style={{ marginTop: 6 }}>
              Après paiement, vous recevez une confirmation. (Automatisation email + code cadeau possible via webhooks Stripe.)
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
