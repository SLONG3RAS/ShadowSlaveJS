require("dotenv").config();
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json");
const connectDB = require("./src/config/database");
const persoRoutes = require("./src/features/perso/perso.routes");
const errorHandler = require("./src/middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Route d'accueil
app.get("/", (req, res) => {
  res
    .status(200)
    .json({ message: "Bienvenue sur l'API officielle de Shadow Slave !" });
});

// Routes par features
app.use("/api/perso", persoRoutes);

// Documentation Swagger UI
app.use("/swagger-ui", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Middleware global de gestion d'erreurs (toujours après les routes)
app.use(errorHandler);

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
