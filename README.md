# ShadowSlaveJS — API Wiki Shadow Slave (FR)

API REST en **Node.js / Express** et **MongoDB (Mongoose)** organisée en **architecture MCD par features** (inspirée de Spring Boot), destinée à alimenter un **wiki (fandom) en français dédié au light novel *Shadow Slave***, accessible sur site web responsive (PC, tablette, téléphone) et déclinable en application mobile (PWA / natif).

---

## Stack technique

- **Back-end :** Node.js, Express 5 (`express`)
- **Base de données :** MongoDB + Mongoose (`mongoose`), conteneurisée en local via Docker Compose (`compose.yml`)
- **Architecture :** MCD par features (`src/common/`, `src/perso/`, tests unitaires & contrôleur avec `node --test`)
- **Documentation API :** Swagger UI (`swagger-ui-express`, `swagger.json`)
- **Qualité & Automatisation :**
  - Vérifications & tests (`npm run check` via `scripts/check.js` + `node --test`)
  - CI GitHub Actions (`check-api`) exécutée sur chaque Pull Request vers `main`
  - Dependabot (`.github/dependabot.yml`) pour les mises à jour `npm` et `github-actions`
  - Hook Git local (`pre-push`) bloquant tout push direct vers `main`

---

## Structure du projet

```text
ShadowSlaveJS/
├── .github/
│   ├── dependabot.yml              # Mises à jour automatiques npm & GitHub Actions
│   └── workflows/ci.yml            # CI exécutée sur les Pull Requests vers main
├── .githooks/pre-push              # Empêche le push direct sur main en local
├── docs/
│   └── procedures/                 # 7 guides pratiques pas à pas au format PDF
├── scripts/
│   └── check.js                    # Vérification syntaxe JS, swagger.json et modules
├── src/
│   ├── common/                     # Briques transverses (erreurs, DB, OpenAPI)
│   │   ├── AppError.js
│   │   ├── GestionExceptionHandler.js
│   │   ├── OpenApiConfig.js
│   │   ├── database.js
│   │   └── pickFields.js
│   └── perso/                      # Feature Personnages (MCD par couches)
│       ├── RangShadowSlave.js      # Enum des rangs officiels de Shadow Slave
│       ├── Perso.js                # Entity / Schéma Mongoose
│       ├── PersoRepository.js      # Accès base de données MongoDB
│       ├── CreerPersoRequest.js    # DTO d'entrée (POST)
│       ├── ModifierPersoRequest.js # DTO d'entrée (PATCH)
│       ├── PersoResponse.js        # DTO de sortie (.from)
│       ├── PersoService.js         # Logique métier
│       ├── PersoController.js      # Contrôleur HTTP
│       └── persoRoutes.js          # Routes Express (/api/perso)
├── tests/
│   └── perso/                      # Tests unitaires et contrôleur (node --test)
│       ├── PersoService.test.js
│       └── PersoController.test.js
├── .env.example                    # Exemple de variables d'environnement
├── compose.yml                     # Service MongoDB Docker Compose avec volume persistant
├── KANBAN.md                       # Suivi des tâches par branches/features
├── package.json
├── server.js                       # Point d'entrée Express
└── swagger.json                    # Spécification OpenAPI 3.0 de l'API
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

## Tests, vérifications et workflow Git

```bash
# Lancer les tests unitaires et contrôleur (node --test)
npm test

# Vérifier la syntaxe JS, swagger.json, les modules et lancer tous les tests
npm run check
```

Le dépôt suit un workflow **1 nouvelle branche = 1 feature + Pull Request obligatoire vers `main`** :
```bash
git checkout main && git pull
git checkout -b feat/ma-nouvelle-feature
# ... modifications et commits ...
git push -u origin feat/ma-nouvelle-feature
```
Ouvre ensuite une **Pull Request** vers `main` sur GitHub : la CI **`check-api`** doit passer au vert avant de pouvoir merger.

---

## Procédures pas à pas (PDF) et suivi

| Guide | Fichier |
| --- | --- |
| **1. Tester l'API (MongoDB & Swagger)** | [01-tester-api-mongodb-swagger.pdf](docs/procedures/01-tester-api-mongodb-swagger.pdf) |
| **2. Enrichir l'API (Recherche, Mémoires, Créatures)** | [02-enrichir-api-wiki-shadow-slave.pdf](docs/procedures/02-enrichir-api-wiki-shadow-slave.pdf) |
| **3. Sécuriser l'API (CORS & Auth 401)** | [03-securiser-api-cors-auth.pdf](docs/procedures/03-securiser-api-cors-auth.pdf) |
| **4. Site Web Wiki Responsive** | [04-site-web-wiki-responsive.pdf](docs/procedures/04-site-web-wiki-responsive.pdf) |
| **5. Application Mobile (PWA & Natif)** | [05-application-mobile-pwa-natif.pdf](docs/procedures/05-application-mobile-pwa-natif.pdf) |
| **6. Déploiement en ligne (Atlas, Render, Vercel)** | [06-deploiement-mise-en-ligne.pdf](docs/procedures/06-deploiement-mise-en-ligne.pdf) |
| **7. Dockeriser l'API (Dockerfile & Compose)** | [07-dockeriser-api-dockerfile.pdf](docs/procedures/07-dockeriser-api-dockerfile.pdf) |

- Kanban Markdown : [KANBAN.md](KANBAN.md)
- Kanban GitHub Projects : [Shadow Slave wiki](https://github.com/users/SLONG3RAS/projects/3)
