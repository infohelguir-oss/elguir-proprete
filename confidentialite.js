
import Layout from "../components/Layout";

export default function Confidentialite(){
  return (
    <Layout title="Confidentialité">
      <section className="section">
        <div className="container">
          <h1>Politique de confidentialité</h1>
          <div className="card">
            <p className="muted">
              Nous collectons uniquement les informations nécessaires (nom, email, téléphone, adresse) pour traiter les demandes de devis/réservation.
              Aucune donnée bancaire n’est stockée sur le site : les paiements sont traités par Stripe.
            </p>
            <p className="muted">
              Vous pouvez demander la suppression de vos données en nous contactant.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
