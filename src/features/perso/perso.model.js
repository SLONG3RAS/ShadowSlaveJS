const mongoose = require("mongoose");

const RANGS_SHADOW_SLAVE = [
  "Dormant",
  "Éveillé",
  "Ascendant",
  "Transcendant",
  "Suprême",
  "Sacré",
  "Divin",
  "Inconnu",
];

/**
 * Entité Mongoose représentant un personnage de Shadow Slave.
 */
const persoSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, "Le nom du perso est obligatoire."],
      unique: true,
      trim: true,
    },
    surnoms: {
      type: [String],
      default: [],
    },
    vraiNom: {
      type: String,
      default: "Inconnu",
      trim: true,
    },
    rangAme: {
      type: String,
      enum: {
        values: RANGS_SHADOW_SLAVE,
        message: `Rang d'âme invalide. Valeurs possibles : ${RANGS_SHADOW_SLAVE.join(", ")}`,
      },
      default: "Dormant",
    },
    aspect: {
      type: String,
      required: [true, "L'aspect du perso est obligatoire."],
      trim: true,
    },
    rangAspect: {
      type: String,
      enum: {
        values: RANGS_SHADOW_SLAVE,
        message: `Rang d'aspect invalide. Valeurs possibles : ${RANGS_SHADOW_SLAVE.join(", ")}`,
      },
      default: "Inconnu",
    },
    defaut: {
      type: String,
      default: "Inconnu",
      trim: true,
    },
    affiliation: {
      type: String,
      default: "Aucune",
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const Perso = mongoose.model("Perso", persoSchema);

module.exports = { Perso, RANGS_SHADOW_SLAVE };
