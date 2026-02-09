
import Layout from "../components/Layout";
import { CONTACT } from "../components/data";

export default function Mentions(){
  return (
    <Layout title="Mentions légales">
      <section className="section">
        <div className="container">
          <h1>Mentions légales</h1>
          <p className="muted">Modèle à compléter avec tes infos légales (entreprise, n° TVA, adresse, etc.).</p>
          <div className="card">
            <h3>Éditeur</h3>
            <p className="muted">EL GUIR Propreté — Belgique</p>
            <p className="muted">Email : {CONTACT.email} — Tél : {CONTACT.phone}</p>
            <h3>Hébergement</h3>
            <p className="muted">Vercel</p>
            <h3>Propriété intellectuelle</h3>
            <p className="muted">Les contenus (textes, logo) sont la propriété d’EL GUIR Propreté.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
