/**
 * Generates a branded blog cover image as an SVG.
 * Uploads to Supabase Storage and returns a real hosted URL.
 * Falls back to data URL if upload fails.
 */

interface CoverImageOptions {
  title: string;
  category: string;
  brandName: string;
  brandColor: string;
  slug?: string;
  workspaceId?: string;
  width?: number;
  height?: number;
}

/** Generate SVG string only — pure function, no side effects */
export function generateSVG({
  title,
  category,
  brandName,
  brandColor,
  width = 1200,
  height = 630,
}: Omit<CoverImageOptions, 'slug' | 'workspaceId'>): string {
  const darkColor = darkenHex(brandColor, 40);
  const titleLines = wrapText(title, 28);
  const titleY = height / 2 - (titleLines.length * 52) / 2 + 20;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${brandColor};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${darkColor};stop-opacity:1" />
    </linearGradient>
    <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="white" opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)" rx="0"/>
  <rect width="${width}" height="${height}" fill="url(#dots)"/>
  <circle cx="${width - 150}" cy="${height - 120}" r="200" fill="white" opacity="0.04"/>
  <circle cx="${width - 100}" cy="${height - 80}" r="120" fill="white" opacity="0.03"/>
  <rect x="80" y="80" width="${category.length * 12 + 40}" height="36" rx="18" fill="white" opacity="0.15"/>
  <text x="100" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="white" letter-spacing="2">${escapeXml(category.toUpperCase())}</text>
  ${titleLines.map((line, i) => `<text x="80" y="${titleY + i * 56}" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="800" fill="white" letter-spacing="-1">${escapeXml(line)}</text>`).join('\n  ')}
  <rect x="0" y="${height - 70}" width="${width}" height="70" fill="black" opacity="0.2"/>
  <text x="80" y="${height - 30}" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="white" opacity="0.8">${escapeXml(brandName)}</text>
  <rect x="80" y="${titleY + titleLines.length * 56 + 16}" width="60" height="4" rx="2" fill="white" opacity="0.4"/>
</svg>`;
}

/** Generate cover image — uploads to Supabase Storage, returns hosted URL */
export async function generateCoverImage({
  title,
  category,
  brandName,
  brandColor,
  slug,
  workspaceId,
  width = 1200,
  height = 630,
}: CoverImageOptions): Promise<{ url: string; alt: string }> {
  const alt = `${category} guide: ${title} — published by ${brandName}. Featured article cover image with branded ${category.toLowerCase()} content design.`;
  const svg = generateSVG({ title, category, brandName, brandColor, width, height });

  // Try to upload to Supabase Storage
  if (slug && workspaceId) {
    try {
      const { supabase } = await import('@/lib/supabase/client');
      const fileName = `covers/${workspaceId}/${slug}.svg`;
      const blob = new Blob([svg], { type: 'image/svg+xml' });

      const { error } = await supabase.storage
        .from('images')
        .upload(fileName, blob, {
          contentType: 'image/svg+xml',
          upsert: true,
          cacheControl: '31536000', // 1 year cache
        });

      if (!error) {
        const { data: { publicUrl } } = supabase.storage
          .from('images')
          .getPublicUrl(fileName);

        return { url: publicUrl, alt };
      }
    } catch {
      // Fall through to data URL
    }
  }

  // Fallback: data URL (works everywhere, just not indexable)
  return {
    url: `data:image/svg+xml,${encodeURIComponent(svg)}`,
    alt,
  };
}

/** Sync version for places that can't await — returns data URL immediately */
export function generateCoverImageSync({
  title,
  category,
  brandName,
  brandColor,
  width = 1200,
  height = 630,
}: Omit<CoverImageOptions, 'slug' | 'workspaceId'>): { url: string; alt: string } {
  const alt = `${category} guide: ${title} — published by ${brandName}. Featured article cover image with branded ${category.toLowerCase()} content design.`;
  const svg = generateSVG({ title, category, brandName, brandColor, width, height });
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
  return lines.slice(0, 4);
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
