
import Layout from "../components/Layout";
import Link from "next/link";
import { CONTACT } from "../components/data";

export default function Home() {
  return (
    <Layout title="Nettoyage professionnel">
      <section className="hero">
        <div className="container grid">
          <div>
            <h1>Nettoyage professionnel à {CONTACT.zone}, {CONTACT.availability}.</h1>
            <p className="lead">
              Ménage • Airbnb • État des lieux • Fin de chantier • Vitres • Terrasse & façade • Polissage des sols • Syndrome de Diogène.
              <br />
              <strong>Devis gratuit</strong> • <strong>Réservation en ligne</strong> • <strong>Acompte {CONTACT.deposit}€</strong>.
            </p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn" href="/devis">Demander un devis</Link>
              <Link className="btn btnGhost" href="/reservation">Réserver</Link>
              <a className="btn btnGhost" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>Appeler</a>
            </div>

            <div className="badges">
              <div className="badge">✔ Devis 100% gratuit</div>
              <div className="badge">✔ Paiement sécurisé Stripe</div>
              <div className="badge">✔ {CONTACT.availability}</div>
              <div className="badge">✔ Bruxelles + 70 km</div>
            </div>

            <div className="kpis">
              <div className="kpi">
                <div className="muted">Tarif</div>
                <div style={{ fontWeight: 800 }}>{CONTACT.hourlyRate}€ / heure / personne</div>
              </div>
              <div className="kpi">
                <div className="muted">Acompte</div>
                <div style={{ fontWeight: 800 }}>{CONTACT.deposit}€</div>
              </div>
              <div className="kpi">
                <div className="muted">Cartes cadeaux</div>
                <div style={{ fontWeight: 800 }}>{CONTACT.giftAmounts.join("€ • ")}€</div>
              </div>
              <div className="kpi">
                <div className="muted">Validité</div>
                <div style={{ fontWeight: 800 }}>{CONTACT.giftValidity}</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Contact rapide</h3>
            <p className="muted">Un message et on te rappelle.</p>
            <div className="notice">
              <div><strong>Tél :</strong> <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></div>
              <div><strong>Email :</strong> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
              <div><strong>Instagram :</strong> {CONTACT.instagram}</div>
            </div>
            <div style={{ height: 12 }} />
            <Link className="btn" href="/devis">Devis gratuit</Link>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <h2>Nos services</h2>
          <p className="muted">Prestations sur mesure, particuliers et professionnels.</p>

          <div className="cards">
            <div className="card"><h3>Ménage</h3><p className="muted">Maison, appartement, entretien ponctuel ou régulier.</p></div>
            <div className="card"><h3>Ménage de printemps</h3><p className="muted">Grand nettoyage approfondi et finitions.</p></div>
            <div className="card"><h3>Airbnb</h3><p className="muted">Rotation rapide entre deux séjours (sur demande).</p></div>
            <div className="card"><h3>État des lieux</h3><p className="muted">Entrée / sortie : logement prêt pour remise des clés.</p></div>
            <div className="card"><h3>Fin de chantier</h3><p className="muted">Remise en état après travaux : poussières, traces.</p></div>
            <div className="card"><h3>Vitres</h3><p className="muted">Intérieur / extérieur, baies vitrées, vitrines.</p></div>
            <div className="card"><h3>Terrasse & façade</h3><p className="muted">Nettoyage extérieur selon le matériau.</p></div>
            <div className="card"><h3>Polissage de sols</h3><p className="muted">Brillance et rénovation selon le type de sol.</p></div>
            <div className="card"><h3>Syndrome de Diogène</h3><p className="muted">Intervention spécifique (sur devis).</p></div>
          </div>

          <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn" href="/devis">Devis gratuit</Link>
            <Link className="btn btnGhost" href="/reservation">Réserver (Acompte {CONTACT.deposit}€)</Link>
          </div>
        </div>
      </section>

      <section className="section sectionAlt">
        <div className="container">
          <h2>Comment ça marche</h2>
          <div className="cards">
            <div className="card"><h3>1) Devis gratuit</h3><p className="muted">Tu décris ton besoin, on te répond rapidement.</p></div>
            <div className="card"><h3>2) Réservation</h3><p className="muted">Tu choisis date, heures (1–24) et nombre de personnes.</p></div>
            <div className="card"><h3>3) Acompte</h3><p className="muted">Paiement sécurisé de {CONTACT.deposit}€ pour confirmer la réservation.</p></div>
          </div>
          <div className="notice" style={{ marginTop: 14 }}>
            <strong>Tarif :</strong> {CONTACT.hourlyRate}€ / heure / personne.{" "}
            Le solde = (heures × personnes × {CONTACT.hourlyRate}€) − {CONTACT.deposit}€.
          </div>
        </div>
      </section>
    </Layout>
  );
}
