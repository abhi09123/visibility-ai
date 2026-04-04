import { ARTICLE_WRITER_PROMPT } from './prompts';

export interface GenerateArticleOptions {
  topic: string;
  apiKey: string;
  persona?: string;
  intent?: string;
  cluster_type?: string;
}

export async function generateArticle({ 
  topic, 
  apiKey, 
  persona = "Intermediate", 
  intent = "Informational", 
  cluster_type = "Pillar Page" 
}: GenerateArticleOptions) {
  
  // 1. Dynamic Variable Injection
  const prompt = ARTICLE_WRITER_PROMPT
    .replace(/{{keyword}}/g, topic)
    .replace(/{{persona}}/g, persona)
    .replace(/{{intent}}/g, intent)
    .replace(/{{cluster_type}}/g, cluster_type)
    .replace(/{{slug}}/g, topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'))
    .replace(/CURRENT_DATE/g, new Date().toISOString().split('T')[0])
    .replace(/NEXT_REVIEW_DATE/g, new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'https://visibility.ai',
      'X-Title': 'Visibility AI',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'anthropic/claude-3.5-sonnet', // Upgraded to latest sonnet
      messages: [
        {
          role: 'user',
          content: prompt,
        }
      ],
      temperature: 0.7,
      max_tokens: 8192,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error('OpenRouter Error:', errorData);
    throw new Error(errorData.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
