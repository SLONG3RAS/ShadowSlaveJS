const AppError = require("./AppError");

/**
 * Gestionnaire global des exceptions (équivalent @RestControllerAdvice).
 * Centralise les réponses 400, 404, 409 et 500.
 */
function gestionExceptionHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    const payload = { erreur: err.message };
    if (err.details) payload.details = err.details;
    return res.status(err.statusCode).json(payload);
  }

  if (err.code === 11000) {
    return res.status(409).json({
      erreur: "Conflit de données (409)",
      details: "Un enregistrement avec cette valeur unique existe déjà en base.",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      erreur: "Données invalides (400)",
      details: err.message,
    });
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

module.exports = gestionExceptionHandler;
