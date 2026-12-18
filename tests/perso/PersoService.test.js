const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const AppError = require("../../src/common/AppError");
const { PersoService } = require("../../src/perso/PersoService");
const { RangShadowSlave } = require("../../src/perso/RangShadowSlave");

function makeFakeDoc(overrides = {}) {
  return {
    _id: "507f1f77bcf86cd799439011",
    nom: "Sunless",
    surnoms: ["Sunny"],
    vraiNom: "Perdu de la lumière",
    rangAme: RangShadowSlave.DORMANT,
    aspect: "Esclave de l'ombre",
    rangAspect: RangShadowSlave.DIVIN,
    defaut: "Ne peut pas mentir",
    affiliation: "Cohorte de Nephis",
    description: "",
    createdAt: "2026-12-18T00:00:00.000Z",
    updatedAt: "2026-12-18T00:00:00.000Z",
    __v: 0,
    ...overrides,
  };
}

describe("PersoService", () => {
  it("creer() refuse un perso sans nom ou aspect (400)", async () => {
    const service = new PersoService({});

    await assert.rejects(
      () => service.creer({ nom: "Sunless" }),
      (err) => err instanceof AppError && err.statusCode === 400,
    );
  });

  it("creer() refuse un nom deja existant (409)", async () => {
    const mockRepo = {
      existsByNom: async () => true,
    };
    const service = new PersoService(mockRepo);

    await assert.rejects(
      () => service.creer({ nom: "Sunless", aspect: "Esclave de l'ombre" }),
      (err) => err instanceof AppError && err.statusCode === 409,
    );
  });

  it("creer() filtre les champs interdits et retourne un PersoResponse", async () => {
    let savedPayload = null;
    const mockRepo = {
      existsByNom: async () => false,
      create: async (data) => {
        savedPayload = data;
        return makeFakeDoc(data);
      },
    };
    const service = new PersoService(mockRepo);

    const result = await service.creer({
      nom: "Sunless",
      aspect: "Esclave de l'ombre",
      _id: "hacked-id",
      __v: 99,
    });

    assert.equal(savedPayload._id, undefined);
    assert.equal(result.nom, "Sunless");
    assert.equal(result.__v, undefined);
  });

  it("lister() refuse un filtre rangAspect invalide (400)", async () => {
    const service = new PersoService({});

    await assert.rejects(
      () => service.lister({ rangAspect: "RangInvente" }),
      (err) => err instanceof AppError && err.statusCode === 400,
    );
  });

  it("trouverParId() leve une 404 si le perso est introuvable", async () => {
    const mockRepo = {
      findById: async () => null,
    };
    const service = new PersoService(mockRepo);

    await assert.rejects(
      () => service.trouverParId("507f1f77bcf86cd799439011"),
      (err) => err instanceof AppError && err.statusCode === 404,
    );
  });

  it("modifier() refuse un corps sans champ valide (400)", async () => {
    const service = new PersoService({});

    await assert.rejects(
      () => service.modifier("507f1f77bcf86cd799439011", { inconnu: "abc" }),
      (err) => err instanceof AppError && err.statusCode === 400,
    );
  });

  it("supprimer() leve une 404 si le perso est introuvable", async () => {
    const mockRepo = {
      deleteById: async () => null,
    };
    const service = new PersoService(mockRepo);

    await assert.rejects(
      () => service.supprimer("507f1f77bcf86cd799439011"),
      (err) => err instanceof AppError && err.statusCode === 404,
    );
  });
});
