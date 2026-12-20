import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/icons');

/**
 * Original cartoon Christmas Gift Box + Prize Wheel SVG emblem.
 * Thick dark evergreen/espresso ink outlines (#1E2D24) and rich festive palette:
 * Cranberry Red (#D63447), Pine Green (#1F6F4A), Butter Gold (#F7C948), Peppermint Cream (#FDF6E7).
 */
function buildIconSvg({ maskable = false } = {}) {
  const scale = maskable ? 0.72 : 0.9;
  const offset = (512 * (1 - scale)) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <clipPath id="wheelClip">
      <circle cx="256" cy="264" r="196" />
    </clipPath>
  </defs>

  <!-- Background -->
  ${
    maskable
      ? `<rect width="512" height="512" fill="#C82838" />
         <circle cx="256" cy="256" r="240" fill="#D63447" />`
      : `<rect width="512" height="512" rx="112" fill="#FDF6E7" />
         <rect x="14" y="14" width="484" height="484" rx="100" fill="#FDF6E7" stroke="#1E2D24" stroke-width="18" />`
  }

  <g transform="translate(${offset}, ${offset}) scale(${scale})">
    <!-- Hard offset drop shadow for wheel -->
    <circle cx="266" cy="274" r="198" fill="#1E2D24" />

    <!-- Prize Wheel Outer Ring -->
    <circle cx="256" cy="264" r="196" fill="#FDF6E7" stroke="#1E2D24" stroke-width="16" />

    <!-- Alternating Festive Wedges -->
    <g clip-path="url(#wheelClip)">
      <path d="M256,264 L256,64 A200,200 0 0,1 397,123 Z" fill="#D63447" />
      <path d="M256,264 L397,123 A200,200 0 0,1 456,264 Z" fill="#FDF6E7" />
      <path d="M256,264 L456,264 A200,200 0 0,1 397,405 Z" fill="#1F6F4A" />
      <path d="M256,264 L397,405 A200,200 0 0,1 256,464 Z" fill="#F7C948" />
      <path d="M256,264 L256,464 A200,200 0 0,1 115,405 Z" fill="#D63447" />
      <path d="M256,264 L115,405 A200,200 0 0,1 56,264 Z" fill="#FDF6E7" />
      <path d="M256,264 L56,264 A200,200 0 0,1 115,123 Z" fill="#1F6F4A" />
      <path d="M256,264 L115,123 A200,200 0 0,1 256,64 Z" fill="#F7C948" />

      <!-- Wedge divider ink lines -->
      <line x1="256" y1="64" x2="256" y2="464" stroke="#1E2D24" stroke-width="10" />
      <line x1="56" y1="264" x2="456" y2="264" stroke="#1E2D24" stroke-width="10" />
      <line x1="115" y1="123" x2="397" y2="405" stroke="#1E2D24" stroke-width="10" />
      <line x1="397" y1="123" x2="115" y2="405" stroke="#1E2D24" stroke-width="10" />
    </g>

    <!-- Wheel rim stroke & brass pegs -->
    <circle cx="256" cy="264" r="196" fill="none" stroke="#1E2D24" stroke-width="16" />
    <circle cx="256" cy="84" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />
    <circle cx="383" cy="137" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />
    <circle cx="436" cy="264" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />
    <circle cx="383" cy="391" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />
    <circle cx="256" cy="444" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />
    <circle cx="129" cy="391" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />
    <circle cx="76" cy="264" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />
    <circle cx="129" cy="137" r="11" fill="#F7C948" stroke="#1E2D24" stroke-width="7" />

    <!-- Top Brass Pointer Ticker -->
    <path d="M222,42 L290,42 L256,118 Z" fill="#F7C948" stroke="#1E2D24" stroke-width="14" stroke-linejoin="round" />
    <circle cx="256" cy="56" r="12" fill="#D63447" stroke="#1E2D24" stroke-width="8" />

    <!-- Center Cartoon Gift Box (with hard ink shadow) -->
    <rect x="166" y="214" width="194" height="162" rx="22" fill="#1E2D24" />
    <!-- Box body -->
    <rect x="156" y="204" width="194" height="162" rx="20" fill="#D63447" stroke="#1E2D24" stroke-width="14" />
    <!-- Vertical gold ribbon -->
    <rect x="233" y="204" width="40" height="162" fill="#F7C948" stroke="#1E2D24" stroke-width="12" />
    <!-- Box lid -->
    <rect x="142" y="182" width="222" height="52" rx="16" fill="#E84558" stroke="#1E2D24" stroke-width="14" />
    <!-- Lid gold ribbon -->
    <rect x="233" y="182" width="40" height="52" fill="#F7C948" stroke="#1E2D24" stroke-width="12" />

    <!-- Bouncy Ribbon Bow -->
    <path d="M253,182 C214,182 174,142 192,118 C208,98 242,130 253,168 Z" fill="#F7C948" stroke="#1E2D24" stroke-width="13" stroke-linejoin="round" />
    <path d="M253,182 C292,182 332,142 314,118 C298,98 264,130 253,168 Z" fill="#F7C948" stroke="#1E2D24" stroke-width="13" stroke-linejoin="round" />
    <circle cx="253" cy="176" r="20" fill="#F7C948" stroke="#1E2D24" stroke-width="12" />

    <!-- Sparkle stars -->
    <path d="M98,86 L105,66 L112,86 L132,93 L112,100 L105,120 L98,100 L78,93 Z" fill="#F7C948" stroke="#1E2D24" stroke-width="7" stroke-linejoin="round" />
    <path d="M408,92 L413,78 L418,92 L432,97 L418,102 L413,116 L408,102 L394,97 Z" fill="#FDF6E7" stroke="#1E2D24" stroke-width="6" stroke-linejoin="round" />
  </g>
</svg>`;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const standardSvg = buildIconSvg({ maskable: false });
  const maskableSvg = buildIconSvg({ maskable: true });

  // Save source SVG
  await fs.writeFile(path.join(OUT_DIR, 'icon.svg'), standardSvg, 'utf8');

  // Generate PNG icons
  await sharp(Buffer.from(standardSvg))
    .resize(192, 192)
    .png()
    .toFile(path.join(OUT_DIR, 'icon-192x192.png'));

  await sharp(Buffer.from(standardSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(OUT_DIR, 'icon-512x512.png'));

  await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(OUT_DIR, 'icon-maskable-512x512.png'));

  // iOS Apple Touch Icon (180x180, opaque cream background)
  await sharp(Buffer.from(standardSvg))
    .resize(180, 180)
    .flatten({ background: '#FDF6E7' })
    .png()
    .toFile(path.join(OUT_DIR, 'apple-touch-icon.png'));

  console.log('Generated custom cartoon PWA icons in public/icons/:');
  console.log(' - icon.svg');
  console.log(' - icon-192x192.png');
  console.log(' - icon-512x512.png');
  console.log(' - icon-maskable-512x512.png');
  console.log(' - apple-touch-icon.png');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
