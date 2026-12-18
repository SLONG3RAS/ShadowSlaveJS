const { persoService: defaultService } = require("./PersoService");

/**
 * Contrôleur HTTP pour /api/perso (équivalent CampagneController.java).
 */
class PersoController {
  constructor(service = defaultService) {
    this.service = service;
  }

  async lister(req, res) {
    const persos = await this.service.lister(req.query);
    res.status(200).json(persos);
  }

  async trouver(req, res) {
    const perso = await this.service.trouverParId(req.params.id);
    res.status(200).json(perso);
  }

  async creer(req, res) {
    const nouveauPerso = await this.service.creer(req.body);
    res.status(201).json(nouveauPerso);
  }

  async modifier(req, res) {
    const persoMaj = await this.service.modifier(req.params.id, req.body);
    res.status(200).json({
      message: "Perso mis à jour avec succès !",
      perso: persoMaj,
    });
  }

  async supprimer(req, res) {
    const persoSupprime = await this.service.supprimer(req.params.id);
    res.status(200).json({
      message: `Le perso ${persoSupprime.nom} a été retiré de la base de données.`,
      perso: persoSupprime,
    });
  }
}

module.exports = {
  PersoController,
  persoController: new PersoController(),
};
