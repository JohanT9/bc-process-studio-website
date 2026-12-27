// Finns en funktion i Edge-butiken än? Används av build-guides.js och build-products.js.
// newerThan([5, 0, 4]) är sant när butikens version (storeVersion i news-gate.json) är nyare än 5.0.4.
const store = String(require("../../news-gate.json").storeVersion || "0.0.0").split(".").map(Number);
const newerThan = version => (store.map((v, k) => v - version[k]).find(v => v) || 0) > 0;

module.exports = {
  // Märks "Nästa version": det som kom efter 5.0.4 (5.1.0).
  next: newerThan([5, 0, 4]),
  // Märks "Kommande version": utbildning, roller och annat som kom efter att 5.1.0 var förberedd.
  // Kommer något av det ändå med i 5.1.0: ändra till [5, 0, 4].
  coming: newerThan([5, 1, 0])
};
