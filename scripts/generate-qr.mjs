import QRCode from "qrcode";
import { writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const URL = "https://proboduyforlife.vercel.app";

// 1. SVG version (scalable, best for print)
const svg = await QRCode.toString(URL, {
  type: "svg",
  width: 400,
  margin: 2,
  color: { dark: "#c9a84c", light: "#080808" }, // gold on black — PB4L brand
});
writeFileSync(path.join(__dirname, "../public/qr-demo.svg"), svg);

// 2. PNG version (for sharing in chat / email)
await QRCode.toFile(path.join(__dirname, "../public/qr-demo.png"), URL, {
  width: 400,
  margin: 2,
  color: { dark: "#c9a84c", light: "#080808" },
});

console.log(`✅ QR codes generated → public/qr-demo.svg & public/qr-demo.png`);
console.log(`   URL encoded: ${URL}`);
