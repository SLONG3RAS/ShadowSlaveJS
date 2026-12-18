require("dotenv").config();
const express = require("express");
const connectDB = require("./src/common/database");
const setupOpenApi = require("./src/common/OpenApiConfig");
const gestionExceptionHandler = require("./src/common/GestionExceptionHandler");
const persoRoutes = require("./src/perso/persoRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Route d'accueil
app.get("/", (req, res) => {
  res
    .status(200)
    .json({ message: "Bienvenue sur l'API officielle de Shadow Slave !" });
});

// Routes par features (comme src/perso, src/memoire, etc.)
app.use("/api/perso", persoRoutes);

// Configuration Swagger / OpenAPI
setupOpenApi(app);

// Gestionnaire global d'erreurs (équivalent @RestControllerAdvice)
app.use(gestionExceptionHandler);

async function startServer() {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  } catch (erreur) {
    console.error("Erreur de connexion à MongoDB :", erreur.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
