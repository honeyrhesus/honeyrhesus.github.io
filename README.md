# Portfolio — Salohy Raharison

Portfolio one-page développé avec React, Vite, Framer Motion et Lucide.

## Lancer en local
1. Installer Node.js (version LTS).
2. Décompresser le dossier.
3. Ouvrir le dossier dans VS Code.
4. Dans le terminal :

```bash
npm install
npm run dev
```

Vite affichera une adresse locale (généralement http://localhost:5173).

## Générer la version à publier

```bash
npm run build
```

Le site final est généré dans `dist/`.

## Déploiement Netlify
- Importer le dossier du projet dans un dépôt GitHub puis connecter ce dépôt à Netlify.
- Build command : `npm run build`
- Publish directory : `dist`

Pour un déploiement manuel, déposer le contenu du dossier `dist` dans Netlify Drop.

## Déploiement InfinityFree
- Exécuter `npm run build` en local.
- Envoyer **le contenu** du dossier `dist/` dans `htdocs/` avec FileZilla.
- Si le site utilise uniquement les ancres de cette page, aucune configuration de routes n'est nécessaire.

## Personnalisation à faire avant publication
- Remplacer `mailto:` dans `src/App.jsx` par une adresse e-mail professionnelle.
- Ajouter les liens Instagram / LinkedIn si souhaité.
- Logiciels : la liste (montage, Adobe, Office) se modifie dans `src/Competences.jsx` (tableau `software`). Pour utiliser les vrais logos, déposer les images dans `public/logos/` et ajouter `logo: '/logos/nom.png'` à l'élément.
- Nom de l'agence affiché dans la section Projets : constante `STUDIO` en haut de `src/App.jsx` (« Cherry Tech & Design »).
- Les images de projets sont des extraits des visuels de la page 6 du PDF. Remplacer par les fichiers sources de meilleure qualité si disponibles.

## Contenu repris du PDF
- Présentation personnelle.
- Compétences marketing, design graphique, montage vidéo, copywriting, réseaux sociaux et stratégie de communication.
- Soft skills.
- Formation : Licence marketing digital (2026), Bacc+2 Informatique et Management (2025), BACC série D.
- Formation en assistanat virtuel, certification Google Skillshop et DELF B2.
- Huit visuels de projets extraits de la page 6.

Les descriptions éditoriales des projets servent de légendes de présentation et peuvent être modifiées selon les briefs réels.
