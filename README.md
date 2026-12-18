# ShadowSlaveJS — API Wiki Shadow Slave (FR)

API REST en **Node.js / Express** et **MongoDB (Mongoose)** destinée à alimenter un **wiki (fandom) en français dédié au light novel *Shadow Slave***, accessible sur site web responsive (PC, tablette, téléphone) et pensable en application mobile (PWA / natif).

---

## Stack technique

- **Back-end :** Node.js, Express 5 (`express`)
- **Base de données :** MongoDB + Mongoose (`mongoose`), conteneurisée en local via Docker Compose (`compose.yml`)
- **Documentation API :** Swagger UI (`swagger-ui-express`, `swagger.json`)
- **Qualité & Automatisation :**
  - Script de vérification (`npm run check` via `scripts/check.js`)
  - CI GitHub Actions (`check-api`) exécutée sur chaque Pull Request vers `main`
  - Dependabot (`.github/dependabot.yml`) pour les mises à jour `npm` et `github-actions`
  - Hook Git local (`pre-push`) bloquant tout push direct vers `main`

---

## Structure du projet

```text
ShadowSlaveJS/
├── .github/
│   ├── dependabot.yml          # Mises à jour automatiques npm & GitHub Actions
│   └── workflows/ci.yml        # CI exécutée sur les Pull Requests vers main
├── .githooks/pre-push          # Empêche le push direct sur main en local
├── docs/
│   └── procedures-shadow-slave.pdf  # Feuille de route et procédures du projet
├── models/
│   └── Perso.js                # Schéma Mongoose des personnages Shadow Slave
├── routes/
│   └── persoRoutes.js          # Routes CRUD /api/perso
├── scripts/
│   └── check.js                # Vérification syntaxe JS, swagger.json et modules
├── .env.example                # Exemple de variables d'environnement
├── compose.yml                 # Service MongoDB Docker Compose avec volume persistant
├── KANBAN.md                   # Suivi des tâches par branches/features
├── package.json
├── server.js                   # Point d'entrée Express + connexion MongoDB + Swagger
└── swagger.json                # Spécification OpenAPI 3.0 de l'API
```

---

## Installation et lancement en local

### 1. Prérequis
- **Node.js** (v20+ recommandé)
- **Docker & Docker Compose** (ou une instance **MongoDB Atlas**)

### 2. Cloner le projet et installer les dépendances
```bash
git clone https://github.com/SLONG3RAS/ShadowSlaveJS.git
cd ShadowSlaveJS
npm install
```

### 3. Configurer les variables d'environnement
Copie le fichier d'exemple pour créer ton `.env` :
```bash
cp .env.example .env
```
Variables par défaut dans `.env` :
```env
MONGO_URI=mongodb://127.0.0.1:27017/shadowslave
PORT=3000
```

### 4. Démarrer MongoDB et l'API
```bash
# Lancer MongoDB en arrière-plan
docker compose up -d

# Lancer l'API en mode développement (rechargement auto)
npm run dev
```

L'API est accessible sur :
- **Accueil API :** `http://localhost:3000/`
- **Documentation interactive Swagger UI :** `http://localhost:3000/swagger-ui/`

---

## Endpoints disponibles (`/api/perso`)

| Méthode | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Message de bienvenue de l'API |
| `GET` | `/api/perso` | Liste tous les personnages *(filtre optionnel `?rangAspect=Divin`)* |
| `GET` | `/api/perso/:id` | Récupère un personnage via son `_id` MongoDB |
| `POST` | `/api/perso` | Crée un nouveau personnage *(valide les 7 rangs officiels + `Inconnu`)* |
| `PATCH` | `/api/perso/:id` | Met à jour partiellement un personnage |
| `DELETE` | `/api/perso/:id` | Supprime un personnage |

Codes HTTP gérés : `200`, `201`, `400` (validation / ObjectId invalide), `404` (introuvable), `409` (nom déjà existant), `500` *(et `401` documenté dans Swagger pour la future authentification)*.

---

## Vérifications et workflow Git

```bash
# Vérifier la syntaxe JS, swagger.json et le chargement des modules
npm run check
```

Le dépôt suit un workflow **1 branche = 1 feature + Pull Request obligatoire vers `main`** :
```bash
git checkout -b feat/ma-feature
# ... modifications et commits ...
git push -u origin feat/ma-feature
```
Ouvre ensuite une **Pull Request** vers `main` sur GitHub : la CI **`check-api`** doit passer au vert avant de pouvoir merger.

---

## Suivi du projet

- Feuille de route détaillée : [docs/procedures-shadow-slave.pdf](docs/procedures-shadow-slave.pdf)
- Kanban Markdown : [KANBAN.md](KANBAN.md)
- Kanban GitHub Projects : [Shadow Slave wiki](https://github.com/users/SLONG3RAS/projects/3)
