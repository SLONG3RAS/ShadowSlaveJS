const { Perso } = require("./perso.model");

/**
 * Repository d'accès aux données MongoDB pour les personnages.
 */
class PersoRepository {
  findAll(filtre = {}) {
    return Perso.find(filtre);
  }

  findById(id) {
    return Perso.findById(id);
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

module.exports = new PersoRepository();
