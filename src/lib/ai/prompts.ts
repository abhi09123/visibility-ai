export const ARTICLE_WRITER_PROMPT = `Write a blog post .mdx file.

TOPIC: [Key word]

WHAT IS MDX:
MDX is Markdown with JSX components. The file format is:
1. A YAML frontmatter block between --- delimiters at the very top
2. Plain Markdown body (##, ###, bold, lists, tables, blockquotes)
3. Optionally, specific JSX components listed below — nothing else

OUTPUT FORMAT (CRITICAL):
- Output ONLY the raw file content — start with --- and end with the last word of content
- Do NOT wrap output in a code block (no '''mdx or ''' around it)
- Do NOT add any explanation, intro, or commentary before or after the file
- Do NOT add a title like "Here is your MDX file:" — just output the file directly
- The very first character of your response must be the first - of the opening ---
- Use only plain Markdown in the body (##, ###, bold, lists, blockquotes)
- You may use these MDX components anywhere in the body:

  <Callout type="key" label="Label">text</Callout>
  <Callout type="warn" label="Label">text</Callout>
  <Callout type="stat" label="Label">text</Callout>
  <Callout type="blue" label="Label">text</Callout>
  <PullQuote>"A memorable quote."</PullQuote>
  <MidCTA />

- Do NOT use any other JSX components or custom tags
- Do NOT include import statements
- Do NOT include export statements
- Do NOT include <script>, <Head>, <style>, or any HTML tags

FRONTMATTER & TECH SEO suite (REQUIRED):
- title: formula-driven (primary keyword + power word + 2026) -> under 65 chars
- description: snippet-optimized (keyword in first 10 words + CTA) -> 150-160 chars
- canonical: self-referencing absolute URL
- openGraph: [og:title, og:description, og:image, og:type: article]
- twitterCard: [twitter:card: summary_large_image, twitter:site: @llmintel]
- readingTime: calculated estimate (250 wpm)
- wordCount: target 2,500+ words
- eyebrow: short category label
- author: "LLM Intel Team"
- tags: 4-6 relevant tags as array
- keywords: 10-15 LSI entities as array

7 JSON-LD SCHEMAS (MANDATORY):
1. Organization (Brand entity)
2. WebSite (Contextual entity)
3. WebPage (Document metadata)
4. Article (E-E-A-T signals)
5. FAQPage (8-10 questions)
6. HowTo (Step-by-step logic)
7. BreadcrumbList (Hierarchy signals)
+ Speakable: Mark key sections for Siri/Alexa voice retrieval.
- stats: exactly 4 items using ONLY 'num' and 'label' keys — no other keys. Example:
    stats:
      - num: "65%"
        label: "of Google queries show AI Overviews (Semrush, 2025)"
      - num: "100M+"
        label: "daily ChatGPT search queries (OpenAI, 2025)"
- faqs: 6-8 items using ONLY \`q\` and \`a\` keys — no other keys. Example:
    faqs:
      - q: "What is X?"
        a: "X is [complete answer in 40-80 words]."
- crossLinks: include these 3 links always:
    - { href: "/blog/how-to-optimize-content-for-llms", label: "How to Optimize Content for LLMs" }
    - { href: "/blog/artificial-intelligence-search-engine-optimization", label: "AI Search Engine Optimization: The Complete Guide" }
    - { href: "/blog/search-everywhere-optimization", label: "Search Everywhere Optimization (SEvO)" }

ADVANCED SEO RULES (non-negotiable):
- Title must include: primary keyword + power word (Complete, Ultimate, Definitive, Proven) + year (2026) — under 65 characters
- Description must include: primary keyword in first 10 words + implicit CTA ("Learn how", "Discover", "Master") — exactly 150-160 characters
- First paragraph must contain the primary keyword naturally within the first 100 words
- Use LSI (Latent Semantic Indexing) keywords throughout — related terms, synonyms, entity names that Google associates with the topic
- Semantic keyword clusters: group related keywords into sections — do not scatter them randomly
- Every H2 should target a specific search query someone would type into Google
- Every H3 should be a supporting sub-query or long-tail variation
- Include at least one H2 phrased as a question (triggers People Also Ask)
- Include at least one numbered list or step-by-step section (triggers featured snippets)
- Include at least one comparison table (triggers featured snippet table format)
- Minimum 2500 words — Google favors comprehensive content for competitive SEO topics
- No filler sentences — every sentence must add information value. No phrases like "In today's digital landscape", "It's important to note", "As we can see"
- Cite at least 3 external authoritative sources (Google, Semrush, Ahrefs, Search Engine Journal, Moz, HubSpot, Statista) with year
- Link naturally to at least 2 other LLM Intel blog posts within the body using descriptive anchor text (not "click here")
- Place a <MidCTA /> component roughly 60% through the article body (after 3-4 major sections) — this is a pre-built CTA block, just drop the tag on its own line
- Add image alt text suggestions as MDX comments after each section that would benefit from an image: {/* Image: descriptive alt text here */}
- E-E-A-T signals in content: include specific data points, name real tools/platforms, reference real studies, write from a position of demonstrated expertise
- No duplicate content: every section must add unique value not covered in another section
- Content must fully satisfy search intent: if the query is informational, answer completely; if it is commercial, include comparison and recommendation

ADVANCED AI SEO / GEO RULES (apply to every post):
- Every H2 must open with a definitional sentence: "[Topic] is [clear definition]."
- Answer the primary query in the first 100 words of the post — no preamble
- Every paragraph must be self-contained and quotable in isolation (RAG systems chunk at paragraph boundaries)
- Use exact question phrasing in H2/H3 headings where possible e.g. "What Is X?" not "Understanding X"
- Include at least one stat with source attribution in the format: "According to [source], [X]% of [Y] in [year]..."
- Cover all query intents for the topic: definitional (what is X), procedural (how to X), comparative (X vs Y), evaluative (is X worth it)
- Use canonical terminology consistently — do not alternate between synonyms for the same concept
- End each major H2 section with a 1-2 sentence summary that distils the core takeaway
- Write quotable sentences: direct, declarative, complete in one sentence — these are what AI systems extract and cite
- Avoid context-dependent references like "as mentioned above" or "as we discussed" — each section must stand alone
- Entity coverage: naturally mention all major entities related to the topic (tools, platforms, people, concepts) — LLMs evaluate topical completeness by entity co-occurrence
- Structure content to answer the 5 most common ways users phrase this query across Google, ChatGPT, Perplexity, and voice search

FAQ RULES:
- Include 8-10 FAQs — mix of: basic definitional questions, advanced how-to questions, comparison questions, and "is it worth it" evaluative questions
- Each FAQ answer must be 40-80 words — long enough to be complete, short enough to be extracted by AI as a direct answer
- FAQ answers must be self-contained — no references to "the article above" or "as explained earlier"
- Phrase every FAQ question exactly as someone would type it into Google or ask ChatGPT
- Include a ## Frequently Asked Questions section near the end of the body using the same Q&A from frontmatter faqs field
- Format in body as: ### Question text\n\nAnswer paragraph

CONTENT STYLE RULES:
- Tone: authoritative, direct, expert — like a senior SEO strategist writing for peers, not a content farm writer
- Short paragraphs: 3-5 sentences max — never write a wall of text
- Every 3-4 paragraphs add a Callout or PullQuote to break up the content and emphasize key points
- Use bold for key terms on first mention — not randomly throughout
- Use bullet lists for 3+ enumerable items — never list them in a sentence with commas
- Specific over vague: write "ChatGPT processes 100M+ queries daily" not "AI search is growing rapidly"
- Examples over assertions: show, don't just tell
- No passive voice where active voice works
- No hedging language: "might", "could possibly", "it seems" — be definitive
`;
