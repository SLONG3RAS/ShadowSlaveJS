const express = require("express");
const persoController = require("./perso.controller");

const router = express.Router();

router.get("/", (req, res) => persoController.getAll(req, res));
router.get("/:id", (req, res) => persoController.getById(req, res));
router.post("/", (req, res) => persoController.create(req, res));
router.patch("/:id", (req, res) => persoController.update(req, res));
router.delete("/:id", (req, res) => persoController.remove(req, res));

module.exports = router;
