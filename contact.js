
import Layout from "../components/Layout";
import { CONTACT } from "../components/data";

export default function Contact(){
  return (
    <Layout title="Contact">
      <section className="section">
        <div className="container">
          <h1>Contact</h1>
          <p className="muted">Besoin d’une intervention ? Contactez-nous.</p>

          <div className="cards">
            <div className="card">
              <h3>Coordonnées</h3>
              <p className="muted">
                📍 {CONTACT.zone}<br/>
                🕒 {CONTACT.availability}
              </p>
              <div className="notice">
                <div><strong>📞</strong> <a href={`tel:${CONTACT.phone.replace(/\s/g,"")}`}>{CONTACT.phone}</a></div>
                <div><strong>✉️</strong> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
                <div><strong>Instagram</strong> {CONTACT.instagram}</div>
                <div><strong>Facebook</strong> {CONTACT.facebook}</div>
              </div>
            </div>

            <div className="card">
              <h3>Liens rapides</h3>
              <p className="muted">Devis gratuit, réservation, cartes cadeaux.</p>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <a className="btn" href="/devis">Devis gratuit</a>
                <a className="btn btnGhost" href="/reservation">Réserver</a>
                <a className="btn btnGhost" href="/cartes-cadeaux">Cartes cadeaux</a>
              </div>
            </div>

            <div className="card">
              <h3>Tarif</h3>
              <p className="muted"><strong>{CONTACT.hourlyRate}€ / heure / personne</strong><br/>Acompte réservation : <strong>{CONTACT.deposit}€</strong></p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
