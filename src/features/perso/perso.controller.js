const persoService = require("./perso.service");

/**
 * Contrôleur HTTP pour les routes /api/perso.
 */
class PersoController {
  async getAll(req, res) {
    const persos = await persoService.listPersos(req.query);
    res.status(200).json(persos);
  }

  async getById(req, res) {
    const perso = await persoService.getPersoById(req.params.id);
    res.status(200).json(perso);
  }

  async create(req, res) {
    const nouveauPerso = await persoService.createPerso(req.body);
    res.status(201).json(nouveauPerso);
  }

  async update(req, res) {
    const persoMaj = await persoService.updatePerso(req.params.id, req.body);
    res.status(200).json({
      message: "Perso mis à jour avec succès !",
      perso: persoMaj,
    });
  }

  async remove(req, res) {
    const persoSupprime = await persoService.deletePerso(req.params.id);
    res.status(200).json({
      message: `Le perso ${persoSupprime.nom} a été retiré de la base de données.`,
      perso: persoSupprime,
    });
  }
}

module.exports = new PersoController();
