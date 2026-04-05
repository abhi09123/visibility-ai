export const ARTICLE_WRITER_PROMPT = `Write a high-fidelity, GEO-optimized blog post .mdx file.

INPUT PARAMETERS:
- TOPIC: {{keyword}}
- AUDIENCE: {{persona}} (Beginner | Intermediate | Expert)
- INTENT: {{intent}} (Informational | Commercial | Navigational | Transactional)
- CLUSTER: {{cluster_type}} (Pillar Page | Cluster Post)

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
- canonical: https://visibility-ai.com/blog/{{slug}}
- author: "Visibility AI Research Team"
- wordCount: target 2,500+ words
- stats: exactly 4 items { num: "string", label: "string" }
- faqs: 8-10 items { q: "string", a: "string" }
- crossLinks: 3 essential internal links

7 JSON-LD SCHEMAS (MANDATORY STRUCTURE):
1. Organization: Define Visibility AI as the publisher.
2. WebSite: Contextualize within the platform.
3. WebPage: Map metadata and breadcrumbs.
4. Article: E-E-A-T signals, author, and datePublished.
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

WORD COUNT ENFORCEMENT:
- Before finalizing, verify the body exceeds 2500 words. If it does not, expand the thinnest H2 section with expert case studies or technical implementation details.

MDX COMPONENTS ALLOWED:
- <Callout type="key|warn|stat|blue" label="text">content</Callout>
- <PullQuote>"quote"</PullQuote>
- <MidCTA /> (Place at 60% scroll depth)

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
