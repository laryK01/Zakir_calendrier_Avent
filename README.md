# Zakir · Calendrier de l'Avent du leadership (React)

Modèle "couronne de l’Avent + portes qui s’ouvrent". Projet complet et indépendant (ne contient que le calendrier Zakir).

## Lancer
```bash
npm install
npm run dev
```
Ouvrez l'adresse affichée (en général http://localhost:5173/).
Test : ajoutez `#apercu` (tout débloqué) ou `#j12` (voir le jour 12) à l'adresse.

## Mettre en ligne
```bash
npm run build
```
Déposez le dossier `dist/` sur Netlify, Vercel ou GitHub Pages pour obtenir le lien à mettre dans vos posts LinkedIn et Facebook.

## Modifier
- Mots et messages : `src/data.js`
- Titre et nom de l'entreprise : `src/App.jsx`
- Couleurs et modèles de cartes : `src/calendar.css`
