/**
 * One-time idempotent database sync script.
 * Runs automatically during deployment (and on first server boot via
 * src/instrumentation.ts) to sync the Rephco Pharmaceuticals Ltd. portfolio
 * and Sanveex deck content without overwriting later dashboard edits.
 *
 * Run: npm run seed:auto
 */

import "dotenv/config";
import prisma from "@/lib/prisma";
import { runAutoSeedOnce } from "@/lib/auto-seed";

async function main() {
  await runAutoSeedOnce();
}

main()
  .catch((error) => {
    console.error("[seed:auto] Error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
