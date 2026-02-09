
import Layout from "../components/Layout";
import { CONTACT } from "../components/data";

export default function Zone(){
  return (
    <Layout title="Zone d’intervention">
      <section className="section">
        <div className="container">
          <h1>Zone d’intervention</h1>
          <p className="muted">
            Nous intervenons à <strong>{CONTACT.zone}</strong> et dans un rayon d’environ <strong>70 km</strong>.
          </p>
          <div className="notice">
            <div><strong>Disponibilité :</strong> {CONTACT.availability}</div>
            <div><strong>Devis :</strong> gratuit</div>
            <div><strong>Réservation :</strong> acompte {CONTACT.deposit}€</div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
