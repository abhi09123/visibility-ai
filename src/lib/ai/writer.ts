import { ARTICLE_WRITER_PROMPT } from './prompts';

export interface GenerateArticleOptions {
  topic: string;
  apiKey: string;
  persona?: string;
  intent?: string;
  cluster_type?: string;
  tone?: string;
  word_count?: string;
  brand_name?: string;
  brand_domain?: string;
  secondary_keywords?: string;
  cta_text?: string;
  cta_link?: string;
}

export async function generateArticle({
  topic,
  apiKey,
  persona = "Intermediate",
  intent = "Informational",
  cluster_type = "Pillar Page",
  tone = "Professional",
  word_count = "~2,500 (Standard)",
  brand_name = "Visibility AI",
  brand_domain = "visibility-ai.com",
  secondary_keywords = "",
  cta_text = "Get Started",
  cta_link = "#",
}: GenerateArticleOptions) {

  const wcNum = word_count.includes("1,000") ? "1,000" : word_count.includes("4,000") ? "4,000" : "2,500";

  const prompt = ARTICLE_WRITER_PROMPT
    .replace(/{{keyword}}/g, topic)
    .replace(/{{persona}}/g, persona)
    .replace(/{{intent}}/g, intent)
    .replace(/{{cluster_type}}/g, cluster_type)
    .replace(/{{tone}}/g, tone)
    .replace(/{{word_count}}/g, wcNum)
    .replace(/{{brand_name}}/g, brand_name)
    .replace(/{{brand_domain}}/g, brand_domain)
    .replace(/{{secondary_keywords}}/g, secondary_keywords || "None provided — derive LSI keywords from topic")
    .replace(/{{cta_text}}/g, cta_text || "Get Started")
    .replace(/{{cta_link}}/g, cta_link || "#")
    .replace(/{{slug}}/g, topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'))
    .replace(/CURRENT_DATE/g, new Date().toISOString().split('T')[0])
    .replace(/NEXT_REVIEW_DATE/g, new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

  // Use openrouter/auto — it picks the best available model automatically
  // This avoids model ID deprecation issues entirely
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'https://visibility.ai',
      'X-Title': 'Visibility AI',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'anthropic/claude-sonnet-4.5',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 16384,
      route: 'fallback',
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
