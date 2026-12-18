const express = require("express");
const { persoController } = require("./PersoController");

const router = express.Router();

router.get("/", (req, res) => persoController.lister(req, res));
router.get("/:id", (req, res) => persoController.trouver(req, res));
router.post("/", (req, res) => persoController.creer(req, res));
router.patch("/:id", (req, res) => persoController.modifier(req, res));
router.delete("/:id", (req, res) => persoController.supprimer(req, res));

module.exports = router;
