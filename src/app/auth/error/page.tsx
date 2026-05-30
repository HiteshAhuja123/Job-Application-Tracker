import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

export default function AuthErrorPage() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
          <AlertCircle className="w-6 h-6 text-destructive" />
        </div>
        <h1 className="text-xl font-semibold">Sign-in failed</h1>
        <p className="text-sm text-muted-foreground">
          The link may have expired or already been used. Please try signing in again.
        </p>
        {/* Base UI Button uses render prop for polymorphism */}
        <Button render={<Link href="/login" />} className="w-full">
          Back to sign in
        </Button>
      </div>
    </main>
  );
}
