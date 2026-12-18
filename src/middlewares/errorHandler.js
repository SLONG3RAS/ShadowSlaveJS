const AppError = require("../utils/AppError");

/**
 * Middleware global de gestion des erreurs Express.
 * Uniformise les réponses 400, 404, 409 et 500 sur toute l'API.
 */
function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    const body = { erreur: err.message };
    if (err.details) body.details = err.details;
    return res.status(err.statusCode).json(body);
  }

  if (err.code === 11000) {
    return res.status(409).json({
      erreur: "Conflit de données (409)",
      details: "Un enregistrement avec cette valeur unique existe déjà en base.",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ erreur: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      erreur: "Identifiant invalide (400)",
      details: "Le format de l'_id MongoDB fourni est invalide.",
    });
  }

  return res.status(500).json({
    erreur: "Erreur serveur interne.",
  });
}

module.exports = errorHandler;
