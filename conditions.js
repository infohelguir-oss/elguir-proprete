
import Layout from "../components/Layout";
import { CONTACT } from "../components/data";

export default function Conditions(){
  return (
    <Layout title="Conditions">
      <section className="section">
        <div className="container">
          <h1>Conditions</h1>
          <div className="card">
            <h3>Réservation</h3>
            <p className="muted">
              Un acompte fixe de <strong>{CONTACT.deposit}€</strong> est demandé pour confirmer toute réservation. Le montant total dépend du nombre d’heures
              et du nombre d’intervenants : <strong>{CONTACT.hourlyRate}€ / heure / personne</strong>.
            </p>
            <h3>Paiement du solde</h3>
            <p className="muted">Le solde est réglé sur place ou via un lien de paiement sécurisé après l’intervention.</p>
            <h3>Cartes cadeaux</h3>
            <p className="muted">Cartes cadeaux valables {CONTACT.giftValidity}. Utilisables sur l’ensemble des services.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
