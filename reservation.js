
import Layout from "../components/Layout";
import { CONTACT } from "../components/data";
import { useMemo, useState } from "react";

function range(n){ return Array.from({length:n}, (_,i)=>i+1); }

export default function Reservation(){
  const [status, setStatus] = useState("");
  const [hours, setHours] = useState(2);
  const [people, setPeople] = useState(1);

  const total = useMemo(()=> Number(hours) * Number(people) * CONTACT.hourlyRate, [hours, people]);
  const remaining = useMemo(()=> Math.max(0, total - CONTACT.deposit), [total]);

  async function onSubmit(e){
    e.preventDefault();
    setStatus("Redirection vers le paiement…");
    const form = new FormData(e.target);
    const payload = Object.fromEntries(form.entries());
    payload.hours = Number(payload.hours);
    payload.people = Number(payload.people);

    try{
      const res = await fetch("/api/checkout/booking", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if(!data.url) throw new Error("no url");
      window.location.href = data.url;
    }catch(e2){
      setStatus("❌ Paiement impossible. Réessaie ou contacte-nous.");
    }
  }

  return (
    <Layout title="Réservation">
      <section className="section">
        <div className="container">
          <h1>Réserver une intervention</h1>
          <p className="muted">
            Pour confirmer la réservation, un acompte fixe de <strong>{CONTACT.deposit}€</strong> est demandé.
            <br />
            Tarif : <strong>{CONTACT.hourlyRate}€ / heure / personne</strong>. Heures possibles : 1 à 24.
          </p>

          <div className="notice">
            <div style={{fontWeight:800}}>Estimation</div>
            <div>Total estimé : <strong>{total}€</strong></div>
            <div>Acompte : <strong>{CONTACT.deposit}€</strong></div>
            <div>Solde estimé : <strong>{remaining}€</strong> (à payer sur place ou via lien)</div>
          </div>

          <form className="form form2" onSubmit={onSubmit}>
            <label>Nom<input name="name" required /></label>
            <label>Téléphone<input name="phone" required /></label>
            <label>Email<input name="email" type="email" required /></label>
            <label>Adresse (intervention)<input name="address" required /></label>

            <label>Date<input name="date" type="date" required /></label>
            <label>Créneau
              <select name="slot" required>
                <option value="08:00-10:00">08:00 - 10:00</option>
                <option value="10:00-12:00">10:00 - 12:00</option>
                <option value="14:00-16:00">14:00 - 16:00</option>
                <option value="16:00-18:00">16:00 - 18:00</option>
              </select>
            </label>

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

            <label>Nombre d’heures (1–24)
              <select name="hours" value={hours} onChange={(e)=>setHours(e.target.value)} required>
                {range(24).map(h=> <option key={h} value={h}>{h} heure{h>1?"s":""}</option>)}
              </select>
            </label>

            <label>Nombre de personnes
              <select name="people" value={people} onChange={(e)=>setPeople(e.target.value)} required>
                {[1,2,3,4,5,6].map(p=> <option key={p} value={p}>{p}</option>)}
              </select>
            </label>

            <label className="full">Détails (optionnel)<textarea name="details" rows="4" /></label>

            <button className="btn" type="submit">Payer {CONTACT.deposit}€ et réserver</button>
            <div className="muted full">{status}</div>
          </form>
        </div>
      </section>
    </Layout>
  )
}
