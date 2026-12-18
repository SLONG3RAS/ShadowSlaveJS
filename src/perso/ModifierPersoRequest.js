const pickFields = require("../common/pickFields");
const { PERSO_FIELDS } = require("./CreerPersoRequest");

/**
 * DTO de modification partielle d'un personnage (PATCH).
 */
function modifierPersoRequest(body) {
  return pickFields(body, PERSO_FIELDS);
}

module.exports = modifierPersoRequest;
