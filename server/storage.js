const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "data", "rentals.json");

function loadRentals() {
  if (!fs.existsSync(file)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

function saveRentals(rentals) {
  fs.writeFileSync(file, JSON.stringify(rentals, null, 2));
}

module.exports = { loadRentals, saveRentals };