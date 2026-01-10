import crypto from "crypto";

function generateLicense(customerEmail) {
  return "PRO-" + crypto
    .createHash("sha256")
    .update(customerEmail + Date.now())
    .digest("hex")
    .slice(0, 24)
    .toUpperCase();
}

// Fizetés után generáld és add hozzá a szerverhez
// pl. activeLicenses.add("PRO-XXXX-XXXX-XXXX");