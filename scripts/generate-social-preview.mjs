import fs from "node:fs";
import { execFileSync } from "node:child_process";

const source = "assets/social-preview.svg";
const output = "assets/social-preview.png";
const temporary = output + ".rendered.png";
if (!fs.existsSync(source)) throw new Error("Social preview SVG source is missing.");

execFileSync("rsvg-convert", ["--width", "1200", "--height", "630", "--output", temporary, source], { stdio: "inherit" });
execFileSync("convert", [
  temporary,
  "-strip",
  "-dither", "None",
  "-colors", "32",
  "-define", "png:compression-level=9",
  "-define", "png:compression-filter=5",
  "PNG8:" + output
], { stdio: "inherit" });
fs.rmSync(temporary, { force: true });

const png = fs.readFileSync(output);
const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
if (!png.subarray(0, 8).equals(signature)) throw new Error("Generated social preview is not a valid PNG.");
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1200 || height !== 630) throw new Error("Generated social preview must be 1200x630; got " + width + "x" + height + ".");
if (png.length > 250_000) throw new Error("Generated social preview exceeds the 250 KB size budget.");
console.log("Generated and validated " + output + " (" + width + "x" + height + ", " + png.length + " bytes).");
