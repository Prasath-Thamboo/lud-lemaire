/**
 * Génère des versions WebP optimisées des images sources.
 *
 *   Sources : img/            (photos originales, non modifiées)
 *   Sortie  : assets/img/     (<nom>-640.webp, <nom>-1280.webp)
 *
 * Usage : npm run images
 * Pour ajouter une photo : déposez-la dans img/ puis relancez la commande.
 */
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const SRC_DIR = "img";
const OUT_DIR = path.join("assets", "img");
const WIDTHS = [640, 1280];
const QUALITY = 72;

/** "chantier (9).jpg" -> "chantier-09" ; "logo ludo.png" -> "logo-ludo" */
const slugify = (file) =>
  path
    .parse(file)
    .name.toLowerCase()
    .replace(/\((\d+)\)/, (_, n) => n.padStart(2, "0"))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

await mkdir(OUT_DIR, { recursive: true });
const files = (await readdir(SRC_DIR)).filter((f) => /\.(png|jpe?g)$/i.test(f));

for (const file of files) {
  const slug = slugify(file);
  for (const width of WIDTHS) {
    const out = path.join(OUT_DIR, `${slug}-${width}.webp`);
    await sharp(path.join(SRC_DIR, file))
      .rotate() // applique l'orientation EXIF des photos de téléphone
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);
  }
  console.log(`✓ ${file} -> ${slug}-{${WIDTHS.join(",")}}.webp`);
}
