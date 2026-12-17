import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = "/Users/hm/Documents/GitHub/jm-display";
const RAW_PRODUCTS = path.join(ROOT, "_raw_assets/products");
const RAW_CERTS = path.join(ROOT, "_raw_assets/certifications");
const AI_DIR = "/Users/hm/.gemini/antigravity/brain/1264dd6b-b9a8-4f34-a454-26fa08371ac7";

const OUT_PRODUCTS = path.join(ROOT, "public/media/products");
const OUT_FACTORY = path.join(ROOT, "public/media/factory");
const OUT_CERTS = path.join(ROOT, "public/media/certifications");

for (const d of [OUT_PRODUCTS, OUT_FACTORY, OUT_CERTS]) {
  fs.mkdirSync(d, { recursive: true });
}

const PRODUCT_MAP = [
  ["1.png", "emerald-acrylic-cosmetic-display-stand"],
  ["2.png", "crimson-mirror-lipstick-display-stand"],
  ["20260804035452-d3f00662-2814171b.jpg.jpg", "multi-tier-white-acrylic-cosmetic-counter-display"],
  ["20260804035454-8330e3c0-016c4a6f.jpg.jpg", "4-tier-skincare-acrylic-counter-riser"],
  ["3.png", "champagne-gold-skincare-acrylic-display"],
  ["4.png", "single-sku-clear-acrylic-cosmetic-podium"],
  ["5.png", "illuminated-mirror-fragrance-acrylic-display"],
  ["6.png", "black-gold-led-perfume-acrylic-stand"],
  ["化妆品展架.jpg", "luxury-boutique-perfume-acrylic-showcase"],
  ["img-mx5i3f5g-35db8653.png", "bio-cell-tiered-skincare-acrylic-stand"],
  ["img-mx5i46im-f6e4703b.png", "arch-back-serum-acrylic-counter-display"],
  ["img-mwacgzbm-9a1d1f35.png", "purevibe-4-tier-pvc-countertop-display-rack"],
  ["img-mwcwkawn-7e08878f.png", "aqua-glow-4-tier-floor-pvc-display-stand"],
  ["img-mwcy0ytk-65b3be33.png", "petcare-5-tier-floor-standing-pvc-rack"],
  ["img-mwcy37tp-c165f75a.png", "supermarket-snack-floor-pvc-pop-display"],
  ["img-mwda37ch-006c6edc.png", "petcare-pvc-retail-display-cutout"],
  ["img-mwda3qc6-0274898e.png", "better-life-floor-pvc-display-stand"],
  ["img-mwt0fwd3-25c2a57f.png", "multi-brand-tall-pvc-pop-display-lineup"],
  ["主图1.png", "checkout-counter-pvc-acrylic-display-box"],
  ["主图5.png", "blue-countertop-pvc-retail-display-box"],
  ["亚克力产品设计 (1).png", "red-4-tier-stepped-collectible-display-stand"],
  ["定制主图.png", "custom-pvc-acrylic-display-collection-a"],
  ["定制主图2.png", "custom-pvc-acrylic-countertop-tray-collection"],
  ["定制主图3.png", "tiered-pvc-counter-display-assortment"],
  ["未标题-2.png", "beverage-snack-floor-pvc-display-racks"],
  ["未标题-3-1.png", "4-slot-acrylic-pvc-counter-organizer"],
  ["未标题-3-2.png", "3-tier-white-pvc-pharmacy-counter-stand"],
  ["未标题-3-3.png", "blue-stepped-pvc-sunscreen-counter-rack"],
  ["未标题-3-4.png", "green-die-cut-bottle-holder-pvc-tray"],
  ["未标题-3-5.png", "white-pocket-acrylic-pvc-counter-display"],
  ["未标题-4-1.png", "4-shelf-peg-ready-pvc-floor-display"],
  ["未标题-4-2.png", "nfc-beverage-tall-pvc-floor-stand"],
  ["未标题-4-3.png", "spicy-snack-5-tier-pvc-floor-rack"],
  ["合1.jpg", "acrylic-cosmetic-display-showcase-grid"],
];

