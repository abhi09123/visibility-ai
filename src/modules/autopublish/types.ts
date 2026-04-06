export interface QueueItem {
  id: string;
  workspace_id: string;
  topic: string;
  persona: string;
  intent: string;
  cluster_type: string;
  tone: string;
  word_count: string;
  tags: string;
  cta_text: string;
  cta_link: string;
  parent_pillar: string;
  status: 'pending' | 'generating' | 'published' | 'failed';
  error_message?: string;
  article_slug?: string;
  scheduled_for?: string;
  created_at: string;
  published_at?: string;
}

export interface ScheduleConfig {
  id: string;
  workspace_id: string;
  enabled: boolean;
  frequency_days: number;
  publish_time: string; // HH:MM format
  default_persona: string;
  default_intent: string;
  default_tone: string;
  default_word_count: string;
  last_published_at?: string;
  next_publish_at?: string;
}
