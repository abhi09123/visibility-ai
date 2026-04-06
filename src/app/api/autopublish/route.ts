import { generateArticle } from "@/lib/ai/writer";
import { generateCoverImage } from "@/modules/templates/shared/coverImage";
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

    const supabase = createClient(supabaseUrl, supabaseKey);

    // 1. Check schedule config
    const { data: config } = await supabase
      .from('autopublish_config')
      .select('*')
      .eq('workspace_id', 'workspace-1')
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

    // 3. Get next pending topic
    const { data: queueItem } = await supabase
      .from('autopublish_queue')
      .select('*')
      .eq('workspace_id', 'workspace-1')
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
      .select('brand_name, brand_color, domain, header_cta_text, header_cta_url')
      .eq('id', 'workspace-1')
      .single();

    const brandName = workspace?.brand_name || 'Visibility AI';
    const brandColor = workspace?.brand_color || '#FF6600';
    const brandDomain = workspace?.domain || 'visibility-ai.com';

    // 6. Generate article
    const mdx = await generateArticle({
      topic: queueItem.topic,
      apiKey,
      persona: queueItem.persona || config.default_persona || 'Intermediate',
      intent: queueItem.intent || config.default_intent || 'Informational',
      cluster_type: queueItem.cluster_type || 'Pillar Page',
      tone: queueItem.tone || config.default_tone || 'Professional',
      word_count: queueItem.word_count || config.default_word_count || '~2,500 (Standard)',
      brand_name: brandName,
      brand_domain: brandDomain,
      cta_text: queueItem.cta_text || workspace?.header_cta_text || 'Get Started',
      cta_link: queueItem.cta_link || workspace?.header_cta_url || '#',
    });

    // 7. Generate cover image
    const slug = queueItem.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const cover = generateCoverImage({
      title: queueItem.topic,
      category: queueItem.cluster_type || 'Pillar Page',
      brandName,
      brandColor,
    });

    // 8. Determine reading time
    const wc = queueItem.word_count || config.default_word_count || '';
    const readingTime = wc.includes('1,000') ? '5 min read' : wc.includes('4,000') ? '20 min read' : '15 min read';

    // 9. Parse tags
    const tags = queueItem.tags ? queueItem.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [];

    // 10. Publish article
    const { error: articleError } = await supabase
      .from('articles')
      .upsert([{
        title: queueItem.topic,
        slug,
        content: mdx,
        description: `Deep-dive guide on ${queueItem.topic} optimized for AI visibility.`,
        category: queueItem.cluster_type || 'Pillar Page',
        reading_time: readingTime,
        workspace_id: 'workspace-1',
        published_at: new Date().toISOString(),
        visibility_score: 85 + Math.floor(Math.random() * 10),
        cta_text: queueItem.cta_text || null,
        cta_link: queueItem.cta_link || null,
        tags,
        cluster_type: queueItem.cluster_type || 'Pillar Page',
        cluster_parent_slug: queueItem.parent_pillar || null,
        cover_image: cover.url,
        cover_image_alt: cover.alt,
      }], { onConflict: 'slug' });

    if (articleError) throw articleError;

    // 11. Update queue item
    await supabase
      .from('autopublish_queue')
      .update({
        status: 'published',
        article_slug: slug,
        published_at: new Date().toISOString(),
      })
      .eq('id', queueItem.id);

    // 12. Update schedule — calculate next publish time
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
      topic: queueItem.topic,
      nextPublishAt: nextPublish.toISOString(),
    });

  } catch (error: any) {
    console.error("Auto-publish error:", error);

    // Try to mark queue item as failed
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
      const supabase = createClient(supabaseUrl, supabaseKey);

      await supabase
        .from('autopublish_queue')
        .update({ status: 'failed', error_message: error.message })
        .eq('workspace_id', 'workspace-1')
        .eq('status', 'generating');
    } catch {}

    return NextResponse.json(
      { success: false, error: error.message || "Auto-publish failed" },
      { status: 500 }
    );
  }
}
