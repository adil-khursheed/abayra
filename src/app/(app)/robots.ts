 
import { env } from "@/env";

const baseUrl = env.NEXT_PUBLIC_SERVER_URL
  ? `https://${env.NEXT_PUBLIC_SERVER_URL}`
  : 'http://localhost:3000'

export default function robots() {
  return {
    host: baseUrl,
    rules: [
      {
        userAgent: '*',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
