const express = require("express");
const router = express.Router();
const Perso = require("../models/Perso");

// POST /api/perso - Ajouter un personnage
router.post("/", async (req, res) => {
  try {
    const nouveauPerso = await Perso.create(req.body);
    res.status(201).json(nouveauPerso);
  } catch (erreur) {
    if (erreur.code === 11000) {
      return res.status(409).json({
        erreur: "Conflit de données (409)",
        details:
          "Un personnage avec ce nom existe déjà dans la base de données.",
      });
    }
    res.status(400).json({ erreur: erreur.message });
  }
});

// GET /api/perso - Lire tous les personnages (avec filtre optionnel ?rangAspect=Divin)
router.get("/", async (req, res) => {
  try {
    const filtre = {};
    if (req.query.rangAspect) {
      filtre.rangAspect = req.query.rangAspect;
    }

    const persos = await Perso.find(filtre);
    res.status(200).json(persos);
  } catch (erreur) {
    res.status(500).json({ erreur: "Erreur serveur lors de la récupération." });
  }
});

// GET /api/perso/:id - Lire un personnage via son _id MongoDB
router.get("/:id", async (req, res) => {
  try {
    const perso = await Perso.findById(req.params.id);

    if (!perso) {
      return res
        .status(404)
        .json({ erreur: "Perso introuvable en base de données." });
    }

    res.status(200).json(perso);
  } catch (erreur) {
    res.status(400).json({ erreur: "Format d'identifiant MongoDB invalide." });
  }
});

// PATCH /api/perso/:id - Modifier un personnage
router.patch("/:id", async (req, res) => {
  try {
    const persoMaj = await Perso.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!persoMaj) {
      return res.status(404).json({ erreur: "Perso introuvable." });
    }

    res.status(200).json({
      message: "Perso mis à jour avec succès !",
      perso: persoMaj,
    });
  } catch (erreur) {
    if (erreur.code === 11000) {
      return res.status(409).json({
        erreur: "Conflit de données (409)",
        details:
          "Un personnage avec ce nom existe déjà dans la base de données.",
      });
    }
    res.status(400).json({ erreur: erreur.message });
  }
});

// DELETE /api/perso/:id - Supprimer un personnage
router.delete("/:id", async (req, res) => {
  try {
    const persoSupprime = await Perso.findByIdAndDelete(req.params.id);

    if (!persoSupprime) {
      return res
        .status(404)
        .json({ erreur: "Perso introuvable, suppression impossible." });
    }

    res.status(200).json({
      message: `Le perso ${persoSupprime.nom} a été retiré de la base de données.`,
      perso: persoSupprime,
    });
  } catch (erreur) {
    res.status(400).json({ erreur: "Format d'identifiant MongoDB invalide." });
  }
});

module.exports = router;
