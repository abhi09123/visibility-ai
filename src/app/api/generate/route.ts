import { generateArticle } from "@/lib/ai/writer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { 
      topic, 
      persona, 
      intent, 
      cluster_type 
    } = await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
       console.error("OpenRouter API key missing in environment variables.");
       return NextResponse.json({ 
         success: false, 
         error: "API Key not configured in environment" 
       }, { status: 500 });
    }

    if (!topic) {
       return NextResponse.json({ 
         success: false, 
         error: "Topic is required" 
       }, { status: 400 });
    }

    const mdx = await generateArticle({ 
      topic, 
      apiKey,
      persona,
      intent,
      cluster_type
    });

    return NextResponse.json({ 
      success: true, 
      mdx 
    });

  } catch (error: any) {
     console.error("Generation API Error:", error);
     return NextResponse.json({ 
       success: false, 
       error: error.message || "Internal server error during generation" 
     }, { status: 500 });
  }
}
