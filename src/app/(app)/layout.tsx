import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Header } from '@/components/layout/Header';
import { DEV_BYPASS, DEV_USER } from '@/lib/dev';

// Auth is per-user — never cache this layout statically
export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  let userEmail: string | null | undefined = null;

  if (DEV_BYPASS) {
    userEmail = DEV_USER.email;
  } else {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect('/login');
    userEmail = user.email;
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header userEmail={userEmail} />
      <main className="flex-1 pb-20">{children}</main>
    </div>
  );
}
