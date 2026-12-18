const mongoose = require("mongoose");
const { RangShadowSlave, RANGS_VALIDES } = require("./RangShadowSlave");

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
      default: RangShadowSlave.INCONNU,
      trim: true,
    },
    rangAme: {
      type: String,
      enum: {
        values: RANGS_VALIDES,
        message: `Rang d'âme invalide. Valeurs possibles : ${RANGS_VALIDES.join(", ")}`,
      },
      default: RangShadowSlave.DORMANT,
    },
    aspect: {
      type: String,
      required: [true, "L'aspect du perso est obligatoire."],
      trim: true,
    },
    rangAspect: {
      type: String,
      enum: {
        values: RANGS_VALIDES,
        message: `Rang d'aspect invalide. Valeurs possibles : ${RANGS_VALIDES.join(", ")}`,
      },
      default: RangShadowSlave.INCONNU,
    },
    defaut: {
      type: String,
      default: RangShadowSlave.INCONNU,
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

module.exports = Perso;
