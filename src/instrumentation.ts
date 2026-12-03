/**
 * Next.js server startup hook.
 *
 * Ensures the one-time Rephco portfolio & deck content sync runs automatically
 * on first server boot (e.g., if deployed without running CLI seeders).
 * Once synced, subsequent boots skip immediately in milliseconds.
 */

export async function register() {
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.NEXT_PHASE !== "phase-production-build"
  ) {
    const { runAutoSeedOnce } = await import("@/lib/auto-seed");
    await runAutoSeedOnce();
  }
}
