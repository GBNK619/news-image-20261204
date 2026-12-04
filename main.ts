import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

function fail(message: string): never {
  console.error("entry.png validation failed: " + message);
  process.exit(1);
}

const data = readFileSync(source);

if (data.length < 33) {
  fail("file too short to contain a PNG signature and IHDR chunk");
}
if (!data.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("bad PNG signature bytes");
}
if (data.toString("ascii", 12, 16) !== "IHDR") {
  fail("first chunk is not IHDR");
}
if (data.length > MAX_BYTES) {
  fail("size " + data.length + " bytes exceeds the " + MAX_BYTES + " byte limit");
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail("dimensions " + width + "x" + height + ", expected 1024x1024");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const copied = readFileSync(target);
if (!copied.equals(data)) {
  fail("copied bytes differ from the source file");
}

console.log(
  "entry.png OK: 1024x1024, " + data.length + " bytes, copied to " + target,
);
