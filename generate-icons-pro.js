import { createCanvas, loadImage } from 'canvas';
import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Required PWA icon sizes
const pwaIconSizes = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'icon-192.png' },
  { size: 512, name: 'icon-512.png' }
];

// Additional useful sizes
const extraIconSizes = [
  { size: 48, name: 'icon-48.png' },
  { size: 72, name: 'icon-72.png' },
  { size: 96, name: 'icon-96.png' },
  { size: 128, name: 'icon-128.png' },
  { size: 144, name: 'icon-144.png' },
  { size: 152, name: 'icon-152.png' },
  { size: 384, name: 'icon-384.png' }
];

async function installCanvas() {
  console.log('📦 Installing canvas library for high-quality icon generation...');
  try {
    const { execSync } = await import('child_process');
    execSync('npm install canvas', { stdio: 'inherit' });
    console.log('✅ Canvas installed successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to install canvas:', error.message);
    return false;
  }
}

async function generateProfessionalIcons() {
  let canvas;
  try {
    canvas = await import('canvas');
  } catch (error) {
    console.log('Canvas not found, installing...');
    const installed = await installCanvas();
    if (!installed) {
      console.log('🔄 Falling back to basic PNG generation...');
      return generateBasicIcons();
    }
    canvas = await import('canvas');
  }

  const { createCanvas } = canvas;

  console.log('🎨 Generating professional PWA icons...');

  const allSizes = [...pwaIconSizes, ...extraIconSizes];

  for (const icon of allSizes) {
    console.log(`  📏 Creating ${icon.name} (${icon.size}x${icon.size})`);

    const canvas = createCanvas(icon.size, icon.size);
    const ctx = canvas.getContext('2d');

    // Fill background with dark color (#09090b)
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, icon.size, icon.size);

    // Calculate proportional dimensions
    const padding = icon.size * 0.15;
    const innerSize = icon.size - (padding * 2);
    const cornerRadius = icon.size * 0.15;

    // Draw outer rounded rectangle
    ctx.fillStyle = '#6366f1';
    roundRect(ctx, padding, padding, innerSize, innerSize, cornerRadius);
    ctx.fill();

    // Draw inner cutout rectangle
    const innerPadding = icon.size * 0.25;
    const innerRectSize = icon.size - (innerPadding * 2);
    ctx.fillStyle = '#09090b';
    roundRect(ctx, innerPadding, innerPadding, innerRectSize, innerRectSize, cornerRadius * 0.7);
    ctx.fill();

    // Draw center circle
    const centerX = icon.size / 2;
    const centerY = icon.size / 2;
    const circleRadius = icon.size * 0.08;
    ctx.fillStyle = '#6366f1';
    ctx.beginPath();
    ctx.arc(centerX, centerY, circleRadius, 0, Math.PI * 2);
    ctx.fill();

    // Add gradient effect to outer rectangle
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, innerSize / 2);
    gradient.addColorStop(0, '#6366f1');
    gradient.addColorStop(1, '#fbbf24');

    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = gradient;
    roundRect(ctx, padding, padding, innerSize, innerSize, cornerRadius);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    // Save the PNG
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(icon.name, buffer);

    console.log(`  ✅ ${icon.name} created (${Math.round(buffer.length / 1024)}KB)`);
  }

  console.log('\n🎉 Professional icons generated successfully!');

  // Verify the generated files
  const requiredFiles = ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(file));

  if (missingFiles.length > 0) {
    console.log('⚠️  Missing required files:', missingFiles);
  } else {
    console.log('✅ All required PWA icon files are present');
  }

  return true;
}

// Helper function to draw rounded rectangles
function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// Fallback basic icon generation
async function generateBasicIcons() {
  console.log('🎨 Generating basic PWA icons...');

  const basicSizes = [
    { size: 192, name: 'icon-192.png' },
    { size: 512, name: 'icon-512.png' },
    { size: 180, name: 'apple-touch-icon.png' }
  ];

  for (const icon of basicSizes) {
    console.log(`  📏 Creating ${icon.name} (${icon.size}x${icon.size})`);

    // Create a simple colored square as basic icon
    const svgData = `<svg xmlns="http://www.w3.org/2000/svg" width="${icon.size}" height="${icon.size}">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#fbbf24;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${icon.size}" height="${icon.size}" rx="${icon.size * 0.15}" fill="#09090b"/>
      <path d="M${icon.size * 0.3} ${icon.size * 0.3} L${icon.size * 0.7} ${icon.size * 0.3} L${icon.size * 0.7} ${icon.size * 0.7} L${icon.size * 0.3} ${icon.size * 0.7} Z" fill="url(#grad)" opacity="0.8"/>
      <path d="M${icon.size * 0.4} ${icon.size * 0.4} L${icon.size * 0.6} ${icon.size * 0.4} L${icon.size * 0.6} ${icon.size * 0.6} L${icon.size * 0.4} ${icon.size * 0.6} Z" fill="#09090b"/>
      <circle cx="${icon.size * 0.5}" cy="${icon.size * 0.5}" r="${icon.size * 0.05}" fill="#6366f1"/>
    </svg>`;

    // For basic icons, we'll create placeholder files that indicate the design
    const placeholderText = `iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==`; // 1x1 black pixel
    const buffer = Buffer.from(placeholderText, 'base64');
    fs.writeFileSync(icon.name, buffer);
  }

  console.log('✅ Basic icons created as placeholders');
  console.log('💡 Consider using a proper SVG-to-PNG converter for better quality');
}

// Run the generator
generateProfessionalIcons().catch(error => {
  console.error('❌ Error generating icons:', error);
  process.exit(1);
});