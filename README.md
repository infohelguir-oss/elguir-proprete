
# EL GUIR Propreté — Site (Vercel + Stripe)

## 1) Installer en local
```bash
npm install
npm run dev
```
Ouvre http://localhost:3000

## 2) Variables d'environnement
Créer un fichier `.env.local` à la racine :
```bash
STRIPE_SECRET_KEY=sk_test_....
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 3) Déployer sur Vercel
- Importer ce projet sur Vercel (GitHub ou upload)
- Ajouter les variables d'env dans Vercel:
  - STRIPE_SECRET_KEY (sk_test_... puis sk_live_...)
  - NEXT_PUBLIC_SITE_URL (https://ton-domaine.vercel.app ou https://elguir-proprete.be)

## 4) Domaine
Dans Vercel > Settings > Domains, ajoute `elguir-proprete.be` puis suis les DNS.

## Notes
- Le formulaire devis log les demandes dans les logs Vercel.
  On peut brancher un email automatique ensuite (Resend/Sendgrid).
- Les cartes cadeaux peuvent être automatisées avec un webhook Stripe (email + code).
