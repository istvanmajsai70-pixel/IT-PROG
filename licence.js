const crypto = require("crypto");

function generateLicense(email) {
  return "LIC-" + crypto.randomBytes(6).toString("hex").toUpperCase();
}

module.exports = generateLicense;