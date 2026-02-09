
import Head from "next/head";
import Link from "next/link";

export default function Layout({ title, children }) {
  const siteTitle = title ? `${title} | EL GUIR Propreté` : "EL GUIR Propreté";
  return (
    <>
      <Head>
        <title>{siteTitle}</title>
        <meta name="description" content="EL GUIR Propreté : société de nettoyage à Bruxelles + 70 km. Devis gratuit, réservation en ligne, acompte 30€, cartes cadeaux." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header className="header">
        <div className="container headerRow">
          <Link className="brand" href="/">
            <img src="/logo.jpeg" alt="EL GUIR Propreté" />
            <span>EL GUIR Propreté</span>
          </Link>

          <nav className="nav">
            <Link href="/#services">Services</Link>
            <Link href="/devis">Devis</Link>
            <Link href="/reservation">Réserver</Link>
            <Link href="/cartes-cadeaux">Cartes cadeaux</Link>
            <Link href="/zone">Zone</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn btnSmall" href="/devis">Devis gratuit</Link>
            <Link className="btn btnSmall btnGhost" href="/reservation">Réserver</Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="container footerRow">
          <div>© {new Date().getFullYear()} EL GUIR Propreté — Tous droits réservés.</div>
          <div className="smallLinks">
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
            <Link href="/conditions">Conditions</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
