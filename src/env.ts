import { createEnv } from "@t3-oss/env-nextjs";
import { vercel } from "@t3-oss/env-nextjs/presets-zod";
import { z } from "zod";

export const env = createEnv({
    extends:[vercel()],
    server: {
        PAYLOAD_SECRET:z.string(),
        DATABASE_URL:z.url(),
        COMPANY_NAME:z.string(),
        TWITTER_CREATOR:z.string(),
        TWITTER_SITE:z.url(),
        SITE_NAME:z.string(),
        PREVIEW_SECRET:z.string(),
        STRIPE_SECRET_KEY:z.string(),
        STRIPE_WEBHOOKS_SIGNING_SECRET:z.string(),
    },
    client: {
        NEXT_PUBLIC_SERVER_URL:z.url(),
        NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:z.string(),
    },
    experimental__runtimeEnv: {
        NEXT_PUBLIC_SERVER_URL:process.env.NEXT_PUBLIC_SERVER_URL,
        NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    }
})