/**
 * Image Optimization Pipeline for PhotographyWorlds
 * ---------------------------------------------------
 * Converts all gallery images to optimized WebP/AVIF with responsive sizes
 * and generates tiny base64 blur placeholders (LQIP).
 *
 * Usage:  node scripts/optimize-images.mjs
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const OUTPUT_DIR = path.join(ROOT, 'public', 'optimized');
const MANIFEST_PATH = path.join(OUTPUT_DIR, 'image-manifest.json');

// Responsive breakpoints (widths in px)
const RESPONSIVE_WIDTHS = [400, 800, 1200, 1600];

// Quality settings — optimized web performance
const WEBP_QUALITY = 80;
const AVIF_QUALITY = 70;
const JPEG_QUALITY = 80;
const BLUR_PLACEHOLDER_WIDTH = 20;

// Gallery source directories (relative to src/)
const GALLERY_DIRS = [
  'frontpage',
  'pooja & virendra',
  'manisha & Sushant Rishikesh Prewedding',
  'Praful & Namrata',
  'Ayan & Muskan propasal',
  'Manas & Shreya',
  'somit & manila',
  'logo',
];

// Image extensions to process
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.JPEG', '.PNG'];

/**
 * Sanitize directory/file names for URL-safe output paths
 */
function sanitize(name) {
  return name
    .toLowerCase()
    .replace(/[&]/g, '-and-')
    .replace(/[^a-z0-9.\-_]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Get image metadata (width, height) using sharp
 */
async function getImageMeta(filePath) {
  const meta = await sharp(filePath).metadata();
  return { width: meta.width, height: meta.height };
}

/**
 * Generate a tiny base64-encoded blur placeholder
 */
async function generateBlurPlaceholder(filePath) {
  const buffer = await sharp(filePath)
    .resize(BLUR_PLACEHOLDER_WIDTH)
    .webp({ quality: 20 })
    .toBuffer();
  return `data:image/webp;base64,${buffer.toString('base64')}`;
}

/**
 * Process a single image: generate responsive WebP, AVIF, and JPEG variants
 */
async function processImage(srcPath, gallerySlug, filename) {
  const baseName = sanitize(path.parse(filename).name);
  const outputGalleryDir = path.join(OUTPUT_DIR, gallerySlug);

  if (!fs.existsSync(outputGalleryDir)) {
    fs.mkdirSync(outputGalleryDir, { recursive: true });
  }

  const meta = await getImageMeta(srcPath);
  const originalWidth = meta.width || 1600;
  const originalHeight = meta.height || 1200;
  const aspectRatio = originalWidth / originalHeight;

  // Determine which widths to generate (don't upscale, cap at max width of 2000)
  const MAX_WIDTH = 2000;
  const widthsToGenerate = RESPONSIVE_WIDTHS.filter(w => w <= originalWidth && w <= MAX_WIDTH);

  // Add the final capped width if not already in the array
  const finalWidth = Math.min(originalWidth, MAX_WIDTH);
  if (!widthsToGenerate.includes(finalWidth)) {
    widthsToGenerate.push(finalWidth);
  }

  widthsToGenerate.sort((a, b) => a - b);

  const variants = {
    webp: {},
    avif: {},
    jpeg: {},
  };

  // Generate variants for each width
  for (const width of widthsToGenerate) {
    const suffix = width === originalWidth ? 'full' : `${width}w`;
    const sharpInstance = sharp(srcPath).resize(width, null, {
      withoutEnlargement: true,
      fit: 'inside',
    });

    // WebP
    const webpName = `${baseName}-${suffix}.webp`;
    const webpPath = path.join(outputGalleryDir, webpName);
    if (!fs.existsSync(webpPath)) {
      await sharpInstance.clone().webp({ quality: WEBP_QUALITY, effort: 4 }).toFile(webpPath);
    }
    variants.webp[width] = `/${path.relative(path.join(ROOT, 'public'), webpPath).replace(/\\/g, '/')}`;

    // AVIF
    const avifName = `${baseName}-${suffix}.avif`;
    const avifPath = path.join(outputGalleryDir, avifName);
    if (!fs.existsSync(avifPath)) {
      await sharpInstance.clone().avif({ quality: AVIF_QUALITY, effort: 4 }).toFile(avifPath);
    }
    variants.avif[width] = `/${path.relative(path.join(ROOT, 'public'), avifPath).replace(/\\/g, '/')}`;

    // JPEG fallback
    const jpegName = `${baseName}-${suffix}.jpg`;
    const jpegPath = path.join(outputGalleryDir, jpegName);
    if (!fs.existsSync(jpegPath)) {
      await sharpInstance.clone().jpeg({ quality: JPEG_QUALITY, progressive: true }).toFile(jpegPath);
    }
    variants.jpeg[width] = `/${path.relative(path.join(ROOT, 'public'), jpegPath).replace(/\\/g, '/')}`;
  }

  // Generate blur placeholder
  const blurDataUrl = await generateBlurPlaceholder(srcPath);

  return {
    originalWidth,
    originalHeight,
    aspectRatio: Math.round(aspectRatio * 1000) / 1000,
    widths: widthsToGenerate,
    variants,
    blurDataUrl,
  };
}

/**
 * Main entry point
 */
async function main() {
  console.log('🖼️  PhotographyWorlds Image Optimization Pipeline');
  console.log('=' .repeat(60));

  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Load existing manifest if it exists (for incremental builds)
  let manifest = {};
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
      console.log(`📂 Loaded existing manifest with ${Object.keys(manifest).length} entries`);
    } catch {
      manifest = {};
    }
  }

  let processedCount = 0;
  let skippedCount = 0;
  let totalCount = 0;

  for (const galleryDir of GALLERY_DIRS) {
    const srcGalleryPath = path.join(SRC_DIR, galleryDir);
    if (!fs.existsSync(srcGalleryPath)) {
      console.warn(`⚠️  Gallery directory not found: ${galleryDir}`);
      continue;
    }

    const gallerySlug = sanitize(galleryDir);
    const files = fs.readdirSync(srcGalleryPath);
    const imageFiles = files.filter(f =>
      IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase() === '.jpeg' ? '.jpeg' : path.extname(f).toLowerCase())
    );

    console.log(`\n📁 Processing: ${galleryDir} (${imageFiles.length} images)`);

    for (const file of imageFiles) {
      totalCount++;
      const srcFilePath = path.join(srcGalleryPath, file);
      
      // Build a stable key for the manifest
      // This key maps the original import path to the optimized output
      const manifestKey = `${galleryDir}/${file}`;

      // Skip if already processed (incremental build)
      if (manifest[manifestKey] && manifest[manifestKey].variants) {
        skippedCount++;
        // Print progress for cached item
        console.log(`  ⏭️  ${file} (cached)`);
        continue;
      }

      try {
        console.log(`  ⚙️  Optimizing: ${file}...`);
        const result = await processImage(srcFilePath, gallerySlug, file);
        manifest[manifestKey] = result;
        
        // Write manifest incrementally so dev server can display loaded images immediately
        fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf-8');
        
        processedCount++;
      } catch (err) {
        console.error(`  ❌ Error processing ${file}:`, err.message);
      }
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log(`✅ Done! Processed: ${processedCount} | Skipped: ${skippedCount} | Total: ${totalCount}`);
  console.log(`📄 Manifest written to: ${MANIFEST_PATH}`);

  // Print size comparison
  let totalOriginalSize = 0;
  let totalOptimizedSize = 0;

  for (const [key, data] of Object.entries(manifest)) {
    // Get original file size
    const originalPath = path.join(SRC_DIR, key);
    if (fs.existsSync(originalPath)) {
      totalOriginalSize += fs.statSync(originalPath).size;
    }

    // Get largest WebP size as representative optimized size
    if (data.variants && data.variants.webp) {
      const webpPaths = Object.values(data.variants.webp);
      const largestWebp = webpPaths[webpPaths.length - 1]; // last one is largest
      const fullPath = path.join(ROOT, 'public', largestWebp.slice(1));
      if (fs.existsSync(fullPath)) {
        totalOptimizedSize += fs.statSync(fullPath).size;
      }
    }
  }

  const savedMB = ((totalOriginalSize - totalOptimizedSize) / (1024 * 1024)).toFixed(1);
  const savingsPercent = totalOriginalSize > 0
    ? ((1 - totalOptimizedSize / totalOriginalSize) * 100).toFixed(1)
    : 0;

  console.log(`\n📊 Size Comparison (full-res WebP vs originals):`);
  console.log(`   Original: ${(totalOriginalSize / (1024 * 1024)).toFixed(1)} MB`);
  console.log(`   Optimized: ${(totalOptimizedSize / (1024 * 1024)).toFixed(1)} MB`);
  console.log(`   Saved: ${savedMB} MB (${savingsPercent}% reduction)`);
}

main().catch(console.error);
