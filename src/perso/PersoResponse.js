/**
 * DTO de réponse API pour un personnage (équivalent UserResponse.from(user)).
 */
class PersoResponse {
  static from(doc) {
    return {
      _id: doc._id,
      nom: doc.nom,
      surnoms: doc.surnoms,
      vraiNom: doc.vraiNom,
      rangAme: doc.rangAme,
      aspect: doc.aspect,
      rangAspect: doc.rangAspect,
      defaut: doc.defaut,
      affiliation: doc.affiliation,
      description: doc.description,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }
}

module.exports = PersoResponse;
