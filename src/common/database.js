const mongoose = require("mongoose");

/**
 * Établit la connexion à MongoDB via Mongoose.
 */
async function connectDB(uri) {
  if (!uri) {
    throw new Error("La variable d'environnement MONGO_URI est manquante.");
  }
  await mongoose.connect(uri);
  console.log(
    "Connexion à MongoDB réussie : le royaume des Rêves est persistant !",
  );
}

module.exports = connectDB;
