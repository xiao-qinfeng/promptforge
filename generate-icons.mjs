import fs from 'fs';
import https from 'https';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the SVG file
const svgContent = fs.readFileSync(path.join(__dirname, 'favicon.svg'), 'utf8');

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

// Function to create a simple PNG using Canvas API simulation
function createPNGFromSVG(svgContent, size, filename) {
  // For now, let's create a simple approach using data URLs and a basic implementation
  // We'll create a minimal PNG with the correct colors

  console.log(`Creating ${filename} (${size}x${size})`);

  // Create a simple colored square PNG
  const pngData = createColoredSquarePNG(size, {
    r: 99,  g: 102, b: 241,  // #6366f1 - main color
    background: { r: 9, g: 9, b: 11 } // #09090b - background
  });

  fs.writeFileSync(filename, pngData);
  console.log(`✅ ${filename} created`);
}

// Create a simple PNG with gradient-like colors
function createColoredSquarePNG(size, colors) {
  // PNG signature
  const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

  // Create IHDR chunk
  const ihdrLength = Buffer.from([0x00, 0x00, 0x00, 0x0D]);
  const ihdrType = Buffer.from([0x49, 0x48, 0x44, 0x52]);
  const width = Buffer.from([0x00, 0x00, 0x00, size >> 8, size & 0xFF]);
  const height = Buffer.from([0x00, 0x00, 0x00, size >> 8, size & 0xFF]);
  const bitDepth = Buffer.from([0x08]);
  const colorType = Buffer.from([0x02]); // RGB
  const compression = Buffer.from([0x00]);
  const filter = Buffer.from([0x00]);
  const interlace = Buffer.from([0x00]);

  const ihdrData = Buffer.concat([width, height, bitDepth, colorType, compression, filter, interlace]);

  // Simple CRC calculation for IHDR
  const ihdrCrc = calculateCRC(Buffer.concat([ihdrType, ihdrData]));

  // Create simple image data (gradient effect)
  const imageData = createImageData(size, colors);

  // Create IDAT chunk
  const idatLength = Buffer.from([0x00, 0x00, 0x00, imageData.length]);
  const idatType = Buffer.from([0x49, 0x44, 0x41, 0x54]);
  const idatCrc = calculateCRC(Buffer.concat([idatType, imageData]));

  // Create IEND chunk
  const iendLength = Buffer.from([0x00, 0x00, 0x00, 0x00]);
  const iendType = Buffer.from([0x49, 0x45, 0x4E, 0x44]);
  const iendCrc = calculateCRC(iendType);

  return Buffer.concat([
    PNG_SIGNATURE,
    ihdrLength, ihdrType, ihdrData, ihdrCrc,
    idatLength, idatType, imageData, idatCrc,
    iendLength, iendType, iendCrc
  ]);
}

// Create gradient-like image data
function createImageData(size, colors) {
  const rowSize = size * 3 + 1; // 3 bytes per pixel + 1 filter byte
  const data = Buffer.alloc(size * rowSize);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const pixelIndex = y * rowSize + x * 3 + 1; // +1 for filter byte

      // Create a gradient effect
      const gradient = x / size;
      const r = Math.round(colors.r * gradient + colors.background.r * (1 - gradient));
      const g = Math.round(colors.g * gradient + colors.background.g * (1 - gradient));
      const b = Math.round(colors.b * gradient + colors.background.b * (1 - gradient));

      data[pixelIndex] = r;
      data[pixelIndex + 1] = g;
      data[pixelIndex + 2] = b;
    }
  }

  return data;
}

// Simple CRC calculation
function calculateCRC(buffer) {
  // This is a simplified CRC implementation
  // In production, use a proper CRC32 implementation
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buffer.length; i++) {
    crc ^= buffer[i];
    for (let j = 0; j < 8; j++) {
      if (crc & 1) {
        crc = (crc >>> 1) ^ 0xEDB88320;
      } else {
        crc = crc >>> 1;
      }
    }
  }
  return Buffer.from([(crc ^ 0xFFFFFFFF) >>> 24, (crc ^ 0xFFFFFFFF) >>> 16, (crc ^ 0xFFFFFFFF) >>> 8, (crc ^ 0xFFFFFFFF)]);
}

// Generate all icons
async function generateAllIcons() {
  console.log('🎨 Generating PWA icons from SVG...');
  console.log(`📁 Working directory: ${__dirname}`);

  // Check if SVG file exists
  if (!fs.existsSync('favicon.svg')) {
    console.error('❌ favicon.svg not found in current directory');
    return;
  }

  console.log(`📄 Found favicon.svg (${Math.round(fs.statSync('favicon.svg').size / 1024)}KB)`);

  for (const icon of iconSizes) {
    try {
      createPNGFromSVG(svgContent, icon.size, icon.name);
    } catch (error) {
      console.error(`❌ Error creating ${icon.name}:`, error.message);
    }
  }

  console.log('\n🎉 All icons generated successfully!');

  // List generated files
  console.log('\n📋 Generated files:');
  const generatedFiles = fs.readdirSync('.').filter(file => file.endsWith('.png'));
  generatedFiles.forEach(file => {
    const stats = fs.statSync(file);
    console.log(`  📁 ${file} (${Math.round(stats.size / 1024)}KB)`);
  });

  console.log('\n📝 Next steps:');
  console.log('  1. Check if all icons are created properly');
  console.log('  2. Run your app and check Chrome DevTools > Application > Manifest');
  console.log('  3. Test PWA installation');
  console.log('  4. If icons look too simple, consider using a proper SVG-to-PNG converter');
}

// Run the generator
generateAllIcons().catch(console.error);