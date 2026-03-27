---
name: IVX Studio — AI Workshop Site
overview: Build an Astro-powered, luxury-branded SEO/GEO site for Iva Vukovic under the brand IVX Studio, focused entirely on her AI in Architecture workshops for architecture firm owners and decision makers. Sanity CMS drives all content, automation, and social publishing.
todos:
  - id: brand-design-tokens
    content: "Configure Tailwind with IVX Studio brand tokens: Midnight Blue #1F2A44, Warm Sand #F5F3EF, Pewter Grey #A9A9A9, Clay Rose #C9A28C, Brushed Bronze #A38C5E. Set up typography scale, spacing, and motion design system."
    status: completed
  - id: scaffold-astro
    content: Scaffold Astro project with Tailwind CSS, Vercel adapter, and TypeScript
    status: completed
  - id: scaffold-sanity
    content: Initialize Sanity Studio with blogPost, workshop, and socialDraft schemas
    status: completed
  - id: landing-page
    content: "Build landing page: Hero, WorkshopDetails, TargetAudience, Testimonials, CTA, ContactForm components"
    status: completed
  - id: blog-pages
    content: Build blog listing and blog post pages with Sanity data fetching
    status: completed
  - id: about-contact
    content: Build About and Contact/Book pages
    status: completed
  - id: seo-geo
    content: Implement JSON-LD structured data, llms.txt, sitemap, robots.txt, and OpenGraph meta tags
    status: completed
  - id: ai-draft-pipeline
    content: Build /api/generate-draft endpoint with OpenAI integration and Sanity draft creation
    status: completed
  - id: ai-image-generation
    content: Build /api/generate-image endpoint (DALL-E 3) for AI-generated marketing images + /api/og/[slug] dynamic branded OG card endpoint (@vercel/og). Add Generate Image button to Sanity Studio plugin.
    status: completed
  - id: email-signature
    content: Build branded HTML email signature using IVX Studio design tokens. Export as copy-paste HTML for Gmail/Outlook/Apple Mail and PNG fallback.
    status: completed
  - id: ai-draft-plugin
    content: Build custom Sanity Studio plugin with Generate AI Draft, Generate Image, and image preview panel
    status: completed
  - id: linkedin-automation
    content: Build /api/publish-social endpoint with LinkedIn UGC Posts API integration and Sanity webhook verification
    status: completed
  - id: houzz-automation
    content: "Build Make.com scenario: Sanity webhook → format post with image + caption + link → send Iva a mobile-ready notification (email + Vonage SMS) with deep link to Houzz post editor and pre-filled clipboard content"
    status: completed
  - id: convertkit-integration
    content: "Build ConvertKit API integration: subscriber sync from contact form/lead magnet, broadcast trigger on blog publish, tag-based nurture sequences"
    status: completed
  - id: vonage-integration
    content: "Build Vonage SMS API integration: booking confirmation SMS, workshop reminder SMS, new lead SMS alert to Iva"
    status: completed
  - id: deployment
    content: Configure Vercel deployment, environment variables, and Sanity hosted studio
    status: completed
  - id: marketing-skills-setup
    content: Install marketingskills via npx and run product-marketing-context to establish Iva's positioning baseline
    status: completed
  - id: marketing-skills-copy
    content: Run /copywriting and /page-cro on landing page; run /content-strategy for blog pillar topics; run /social-content for LinkedIn post templates
    status: completed
  - id: geo-audit
    content: Install geo-seo-claude skill and run /geo audit, /geo schema, /geo llmstxt, and /geo report against the deployed site; apply all recommended fixes
    status: completed
isProject: false
---

# IVX Studio — Full Site Plan

## Brand Identity

### Name: IVX Studio

**Why IVX:**

- **IV** = Iva Vukovic's initials — the identity is built in
- **X** = the intersection of traditional architecture and AI — exactly what the workshop teaches
- Geometric and architectural in feel — the X reads as a structural element
- Short, memorable, domain-friendly (`ivxstudio.com`)
- Signals authority and modernity to architecture firm owners and decision makers

