const pickFields = require("../common/pickFields");

const PERSO_FIELDS = [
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

/**
 * DTO de création d'un personnage (équivalent CreerCampagneRequest.java).
 */
function creerPersoRequest(body) {
  return pickFields(body, PERSO_FIELDS);
}

module.exports = {
  PERSO_FIELDS,
  creerPersoRequest,
};
