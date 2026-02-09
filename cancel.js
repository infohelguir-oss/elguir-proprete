
import Layout from "../components/Layout";
import Link from "next/link";

export default function Cancel(){
  return (
    <Layout title="Paiement annulé">
      <section className="section">
        <div className="container">
          <div className="card">
            <h1>❌ Paiement annulé</h1>
            <p className="muted">Pas de souci. Vous pouvez réessayer ou nous appeler.</p>
            <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
              <Link className="btn" href="/reservation">Réessayer</Link>
              <Link className="btn btnGhost" href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
