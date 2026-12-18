# AGENTS.md — Instructions du projet ShadowSlaveJS

Ce fichier sert de référence persistante pour tout agent IA intervenant sur ce dépôt.

## 1. Objectif du projet
Créer une **API REST** (Node.js / Express 5 / MongoDB + Mongoose) alimentant un **wiki (fandom) en français du light novel *Shadow Slave***, destinée ensuite à un **site web responsive** (PC, tablette, téléphone) puis à une **application mobile** (PWA / natif).

## 2. Architecture obligatoire : MCD par features (inspirée de `fioul-groupe`)
Chaque domaine métier possède son propre dossier directement sous `src/` et son miroir de tests sous `tests/` :

- `src/common/` : briques partagées (`AppError.js`, `GestionExceptionHandler.js`, `OpenApiConfig.js`, `database.js`, `pickFields.js`).
- `src/<feature>/` (exemple `src/perso/`) :
  - **Enum(s)** si besoin (ex. `RangShadowSlave.js`)
  - **Entity Mongoose** (ex. `Perso.js`)
  - **Repository** (ex. `PersoRepository.js` — seul endroit qui appelle Mongoose)
  - **DTOs séparés** :
    - Entrées : `Creer<Feature>Request.js`, `Modifier<Feature>Request.js`
    - Sortie : `<Feature>Response.js` avec méthode statique `.from(doc)`
  - **Service** (`<Feature>Service.js`) : logique métier, validations, levée d'`AppError` (`400`, `401`, `404`, `409`), injection du repository dans le constructeur pour faciliter les tests
  - **Controller + Routes** (`<Feature>Controller.js`, `<feature>Routes.js`) : handlers HTTP fins sans logique métier
- `tests/<feature>/` : tests unitaires du Service (repository mocké) et tests du Controller / gestionnaire d'erreurs avec `node --test`.

### Conventions spécifiques *Shadow Slave*
- **Rangs officiels (`RangShadowSlave`) :** `Dormant`, `Éveillé`, `Ascendant`, `Transcendant`, `Suprême`, `Sacré`, `Divin`, `Inconnu`.
- **Nom véritable de Sunless en VF :** `"Perdu de la lumière"`.
- **Erreurs HTTP :** gérées centralement via `GestionExceptionHandler` (`400`, `404`, `409`, `500`, et `401` prévu pour la future auth).

## 3. Règles Git & Workflow stricts
- **Ne jamais pousser directement sur `main`** (bloqué par `.githooks/pre-push` et protégé sur GitHub).
- **1 nouvelle fonctionnalité / tâche = 1 nouvelle branche créée depuis `main` à jour** (`git checkout -b <type>/<nom> main`). Ne jamais réutiliser une ancienne branche déjà mergée.
- **Commits en français (Conventional Commits)** avec un **titre clair** et une **description détaillée à puces** dans le corps du commit (modèle `.gitmessage`).
- **Pull Request obligatoire vers `main`** : la CI `.github/workflows/ci.yml` (`check-api`) doit passer avant tout merge.
- **Lier les PR aux Issues :** inclure `Closes #<numero>` dans la description de la PR pour mettre à jour le Kanban GitHub (`SLONG3RAS/projects/3`).

## 4. Commandes de vérification et développement
```bash
docker compose up -d   # Démarrer MongoDB en local (ne jamais lire/commiter .env)
npm run dev            # Lancer l'API en watch mode
npm test               # Exécuter les tests (node --test)
npm run check          # Vérifier syntaxe JS, swagger.json, imports et lancer tous les tests
```

## 5. Règles de documentation et sécurité
- Ne jamais lire ni exposer les secrets de `.env`.
- Toujours lancer `npm run check` avant de commiter.
- Mettre à jour `swagger.json` (ou la doc Swagger), `README.md` et `KANBAN.md` / le Kanban GitHub lorsqu'une nouvelle route ou étape majeure est ajoutée.
- Toujours expliquer clairement à l'utilisateur ce qui a été vérifié et ne jamais rien supposer sans l'avoir exécuté ou lu.
