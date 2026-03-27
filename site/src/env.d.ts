/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly SANITY_PROJECT_ID: string;
  readonly SANITY_DATASET: string;
  readonly SANITY_API_TOKEN: string;
  readonly PUBLIC_SANITY_PROJECT_ID: string;
  readonly PUBLIC_SANITY_DATASET: string;
  readonly OPENAI_API_KEY: string;
  readonly LINKEDIN_ACCESS_TOKEN: string;
  readonly LINKEDIN_PERSON_URN: string;
  readonly CONVERTKIT_API_KEY: string;
  readonly CONVERTKIT_API_SECRET: string;
  readonly CONVERTKIT_INQUIRY_FORM_ID: string;
  readonly CONVERTKIT_LEAD_MAGNET_FORM_ID: string;
  readonly VONAGE_API_KEY: string;
  readonly VONAGE_API_SECRET: string;
  readonly VONAGE_FROM_NUMBER: string;
  readonly IVA_PHONE_NUMBER: string;
  readonly WEBHOOK_SECRET: string;
  readonly MAKE_WEBHOOK_URL: string;
  readonly PUBLIC_GA4_MEASUREMENT_ID: string;
  readonly PUBLIC_CLARITY_PROJECT_ID: string;
  readonly PUBLIC_SITE_URL: string;
  readonly PUBLIC_CALENDLY_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
