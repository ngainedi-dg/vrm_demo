// One-off local script: truncates and repopulates the Neon database from the
// existing lib/seed/* mock data. Run with `npm run db:seed`.
//
// Requires --force since this truncates every table first.

import { config } from "dotenv";
config({ path: ".env.local" });

async function main() {
  if (!process.argv.includes("--force")) {
    console.error(
      "This will TRUNCATE every table in the database at DATABASE_URL and reload it with seed data.\n" +
        "Re-run with --force to confirm: npm run db:seed -- --force",
    );
    process.exit(1);
  }

  // Deferred until after dotenv config() runs above — a top-level import would
  // be hoisted ahead of it, and lib/db/client.ts reads DATABASE_URL at import time.
  const { reseedDatabase } = await import("@/lib/db/seed-data");

  console.log("Seeding database...");
  await reseedDatabase();
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
