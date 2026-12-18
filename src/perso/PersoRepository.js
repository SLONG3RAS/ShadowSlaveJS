const Perso = require("./Perso");

/**
 * Repository d'accès MongoDB pour les personnages (équivalent JpaRepository).
 */
class PersoRepository {
  findAll(filtre = {}) {
    return Perso.find(filtre);
  }

  findById(id) {
    return Perso.findById(id);
  }

  existsByNom(nom) {
    return Perso.exists({ nom });
  }

  create(data) {
    return Perso.create(data);
  }

  updateById(id, data) {
    return Perso.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  deleteById(id) {
    return Perso.findByIdAndDelete(id);
  }
}

module.exports = {
  PersoRepository,
  persoRepository: new PersoRepository(),
};
