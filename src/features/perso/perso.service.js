const AppError = require("../../utils/AppError");
const { RANGS_SHADOW_SLAVE } = require("./perso.model");
const persoRepository = require("./perso.repository");
const {
  toPersoCreateDTO,
  toPersoUpdateDTO,
  toPersoResponseDTO,
} = require("./perso.dto");

/**
 * Couche Service contenant la logique métier liée aux personnages.
 */
class PersoService {
  async listPersos(query = {}) {
    const filtre = {};

    if (query.rangAspect) {
      if (!RANGS_SHADOW_SLAVE.includes(query.rangAspect)) {
        throw new AppError(
          "Requête invalide (400)",
          400,
          `Le filtre rangAspect doit être l'un des suivants : ${RANGS_SHADOW_SLAVE.join(", ")}.`,
        );
      }
      filtre.rangAspect = query.rangAspect;
    }

    const persos = await persoRepository.findAll(filtre);
    return persos.map(toPersoResponseDTO);
  }

  async getPersoById(id) {
    const perso = await persoRepository.findById(id);
    if (!perso) {
      throw new AppError(
        "Personnage introuvable (404)",
        404,
        "Aucun personnage trouvé avec l'identifiant fourni.",
      );
    }
    return toPersoResponseDTO(perso);
  }

  async createPerso(body) {
    const dto = toPersoCreateDTO(body);
    const created = await persoRepository.create(dto);
    return toPersoResponseDTO(created);
  }

  async updatePerso(id, body) {
    const dto = toPersoUpdateDTO(body);
    if (Object.keys(dto).length === 0) {
      throw new AppError(
        "Mise à jour invalide (400)",
        400,
        "Aucun champ valide fourni pour la mise à jour.",
      );
    }

    const updated = await persoRepository.updateById(id, dto);
    if (!updated) {
      throw new AppError(
        "Personnage introuvable (404)",
        404,
        "Impossible de modifier : aucun personnage trouvé avec cet identifiant.",
      );
    }

    return toPersoResponseDTO(updated);
  }

  async deletePerso(id) {
    const deleted = await persoRepository.deleteById(id);
    if (!deleted) {
      throw new AppError(
        "Personnage introuvable (404)",
        404,
        "Impossible de supprimer : aucun personnage trouvé avec cet identifiant.",
      );
    }
    return toPersoResponseDTO(deleted);
  }
}

module.exports = new PersoService();
