const ALLOWED_FIELDS = [
  "nom",
  "surnoms",
  "vraiNom",
  "rangAme",
  "aspect",
  "rangAspect",
  "defaut",
  "affiliation",
  "description",
];

function pickAllowedFields(source) {
  const dto = {};
  if (!source || typeof source !== "object") return dto;
  for (const field of ALLOWED_FIELDS) {
    if (source[field] !== undefined) {
      dto[field] = source[field];
    }
  }
  return dto;
}

/**
 * Filtre le corps de requête pour la création d'un personnage.
 */
function toPersoCreateDTO(body) {
  return pickAllowedFields(body);
}

/**
 * Filtre le corps de requête pour la mise à jour partielle (PATCH).
 */
function toPersoUpdateDTO(body) {
  return pickAllowedFields(body);
}

/**
 * Formate un document Mongoose Perso en réponse API propre.
 */
function toPersoResponseDTO(doc) {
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

module.exports = {
  toPersoCreateDTO,
  toPersoUpdateDTO,
  toPersoResponseDTO,
};
