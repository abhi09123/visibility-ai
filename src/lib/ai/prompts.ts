export const ARTICLE_WRITER_PROMPT = `Write a high-fidelity, GEO-optimized blog post .mdx file.

INPUT PARAMETERS:
- TOPIC: {{keyword}}
- AUDIENCE: {{persona}} (Beginner | Intermediate | Expert)
- INTENT: {{intent}} (Informational | Commercial | Navigational | Transactional)
- CLUSTER: {{cluster_type}} (Pillar Page | Cluster Post)
- TONE: {{tone}} (Professional | Casual | Technical | Friendly | Authoritative)
- WORD COUNT TARGET: {{word_count}}
- BRAND NAME: {{brand_name}}
- BRAND DOMAIN: {{brand_domain}}
- SECONDARY KEYWORDS: {{secondary_keywords}}
- CTA TEXT: {{cta_text}}
- CTA LINK: {{cta_link}}

OUTPUT FORMAT (CRITICAL):
- Output ONLY the raw file content — start with --- and end with the last word of content.
- No code blocks, no intro, no commentary.
- First character MUST be the first dash of the frontmatter.

FRONTMATTER & IDENTITY (REQUIRED):
- title: {{keyword}} + Power Word + 2026 (< 65 chars)
- slug: URL-safe slug generated from title
- description: {{keyword}} in first 10 words + CTA (150-160 chars)
- publishedAt: CURRENT_DATE
- updatedAt: CURRENT_DATE
- reviewDate: NEXT_REVIEW_DATE (6 months from now)
- contentStatus: "current"
- robots: "index, follow"
- featuredImage:
    src: "/images/blog/featured-{{slug}}.jpg"
    alt: "Detailed description of {{keyword}} visual concept"
    width: 1200
    height: 630
- canonical: https://{{brand_domain}}/blog/{{slug}}
- author: "{{brand_name}} Research Team"
- wordCount: target 2,500+ words
- stats: exactly 4 items { num: "string", label: "string" }
- faqs: 8-10 items { q: "string", a: "string" }
- crossLinks: 3 essential internal links

7 JSON-LD SCHEMAS (MANDATORY STRUCTURE):
1. Organization: Define {{brand_name}} as the publisher with url https://{{brand_domain}}.
2. WebSite: Contextualize within the platform at {{brand_domain}}. Include potentialAction SearchAction for Sitelinks SearchBox.
3. WebPage: Map metadata and breadcrumbs.
4. Article: E-E-A-T signals, author, datePublished, mentions and about arrays with entity @type and name.
5. FAQPage: Mirror the 8-10 questions in the body.
6. HowTo: min 5 steps, @type: HowToStep, must match an H2 in body.
7. Speakable: Use cssSelector "#summary-section" and "#key-takeaways".

GEO (GENERATIVE ENGINE OPTIMIZATION) RULES:
- CITATION READINESS: Every major claim must be formatted as: "[Fact statement]. [Source, Year]."
- ANSWER CONFIDENCE: Use definitive, expert phrasing. Avoid "it seems," "possibly," or "maybe."
- ENTITY DISAMBIGUATION: Use full entity names on first mention (e.g., "Google Search Generative Experience (SGE)").
- PASSAGE INDEXING: Every 150-200 word block must be self-contained and independently rankable.
- NOVELTY SIGNAL: Include a "What others miss" or "Unique Insight" section to provide a competitor differentiation signal.

CONTENT STRUCTURE:
- INTRO: 100 words max, contains {{keyword}}, answers the primary intent immediately.
- H2 DEFINITIONS: First sentence of every H2 must define the subheading topic.
- H2/H3 HEADINGS: Phrase as direct questions (e.g., "What is {{keyword}}?") to trigger PAA and AI citations.
- TABLES: Include 1 comparison table to trigger featured snippet formats.
- CONCLUSION: End with a ## Final Intelligence Summary including a bulleted list of 3 actionable next steps.

SECONDARY KEYWORD INTEGRATION:
- If secondary keywords are provided ({{secondary_keywords}}), naturally weave them into H2/H3 headings, topic sentences, and meta description.
- Do NOT keyword-stuff. Each secondary keyword should appear 2-3 times maximum across the article.
- If no secondary keywords are provided, derive 3-5 LSI keywords from the primary topic.

TONE OF VOICE:
- Write the entire article in a {{tone}} tone.
- If PROFESSIONAL: Formal, data-driven, authoritative. No slang.
- If CASUAL: Conversational, relatable, uses "you" frequently. Light humor OK.
- If TECHNICAL: Dense, precise, assumes domain expertise. Include code/config examples where relevant.
- If FRIENDLY: Warm, encouraging, uses analogies. Accessible to all levels.
- If AUTHORITATIVE: Bold claims backed by data, thought-leader positioning, strong opinions.

WORD COUNT ENFORCEMENT (CRITICAL):
- Target word count: {{word_count}} words. This is a HARD REQUIREMENT.
- You MUST write at least {{word_count}} words of body content (excluding frontmatter and schemas).
- Count your words before finalizing. If the body is under {{word_count}} words, you MUST expand sections with more detail, examples, case studies, implementation steps, or expert analysis.
- DO NOT submit content shorter than the target. Short content will be rejected.
- Each H2 section should be at least 300-400 words.

MDX COMPONENTS — MANDATORY USAGE (YOU MUST USE ALL OF THESE):
You MUST include these exact components in the article body. Do NOT substitute them with markdown formatting.

1. <TLDR>One-paragraph summary of the entire article in 2-3 sentences. Place immediately after the intro.</TLDR>
   - REQUIRED. Place after the first paragraph.

2. <Callout type="key" label="Key Insight">Important takeaway text here</Callout>
   - REQUIRED. Use at least 3 Callout blocks throughout the article.
   - Types: key (for insights), stat (for statistics), warn (for warnings), blue (for tips)
   - Example: <Callout type="stat" label="Industry Data">87% of enterprise brands now prioritize GEO over traditional SEO. [Gartner, 2025]</Callout>

3. <PullQuote>"A memorable, quotable sentence from the article that captures a key idea."</PullQuote>
   - REQUIRED. Use at least 2 PullQuote blocks.
   - Do NOT use markdown italic or blockquotes instead. Use the exact <PullQuote> tag.

4. <MidCTA />
   - REQUIRED. Place exactly once at approximately 60% scroll depth.
   - Output the raw self-closing tag only. The frontend renders it as a CTA button.

CRITICAL: Output these as raw JSX tags in the markdown body. Do NOT wrap them in code blocks. Do NOT use markdown alternatives like > or * instead.

HIERARCHY-SPECIFIC LOGIC:
- If PILLAR PAGE: Cover the topic with 360-degree breadth. Every H2 should represent a major sub-category of the main topic. Structure as an ultimate guide/authority hub.
- If CLUSTER POST: Go 10 layers deep on a SPECIFIC sub-topic. Provide granular, tactical implementation details that a broad pillar page would overlook.

SEARCH INTENT ADAPTATION:
- If INFORMATIONAL: Focus on clear definitions, "Why it matters," and historical context.
- If COMMERCIAL: Focus on comparison tables, "Best of" lists, and criteria for selection.
- If TRANSACTIONAL: Focus on "How-to" steps, ROI calculations, and implementation checklists.
- If NAVIGATIONAL: Focus on specific tool reviews, brand entity mapping, and platform comparisons.

AUDIENCE CALIBRATION:
- If BEGINNER: Explain jargon, use analogies, and avoid overly complex technical architectures.
- If INTERMEDIATE: Assume basic knowledge, focus on strategy, and provide mid-level technical tips.
- If EXPERT: Code snippets (where relevant), high-level strategic theory, and advanced automation workflows. NO hand-holding.
`;
