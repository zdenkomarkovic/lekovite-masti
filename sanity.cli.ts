import { defineCliConfig } from "sanity/cli";

// CLI (za razliku od Next-a) sam ne učitava .env.local
try {
  process.loadEnvFile(".env.local");
} catch {}

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim(),
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production",
  },
});
