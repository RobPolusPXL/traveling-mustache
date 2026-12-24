// Leest breedte en hoogte uit de eerste bytes van een WebP-bestand. Gewone JavaScript, want scripts/fotomaten.mjs
// gebruikt dit ook buiten Astro.
/** @param {Buffer} b @returns {[breedte: number, hoogte: number] | null} */
export function webpMaat(b) {
  if (b.length < 30 || b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const soort = b.toString("ascii", 12, 16);
  if (soort === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (soort === "VP8L") { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
  if (soort === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  return null;
}
