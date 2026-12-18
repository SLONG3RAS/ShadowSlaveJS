const AppError = require("../common/AppError");
const { RANGS_VALIDES } = require("./RangShadowSlave");
const { persoRepository: defaultRepository } = require("./PersoRepository");
const { creerPersoRequest } = require("./CreerPersoRequest");
const modifierPersoRequest = require("./ModifierPersoRequest");
const PersoResponse = require("./PersoResponse");

/**
 * Service métier pour les personnages (équivalent CampagneService / UserService).
 */
class PersoService {
  constructor(repository = defaultRepository) {
    this.repository = repository;
  }

  async lister(query = {}) {
    const filtre = {};

    if (query.rangAspect) {
      if (!RANGS_VALIDES.includes(query.rangAspect)) {
        throw new AppError(
          "Requête invalide (400)",
          400,
          `Le filtre rangAspect doit être l'un des suivants : ${RANGS_VALIDES.join(", ")}.`,
        );
      }
      filtre.rangAspect = query.rangAspect;
    }

    const persos = await this.repository.findAll(filtre);
    return persos.map(PersoResponse.from);
  }

  async trouverParId(id) {
    const perso = await this.repository.findById(id);
    if (!perso) {
      throw new AppError(
        "Personnage introuvable (404)",
        404,
        "Aucun personnage trouvé avec l'identifiant fourni.",
      );
    }
    return PersoResponse.from(perso);
  }

  async creer(body) {
    const dto = creerPersoRequest(body);
    if (!dto.nom || !dto.aspect) {
      throw new AppError(
        "Données invalides (400)",
        400,
        "Le nom et l'aspect du perso sont obligatoires.",
      );
    }

    if (await this.repository.existsByNom(dto.nom.trim())) {
      throw new AppError(
        "Conflit de données (409)",
        409,
        "Un personnage avec ce nom existe déjà dans la base de données.",
      );
    }

    const created = await this.repository.create(dto);
    return PersoResponse.from(created);
  }

  async modifier(id, body) {
    const dto = modifierPersoRequest(body);
    if (Object.keys(dto).length === 0) {
      throw new AppError(
        "Mise à jour invalide (400)",
        400,
        "Aucun champ valide fourni pour la mise à jour.",
      );
    }

    const updated = await this.repository.updateById(id, dto);
    if (!updated) {
      throw new AppError(
        "Personnage introuvable (404)",
        404,
        "Impossible de modifier : aucun personnage trouvé avec cet identifiant.",
      );
    }

    return PersoResponse.from(updated);
  }

  async supprimer(id) {
    const deleted = await this.repository.deleteById(id);
    if (!deleted) {
      throw new AppError(
        "Personnage introuvable (404)",
        404,
        "Impossible de supprimer : aucun personnage trouvé avec cet identifiant.",
      );
    }
    return PersoResponse.from(deleted);
  }
}

module.exports = {
  PersoService,
  persoService: new PersoService(),
};
