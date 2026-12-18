/**
 * Énumération des rangs officiels de Shadow Slave (équivalent Enum Java).
 */
const RangShadowSlave = Object.freeze({
  DORMANT: "Dormant",
  EVEILLE: "Éveillé",
  ASCENDANT: "Ascendant",
  TRANSCENDANT: "Transcendant",
  SUPREME: "Suprême",
  SACRE: "Sacré",
  DIVIN: "Divin",
  INCONNU: "Inconnu",
});

const RANGS_VALIDES = Object.freeze(Object.values(RangShadowSlave));

module.exports = {
  RangShadowSlave,
  RANGS_VALIDES,
};
