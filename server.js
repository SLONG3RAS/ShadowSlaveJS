const express = require("express");
const app = express();
const persoRoutes = require("./routes/persoRoutes");
const PORT = 3000;
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json");
require("dotenv").config(); // Charge les variables du fichier .env
const mongoose = require("mongoose");
//const PORT = process.env.PORT || 3000;

// MIDDLEWARE INDISPENSABLE : Permet à Express de lire le JSON envoyé dans le corps (body) des requêtes
app.use(express.json());

// Connexion à MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(
      "Connexion à MongoDB réussie : le royaume des Rêves est persistant !",
    );
    // On ne démarre le serveur Express que si la base de données est prête
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch((erreur) => {
    console.error("Erreur de connexion à MongoDB :", erreur.message);
  });

// Route de test (Page d'accueil de l'API)
app.get("/", (req, res) => {
  res
    .status(200)
    .json({ message: "Bienvenue sur l'API officielle de Shadow Slave !" });
});

// Toutes les routes définies dans championsRoutes commenceront par /api/champions
app.use("/api/perso", persoRoutes);

app.use("/swagger-ui", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
