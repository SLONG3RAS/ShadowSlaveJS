# Kanban — Projet Wiki Shadow Slave (FR)

> Suivi du projet par **features** (1 branche Git = 1 PR = 1 feature).
> Convention de commits : `feat(...)`, `fix(...)`, `docs`, `chore`, `ci`.

---

## Terminé (Sur `main` via PR #1)

- [x] Initialiser le projet Node.js / Express (`package.json`, `server.js`)
- [x] Configurer `.gitignore`, `.env.example` et Docker Compose pour MongoDB (`compose.yml`)
- [x] Concevoir le modèle Mongoose `Perso` adapté à *Shadow Slave* (`models/Perso.js`)
- [x] Implémenter les routes CRUD `/api/perso` (`GET`, `GET /:id`, `POST`, `PATCH`, `DELETE`) avec gestion `400`, `404`, `409`
- [x] Mettre en place Swagger UI (`/swagger-ui`) et `swagger.json` détaillé
- [x] Rédiger la feuille de route en PDF (`docs/procedures-shadow-slave.pdf`)
- [x] Ajouter la CI GitHub Actions (`check-api`) sur les PR et le hook local `pre-push`
- [x] Pousser et fusionner la base initiale sur GitHub (PR #1) + créer les branches `chore`, `feat/perso`, `feat/api`, `docs`

---

## En cours (Validation locale)

- [ ] Démarrer MongoDB avec `docker compose up -d`
- [ ] Tester toutes les routes `/api/perso` sur `http://localhost:3000/swagger-ui/` (`200`, `201`, `400`, `404`, `409`)

---

## À faire — Back-end API

### `feat/perso` — Recherche, filtres et pagination
- [ ] Ajouter la recherche par `nom` et `surnoms` (`GET /api/perso?search=Sunny`)
- [ ] Ajouter des filtres combinables (`rangAme`, `rangAspect`, `affiliation`)
- [ ] Ajouter la pagination et le tri (`?page=1&limit=20`)
- [ ] Ajouter le champ `imageUrl` sur `models/Perso.js`

### `feat/api` — Nouvelles ressources & sécurité
- [ ] Concevoir le MCD de `Memoire` (relation avec `Perso`) + créer `models/Memoire.js` et `/api/memoires`
- [ ] Concevoir le MCD de `Creature` (Créatures du Cauchemar) + créer `models/Creature.js` et `/api/creatures`
- [ ] Activer `cors` dans `server.js` pour le futur front-end
- [ ] Protéger `POST`, `PATCH` et `DELETE` avec une authentification (`401` si non autorisé)

### `docs` — Documentation du projet & API automatique
- [x] Rédiger le `README.md` complet du projet (`README.md`)
- [ ] Passer la documentation Swagger sur `swagger-jsdoc` avec des `tags` par ressource (`Persos`, `Mémoires`, `Créatures`)

---

## À faire — Site Web Responsive (Front-end)

- [ ] Initialiser le front-end responsive (React + Vite + Tailwind CSS ou HTML/CSS/JS)
- [ ] Créer la page d'accueil avec barre de recherche globale
- [ ] Créer le catalogue `/personnages` avec filtres par rang et affiliation
- [ ] Créer la fiche détaillée `/personnages/:id` façon Fandom (*Infobox* + description)

---

## À faire — Mobile & Déploiement

### `chore` / Infrastructure & Déploiement
- [ ] Configurer la base de données sur MongoDB Atlas (cluster gratuit M0)
- [ ] Déployer l'API sur Render / Railway et le site web sur Vercel / Netlify

### App Mobile
- [ ] Configurer la PWA (`manifest.json`, icônes, Service Worker) pour installation mobile
- [ ] Évaluer le packaging natif (Capacitor ou React Native / Expo)
