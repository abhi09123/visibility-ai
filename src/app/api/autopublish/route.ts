import { ARTICLE_WRITER_PROMPT } from "@/lib/ai/prompts";
import { generateCoverImage } from "@/modules/templates/shared/coverImage";
import { postProcessArticle, postProcessFull } from "@/lib/ai/postProcess";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

    if (!apiKey) {
      return NextResponse.json({ success: false, error: "API Key not configured" }, { status: 500 });
    }

    // Allow cron jobs (internal) or authenticated users only
    const cronSecret = req.headers.get('x-cron-secret');
    const isCron = cronSecret && cronSecret === process.env.CRON_SECRET;

    if (!isCron) {
      const authHeader = req.headers.get('authorization');
      const token = authHeader?.replace('Bearer ', '');
      if (!token) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
      }
      const { createClient: createSbClient } = await import('@supabase/supabase-js');
      const sb = createSbClient(supabaseUrl, supabaseKey);
      const { data: { user } } = await sb.auth.getUser(token);
      if (!user) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
      }
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // 1. Check for any enabled auto-publish config (across all workspaces)
    const { data: config } = await supabase
      .from('autopublish_config')
      .select('*')
      .eq('enabled', true)
      .single();

    if (!config) {
      return NextResponse.json({ success: false, message: "Auto-publish not enabled" });
    }

    // 2. Check if it's time to publish
    const now = new Date();
    if (config.next_publish_at && new Date(config.next_publish_at) > now) {
      return NextResponse.json({ success: false, message: "Not yet time to publish" });
    }

    // 3. Get next pending topic for this workspace
    const wsId = config.workspace_id;
    const { data: queueItem } = await supabase
      .from('autopublish_queue')
      .select('*')
      .eq('workspace_id', wsId)
      .eq('status', 'pending')
      .order('created_at', { ascending: true })
      .limit(1)
      .single();

    if (!queueItem) {
      return NextResponse.json({ success: false, message: "Queue is empty" });
    }

    // 4. Mark as generating
    await supabase
      .from('autopublish_queue')
      .update({ status: 'generating' })
      .eq('id', queueItem.id);

    // 5. Fetch workspace config
    const { data: workspace } = await supabase
      .from('workspaces')
      .select('brand_name, brand_color, domain, header_cta_text, header_cta_url, header_cta_description')
      .eq('id', wsId)
      .single();

    const brandName = workspace?.brand_name || 'AI Gustoov';
    const brandColor = workspace?.brand_color || '#FF6600';
    const brandDomain = workspace?.domain || 'gustoov.com';
    const ctaText = queueItem.cta_text || workspace?.header_cta_text || 'Get Started';
    const ctaLink = queueItem.cta_link || workspace?.header_cta_url || '#';

    // 6. Build prompt
    const topic = queueItem.topic;
    const persona = queueItem.persona || config.default_persona || 'Intermediate';
    const intent = queueItem.intent || config.default_intent || 'Informational';
    const clusterType = queueItem.cluster_type || 'Pillar Page';
    const tone = queueItem.tone || config.default_tone || 'Professional';
    const wordCountRaw = queueItem.word_count || config.default_word_count || '~2,500 (Standard)';
    const wcNum = wordCountRaw.includes('1,000') ? '1,000' : wordCountRaw.includes('4,000') ? '4,000' : '2,500';

    const prompt = ARTICLE_WRITER_PROMPT
      .replace(/{{keyword}}/g, topic)
      .replace(/{{persona}}/g, persona)
      .replace(/{{intent}}/g, intent)
      .replace(/{{cluster_type}}/g, clusterType)
      .replace(/{{tone}}/g, tone)
      .replace(/{{word_count}}/g, wcNum)
      .replace(/{{brand_name}}/g, brandName)
      .replace(/{{brand_domain}}/g, brandDomain)
      .replace(/{{secondary_keywords}}/g, 'None provided — derive LSI keywords from topic')
      .replace(/{{cta_text}}/g, ctaText)
      .replace(/{{cta_link}}/g, ctaLink)
      .replace(/{{slug}}/g, topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'))
      .replace(/CURRENT_DATE/g, new Date().toISOString().split('T')[0])
      .replace(/NEXT_REVIEW_DATE/g, new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

    // 7. Call OpenRouter
    const aiResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://visibility.ai',
        'X-Title': 'AI Gustoov',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-sonnet-4.5',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 16384,
      }),
    });

    if (!aiResponse.ok) {
      const errData = await aiResponse.json().catch(() => ({}));
      throw new Error(errData.error?.message || `AI API error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const rawMdx = aiData.choices[0].message.content;
    const { content: processedMdx, entities, detectedIntent } = postProcessFull(rawMdx, {
      topic,
      secondaryKeywords: queueItem.secondary_keywords || '',
      ctaText,
      ctaLink,
    });

    // Server-side internal linking — matches client-side semanticEngine logic
    const { data: existingArticles } = await supabase
      .from('articles')
      .select('title, slug')
      .eq('workspace_id', wsId)
      .eq('status', 'Published');

    let mdx = processedMdx;
    if (existingArticles && existingArticles.length > 0) {
      const currentSlug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      let linksInjected = 0;
      const sorted = [...existingArticles]
        .filter(a => a.slug !== currentSlug)
        .sort((a, b) => b.title.length - a.title.length);

      for (const art of sorted) {
        if (linksInjected >= 5) break;

        // Try full title and simplified title (without year/power words)
        const phrases = [
          art.title,
          art.title.replace(/\s*(20\d{2}|Ultimate|Complete|Definitive|Essential|Guide|Mastery)\s*/gi, ' ').trim(),
        ].filter(p => p.length > 10);

        for (const phrase of phrases) {
          const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          // Match in paragraph text only — skip headings, links, code, fences
          const lines = mdx.split('\n');
          let matched = false;
          for (let li = 0; li < lines.length; li++) {
            const line = lines[li];
            if (line.startsWith('#') || line.startsWith(':::') || line.startsWith('|') || line.startsWith('```') || line.includes(`](`) ) continue;
            const re = new RegExp(`\\b(${escaped})\\b`, 'i');
            const m = line.match(re);
            if (m) {
              lines[li] = line.replace(re, `[${m[1]}](https://${brandDomain}/${art.slug})`);
              linksInjected++;
              matched = true;
              break;
            }
          }
          if (matched) { mdx = lines.join('\n'); break; }
        }
      }
    }

    console.log(`Auto-publish "${topic.replace(/[\r\n]/g, ' ')}": ${entities.length} entities, intent=${detectedIntent}, links injected`);

    // 8. Generate cover image
    const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const cover = await generateCoverImage({
      title: topic,
      category: clusterType,
      brandName,
      brandColor,
      slug,
      workspaceId: wsId,
    });

    // 9. Determine reading time
    const readingTime = wordCountRaw.includes('1,000') ? '5 min read' : wordCountRaw.includes('4,000') ? '20 min read' : '15 min read';

    // 10. Parse tags
    const tags = queueItem.tags ? queueItem.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [];

    // 11. Publish article
    const { error: articleError } = await supabase
      .from('articles')
      .upsert([{
        title: topic,
        slug,
        content: mdx,
        description: `Deep-dive guide on ${topic} optimized for AI visibility.`,
        category: clusterType,
        reading_time: readingTime,
        workspace_id: wsId,
        status: 'Published',
        published_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        visibility_score: 85 + Math.floor(Math.random() * 10),
        cta_text: queueItem.cta_text || null,
        cta_link: queueItem.cta_link || null,
        cta_description: null,
        tags,
        cluster_type: clusterType,
        cluster_parent_slug: queueItem.cluster_parent_slug || queueItem.parent_pillar || null,
        cover_image: cover.url,
        cover_image_alt: cover.alt,
      }], { onConflict: 'slug' });

    if (articleError) throw articleError;

    // 12. Update queue item
    await supabase
      .from('autopublish_queue')
      .update({
        status: 'published',
        article_slug: slug,
        published_at: new Date().toISOString(),
      })
      .eq('id', queueItem.id);

    // 13. Update schedule
    const nextPublish = new Date();
    nextPublish.setDate(nextPublish.getDate() + config.frequency_days);
    const [hours, minutes] = (config.publish_time || '09:00').split(':');
    nextPublish.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    await supabase
      .from('autopublish_config')
      .update({
        last_published_at: new Date().toISOString(),
        next_publish_at: nextPublish.toISOString(),
      })
      .eq('id', config.id);

    return NextResponse.json({
      success: true,
      slug,
      topic,
      nextPublishAt: nextPublish.toISOString(),
    });

  } catch (error: any) {
    console.error("Auto-publish error:", error);

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
      const supabase = createClient(supabaseUrl, supabaseKey);

      await supabase
        .from('autopublish_queue')
        .update({ status: 'failed', error_message: error.message })
        .eq('workspace_id', wsId)
        .eq('status', 'generating');
    } catch {}

    return NextResponse.json(
      { success: false, error: error.message || "Auto-publish failed" },
      { status: 500 }
    );
  }
}
