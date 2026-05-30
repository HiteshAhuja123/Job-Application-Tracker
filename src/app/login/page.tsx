import { LoginForm } from '@/components/auth/LoginForm';
import { BriefcaseIcon } from 'lucide-react';

// Proxy (middleware) handles redirect for authed users; mark dynamic so
// the page isn't baked at build time without env vars
export const dynamic = 'force-dynamic';

export default function LoginPage() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center p-6 bg-background">
      {/* Subtle gradient background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(0.38_0.115_254_/_0.08),transparent)]"
      />

      <div className="w-full max-w-sm">
        {/* Brand mark */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-lg mb-4">
            <BriefcaseIcon className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">JobTrackr</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your job search, organised.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <h2 className="mb-1 text-base font-semibold">Sign in to your account</h2>
          <p className="mb-6 text-sm text-muted-foreground">
            No password required — we&apos;ll email you a magic link.
          </p>
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Your data is private and protected with Row-Level Security.
        </p>
      </div>
    </main>
  );
}
