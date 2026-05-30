// ─── DEV ONLY ────────────────────────────────────────────────────────────────
// Set NEXT_PUBLIC_DEV_BYPASS_AUTH=true in .env.local to skip Supabase auth.
// Remove this file and all references before deploying to production.
// ─────────────────────────────────────────────────────────────────────────────

export const DEV_BYPASS = process.env.NEXT_PUBLIC_DEV_BYPASS_AUTH === 'true';

export const DEV_USER = {
  id: 'dev-user-00000000-0000-0000-0000-000000000001',
  email: 'dev@jobtrackr.local',
};
