import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { title, category } = await req.json();

    if (!title) {
      return NextResponse.json({ error: 'Title required' }, { status: 400 });
    }

    const accessKey = process.env.UNSPLASH_ACCESS_KEY;
    if (!accessKey) {
      return NextResponse.json({ url: null, source: 'no-key' });
    }

    // Build search query from category + key title words
    const titleWords = title
      .replace(/[^a-zA-Z\s]/g, '')
      .split(/\s+/)
      .filter((w: string) => w.length > 3)
      .slice(0, 4)
      .join(' ');
    const query = `${category || ''} ${titleWords}`.trim().slice(0, 100);

    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape&content_filter=high`,
      {
        headers: {
          'Authorization': `Client-ID ${accessKey}`,
          'Accept-Version': 'v1',
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!res.ok) {
      return NextResponse.json({ url: null, source: 'api-error', status: res.status });
    }

    const data = await res.json();
    const photo = data.results?.[0];

    if (!photo?.urls?.raw) {
      return NextResponse.json({ url: null, source: 'no-results' });
    }

    const imageUrl = `${photo.urls.raw}&w=1200&h=630&fit=crop&crop=entropy&auto=format&q=80`;
    const alt = `${category || 'Blog'} guide: ${title}. Photo by ${photo.user?.name || 'Unsplash'} on Unsplash.`;

    return NextResponse.json({ url: imageUrl, alt, source: 'unsplash' });
  } catch (error: any) {
    return NextResponse.json({ url: null, source: 'error', error: error.message });
  }
}
