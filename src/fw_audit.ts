import fs from "node:fs";
import path from "node:path";

const flashDir = process.argv[2] ?? "dev_flash";
if (!fs.existsSync(flashDir)) {
  console.error(`Firmware directory not found: ${path.resolve(flashDir)}`);
  process.exit(1);
}

const entries = fs.readdirSync(flashDir);
console.log(`dev_flash entries (${entries.length}): ${entries.slice(0, 8).join(", ")}`);
