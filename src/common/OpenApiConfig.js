const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require(path.resolve(__dirname, "../../swagger.json"));

/**
 * Enregistre Swagger UI sur /swagger-ui (équivalent OpenApiConfig.java).
 */
function setupOpenApi(app) {
  app.use("/swagger-ui", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

module.exports = setupOpenApi;