const FACTORY_MAP = [
  ["cleaned_factory_flatbed_machine_v2_1797478246393.jpg", "cnc-flatbed-cutting-center"],
  ["factory_uv_printers_cleaned_1797478174595.jpg", "wide-format-uv-flatbed-printers"],
  ["factory_laser_clean_v2_1797478212552.jpg", "co2-laser-cutting-line"],
  ["laser_cutting_workshop_cleaned_1797478172182.jpg", "multi-unit-laser-engraving-bay"],
  ["factory_conveyor_cleaned_1797478180606.jpg", "screen-printing-ir-drying-tunnel"],
  ["factory_assembly_organized_1797478185451.jpg", "assembly-and-1200lux-qc-floor"],
  ["factory_acrylic_pvc_racks_polished_1797478304374.jpg", "virgin-acrylic-pvc-sheet-warehouse"],
  ["factory_uv_printer_clean_1797478311054.jpg", "precision-uv-printing-station"],
];

const CERT_MAP = [
  ["certification-jimri-2-opt.jpg", "zhaoqing-jimei-software-copyright-cutting"],
  ["certification-jimri-3-opt.jpg", "zhaoqing-jimei-software-copyright-layout"],
  ["SGS-jimei-opt.jpg", "sgs-rohs-acrylic-material-report"],
];

function createWatermarkSvg(width, height, subtle = true) {
  const fontSize = Math.max(20, Math.round(Math.min(width, height) * 0.042));
  const cornerFont = Math.max(18, Math.round(Math.min(width, height) * 0.032));
  const opTile = subtle ? 0.085 : 0.12;
  const opBadge = subtle ? 0.28 : 0.34;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <pattern id="jm-grid" width="${fontSize * 5.2}" height="${fontSize * 4.2}" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
        <text x="16" y="${fontSize * 1.4}" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="3" fill="#0F172A" fill-opacity="${opTile}">JM</text>
        <text x="18" y="${fontSize * 1.4}" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="3" fill="#FFFFFF" fill-opacity="${opTile * 0.9}">JM</text>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#jm-grid)" />
    <g transform="translate(${width - cornerFont * 3.8}, ${height - cornerFont * 1.9})">
      <rect x="0" y="0" width="${cornerFont * 3.2}" height="${cornerFont * 1.35}" rx="8" fill="#0F172A" fill-opacity="${opBadge}" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1"/>
      <text x="${cornerFont * 1.6}" y="${cornerFont * 0.92}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="${cornerFont * 0.72}" letter-spacing="2.5" fill="#FFFFFF" fill-opacity="0.88">JM</text>
    </g>
  </svg>`);
}

async function processImage(srcPath, outDir, slug, maxWidth = 1400, isCert = false) {
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source image: ${srcPath}`);
  }
  const base = sharp(srcPath)
    .rotate()
    .flatten({ background: { r: 255, g: 255, b: 255 } });

  const meta = await base.metadata();
  const targetW = Math.min(meta.width || maxWidth, maxWidth);
  const resized = base
    .resize({ width: targetW, withoutEnlargement: true })
    .modulate({ brightness: isCert ? 1.01 : 1.03, saturation: isCert ? 1.0 : 1.06 })
    .sharpen({ sigma: 0.7 });

  const { data: buf, info } = await resized.toBuffer({ resolveWithObject: true });
  const wm = createWatermarkSvg(info.width, info.height, !isCert);

  const watermarked = sharp(buf).composite([{ input: wm, blend: "over" }]);

  await watermarked
    .clone()
    .avif({ quality: isCert ? 62 : 58, effort: 4 })
    .toFile(path.join(outDir, `${slug}.avif`));

  await watermarked
    .clone()
    .webp({ quality: isCert ? 84 : 80 })
    .toFile(path.join(outDir, `${slug}.webp`));

  return { slug, width: info.width, height: info.height };
}

async function run() {
  const manifest = { products: [], factory: [], certifications: [] };
  console.log("Processing products...");
  for (const [srcName, slug] of PRODUCT_MAP) {
    const info = await processImage(path.join(RAW_PRODUCTS, srcName), OUT_PRODUCTS, slug, 1280, false);
    manifest.products.push(info);
  }
  console.log("Processing factory...");
  for (const [srcName, slug] of FACTORY_MAP) {
    const info = await processImage(path.join(AI_DIR, srcName), OUT_FACTORY, slug, 1600, false);
    manifest.factory.push(info);
  }
  console.log("Processing certifications...");
  for (const [srcName, slug] of CERT_MAP) {
    const info = await processImage(path.join(RAW_CERTS, srcName), OUT_CERTS, slug, 1200, true);
    manifest.certifications.push(info);
  }
  fs.writeFileSync(path.join(ROOT, "src/data/media-manifest.json"), JSON.stringify(manifest, null, 2));
  console.log("Done! Processed:", {
    products: manifest.products.length,
    factory: manifest.factory.length,
    certifications: manifest.certifications.length,
  });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
