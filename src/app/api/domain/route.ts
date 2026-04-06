import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { domain, workspaceId } = await req.json();

    if (!domain) {
      return NextResponse.json({ success: false, error: 'Domain is required' }, { status: 400 });
    }

    const netlifyToken = process.env.NETLIFY_ACCESS_TOKEN;
    const netlifySiteId = process.env.NETLIFY_SITE_ID;

    if (!netlifyToken || !netlifySiteId) {
      return NextResponse.json({
        success: false,
        error: 'Netlify credentials not configured. Add NETLIFY_ACCESS_TOKEN and NETLIFY_SITE_ID to environment variables.',
      }, { status: 500 });
    }

    // 1. Register domain alias with Netlify
    const netlifyRes = await fetch(
      `https://api.netlify.com/api/v1/sites/${netlifySiteId}/domain-aliases`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${netlifyToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ hostname: domain }),
      }
    );

    const netlifyData = await netlifyRes.json();

    // 409 = domain already exists (that's fine)
    if (!netlifyRes.ok && netlifyRes.status !== 409) {
      return NextResponse.json({
        success: false,
        error: netlifyData.message || `Netlify API error: ${netlifyRes.status}`,
      }, { status: 500 });
    }

    // 2. Update workspace domain in Supabase
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      await supabase
        .from('workspaces')
        .update({ domain })
        .eq('id', workspaceId || 'workspace-1');
    }

    return NextResponse.json({
      success: true,
      domain,
      message: `Domain ${domain} registered successfully. Add a CNAME record pointing to your Netlify site.`,
      dns: {
        type: 'CNAME',
        host: domain.split('.')[0],
        value: 'animated-buttercream-67c8b9.netlify.app',
      },
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to register domain' },
      { status: 500 }
    );
  }
}
