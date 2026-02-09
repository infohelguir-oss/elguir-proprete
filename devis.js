
import Layout from "../components/Layout";
import { CONTACT } from "../components/data";
import { useState } from "react";

export default function Devis() {
  const [status, setStatus] = useState("");

  async function onSubmit(e){
    e.preventDefault();
    setStatus("Envoi…");
    const payload = Object.fromEntries(new FormData(e.target).entries());
    try{
      const res = await fetch("/api/quote", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(payload)
      });
      if(!res.ok) throw new Error("bad");
      setStatus("✅ Demande envoyée. Nous vous contactons rapidement.");
      e.target.reset();
    }catch{
      setStatus("❌ Impossible d’envoyer. Utilisez l’email/ téléphone ci-dessous.");
    }
  }

  return (
    <Layout title="Devis gratuit">
      <section className="section">
        <div className="container">
          <h1>Devis gratuit</h1>
          <p className="muted">
            Décrivez votre besoin (Bruxelles + 70 km). Réponse rapide. Aucun engagement.
          </p>

          <form className="form form2" onSubmit={onSubmit}>
            <label>Nom / Société<input name="name" required /></label>
            <label>Téléphone<input name="phone" required /></label>
            <label>Email<input name="email" type="email" required /></label>
            <label>Adresse / Ville / CP<input name="address" required /></label>
            <label>Service
              <select name="service" required>
                <option>Ménage</option>
                <option>Ménage de printemps</option>
                <option>Airbnb</option>
                <option>État des lieux</option>
                <option>Fin de chantier</option>
                <option>Vitres</option>
                <option>Terrasse & façade</option>
                <option>Polissage de sols</option>
                <option>Syndrome de Diogène</option>
              </select>
            </label>
            <label>Surface estimée (m²)<input name="surface" type="number" min="0" placeholder="Optionnel" /></label>

            <label className="full">Détails (accès, étage, urgence, etc.)<textarea name="details" rows="5" /></label>
            <button className="btn" type="submit">Envoyer</button>
            <div className="muted full">{status}</div>
          </form>

          <div className="notice" style={{ marginTop: 16 }}>
            <div><strong>📞</strong> <a href={`tel:${CONTACT.phone.replace(/\s/g,"")}`}>{CONTACT.phone}</a></div>
            <div><strong>✉️</strong> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
