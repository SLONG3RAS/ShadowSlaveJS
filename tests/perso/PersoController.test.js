const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { PersoController } = require("../../src/perso/PersoController");
const gestionExceptionHandler = require("../../src/common/GestionExceptionHandler");
const AppError = require("../../src/common/AppError");

function createMockRes() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

describe("PersoController & GestionExceptionHandler", () => {
  it("lister() renvoie 200 et la liste des personnages", async () => {
    const mockService = {
      lister: async () => [{ nom: "Jet", aspect: "Faucheuse d'Âmes" }],
    };
    const controller = new PersoController(mockService);
    const res = createMockRes();

    await controller.lister({ query: {} }, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.length, 1);
    assert.equal(res.body[0].nom, "Jet");
  });

  it("creer() renvoie 201 avec le personnage cree", async () => {
    const mockService = {
      creer: async (body) => ({ _id: "123", ...body }),
    };
    const controller = new PersoController(mockService);
    const res = createMockRes();

    await controller.creer(
      { body: { nom: "Nephis", aspect: "Porteur de lumière" } },
      res,
    );

    assert.equal(res.statusCode, 201);
    assert.equal(res.body.nom, "Nephis");
  });

  it("GestionExceptionHandler formate 400, 404 et 409 proprement", () => {
    const res404 = createMockRes();
    gestionExceptionHandler(
      new AppError("Personnage introuvable (404)", 404, "ID inconnu"),
      {},
      res404,
      () => {},
    );
    assert.equal(res404.statusCode, 404);
    assert.equal(res404.body.details, "ID inconnu");

    const res409 = createMockRes();
    gestionExceptionHandler({ code: 11000 }, {}, res409, () => {});
    assert.equal(res409.statusCode, 409);

    const resCast = createMockRes();
    gestionExceptionHandler({ name: "CastError" }, {}, resCast, () => {});
    assert.equal(resCast.statusCode, 400);
  });
});
