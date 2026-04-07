"use client";

import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

interface ContentAuditProps {
  content: string;
  topic: string;
  targetWordCount: string;
}

interface AuditItem {
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}

/** Strip everything except readable body text */
function extractCleanText(raw: string): string {
  let text = raw;

  // Remove frontmatter
  const fmMatch = text.match(/^---[\s\S]*?---\s*/);
  if (fmMatch) text = text.slice(fmMatch[0].length);

  // Remove JSON-LD script blocks
  text = text.replace(/<script[\s\S]*?<\/script>/gi, '');

  // Remove MDX components (both ::: fence and legacy JSX)
  text = text.replace(/:::callout-\w+\s+[^\n]+\n[\s\S]*?\n:::/gi, '');
  text = text.replace(/:::pullquote\n[\s\S]*?\n:::/gi, '');
  text = text.replace(/:::tldr\n[\s\S]*?\n:::/gi, '');
  text = text.replace(/:::cta:::/gi, '');
  text = text.replace(/<Callout[\s\S]*?<\/Callout>/gi, '');
  text = text.replace(/<PullQuote>[\s\S]*?<\/PullQuote>/gi, '');
  text = text.replace(/<TLDR>[\s\S]*?<\/TLDR>/gi, '');
  text = text.replace(/<MidCTA\s*\/>/gi, '');
  text = text.replace(/<[^>]+>/g, ''); // Any remaining HTML/JSX tags

  // Remove markdown syntax
  text = text.replace(/^#{1,6}\s+/gm, '');       // Headings
  text = text.replace(/\*\*([^*]+)\*\*/g, '$1');  // Bold
  text = text.replace(/\*([^*]+)\*/g, '$1');       // Italic
  text = text.replace(/`([^`]+)`/g, '$1');         // Inline code
  text = text.replace(/```[\s\S]*?```/g, '');      // Code blocks
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'); // Links
  text = text.replace(/!\[([^\]]*)\]\([^)]+\)/g, '');  // Images
  text = text.replace(/^\|.*\|$/gm, '');           // Table rows
  text = text.replace(/^[-*+]\s+/gm, '');          // List markers
  text = text.replace(/^\d+\.\s+/gm, '');          // Numbered lists
  text = text.replace(/^>\s+/gm, '');              // Blockquotes
  text = text.replace(/---/g, '');                 // Horizontal rules

  // Clean up whitespace
  text = text.replace(/\n{3,}/g, '\n\n').trim();

  return text;
}

export default function ContentAudit({ content, topic, targetWordCount }: ContentAuditProps) {
  const [duplicates, setDuplicates] = useState<string[]>([]);
  const [items, setItems] = useState<AuditItem[]>([]);

  useEffect(() => {
    if (!content) return;

    const body = extractCleanText(content);
    const words = body.split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length;

    const target = targetWordCount.includes('1,000') ? 1000 : targetWordCount.includes('4,000') ? 4000 : 2500;
    const wcRatio = wordCount / target;

    // Readability — only on clean text
    const sentences = body.split(/[.!?]+/).filter((s) => s.trim().length > 5);
    const avgWordsPerSentence = wordCount / Math.max(sentences.length, 1);
    const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
    const avgSyllablesPerWord = syllables / Math.max(wordCount, 1);
    const fleschScore = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;
    const readabilityGrade = fleschScore > 60 ? 'pass' : fleschScore > 40 ? 'warn' : 'fail';

    // Keyword — search individual words of the topic, not exact phrase only
    const topicLower = topic.toLowerCase();
    const bodyLower = body.toLowerCase();
    const exactCount = bodyLower.split(topicLower).length - 1;

    // Also check individual keyword words (e.g. "AI" + "search" + "visibility")
    const topicWords = topicLower.split(/\s+/).filter(w => w.length > 2);
    const partialMatches = topicWords.filter(w => bodyLower.includes(w)).length;
    const keywordCoverage = topicWords.length > 0 ? Math.round((partialMatches / topicWords.length) * 100) : 0;

    const keywordStatus = exactCount >= 3 ? 'pass' : exactCount >= 1 ? 'pass' : keywordCoverage >= 80 ? 'pass' : keywordCoverage >= 50 ? 'warn' : 'fail';

    // H2 count — from raw content (needs markdown syntax)
    const rawBody = content.match(/^---[\s\S]*?---\s*/) ? content.slice(content.match(/^---[\s\S]*?---\s*/)![0].length) : content;
    const h2Count = (rawBody.match(/^##\s+/gm) || []).length;

    const hasFAQ = bodyLower.includes('faq') || (rawBody.match(/\?/g) || []).length >= 5;

    const auditItems: AuditItem[] = [
      {
        label: 'Word Count',
        status: wcRatio >= 0.85 ? 'pass' : wcRatio >= 0.6 ? 'warn' : 'fail',
        detail: `${wordCount.toLocaleString()} words (target: ${target.toLocaleString()})`,
      },
      {
        label: 'Readability',
        status: readabilityGrade as 'pass' | 'warn' | 'fail',
        detail: `Flesch score: ${Math.round(fleschScore)} — ${fleschScore > 60 ? 'Easy to read' : fleschScore > 40 ? 'Moderate' : 'Technical/Expert'}`,
      },
      {
        label: 'Primary Keyword',
        status: keywordStatus,
        detail: exactCount > 0
          ? `"${topic}" appears ${exactCount}x exact match`
          : `${keywordCoverage}% keyword coverage (${partialMatches}/${topicWords.length} words found)`,
      },
      {
        label: 'Heading Structure',
        status: h2Count >= 4 ? 'pass' : h2Count >= 2 ? 'warn' : 'fail',
        detail: `${h2Count} H2 sections found`,
      },
      {
        label: 'FAQ Section',
        status: hasFAQ ? 'pass' : 'warn',
        detail: hasFAQ ? 'FAQ content detected' : 'No FAQ section found',
      },
      {
        label: 'Avg Sentence Length',
        status: avgWordsPerSentence <= 22 ? 'pass' : avgWordsPerSentence <= 30 ? 'warn' : 'fail',
        detail: `${Math.round(avgWordsPerSentence)} words/sentence`,
      },
    ];

    // RAG Architecture Metrics
    const paragraphs = body.split(/\n\n+/).filter(p => p.trim().length > 20 && !p.trim().startsWith('#'));
    const oversizedParagraphs = paragraphs.filter(p => p.split(/\s+/).length > 200).length;
    const passageReady = paragraphs.length > 0 ? Math.round(((paragraphs.length - oversizedParagraphs) / paragraphs.length) * 100) : 0;

    auditItems.push({
      label: 'Passage Independence',
      status: passageReady >= 90 ? 'pass' : passageReady >= 70 ? 'warn' : 'fail',
      detail: `${passageReady}% of paragraphs are RAG-retrieval ready (≤200 words)`,
    });

    const boldStatements = (rawBody.match(/\*\*[^*]{15,}\*\*/g) || []).length;
    auditItems.push({
      label: 'Citation Readiness',
      status: boldStatements >= 5 ? 'pass' : boldStatements >= 2 ? 'warn' : 'fail',
      detail: `${boldStatements} bold definitive statements (AI-quotable)`,
    });

    const entityPattern = /[A-Z][a-zA-Z]+(?:\s[A-Z][a-zA-Z]+)+|[A-Z]{2,6}/g;
    const entityMentions = (body.match(entityPattern) || []).length;
    auditItems.push({
      label: 'Entity Density',
      status: entityMentions >= 15 ? 'pass' : entityMentions >= 8 ? 'warn' : 'fail',
      detail: `${entityMentions} entity mentions detected`,
    });

    // GEO-specific metrics
    const citationPattern = /\[([A-Z][^\]]{2,30}),\s*\d{4}\]/g;
    const citationCount = (rawBody.match(citationPattern) || []).length;
    auditItems.push({
      label: 'Source Citations',
      status: citationCount >= 3 ? 'pass' : citationCount >= 1 ? 'warn' : 'fail',
      detail: `${citationCount} [Source, Year] citations found`,
    });

    const h2Lines = rawBody.match(/^##\s+.+/gm) || [];
    const questionH2s = h2Lines.filter(h => h.includes('?')).length;
    auditItems.push({
      label: 'Question Headings',
      status: questionH2s >= 3 ? 'pass' : questionH2s >= 1 ? 'warn' : 'fail',
      detail: `${questionH2s}/${h2Lines.length} H2s are questions (triggers PAA + AI citations)`,
    });

    const hedgingWords = ['it seems', 'possibly', 'perhaps', 'maybe', 'might be', 'could be'];
    const hedgingCount = hedgingWords.reduce((sum, w) => sum + (bodyLower.split(w).length - 1), 0);
    auditItems.push({
      label: 'Answer Confidence',
      status: hedgingCount === 0 ? 'pass' : hedgingCount <= 2 ? 'warn' : 'fail',
      detail: hedgingCount === 0 ? 'No hedging language — strong AI citation signal' : `${hedgingCount} hedging phrases found (weakens AI citation)`,
    });

    setItems(auditItems);

    async function checkDuplicates() {
      const { data } = await supabase
        .from('articles')
        .select('title, slug')
        .ilike('title', `%${topic.split(' ').slice(0, 3).join('%')}%`);

      if (data && data.length > 0) {
        setDuplicates(data.map((a: any) => a.title));
      }
    }
    checkDuplicates();
  }, [content, topic, targetWordCount]);

  if (items.length === 0) return null;

  const passCount = items.filter((i) => i.status === 'pass').length;
  const score = Math.round((passCount / items.length) * 100);

  return (
    <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Content Audit</h4>
        <span className={`text-sm font-black ${score >= 80 ? 'text-emerald-500' : score >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
          {score}%
        </span>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3 py-1.5">
            {item.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
            {item.status === 'warn' && <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />}
            {item.status === 'fail' && <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold text-white">{item.label}</span>
              <span className="text-[10px] text-zinc-500 ml-2">{item.detail}</span>
            </div>
          </div>
        ))}
      </div>

      {duplicates.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mt-3">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Similar Articles Found</span>
          </div>
          {duplicates.map((title, i) => (
            <p key={i} className="text-xs text-amber-400/80 truncate">• {title}</p>
          ))}
        </div>
      )}
    </div>
  );
}

function countSyllables(word: string): number {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}
