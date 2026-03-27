# IVX Studio — Deployment Guide

## Overview

- **Astro site** → Vercel (serverless + static hybrid)
- **Sanity Studio** → Sanity hosted (separate URL)
- **Domain** → `ivxstudio.com` via Vercel

---

## Step 1: Set up Sanity

1. Go to [sanity.io](https://sanity.io) and create a free account
2. Create a new project: **IVX Studio**
3. Note your **Project ID** and set dataset to `production`
4. Generate an API token with **Editor** permissions at: `manage.sanity.io → your project → API → Tokens`
5. Deploy the studio:
   ```bash
   cd studio
   npm install
   npx sanity init --env   # follow prompts to add your project ID
   npx sanity deploy       # deploys to ivxstudio.sanity.studio
   ```
6. Add environment variable to studio (create `studio/.env`):
   ```
   SANITY_STUDIO_PROJECT_ID=your_project_id
   SANITY_STUDIO_DATASET=production
   SANITY_STUDIO_SITE_URL=https://ivxstudio.com
   ```

---

## Step 2: Set up Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Import the `ai-arch` repository → select the **root** directory
3. Vercel auto-detects the `vercel.json` config (builds from `site/`)
4. Before first deploy, add all environment variables (see below)

---

## Step 3: Environment Variables in Vercel

In your Vercel project → Settings → Environment Variables, add:

| Variable | Value | Where to get it |
|---|---|---|
| `PUBLIC_SANITY_PROJECT_ID` | `your_project_id` | Sanity dashboard |
| `PUBLIC_SANITY_DATASET` | `production` | Sanity dashboard |
| `SANITY_PROJECT_ID` | `your_project_id` | Sanity dashboard |
| `SANITY_DATASET` | `production` | Sanity dashboard |
| `SANITY_API_TOKEN` | `sk-...` | Sanity → API → Tokens |
| `OPENAI_API_KEY` | `sk-...` | platform.openai.com |
| `LINKEDIN_ACCESS_TOKEN` | `AQV...` | LinkedIn Developer Apps |
| `LINKEDIN_PERSON_URN` | `urn:li:person:xxx` | LinkedIn API |
| `CONVERTKIT_API_KEY` | `...` | kit.com → Settings → API |
| `CONVERTKIT_API_SECRET` | `...` | kit.com → Settings → API |
| `CONVERTKIT_INQUIRY_FORM_ID` | `123456` | Kit → Forms |
| `CONVERTKIT_LEAD_MAGNET_FORM_ID` | `123456` | Kit → Forms |
| `VONAGE_API_KEY` | `...` | dashboard.nexmo.com |
| `VONAGE_API_SECRET` | `...` | dashboard.nexmo.com |
| `VONAGE_FROM_NUMBER` | `IVXStudio` | Vonage dashboard |
| `IVA_PHONE_NUMBER` | `+1...` | Iva's mobile number |
| `WEBHOOK_SECRET` | `random-secret` | Generate: `openssl rand -hex 32` |
| `MAKE_WEBHOOK_URL` | `https://hook.make.com/...` | Make.com → Scenario → Webhook |
| `PUBLIC_GA4_MEASUREMENT_ID` | `G-XXXXXXXXXX` | Google Analytics |
| `PUBLIC_CLARITY_PROJECT_ID` | `xxxxx` | clarity.microsoft.com |
| `PUBLIC_SITE_URL` | `https://ivxstudio.com` | Your domain |
| `PUBLIC_CALENDLY_URL` | `https://calendly.com/...` | Calendly embed link |

---

## Step 4: Custom Domain

1. Vercel → your project → Settings → Domains
2. Add `ivxstudio.com` and `www.ivxstudio.com`
3. Update DNS at your registrar with the CNAME/A records Vercel provides

---

## Step 5: Sanity Webhooks

Set up the webhook so publishing triggers LinkedIn + ConvertKit + Houzz:

1. Sanity dashboard → your project → API → Webhooks → Add webhook
2. **Name**: Publish Blog Post  
3. **URL**: `https://ivxstudio.com/api/publish-social`
4. **HTTP method**: POST
5. **Trigger on**: `Create`, `Update`
6. **Filter**: `_type == "blogPost" && status == "published"`
7. **Secret**: paste the value of `WEBHOOK_SECRET`
8. Click **Save**

---

## Step 6: Platform Signups Checklist

| Platform | Priority | Cost | URL |
|---|---|---|---|
| Sanity.io | ✅ Must-have | Free | sanity.io |
| Vercel | ✅ Must-have | Free | vercel.com |
| OpenAI | ✅ Must-have | ~$20/mo | platform.openai.com |
| LinkedIn Developer | ✅ Must-have | Free | linkedin.com/developers |
| ConvertKit (Kit) | ✅ Must-have | Free to 1k | kit.com |
| Vonage (Nexmo) | ✅ Must-have | Pay-as-go ~$0.008/SMS | vonage.com |
| Make.com | ✅ Must-have | Free to 1k ops/mo | make.com |
| Google Analytics 4 | Recommended | Free | analytics.google.com |
| Microsoft Clarity | Recommended | Free | clarity.microsoft.com |
| Calendly | Recommended | Free to start | calendly.com |
| Houzz Pro | Optional | Free | houzz.com |

---

## Step 7: Post-Deploy Checklist

- [ ] Site loads at `ivxstudio.com`
- [ ] `/workshops` loads from Sanity (create a test workshop first)
- [ ] `/blog` loads from Sanity (create a test post first)
- [ ] Contact form submission → ConvertKit subscriber + Iva SMS
- [ ] Lead magnet form submission → ConvertKit subscriber + Iva SMS
- [ ] Publish a test blog post in Sanity → LinkedIn posts + ConvertKit broadcast
- [ ] `/api/og/home` returns a branded 1200×630 image
- [ ] `/llms.txt` is accessible
- [ ] `/sitemap-index.xml` is accessible
- [ ] Microsoft Clarity shows sessions in dashboard

---

## Marketing Skills (run after deploy)

```bash
# Install marketingskills
npx skills add coreyhaines31/marketingskills

# Establish positioning baseline
/product-marketing-context

# Optimize landing page copy
/copywriting
/page-cro

# Plan content strategy
/content-strategy

# Generate LinkedIn templates
/social-content
```

## GEO Audit (run after deploy)

```bash
# Install geo-seo-claude skill
npx skills add zubair-trabzada/geo-seo-claude

# Full audit
/geo audit https://ivxstudio.com
/geo schema https://ivxstudio.com
/geo llmstxt https://ivxstudio.com
/geo citability https://ivxstudio.com
/geo report https://ivxstudio.com
```
