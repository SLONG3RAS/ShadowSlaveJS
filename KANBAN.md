# Kanban — Projet Wiki Shadow Slave (FR)

> Suivi du projet par **features** (1 branche Git = 1 feature).
> Convention de branches : `feat/nom-de-la-feature` · `fix/nom-du-bug` · `docs/sujet`

---

## Terminé (Base sur `main`)

- [x] Initialiser le projet Node.js / Express (`package.json`, `server.js`)
- [x] Configurer `.gitignore`, `.env.example` et Docker Compose pour MongoDB (`compose.yml`)
- [x] Concevoir le modèle Mongoose `Perso` adapté à *Shadow Slave* (`models/Perso.js`)
- [x] Implémenter les routes CRUD `/api/perso` (`GET`, `GET /:id`, `POST`, `PATCH`, `DELETE`) avec gestion `400`, `404`, `409`
- [x] Mettre en place Swagger UI (`/swagger-ui`) et `swagger.json` détaillé
- [x] Rédiger la feuille de route en PDF (`docs/procedures-shadow-slave.pdf`)

---

## En cours

- [ ] Pousser la base initiale sur GitHub (`git push -u origin main`)
- [ ] Démarrer MongoDB avec `docker compose up -d`
- [ ] Tester l'ensemble des routes `/api/perso` sur `http://localhost:3000/swagger-ui/` (200, 201, 400, 404, 409)

---

## À faire — Back-end API (1 branche par feature)

### `feat/recherche-pagination`
- [ ] Ajouter la recherche par `nom` et `surnoms` (`GET /api/perso?search=Sunny`)
- [ ] Ajouter des filtres combinables (`rangAme`, `rangAspect`, `affiliation`)
- [ ] Ajouter la pagination et le tri (`?page=1&limit=20`)

### `feat/memoires`
- [ ] Concevoir le MCD de l'entité `Memoire` (relation avec `Perso`)
- [ ] Créer `models/Memoire.js` (nom, rang, tier I-VII, type, enchantements, propriétaire)
- [ ] Créer les routes CRUD `/api/memoires`

### `feat/creatures`
- [ ] Concevoir le MCD de l'entité `Creature` (Créatures du Cauchemar)
- [ ] Créer `models/Creature.js` (nom, rang, classe Bête à Titan, zone, description)
- [ ] Créer les routes CRUD `/api/creatures`

### `feat/swagger-auto`
- [ ] Passer la documentation API sur `swagger-jsdoc` avec des `tags` par ressource

### `feat/securite-auth`
- [ ] Installer et configurer `cors` dans `server.js`
- [ ] Ajouter le champ `imageUrl` sur les modèles
- [ ] Protéger `POST`, `PATCH` et `DELETE` (authentification admin / JWT avec réponse `401`)

---

## À faire — Site Web Responsive (Front-end)

### `feat/front-setup`
- [ ] Initialiser l'application front-end (React + Vite + Tailwind CSS ou HTML/CSS/JS)
- [ ] Configurer le layout responsive (PC, tablette, téléphone + menu mobile)

### `feat/front-wiki-persos`
- [ ] Créer la page d'accueil avec barre de recherche globale
- [ ] Créer le catalogue `/personnages` avec filtres par rang et affiliation
- [ ] Créer la fiche détaillée `/personnages/:id` façon Fandom (*Infobox* + description)

---

## À faire — Mobile & Déploiement

### `feat/mobile-pwa`
- [ ] Configurer la PWA (`manifest.json`, icônes, Service Worker) pour installation mobile
- [ ] Évaluer le packaging natif (Capacitor ou React Native / Expo)

### `feat/deploiement`
- [ ] Configurer la base de données sur MongoDB Atlas (M0 gratuit)
- [ ] Déployer l'API sur Render / Railway et le site web sur Vercel / Netlify
