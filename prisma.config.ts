import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Load local env files for Prisma CLI commands.
// Precedence: .env.local first, then .env; .env.prod fills in anything
// still unset (used only for one-off production pushes/seeds).
config({ path: ".env.local" });
config();
config({ path: ".env.prod" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Schema changes (db push, migrations) need the direct connection:
    // the pooler runs in transaction mode and does not support DDL session features.
    url:
      process.env.DATABASE_URL ||
      process.env.STORAGE_POSTGRES_URL_NON_POOLING ||
      process.env.STORAGE_POSTGRES_PRISMA_URL ||
      "",
  },
});
