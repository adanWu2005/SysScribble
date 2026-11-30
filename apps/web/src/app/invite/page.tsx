'use client';

import { INVITE_TOKEN_REGEX, acceptInviteResponseSchema } from '@wb/shared';
import Link from 'next/link';
import { Logo } from '@/components/landing/Logo';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { z } from 'zod';
import { ApiClientError, apiFetch } from '@/lib/fetcher';

const STORAGE_KEY = 'pending-invite-token';

function readStoredToken(): string | null {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeToken(token: string | null): void {
  try {
    if (token) sessionStorage.setItem(STORAGE_KEY, token);
    else sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode. The user can reopen the emailed link after signing in.
  }
}

/** The token arrives in the fragment, which no server sees, and is cleared from the bar at once. */
export default function InvitePage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = window.location.hash.slice(1);
    const token = INVITE_TOKEN_REGEX.test(fromHash) ? fromHash : readStoredToken();
    window.history.replaceState(null, '', '/invite');

    if (!token) {
      queueMicrotask(() => setError('This invite link is not valid.'));
      return;
    }

    apiFetch<z.infer<typeof acceptInviteResponseSchema>>('/api/invites/accept', {
      method: 'POST',
      body: JSON.stringify({ token }),
    })
      .then(({ roomId }) => {
        storeToken(null);
        router.replace(`/rooms/${roomId}`);
      })
      .catch((err: unknown) => {
        if (err instanceof ApiClientError && err.status === 401) {
          // Sign in first. Keeping the token out of ?next= keeps it out of access logs.
          storeToken(token);
          router.replace('/login?next=/invite');
          return;
        }
        storeToken(null);
        setError(err instanceof ApiClientError ? err.message : 'Could not accept this invite.');
      });
  }, [router]);

  return (
    <main className="arc-backdrop flex min-h-screen items-center justify-center p-4">
      <div className="arc-panel flex w-full max-w-sm flex-col items-center gap-5 rounded-3xl p-8 text-center">
        <Logo size={36} />
        {error ? (
          <>
            <h1 className="text-2xl font-medium">Invite not accepted</h1>
            <p role="alert" className="text-neutral-600 dark:text-neutral-400">
              {error}
            </p>
            <Link href="/" className="arc-btn">
              Back to your workspaces
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-medium">Joining the room</h1>
            <p role="status" className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
              Accepting your invitation…
            </p>
          </>
        )}
      </div>
    </main>
  );
}
