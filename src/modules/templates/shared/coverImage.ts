/**
 * Generates a branded blog cover image as an SVG data URL.
 * Used for featured images, og:image, and twitter:image.
 *
 * Returns a data:image/svg+xml URL that can be stored directly in Supabase.
 */

interface CoverImageOptions {
  title: string;
  category: string;
  brandName: string;
  brandColor: string;
  width?: number;
  height?: number;
}

export function generateCoverImage({
  title,
  category,
  brandName,
  brandColor,
  width = 1200,
  height = 630,
}: CoverImageOptions): { url: string; alt: string } {
  // Darken brand color for gradient
  const darkColor = darkenHex(brandColor, 40);

  // Word-wrap title to fit
  const titleLines = wrapText(title, 28);
  const titleY = height / 2 - (titleLines.length * 52) / 2 + 20;

  // SEO-optimized alt text
  const alt = `${category} guide: ${title} — published by ${brandName}. Featured article cover image with branded ${category.toLowerCase()} content design.`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${brandColor};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${darkColor};stop-opacity:1" />
    </linearGradient>
    <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="white" opacity="0.07"/>
    </pattern>
  </defs>

  <!-- Background gradient -->
  <rect width="${width}" height="${height}" fill="url(#bg)" rx="0"/>

  <!-- Subtle dot pattern -->
  <rect width="${width}" height="${height}" fill="url(#dots)"/>

  <!-- Decorative circle -->
  <circle cx="${width - 150}" cy="${height - 120}" r="200" fill="white" opacity="0.04"/>
  <circle cx="${width - 100}" cy="${height - 80}" r="120" fill="white" opacity="0.03"/>

  <!-- Category pill -->
  <rect x="80" y="80" width="${category.length * 12 + 40}" height="36" rx="18" fill="white" opacity="0.15"/>
  <text x="100" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="white" letter-spacing="2" text-transform="uppercase">${escapeXml(category.toUpperCase())}</text>

  <!-- Title -->
  ${titleLines.map((line, i) => `<text x="80" y="${titleY + i * 56}" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="800" fill="white" letter-spacing="-1">${escapeXml(line)}</text>`).join('\n  ')}

  <!-- Bottom bar -->
  <rect x="0" y="${height - 70}" width="${width}" height="70" fill="black" opacity="0.2"/>

  <!-- Brand name -->
  <text x="80" y="${height - 30}" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="white" opacity="0.8">${escapeXml(brandName)}</text>

  <!-- Decorative line -->
  <rect x="80" y="${titleY + titleLines.length * 56 + 16}" width="60" height="4" rx="2" fill="white" opacity="0.4"/>
</svg>`;

  return {
    url: `data:image/svg+xml,${encodeURIComponent(svg)}`,
    alt,
  };
}

// ── Helpers ──

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxCharsPerLine && current) {
      lines.push(current.trim());
      current = word;
    } else {
      current = current ? current + ' ' + word : word;
    }
  }
  if (current.trim()) lines.push(current.trim());

  return lines.slice(0, 4); // Max 4 lines
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function darkenHex(hex: string, percent: number): string {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');

  const r = Math.max(0, parseInt(hex.substring(0, 2), 16) - Math.round(255 * percent / 100));
  const g = Math.max(0, parseInt(hex.substring(2, 4), 16) - Math.round(255 * percent / 100));
  const b = Math.max(0, parseInt(hex.substring(4, 6), 16) - Math.round(255 * percent / 100));

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}
