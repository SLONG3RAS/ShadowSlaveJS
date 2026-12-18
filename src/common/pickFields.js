/**
 * Extrait uniquement les clés autorisées et définies d'un objet source.
 */
function pickFields(source, allowedKeys) {
  const result = {};
  if (!source || typeof source !== "object") return result;
  for (const key of allowedKeys) {
    if (source[key] !== undefined) {
      result[key] = source[key];
    }
  }
  return result;
}

module.exports = pickFields;
