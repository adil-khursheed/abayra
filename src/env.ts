import { createEnv } from '@t3-oss/env-nextjs'
import { vercel } from '@t3-oss/env-nextjs/presets-zod'
import { z } from 'zod'

export const env = createEnv({
  extends: [vercel()],
  server: {
    PAYLOAD_SECRET: z.string().min(1, 'PAYLOAD_SECRET is required'),
    DATABASE_URL: z.url(),
    COMPANY_NAME: z.string().min(1, 'COMPANY_NAME is required'),
    TWITTER_CREATOR: z.string().min(1, 'TWITTER_CREATOR is required'),
    TWITTER_SITE: z.url(),
    SITE_NAME: z.string().min(1, 'SITE_NAME is required'),
    PREVIEW_SECRET: z.string().min(1, 'PREVIEW_SECRET is required'),
    STRIPE_SECRET_KEY: z.string().min(1, 'STRIPE_SECRET_KEY is required'),
    STRIPE_WEBHOOKS_SIGNING_SECRET: z.string().min(1, 'STRIPE_WEBHOOKS_SIGNING_SECRET is required'),
    BLOB_READ_WRITE_TOKEN: z.string().min(1, 'BLOB_READ_WRITE_TOKEN is required'),
  },
  client: {
    NEXT_PUBLIC_SERVER_URL: z.url(),
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z
      .string()
      .min(1, 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is required'),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  },
})