**Runner-up considered:** IVARCH (more explicit, less edge), FORMA IVA (poetic but harder to spell)

**Tagline options** (for `/page-cro` skill to test):

- *"Where Architecture Meets Intelligence"*
- *"Future-Proof Your Firm."*
- *"Built for the Future of Practice"*

### Color Palette


| Token          | Hex       | Tailwind Name    | Use                                               |
| -------------- | --------- | ---------------- | ------------------------------------------------- |
| Midnight Blue  | `#1F2A44` | `brand-midnight` | Primary backgrounds, headers, CTA buttons         |
| Warm Sand      | `#F5F3EF` | `brand-sand`     | Main page background, card fills                  |
| Pewter Grey    | `#A9A9A9` | `brand-pewter`   | Secondary text, borders, dividers                 |
| Clay Rose      | `#C9A28C` | `brand-clay`     | Accent — testimonials, lifestyle tags, highlights |
| Brushed Bronze | `#A38C5E` | `brand-bronze`   | Premium details — icons, hover states, logo mark  |


### Typography

- **Display / Headers:** Cormorant Garamond — editorial, architectural, luxury
- **Body:** DM Sans — clean, modern, highly readable at small sizes
- **Monospace accents:** JetBrains Mono — used sparingly for AI/data elements

### Visual Language

