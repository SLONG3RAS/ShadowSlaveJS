# Kanban — Projet Wiki Shadow Slave (FR)

> Suivi du projet par **features** (1 branche Git = 1 PR = 1 feature).
> Convention de commits : `feat(...)`, `fix(...)`, `docs`, `chore`, `ci`.

---

## Terminé (Sur `main`)

- [x] Initialiser le projet Node.js / Express (`package.json`, `server.js`)
- [x] Configurer `.gitignore`, `.env.example`, Dependabot et Docker Compose pour MongoDB (`compose.yml`)
- [x] Mettre en place l'architecture MCD par features (`src/common/`, `src/perso/` : Enum, Model, Repository, DTOs, Service, Controller, Routes)
- [x] Ajouter les tests unitaires et contrôleur dans `tests/perso/` (`node --test`)
- [x] Mettre en place Swagger UI (`/swagger-ui`), `swagger.json`, CI GitHub Actions (`check-api`) et hook `pre-push`
- [x] Rédiger le `README.md` complet et les guides PDF détaillés (`docs/procedures/`)
- [x] Ajouter `.gitmessage` (Conventional Commits détaillés), `AGENTS.md` et nettoyer les anciennes branches mergées

---

## En cours (Validation locale)

- [ ] Démarrer MongoDB avec `docker compose up -d`
- [ ] Tester toutes les routes `/api/perso` sur `http://localhost:3000/swagger-ui/` (`200`, `201`, `400`, `404`, `409`)

---

## À faire — Back-end API

### `feat/perso-recherche` — Recherche, filtres et pagination (`#6`)
- [ ] Ajouter la recherche par `nom` et `surnoms` (`GET /api/perso?search=Sunny`)
- [ ] Ajouter des filtres combinables (`rangAme`, `rangAspect`, `affiliation`)
- [ ] Ajouter la pagination et le tri (`?page=1&limit=20`)
- [ ] Ajouter le champ `imageUrl` sur `src/perso/Perso.js`

### Nouvelles ressources & sécurité (1 branche par feature)
- [ ] (`feat/memoires`, `#7`) Concevoir le MCD de `Memoire` (relation avec `Perso`) + créer `src/memoire/` et `/api/memoires`
- [ ] (`feat/creatures`, `#8`) Concevoir le MCD de `Creature` (Créatures du Cauchemar) + créer `src/creature/` et `/api/creatures`
- [ ] (`feat/securite-cors-auth`, `#9`) Activer `cors` dans `server.js` + protéger `POST`, `PATCH`, `DELETE` dans `src/security/` (`401`)

### `docs/swagger-auto` — Documentation API automatique (`#10`)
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
- [ ] (`chore/dockerfile`, `#26`) Ajouter un `Dockerfile`, `.dockerignore` et le service `api` dans `compose.yml`
- [ ] Configurer la base de données sur MongoDB Atlas (cluster gratuit M0)
- [ ] Déployer l'API sur Render / Railway et le site web sur Vercel / Netlify

### App Mobile
- [ ] Configurer la PWA (`manifest.json`, icônes, Service Worker) pour installation mobile
- [ ] Évaluer le packaging natif (Capacitor ou React Native / Expo)
