# HoopScout

Application web de scouting basket : statistiques et profils détaillés des joueurs amateurs 16–21 ans.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Style:** Tailwind CSS v4
- **UI:** Composants type Shadcn (Tabs, Card, Badge, Table, Progress) + Lucide Icons
- **Graphiques:** Recharts (radar, stats)

## Développement

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Déploiement Vercel

1. Pousser le code sur GitHub (repo recommandé : **impactia**, pseudo : **Kawakoji**).
2. Sur [vercel.com](https://vercel.com), importer le projet depuis GitHub.
3. Root Directory : la racine du repo (ou le dossier contenant `package.json`).
4. Framework Preset : Next.js (détecté automatiquement).
5. Déployer.

Le fichier `vercel.json` est déjà configuré pour Next.js.

## Pages

- **/** — Leaderboard (placeholder, lien vers profil)
- **/players/[id]** — Profil joueur (Hero + 5 onglets : Aperçu, Scouting Report, CV & Parcours, Shooting & Analytics, Athlétique & Académique)
- **/compare** — Comparateur (à venir)

## Données

Les données sont mockées dans `src/data/mockPlayer.ts` (profil type 18 ans, PG, style Haliburton).
