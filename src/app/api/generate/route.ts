import { NextRequest, NextResponse } from 'next/server';
import { generateArticle } from '@/lib/ai/writer';

export async function POST(req: NextRequest) {
  try {
    const { topic } = await req.json();
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: 'OpenRouter API key is not configured' }, { status: 500 });
    }

    const mdxContent = await generateArticle({ topic, apiKey });

    return NextResponse.json({ 
       success: true, 
       mdx: mdxContent 
    });

  } catch (error: any) {
    console.error('Generation failed:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
