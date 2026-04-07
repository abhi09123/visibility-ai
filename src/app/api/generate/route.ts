import { generateArticle } from "@/lib/ai/writer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ success: false, error: "API Key not configured" }, { status: 500 });
    }

    // Client-side generation: just return the key
    if (body.action === 'get-key') {
      return NextResponse.json({ key: apiKey });
    }

    // Server-side generation (used by auto-publisher)
    if (!body.topic) {
      return NextResponse.json({ success: false, error: "Topic is required" }, { status: 400 });
    }

    const mdx = await generateArticle({
      topic: body.topic,
      apiKey,
      persona: body.persona || 'Intermediate',
      intent: body.intent || 'Informational',
      cluster_type: body.cluster_type || 'Pillar Page',
      tone: body.tone || 'Professional',
      word_count: body.wordCount || '~2,500 (Standard)',
      brand_name: 'Visibility AI',
      brand_domain: 'visibility-ai.com',
      secondary_keywords: body.secondaryKeywords || '',
      cta_text: body.ctaText || 'Get Started',
      cta_link: body.ctaLink || '#',
    });

    return NextResponse.json({ success: true, mdx });
  } catch (error: any) {
    console.error("Generation API Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
