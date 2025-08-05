const fs = require("fs");

const raw = fs.readFileSync("data.md", "utf8");

const lines = raw.split(/\r?\n/);
console.log("Lignes lues :", lines); // ← ← ← AJOUT ICI

const oddsArray = lines
  .map(line => line.trim())
  .filter(line => line !== "")
  .map(line => {
    const cleaned = line.replace(",", "."); // ← pour remplacer virgule par point
    return parseFloat(cleaned);
  });

console.log("Résultat :", oddsArray);

// Vérification : y a-t-il des NaN ?
if (oddsArray.some(isNaN)) {
  console.warn("⚠️ Certaines valeurs ne sont pas des nombres !");
}

const formatted = `[${oddsArray.join(", ")}]`;
fs.writeFileSync("odds_formatted.md", formatted);
