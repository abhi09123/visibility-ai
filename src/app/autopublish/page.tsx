"use client";

import React, { useState, useEffect } from 'react';
import {
  CalendarClock,
  Plus,
  Trash2,
  Play,
  Pause,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock,
  Zap,
  RotateCcw,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';
import type { QueueItem, ScheduleConfig } from '@/modules/autopublish/types';

const DEFAULT_CONFIG: Partial<ScheduleConfig> = {
  enabled: false,
  frequency_days: 2,
  publish_time: '09:00',
  default_persona: 'Intermediate',
  default_intent: 'Informational',
  default_tone: 'Professional',
  default_word_count: '~2,500 (Standard)',
};

export default function AutoPublishPage() {
  const { workspaceId } = useWorkspace();
  const [config, setConfig] = useState<Partial<ScheduleConfig>>(DEFAULT_CONFIG);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [bulkTopics, setBulkTopics] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [newTopic, setNewTopic] = useState('');

  // Load config + queue
  useEffect(() => {
    if (!workspaceId) return;
    async function load() {
      const { data: cfgData } = await supabase
        .from('autopublish_config')
        .select('*')
        .eq('workspace_id', workspaceId)
        .single();

      if (cfgData) setConfig(cfgData);

      const { data: queueData } = await supabase
        .from('autopublish_queue')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('created_at', { ascending: true });

      if (queueData) setQueue(queueData as QueueItem[]);
      setLoading(false);
    }
    load();
  }, [workspaceId]);

  // Save schedule config
  const saveConfig = async () => {
    setSaving(true);
    const payload = {
      ...config,
      id: config.id || `config-${workspaceId}`,
      workspace_id: workspaceId,
    };

    await supabase
      .from('autopublish_config')
      .upsert([payload], { onConflict: 'id' });

    setSaving(false);
  };

  // Add single topic
  const addTopic = async () => {
    if (!newTopic.trim()) return;
    const { data } = await supabase
      .from('autopublish_queue')
      .insert([{
        workspace_id: workspaceId,
        topic: newTopic.trim(),
        status: 'pending',
        persona: config.default_persona || 'Intermediate',
        intent: config.default_intent || 'Informational',
        cluster_type: 'Pillar Page',
        tone: config.default_tone || 'Professional',
        word_count: config.default_word_count || '~2,500 (Standard)',
        tags: '',
        cta_text: '',
        cta_link: '',
        parent_pillar: '',
      }])
      .select();

    if (data) setQueue([...queue, ...data as QueueItem[]]);
    setNewTopic('');
  };

  // Bulk add topics
  const addBulkTopics = async () => {
    const topics = bulkTopics.split('\n').map(t => t.trim()).filter(Boolean);
    if (topics.length === 0) return;

    const items = topics.map(topic => ({
      workspace_id: workspaceId,
      topic,
      status: 'pending' as const,
      persona: config.default_persona || 'Intermediate',
      intent: config.default_intent || 'Informational',
      cluster_type: 'Pillar Page',
      tone: config.default_tone || 'Professional',
      word_count: config.default_word_count || '~2,500 (Standard)',
      tags: '',
      cta_text: '',
      cta_link: '',
      parent_pillar: '',
    }));

    const { data } = await supabase
      .from('autopublish_queue')
      .insert(items)
      .select();

    if (data) setQueue([...queue, ...data as QueueItem[]]);
    setBulkTopics('');
    setShowBulk(false);
  };

  // Remove topic
  const removeTopic = async (id: string) => {
    await supabase.from('autopublish_queue').delete().eq('id', id);
    setQueue(queue.filter(q => q.id !== id));
  };

  // Retry failed
  const retryTopic = async (id: string) => {
    await supabase.from('autopublish_queue').update({ status: 'pending', error_message: null }).eq('id', id);
    setQueue(queue.map(q => q.id === id ? { ...q, status: 'pending' as const, error_message: undefined } : q));
  };

  // Manual trigger
  const triggerNow = async () => {
    setProcessing(true);
    try {
      const res = await fetch('/api/autopublish', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        // Refresh queue
        const { data: queueData } = await supabase
          .from('autopublish_queue')
          .select('*')
          .eq('workspace_id', workspaceId)
          .order('created_at', { ascending: true });
        if (queueData) setQueue(queueData as QueueItem[]);

        // Refresh config
        const { data: cfgData } = await supabase
          .from('autopublish_config')
          .select('*')
          .eq('workspace_id', workspaceId)
          .single();
        if (cfgData) setConfig(cfgData);
      } else {
        alert(data.message || data.error || 'Nothing to publish');
      }
    } catch (err: any) {
      alert('Failed: ' + err.message);
    }
    setProcessing(false);
  };

  const pendingCount = queue.filter(q => q.status === 'pending').length;
  const publishedCount = queue.filter(q => q.status === 'published').length;
  const failedCount = queue.filter(q => q.status === 'failed').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">

      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <CalendarClock className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-black tracking-tight text-foreground italic uppercase">Auto Publisher</h1>
          </div>
          <p className="text-muted-foreground font-medium italic">Set it and forget it. Queue topics, configure schedule, publish on autopilot.</p>
        </div>
        <button
          onClick={triggerNow}
          disabled={processing || pendingCount === 0}
          className="bg-primary hover:bg-primary/95 text-white px-8 py-4 rounded-2xl text-sm font-black flex items-center gap-3 self-start transition-all shadow-xl shadow-primary/20 disabled:opacity-50 uppercase italic tracking-widest"
        >
          {processing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
          {processing ? 'Publishing...' : 'Publish Next Now'}
        </button>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: 'Pending', value: pendingCount, color: 'text-blue-500' },
          { label: 'Published', value: publishedCount, color: 'text-emerald-500' },
          { label: 'Failed', value: failedCount, color: 'text-red-500' },
          { label: 'Schedule', value: config.enabled ? `Every ${config.frequency_days}d` : 'Off', color: config.enabled ? 'text-primary' : 'text-muted-foreground' },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border/40 rounded-2xl p-6">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">{stat.label}</p>
            <p className={cn("text-2xl font-black mt-1", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Schedule Config */}
        <div className="bg-card border border-border/40 rounded-[2rem] p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-foreground uppercase italic tracking-tight">Schedule</h2>
            <button
              onClick={() => {
                const updated = { ...config, enabled: !config.enabled };
                setConfig(updated);
              }}
              className={cn(
                "w-12 h-6 rounded-full relative transition-colors",
                config.enabled ? "bg-primary" : "bg-muted"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                config.enabled ? "right-1" : "left-1"
              )} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-2">Publish Every</label>
              <select
                value={config.frequency_days}
                onChange={(e) => setConfig({ ...config, frequency_days: parseInt(e.target.value) })}
                className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none appearance-none"
              >
                <option value={1}>Every Day</option>
                <option value={2}>Every 2 Days</option>
                <option value={3}>Every 3 Days</option>
                <option value={5}>Every 5 Days</option>
                <option value={7}>Every Week</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-2">Time of Day</label>
              <input
                type="time"
                value={config.publish_time}
                onChange={(e) => setConfig({ ...config, publish_time: e.target.value })}
                className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-2">Default Tone</label>
              <select
                value={config.default_tone}
                onChange={(e) => setConfig({ ...config, default_tone: e.target.value })}
                className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none appearance-none"
              >
                <option>Professional</option>
                <option>Casual</option>
                <option>Technical</option>
                <option>Friendly</option>
                <option>Authoritative</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-2">Default Word Count</label>
              <select
                value={config.default_word_count}
                onChange={(e) => setConfig({ ...config, default_word_count: e.target.value })}
                className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none appearance-none"
              >
                <option>~1,000 (Short)</option>
                <option>~2,500 (Standard)</option>
                <option>~4,000 (Deep Dive)</option>
              </select>
            </div>
          </div>

          {config.next_publish_at && (
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
              <p className="text-[10px] font-black text-primary uppercase tracking-widest">Next Publish</p>
              <p className="text-sm font-bold text-foreground mt-1">
                {new Date(config.next_publish_at).toLocaleString()}
              </p>
            </div>
          )}

          <button
            onClick={saveConfig}
            disabled={saving}
            className="w-full bg-foreground text-background font-black py-3 rounded-xl text-sm transition-all disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Schedule'}
          </button>
        </div>

        {/* Topic Queue */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-foreground uppercase italic tracking-tight">Topic Queue</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setShowBulk(!showBulk)}
                className="bg-secondary border border-border/40 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all"
              >
                {showBulk ? 'Single Add' : 'Bulk Add'}
              </button>
            </div>
          </div>

          {/* Add Topic Input */}
          {showBulk ? (
            <div className="space-y-3">
              <textarea
                value={bulkTopics}
                onChange={(e) => setBulkTopics(e.target.value)}
                rows={6}
                placeholder={"One topic per line:\nThe future of GEO in 2026\nHow AI search engines rank content\nEntity SEO vs keyword SEO..."}
                className="w-full bg-card border border-border/40 rounded-2xl p-6 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30"
              />
              <button
                onClick={addBulkTopics}
                className="bg-primary text-white px-6 py-3 rounded-xl text-sm font-black uppercase italic tracking-widest"
              >
                Add {bulkTopics.split('\n').filter(t => t.trim()).length} Topics
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTopic()}
                placeholder="Enter a topic..."
                className="flex-1 bg-card border border-border/40 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30"
              />
              <button
                onClick={addTopic}
                className="bg-primary text-white px-6 rounded-2xl font-black"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Queue List */}
          <div className="bg-card border border-border/40 rounded-[2rem] overflow-hidden">
            {queue.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-sm font-black text-muted-foreground italic uppercase">Queue is empty</p>
                <p className="text-xs text-muted-foreground/50 mt-1">Add topics above to start the autopilot.</p>
              </div>
            ) : (
              <div className="divide-y divide-border/20">
                {queue.map((item, idx) => (
                  <div key={item.id} className="flex items-center gap-4 px-6 py-4 group hover:bg-secondary/30 transition-all">
                    <span className="text-xs font-black text-muted-foreground/30 w-6 text-center">{idx + 1}</span>

                    {/* Status icon */}
                    {item.status === 'pending' && <Clock className="w-4 h-4 text-blue-500 shrink-0" />}
                    {item.status === 'generating' && <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />}
                    {item.status === 'published' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                    {item.status === 'failed' && <XCircle className="w-4 h-4 text-red-500 shrink-0" />}

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">{item.topic}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={cn(
                          "text-[9px] font-black uppercase tracking-widest",
                          item.status === 'pending' ? 'text-blue-500' :
                          item.status === 'generating' ? 'text-primary' :
                          item.status === 'published' ? 'text-emerald-500' :
                          'text-red-500'
                        )}>
                          {item.status}
                        </span>
                        {item.published_at && (
                          <span className="text-[9px] text-muted-foreground/50">
                            {new Date(item.published_at).toLocaleDateString()}
                          </span>
                        )}
                        {item.error_message && (
                          <span className="text-[9px] text-red-400 truncate max-w-[200px]">{item.error_message}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.status === 'failed' && (
                        <button onClick={() => retryTopic(item.id)} className="p-2 text-muted-foreground hover:text-primary transition-colors">
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                      {(item.status === 'pending' || item.status === 'failed') && (
                        <button onClick={() => removeTopic(item.id)} className="p-2 text-muted-foreground hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
