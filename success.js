
import Layout from "../components/Layout";
import Link from "next/link";

export default function Success(){
  return (
    <Layout title="Paiement confirmé">
      <section className="section">
        <div className="container">
          <div className="card">
            <h1>✅ Paiement confirmé</h1>
            <p className="muted">Merci ! Nous vous contactons rapidement pour confirmer les détails.</p>
            <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
              <Link className="btn" href="/">Retour accueil</Link>
              <Link className="btn btnGhost" href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
