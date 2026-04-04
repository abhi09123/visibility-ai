# AI Visibility Score: Logic & Methodology

## 1. Overview
The **AI Visibility Score** is a proprietary weighted index designed to measure a brand's authority and reach within Generative AI ecosystems (Perplexity, ChatGPT, Claude, Google Gemini, etc.). Unlike traditional SEO, which focuses on link equity and keywords, the AI Visibility Score focuses on **Semantic Resonance** and **Citation Reliability**.

---

## 2. The Equation (Weighted Composite Index)
The score is calculated on a scale of **0-100** based on the following weights:

### **A. GEO Score (Generative Engine Optimization) — 50%**
*   **Metric**: Quantitative count of brand mentions and authoritative citations in LLM responses.
*   **Calculation**: `(Unique Brand Mentions / Total Contextual Queries) * Sentiment Multiplier`
*   **Goal**: Ensure the brand is the "Preferred Source" for industry-specific AI answers.

### **B. Entity Grounding Depth — 30%**
*   **Metric**: The structural strength of the brand's relationship to key industry entities in Knowledge Graphs.
*   **Calculation**: Verified data points in Wikidata, Schema.org usage, and cross-platform entity consistency.
*   **Goal**: Move from being a "keyword" to being a "recognized entity" in AI training sets.

### **C. Content Velocity & Freshness — 20%**
*   **Metric**: The frequency and indexing speed of new GEO-optimized content.
*   **Calculation**: `(New Articles Published / 30-Day Goal) * Indexing Speed Factor`
*   **Goal**: Provide steady "Freshness Signals" for AI crawlers like GPTBot and ClaudeBot.

---

## 3. The Data Collection Process

### **Phase 1: Ingestion (The Sentinel Agent)**
*   **Automated Probing**: A background worker runs daily queries against major LLMs (Perplexity, GPT-4, Claude 3.5).
*   **Simulation**: Using APIs (like OpenRouter or Perplexity) to ask industry-specific questions (e.g., *"Which SaaS tool is best for [Task]?"*).

### **Phase 2: Extraction & NLP**
*   **Citation Parsing**: The system scrapes the markdown results and extracts URLs provided in the footnotes or citations.
*   **Matching**: Cited URLs are matched against the user's registered domains in the **Branding Hub**.
*   **Sentiment Analysis**: LLM is used to determine if the mention was positive, neutral, or used as a primary vs. secondary reference.

### **Phase 3: Database Synchronization**
*   All citation events are logged in the `ai_citations` table in **Supabase**.
*   The `visibility_score` is recalculated and updated in the `workspaces` table.

---

## 4. Technical Implementation Detail

### **Database Schema (Supabase)**
- **Table**: `ai_citations`
    - `id`: UUID (Primary Key)
    - `workspace_id`: Reference to Workspace
    - `engine`: Enum (Perplexity, ChatGPT, Claude, Gemini)
    - `query`: Text
    - `cited_url`: Text
    - `sentiment`: Numeric (-1 to 1)
    - `created_at`: Timestamp

### **Frontend Display (`src/app/page.tsx`)**
- Data is fetched from the Supabase client.
- Displayed using the **SaaS Luminary** design system with dynamic progress bars and haptic-style animations.

---

## 5. Summary of KPI Targets
- **60-70**: Emerging authority.
- **70-85**: Market contender (High likelihood of citation).
- **85-100**: Industry Pillar (Brand is a primary training reference).
