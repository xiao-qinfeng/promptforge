import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// SVG content from your favicon.svg
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#fbbf24;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="20" fill="#09090b"/>
  <path d="M30 30 L70 30 L70 70 L30 70 Z" fill="url(#grad)" opacity="0.8"/>
  <path d="M40 40 L60 40 L60 60 L40 60 Z" fill="#09090b"/>
  <circle cx="50" cy="50" r="5" fill="#6366f1"/>
</svg>`;

// Required icon sizes for PWA
const iconSizes = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'icon-192.png' },
  { size: 512, name: 'icon-512.png' },
  // Additional useful sizes
  { size: 48, name: 'icon-48.png' },
  { size: 72, name: 'icon-72.png' },
  { size: 96, name: 'icon-96.png' },
  { size: 128, name: 'icon-128.png' },
  { size: 144, name: 'icon-144.png' },
  { size: 152, name: 'icon-152.png' },
  { size: 384, name: 'icon-384.png' }
];

async function generateIcons() {
  try {
    // Check if sharp is installed
    let sharp;
    try {
      sharp = await import('sharp');
      sharp = sharp.default;
    } catch (error) {
      console.log('Sharp not found. Installing sharp...');
      const { execSync } = await import('child_process');
      execSync('npm install sharp', { stdio: 'inherit' });
      sharp = await import('sharp');
      sharp = sharp.default;
    }

    console.log('🎨 Generating PWA icons from SVG...');

    for (const icon of iconSizes) {
      console.log(`  📏 Creating ${icon.size}x${icon.size} icon: ${icon.name}`);

      // Convert SVG to PNG using sharp
      await sharp(Buffer.from(svgContent))
        .resize(icon.size, icon.size, {
          fit: 'contain',
          background: { r: 9, g: 9, b: 11, alpha: 1 } // #09090b
        })
        .png({
          quality: 100,
          compressionLevel: 9
        })
        .toFile(icon.name);

      console.log(`  ✅ ${icon.name} generated successfully`);
    }

    console.log('\n🎉 All icons generated successfully!');
    console.log('\nGenerated files:');
    iconSizes.forEach(icon => {
      const stats = fs.statSync(icon.name);
      console.log(`  📁 ${icon.name} (${Math.round(stats.size / 1024)}KB)`);
    });

    console.log('\n📝 Next steps:');
    console.log('  1. Check if all icons are created properly');
    console.log('  2. Run your app and check Chrome DevTools > Application > Manifest');
    console.log('  3. Test PWA installation');

  } catch (error) {
    console.error('❌ Error generating icons:', error.message);

    // Fallback: create placeholder icons using pure Node.js
    console.log('\n🔄 Trying fallback method...');
    createFallbackIcons();
  }
}

// Fallback method using pure Node.js (creates simple colored squares)
function createFallbackIcons() {
  console.log('🎨 Creating fallback icons...');

  const iconSizes = [16, 32, 180, 192, 512];

  iconSizes.forEach(size => {
    const filename = size === 180 ? 'apple-touch-icon.png' :
                    size === 192 ? 'icon-192.png' :
                    size === 512 ? 'icon-512.png' :
                    `favicon-${size}x${size}.png`;

    // Create a simple PNG using pure Node.js
    createSimplePNG(filename, size);
  });

  console.log('✅ Fallback icons created!');
}

// Create a simple PNG file (basic implementation)
function createSimplePNG(filename, size) {
  // For now, let's create a placeholder file
  // In a real scenario, you would implement PNG encoding
  const placeholderData = generatePlaceholderPNG(size);
  fs.writeFileSync(filename, placeholderData);
  console.log(`  📄 Created placeholder: ${filename}`);
}

// Generate minimal PNG data (placeholder implementation)
function generatePlaceholderPNG(size) {
  // This is a minimal 1x1 black PNG that we'll indicate should be replaced
  const minimalPNG = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
    0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
    0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
    0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53,
    0xDE, 0x00, 0x00, 0x00, 0x0C, 0x49, 0x44, 0x41,
    0x54, 0x08, 0x99, 0x01, 0x01, 0x00, 0x00, 0x00,
    0xFF, 0xFF, 0x00, 0x00, 0x00, 0x02, 0x00, 0x01,
    0xE2, 0x21, 0xBC, 0x33, 0x00, 0x00, 0x00, 0x00,
    0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
  ]);

  return minimalPNG;
}

// Run the generator
generateIcons().catch(console.error);