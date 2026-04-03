import { ARTICLE_WRITER_PROMPT } from './prompts';

export interface GenerateArticleOptions {
  topic: string;
  apiKey: string;
}

export async function generateArticle({ topic, apiKey }: GenerateArticleOptions) {
  const prompt = ARTICLE_WRITER_PROMPT.replace('[Key word]', topic);

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'https://visibility.ai', // Optional: your site URL
      'X-Title': 'Visibility AI', // Optional: your app name
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'anthropic/claude-sonnet-4.6',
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
    console.error('OpenRouter Error Payload:', errorData);
    throw new Error(errorData.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