- Generous negative space on Warm Sand backgrounds
- Full-bleed Midnight Blue hero sections with Brushed Bronze geometric line details
- Clay Rose used as a "warmth signal" near human elements (testimonials, Iva's photo, quotes)
- Subtle grain texture overlay on hero sections for depth
- Thin horizontal rules in Pewter Grey as architectural dividers

## Tech Stack

- **Astro** (hybrid rendering, Vercel adapter) — static for marketing pages, SSR for dynamic content, Vercel Functions for API routes
- **[geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude)** — Claude Code skill for GEO auditing, schema generation, llms.txt validation, AI citability scoring, and client-ready PDF reports
- **[marketingskills](https://github.com/coreyhaines31/marketingskills)** — Claude Code skill suite for copywriting, CRO, content strategy, social content, SEO, lead magnets, pricing, and sales enablement
- **Sanity.io** (free tier) — headless CMS for blog posts, workshops, and social queue
- **Tailwind CSS** — styling
- **OpenAI API** — AI draft generation (GPT-4o) + image generation (DALL-E 3)
- **LinkedIn UGC Posts API** — automated social publishing
- **Houzz** — no public content-posting API exists; automated via Make.com/Zapier webhook (or manual)
- **ConvertKit API** — email subscriber management, broadcast sending, tag-based nurture sequences
- **Vonage SMS API** — booking confirmations, workshop reminders, new lead alerts to Iva
- **Microsoft Clarity** (free forever) — heatmaps, session recordings, AI behaviour summaries, rage-click detection; integrates with GA4
- **Google Analytics 4** — traffic, conversions, audience attribution
- **Vercel Analytics** — Core Web Vitals and page performance (built into Vercel, zero config)

## Project Structure

```
ai-arch/
├── site/                      # Astro application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── index.astro                # Homepage — workshop-focused hero
│   │   │   ├── workshops/
│   │   │   │   ├── index.astro            # All workshops listing
│   │   │   │   └── [slug].astro           # Individual workshop detail page
│   │   │   ├── blog/index.astro
│   │   │   ├── blog/[slug].astro
│   │   │   ├── resources/
│   │   │   │   └── index.astro            # Lead magnet: AI Readiness Checklist
│   │   │   ├── about.astro
│   │   │   ├── contact.astro
│   │   │   └── api/
│   │   │       ├── publish-social.ts  # Sanity webhook → LinkedIn + ConvertKit broadcast
│   │   │       ├── generate-draft.ts  # OpenAI draft generation endpoint
│   │   │       ├── generate-image.ts  # DALL-E 3 image generation → upload to Sanity assets
│   │   │       ├── og/[slug].ts       # @vercel/og dynamic branded social card per post
│   │   │       ├── subscribe.ts       # Contact form / lead magnet → ConvertKit subscriber
│   │   │       └── sms-notify.ts      # Vonage SMS: booking confirm, reminders, Iva alerts
│   │   ├── components/
│   │   │   ├── Hero.astro
│   │   │   ├── WorkshopCard.astro
│   │   │   ├── BlogCard.astro
│   │   │   ├── StructuredData.astro   # JSON-LD injector
│   │   │   └── ContactForm.astro
│   │   ├── layouts/
│   │   │   └── Base.astro             # Meta, OG tags, JSON-LD, canonical, GA4 + Clarity scripts
│   │   └── lib/
│   │       ├── sanity.ts              # Sanity client
│   │       ├── linkedin.ts            # LinkedIn API helper
│   │       ├── openai.ts              # OpenAI helper
│   │       ├── convertkit.ts          # ConvertKit API helper
│   │       ├── vonage.ts              # Vonage SMS API helper
│   │       └── image-gen.ts           # DALL-E 3 image generation helper
│   ├── public/
│   │   ├── llms.txt                   # GEO: AI navigation file
│   │   └── robots.txt
│   ├── astro.config.mjs
│   └── package.json
└── studio/                    # Sanity Studio
    ├── schemas/
    │   ├── blogPost.ts
    │   ├── workshop.ts
    │   └── socialDraft.ts
    ├── plugins/
    │   └── ai-draft-button/   # Custom Sanity plugin: "Generate AI Draft" button
    └── sanity.config.ts
```

## Site Structure & Pages

Every page is focused on converting architecture firm owners and decision makers into workshop attendees.

```
ivxstudio.com/
├── /                    # Homepage — workshop hero, social proof, CTA to book
├── /workshops/          # All workshops listing
│   └── /workshops/[slug]    # Individual workshop detail: curriculum, format, pricing, booking
├── /blog/               # Content hub — AI in architecture topics
│   └── /blog/[slug]
├── /about/              # Iva's credentials, expertise, philosophy
├── /contact/            # Inquiry form → ConvertKit + Vonage alert
└── /resources/          # Lead magnet: "AI Readiness Checklist for Architecture Firms"
```

### Page-by-page breakdown

- **Homepage** — Full-bleed Midnight Blue hero. "Is Your Firm AI-Ready?" headline. Workshop value prop, who it's for (firm owners and decision makers), social proof strip, single CTA to book a call or view workshops.
- **Workshops listing** — Cards for each available workshop format (half-day intro, full-day, multi-day intensive). Pulls live from Sanity.
- **Workshop detail** — Full curriculum, in-person format, duration, deliverables, FAQPage schema, pricing, Calendly embed for booking. SSR so pricing/availability stays live without redeploy.
- **Blog** — Pillar content hub. AI-assisted drafts reviewed by Iva on AI in architecture, firm digital transformation, industry trends.
- **Resources** — "AI Readiness Checklist for Architecture Firms" gated by email. ConvertKit lead capture feeds nurture sequence.
- **About** — Iva's credentials, architecture background, AI expertise. Clay Rose accent near personal photo and quotes.
- **Contact** — Inquiry form. Routes to ConvertKit `inquiry` tag + instant Vonage SMS to Iva.

## SEO / GEO Implementation

- **JSON-LD structured data** on every page:
  - `Person` (Iva Vukovic)
  - `Course` / `EducationalEvent` per workshop
  - `FAQPage` on landing page (answers questions LLMs ask about AI in architecture)
  - `Organization` schema for her consultancy
- `/llms.txt` — curated index of key pages (About, Workshop, top blog pillar posts, Contact)
- `sitemap.xml` — auto-generated by Astro
- **Semantic HTML** — `<article>`, `<section aria-label>`, `<h1>` hierarchy for AI crawlers
- **OpenGraph + Twitter Card** meta on every page for social sharing previews
- `**robots.txt`** — explicitly allows GPTBot, ClaudeBot, PerplexityBot, and other AI crawlers

## GEO Audit Workflow (geo-seo-claude)

After deployment, run the full audit suite against the live URL:

```
/geo audit <url>        # Full parallel audit: citability, crawlers, schema, brand, content
/geo schema <url>       # Validate and regenerate JSON-LD if needed
/geo llmstxt <url>      # Validate /llms.txt structure and completeness
/geo crawlers <url>     # Confirm all 14+ AI crawlers are allowed
/geo citability <url>   # Score each page's AI citation readiness (target: 134–167 word self-contained passages)
/geo report <url>       # Generate markdown GEO report for Iva
/geo report-pdf         # Generate client-ready PDF with score gauges and charts
```

The audit scores across 6 weighted categories:

- AI Citability & Visibility (25%) — are passages quote-ready for ChatGPT/Perplexity/Gemini?
- Brand Authority Signals (20%) — mentions on LinkedIn, Reddit, YouTube, Wikipedia
- Content Quality & E-E-A-T (20%) — expertise, experience, authoritativeness, trustworthiness
- Technical Foundations (15%) — Core Web Vitals, SSR correctness, mobile
- Structured Data (10%) — JSON-LD completeness and validity
- Platform Optimization (10%) — ChatGPT vs Google AI Overviews readiness

This audit is re-run on a recurring basis (monthly) so Iva can track her GEO score over time as she publishes more blog content.

## AI-Assisted Blog Pipeline

```
Iva clicks "Generate AI Draft" in Sanity Studio
        ↓
POST /api/generate-draft  (Astro endpoint)
        ↓
OpenAI API generates structured blog post
(title, intro, 3–5 sections, conclusion, CTA, meta description)
        ↓
Draft created in Sanity with status = "draft"
        ↓
Iva reviews, edits, approves in Sanity Studio
        ↓
Iva publishes → Sanity webhook fires
        ↓
POST /api/publish-social  (Astro endpoint)
        ↓
LinkedIn UGC Posts API → posts summary + link
Houzz → Make.com/Zapier automation (or manual notification)
```

## Social Automation Details

- **LinkedIn**: OAuth 2.0 personal access token (Iva's profile) stored as env var; UGC Posts API `/v2/ugcPosts` to publish text + article link
- **Houzz**: No public content-posting API exists (Zapier only supports "create lead/project", no scheduler supports it). Make.com scenario delivers a mobile-ready one-tap posting experience — full content pre-formatted, image attached, deep link to Houzz editor opens with one tap

## Central Command Architecture (Sanity as Hub)

Everything Iva does in Sanity Studio triggers the right downstream actions automatically. She never needs to log into LinkedIn, ConvertKit, or Vonage separately.

```
SANITY STUDIO (single control point)
│
├── Publish Blog Post
│   ├── → LinkedIn: post summary + link (UGC Posts API)
│   ├── → ConvertKit: send broadcast to subscriber list with excerpt + CTA
│   └── → Houzz: Make.com scenario (see below) → Iva taps to post in ~10 seconds
│
├── Publish / Update Workshop
│   ├── → Vercel: deploy hook regenerates static pages
│   ├── → ConvertKit: tag subscribers as "interested in [workshop name]"
│   └── → Vonage SMS: remind registered attendees of changes
│
├── Contact Form Submission (via /api/subscribe)
│   ├── → ConvertKit: add subscriber + apply tag "inquiry"
│   ├── → ConvertKit: start nurture sequence (5-email workflow)
│   └── → Vonage SMS: alert Iva instantly ("New inquiry from [name], [company]")
│
├── Lead Magnet Download (via /api/subscribe)
│   ├── → ConvertKit: add subscriber + apply tag "lead-magnet"
│   ├── → ConvertKit: deliver lead magnet + start nurture sequence
│   └── → Vonage SMS: alert Iva ("New lead: [name] downloaded AI Readiness Checklist")
│
└── Workshop Booking Confirmed (manual trigger in Sanity)
    ├── → ConvertKit: move to "registered" segment, stop nurture
    ├── → Vonage SMS to attendee: booking confirmation
    └── → Vonage SMS reminders: 7 days before, 1 day before workshop
```

## ConvertKit Sequences & Tags


| Tag             | Trigger             | Sequence                                                                                |
| --------------- | ------------------- | --------------------------------------------------------------------------------------- |
| `inquiry`       | Contact form submit | 5-email: intro → case study → workshop details → FAQ → book call                        |
| `lead-magnet`   | Checklist download  | 5-email: checklist tips → AI in arch intro → workshop invite → social proof → final CTA |
| `registered`    | Booking confirmed   | Pre-workshop: logistics, prep guide, what to expect                                     |
| `subscriber`    | Newsletter opt-in   | Weekly blog digest, no hard sell                                                        |
| `past-attendee` | Post-workshop       | Follow-up: resources, referral ask, advanced workshop upsell                            |


## Environment Variables Required

```
SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_TOKEN
OPENAI_API_KEY                          # Used for: draft generation + DALL-E 3 image generation
LINKEDIN_ACCESS_TOKEN, LINKEDIN_PERSON_URN
CONVERTKIT_API_KEY, CONVERTKIT_API_SECRET
VONAGE_API_KEY, VONAGE_API_SECRET, VONAGE_FROM_NUMBER, IVA_PHONE_NUMBER
WEBHOOK_SECRET                          # Sanity → Astro webhook verification
```

## Rendering Strategy

Astro `output: "hybrid"` with `@astrojs/vercel` adapter — each page opts in or out of SSR:


| Page                  | Mode                           | Reason                                                    |
| --------------------- | ------------------------------ | --------------------------------------------------------- |
| `/` (homepage)        | Static (prerendered)           | Never changes without a deploy; fastest possible load     |
| `/about`              | Static (prerendered)           | Same as above                                             |
| `/contact`            | Static (prerendered)           | Form submission handled client-side                       |
| `/resources`          | Static (prerendered)           | Lead magnet page, no dynamic data                         |
| `/workshops`          | SSR + Vercel Edge Cache (60s)  | Fresh workshop listing from Sanity                        |
| `/workshops/[slug]`   | SSR + Vercel Edge Cache (120s) | Live availability/pricing from Sanity without redeploy    |
| `/blog`               | SSR + Vercel Edge Cache (60s)  | Always fresh blog list, cached at edge for performance    |
| `/blog/[slug]`        | SSR + Vercel Edge Cache (300s) | Fresh post content, cached to avoid repeated Sanity calls |
| `/api/generate-draft` | Vercel Function (SSR)          | Calls OpenAI, must be server-only                         |
| `/api/publish-social` | Vercel Function (SSR)          | Receives Sanity webhook, calls LinkedIn API, server-only  |
| `/api/subscribe`      | Vercel Function (SSR)          | ConvertKit subscriber add, server-only                    |
| `/api/sms-notify`     | Vercel Function (SSR)          | Vonage SMS dispatch, server-only                          |


Sanity webhooks also trigger [Vercel Deploy Hooks](https://vercel.com/docs/deployments/deploy-hooks) to revalidate static pages when workshop or about content changes.

## Deployment

- **Astro site** → Vercel (`@astrojs/vercel` adapter, hybrid rendering, edge caching)
- **Sanity Studio** → Sanity hosted (`sanity deploy`) — separate from Vercel
- Domain + SSL via Vercel

## AI Image Generation Pipeline

Two complementary image systems — one for AI-generated illustrative content, one for pixel-perfect branded cards.

### 1. DALL-E 3 — AI Content Images

Used for: blog post hero images, LinkedIn post visuals, ConvertKit email headers.

```
Iva clicks "Generate Image" in Sanity Studio
        ↓
POST /api/generate-image
  - input: post title + topic keywords + style prompt
  - style prompt locked to brand: "architectural photography style,
    deep blue tones, warm bronze accents, minimal, professional,
    high-end magazine editorial"
        ↓
DALL-E 3 generates 1792×1024 image
        ↓
Image uploaded to Sanity asset library
        ↓
Auto-attached to the blog post / workshop as coverImage
        ↓
Used automatically in:
  - Blog post hero
  - LinkedIn post (attached via UGC Posts API)
  - ConvertKit email header (linked from Sanity CDN)
  - Houzz Make.com payload (downloaded + attached)
```

### 2. @vercel/og — Dynamic Branded Social Cards

Used for: OpenGraph previews when any page link is shared on LinkedIn, in emails, iMessage, Slack.

Every page gets a unique auto-generated card at `/api/og/[slug]`:

```
Card layout (1200×630px):
┌─────────────────────────────────────────────────────────┐
│  [Midnight Blue #1F2A44 background]                     │
│                                                         │
│  [Brushed Bronze thin horizontal rule top]              │
│                                                         │
│  IVX STUDIO          [Bronze geometric X mark]          │
│  ─────────────────                                      │
│                                                         │
│  [Post/workshop title in Cormorant Garamond, 48px]      │
│  [Subtitle or excerpt in DM Sans, 20px, Pewter Grey]    │
│                                                         │
│  [Clay Rose tag: "AI in Architecture"]                  │
│                                                         │
│  [Brushed Bronze thin horizontal rule bottom]           │
│  ivxstudio.com                    Iva Vukovic            │
└─────────────────────────────────────────────────────────┘
```

No design tool needed. Every new blog post and workshop page automatically has a professional, on-brand social preview.

### Image Use Matrix


| Asset               | Source                      | Used In                                             |
| ------------------- | --------------------------- | --------------------------------------------------- |
| Blog hero image     | DALL-E 3                    | Blog page, LinkedIn post, email header              |
| Workshop hero image | DALL-E 3 or Iva's own photo | Workshop page, LinkedIn, email                      |
| OG social card      | `@vercel/og` (auto)         | LinkedIn link preview, email link preview, iMessage |
| Quote card          | `@vercel/og` variant        | LinkedIn carousel posts                             |
| Email header banner | DALL-E 3 (1200×400)         | ConvertKit broadcast header                         |


---

## Email Signature

A single branded HTML signature Iva uses across all email clients. Built from IVX Studio design tokens so it visually matches the site.

```
┌─────────────────────────────────────────────────────────┐
│  [3px Brushed Bronze left border]                       │
│                                                         │
│  Iva Vukovic                                            │
│  AI in Architecture — Workshop Facilitator              │
│  IVX Studio                                             │
│                                                         │
│  ──────────────────────                                 │
│                                                         │
│  [phone]  ·  [email]  ·  ivxstudio.com                  │
│  [LinkedIn icon]  [Houzz icon]                          │
│                                                         │
│  ──────────────────────                                 │
│  📅 Book a discovery call → [Calendly link]             │
│  📥 Free: AI Readiness Checklist for Architecture Firms │
└─────────────────────────────────────────────────────────┘
```

**Delivered as:**

- Raw HTML file (`email-signature.html`) — paste into Gmail Settings → Signature
- Outlook-compatible version (table-based layout, inline styles only)
- PNG fallback (1200×400) for clients that block HTML
- Hosted at `ivxstudio.com/signature` so it can be updated without resending

**Colors used:** Midnight Blue text `#1F2A44`, Brushed Bronze accent border `#A38C5E`, Warm Sand background `#F5F3EF`, Pewter Grey dividers `#A9A9A9`

---

## Houzz Make.com Scenario

Houzz has no public content-posting API — no scheduler (Publer, Buffer, Hootsuite) supports it. The automation gets as close as technically possible:

```
Sanity publishes blog post
        ↓
Astro /api/publish-social fires
        ↓
Make.com webhook receives payload
        ↓
Make.com scenario:
  1. Formats Houzz-optimized caption (title + 2-line excerpt + URL + hashtags)
  2. Downloads the post's cover image from Sanity CDN
  3. Sends Iva an SMS via Vonage:
     "New post ready for Houzz: [title]
      Caption copied to clipboard →
      Open Houzz: https://www.houzz.com/ideabooks/new"
  4. Sends Iva a formatted HTML email with:
     - Cover image attached
     - Caption in a copy-ready box
     - One-click "Open Houzz Editor" button (deep link)
     - Checklist: paste caption → upload image → publish
```

**Net result:** Iva receives a notification on her phone. She taps the Houzz link, pastes the pre-written caption (already in clipboard from SMS), uploads the attached image, hits publish. Total time: ~15 seconds. This is the maximum automation possible given Houzz's closed platform.

**Future option:** If Houzz ever opens an API or a supported scheduler adds it, the Make.com scenario is already in place and can be extended to a full zero-touch post with a single module swap.

## marketingskills Workflow

Install once via:

```
npx skills add coreyhaines31/marketingskills
```

Relevant skills and when they are used during this project:

**Foundation (run first)**

- `product-marketing-context` — establishes Iva's positioning: target audience (architecture firm owners/decision makers), value prop, competitive differentiation, tone of voice. Every other skill reads this first.

**Landing Page**

- `copywriting` — write Hero, value prop, benefits, and CTA copy aligned to architecture firm owners
- `page-cro` — audit landing page for conversion friction; optimize headline hierarchy, social proof placement, CTA wording
- `marketing-psychology` — apply urgency, authority, and social proof principles to workshop sign-up flow
- `pricing-strategy` — structure workshop pricing tiers (half-day intro, full-day, multi-day intensive, retainer follow-up)
- `lead-magnets` — design the "AI Readiness Checklist for Architecture Firms" lead magnet for email capture before booking

**Blog & Content**

- `content-strategy` — build pillar content plan targeting architecture firm owners (topic clusters: AI tools, ROI of AI, digital transformation in AEC industry)
- `ai-seo` — optimize each blog post for AI search citations (AEO/GEO/LLMO) alongside traditional SEO
- `social-content` — generate LinkedIn post templates from each published blog post (feeds into automated social pipeline)

**Outbound & Sales**

- `cold-email` — write B2B outreach sequences targeting architecture firm principals and studio directors
- `sales-enablement` — create workshop one-pager, objection handling doc, and follow-up email scripts for Iva
- `launch-strategy` — plan the site launch: ProductHunt, LinkedIn announcement, press outreach to architecture trade media

**Ongoing Optimization**

- `seo-audit` — periodic technical SEO review alongside the geo-seo-claude GEO audit
- `email-sequence` — build nurture sequence for leads who download the lead magnet but haven't booked

## Analytics Stack

Three layers that work together — each answers a different question:


| Tool                   | Answers                                                                          | Cost            |
| ---------------------- | -------------------------------------------------------------------------------- | --------------- |
| **Vercel Analytics**   | Is the site fast? Which pages have worst Core Web Vitals?                        | Free (built in) |
| **Google Analytics 4** | Where does traffic come from? Which pages convert? What's the funnel drop-off?   | Free            |
| **Microsoft Clarity**  | Why do visitors leave? Where do they click, scroll, rage-click, or get confused? | Free forever    |


**Clarity specifically enables:**

- Watch real session recordings of architecture firm owners visiting the workshop page — see exactly where they hesitate before booking
- Heatmaps on the homepage hero and workshop detail CTA to validate copy and layout decisions made with `page-cro` skill
- AI behaviour summaries: one-click "what did users struggle with today?" — no manual analysis
- Rage-click detection: instant alert when form or CTA elements are broken
- GA4 integration: Clarity sessions are linked to GA4 events so you can filter recordings by traffic source (e.g. "show me only LinkedIn referral sessions")

All three scripts load in `Base.astro` — one layout file, three analytics tools, zero performance impact (all deferred/async).

## Target Audience SEO Keywords (Seed List)

- "AI workshop for architecture firms"
- "AI in architecture training"
- "artificial intelligence for architects"
- "digital transformation architecture company"
- "AI tools for architectural practice"

