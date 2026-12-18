const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const IGNORED_DIRS = new Set(["node_modules", ".git", "docs"]);

function collectJsFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJsFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      results.push(fullPath);
    }
  }
  return results;
}

// 1. Vérifier la syntaxe de tous les fichiers JS
const jsFiles = collectJsFiles(ROOT);
for (const file of jsFiles) {
  execFileSync(process.execPath, ["-c", file], { stdio: "inherit" });
}
console.log(`OK : ${jsFiles.length} fichier(s) JS valide(s).`);

// 2. Vérifier la validité de swagger.json
const swaggerPath = path.join(ROOT, "swagger.json");
const swagger = JSON.parse(fs.readFileSync(swaggerPath, "utf8"));
if (!swagger.openapi || !swagger.info || !swagger.paths) {
  throw new Error(
    "swagger.json invalide : champs openapi, info ou paths manquants.",
  );
}
console.log("OK : swagger.json valide.");

// 3. Vérifier que l'application et le package src/perso se chargent sans erreur
require(path.join(ROOT, "server.js"));
require(path.join(ROOT, "src", "perso", "RangShadowSlave.js"));
require(path.join(ROOT, "src", "perso", "Perso.js"));
require(path.join(ROOT, "src", "perso", "PersoRepository.js"));
require(path.join(ROOT, "src", "perso", "CreerPersoRequest.js"));
require(path.join(ROOT, "src", "perso", "ModifierPersoRequest.js"));
require(path.join(ROOT, "src", "perso", "PersoResponse.js"));
require(path.join(ROOT, "src", "perso", "PersoService.js"));
require(path.join(ROOT, "src", "perso", "PersoController.js"));
require(path.join(ROOT, "src", "perso", "persoRoutes.js"));
console.log("OK : architecture MCD par features chargée avec succès.");
