import { generateArticle } from "@/lib/ai/writer";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  try {
    const {
      topic,
      persona,
      intent,
      cluster_type,
      tone,
      wordCount,
      secondaryKeywords,
      ctaText,
      ctaLink,
    } = await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ success: false, error: "API Key not configured" }, { status: 500 });
    }

    if (!topic) {
      return NextResponse.json({ success: false, error: "Topic is required" }, { status: 400 });
    }

    // Fetch workspace config for brand name & domain
    let brand_name = "Visibility AI";
    let brand_domain = "visibility-ai.com";
    let ws_cta_text = "Get Started";
    let ws_cta_link = "#";

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { data } = await supabase
        .from("workspaces")
        .select("brand_name, domain, header_cta_text, header_cta_url")
        .eq("id", "workspace-1")
        .single();

      if (data) {
        brand_name = data.brand_name || brand_name;
        brand_domain = data.domain || brand_domain;
        ws_cta_text = data.header_cta_text || ws_cta_text;
        ws_cta_link = data.header_cta_url || ws_cta_link;
      }
    }

    const mdx = await generateArticle({
      topic,
      apiKey,
      persona,
      intent,
      cluster_type,
      tone,
      word_count: wordCount,
      brand_name,
      brand_domain,
      secondary_keywords: secondaryKeywords,
      cta_text: ctaText || ws_cta_text,
      cta_link: ctaLink || ws_cta_link,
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
