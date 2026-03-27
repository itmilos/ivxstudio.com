# Make.com Houzz Automation Scenario

## Overview

When a blog post is published in Sanity, the site's `/api/publish-social` endpoint automatically forwards the post data to Make.com. This scenario formats the content for Houzz and delivers it to Iva as a ready-to-paste notification — reducing Houzz posting to ~15 seconds.

## Make.com Scenario Setup

### Step 1: Create a new Scenario in Make.com

1. Go to [make.com](https://make.com) and create a free account
2. Click **Create a new scenario**
3. Name it: `IVX Studio — Houzz Post Notification`

### Step 2: Add a Webhook trigger

1. Search for **Webhooks** → **Custom webhook**
2. Click **Add** → name it `IVX Houzz Trigger`
3. Copy the webhook URL → paste it as `MAKE_WEBHOOK_URL` in Vercel env vars
4. Set the data structure (click **Determine data structure**) with this sample:

```json
{
  "title": "How AI is Transforming Architecture Firms in 2026",
  "excerpt": "Architecture firms that lead AI adoption outperform their peers by 40%...",
  "postUrl": "https://ivxstudio.com/blog/ai-transforming-architecture-firms",
  "coverImageUrl": "https://cdn.sanity.io/images/...",
  "platform": "houzz"
}
```

### Step 3: Add a Filter

Add a filter after the webhook: **platform equals houzz**

### Step 4: Add HTTP — Make a Request (download image)

1. Add **HTTP → Get a file**
2. URL: `{{1.coverImageUrl}}`
3. This downloads the cover image to attach to the email

### Step 5: Add Email (Gmail/Outlook) module

1. Add **Gmail → Send an Email** (or Outlook → Send an Email)
2. **To**: `hello@ivxstudio.com` (Iva's email)
3. **Subject**: `[Houzz Ready] {{1.title}}`
4. **Body (HTML)**:

```html
<div style="font-family:Arial,sans-serif;max-width:600px;">
  <div style="background:#1F2A44;padding:24px;color:#F5F3EF;">
    <p style="margin:0;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#A38C5E;">IVX Studio · Houzz Post Ready</p>
    <h2 style="margin:12px 0 0;font-size:22px;font-weight:400;">{{1.title}}</h2>
  </div>
  <div style="padding:24px;background:#F5F3EF;border:1px solid #e5e5e5;">
    <p><strong>Caption (copy and paste this):</strong></p>
    <div style="background:white;border:1px solid #A38C5E;padding:16px;font-size:14px;line-height:1.6;">
{{1.title}}

{{1.excerpt}}

Read the full article: {{1.postUrl}}

#AIinArchitecture #ArchitectureFirms #AIWorkshop #DigitalTransformation #IVXStudio
    </div>
    <p style="margin-top:24px;">
      <a href="https://www.houzz.com/ideabooks/new"
         style="display:inline-block;background:#1F2A44;color:#F5F3EF;padding:12px 24px;text-decoration:none;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;">
        Open Houzz Editor →
      </a>
    </p>
    <p style="font-size:12px;color:#A9A9A9;">Steps: 1) Copy caption above · 2) Click Open Houzz Editor · 3) Paste caption · 4) Upload the attached image · 5) Publish</p>
  </div>
</div>
```

5. **Attachment**: Select the file downloaded in Step 4

### Step 6: Add Vonage SMS module

1. Add **HTTP → Make a Request**
2. **URL**: `https://ivxstudio.com/api/sms-notify`
3. **Method**: POST
4. **Body** (JSON):

```json
{
  "action": "alert_iva",
  "message": "Houzz post ready: {{1.title}} — Check email for caption + image. Open: https://www.houzz.com/ideabooks/new"
}
```

### Step 7: Activate the Scenario

1. Click **Save**
2. Toggle the scenario **ON**
3. Test by publishing a blog post in Sanity

## Result

When Iva publishes a blog post:
1. LinkedIn posts automatically (zero effort)
2. ConvertKit broadcast sends automatically (zero effort)
3. Make.com sends Iva an email with the caption pre-written + image attached + Houzz deep link
4. Iva gets an SMS alert
5. Iva taps the link, pastes the caption, uploads the image → **~15 seconds**
