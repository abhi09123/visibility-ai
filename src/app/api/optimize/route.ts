import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: Request) {
  try {
    const { content, topic, secondaryKeywords } = await req.json();

    if (!content || content.trim().length < 50) {
      return NextResponse.json({ error: 'Content too short to optimize' }, { status: 400 });
    }

    // Get API key — require auth
    const authHeader = req.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    );
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'AI API key not configured' }, { status: 500 });
    }

    const effectiveTopic = topic || 'the main topic of this article';
    const kwList = secondaryKeywords || 'None — derive from content';

    const prompt = `You are a GEO (Generative Engine Optimization) structural editor. Your job is to ADD STRUCTURE and POLISH the article below while preserving the author's voice.

VOICE PRESERVATION (MOST IMPORTANT):
- The author's distinctive style, personality, humor, opinions, and tone MUST be preserved.
- If the writing is casual, keep it casual. If it's witty, keep the wit. If it's opinionated, keep the opinions.
- You may fix grammar, improve sentence clarity, and rephrase for readability — but the result must still sound like the SAME person wrote it.
- Do NOT flatten the voice into generic corporate/AI tone.

STRUCTURAL CHANGES TO MAKE:

1. GENERATE TITLE: Create a compelling, SEO-optimized H1 title (# format) at the very top. The title must:
   - Accurately reflect the article's main topic
   - Include the primary keyword "${effectiveTopic}" naturally
   - Be under 65 characters
   - Use a power word or number if it fits naturally
   - Match the author's tone (casual title for casual article, etc.)
   - If the article already has a good H1 title, improve it rather than replacing it entirely.

2. GENERATE H2 HEADINGS: Add 5-8 ## headings at logical topic boundaries. Headings must:
   - Accurately describe the section content that follows them
   - At least 3 must be phrased as questions (e.g., "## What Is ${effectiveTopic}?")
   - Include secondary keywords where natural
   - Match the author's tone and style
   - Be specific and descriptive, NOT generic (e.g., "## Why RAG Passage Splitting Doubles AI Citations" not "## Key Points")

3. SPLIT LONG PARAGRAPHS: If a paragraph is over 150 words, split it into shorter paragraphs at natural sentence boundaries.

4. IMPROVE SENTENCES: Fix grammar errors, break run-on sentences, and improve clarity. You may lightly rephrase for readability but keep the author's word choices and personality. Do NOT add filler or corporate jargon.

5. BOLD KEY SENTENCES: Wrap the first sentence after each H2 in **bold**. Also bold any strong factual claims or definitive statements.

6. ADD CITATION BRACKETS: Where the text makes a factual claim without a source, append [Industry Report, 2025] or [Research Data, 2025] at the end of that sentence.

7. ENTITY FIRST MENTIONS: On the FIRST mention of an acronym, insert the full name: "SEO" → "Search Engine Optimization (SEO)" on first occurrence only.

8. APPEND FAQ SECTION: At the end, add:
## Frequently Asked Questions
Then 6-8 Q&A pairs based on the article's content. Format:
### Question here?
Answer paragraph here.
FAQ answers should summarize points from the article. Write them in the same voice as the author.

9. SECONDARY KEYWORDS: Use these in the title and headings where natural: ${kwList}

10. DO NOT: Add fabricated facts, change the author's opinions, remove personality, or add generic filler paragraphs.

OUTPUT: The optimized article in clean markdown. Start with the # Title on the first line. No commentary, no code blocks.

ARTICLE:

${content.slice(0, 12000)}`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://gustoov.com',
        'X-Title': 'AI Gustoov GEO Optimizer',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-sonnet-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 16384,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errData.error?.message || `AI API error: ${response.status}` },
        { status: 500 }
      );
    }

    const data = await response.json();
    const restructured = data.choices?.[0]?.message?.content;

    if (!restructured) {
      return NextResponse.json({ error: 'AI returned empty response' }, { status: 500 });
    }

    return NextResponse.json({ content: restructured });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Optimization failed' },
      { status: 500 }
    );
  }
}
