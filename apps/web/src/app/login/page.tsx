import { ArrowLeft } from 'lucide-react';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { AppPreview } from '@/components/landing/AppPreview';
import { Brand } from '@/components/landing/Logo';
import { LoginForm } from './LoginForm';

export const dynamic = 'force-dynamic';

export default async function LoginPage({
  searchParams: searchParamsPromise,
}: {
  searchParams: Promise<{ next?: string | string[]; error?: string | string[]; mode?: string | string[] }>;
}) {
  const searchParams = await searchParamsPromise;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect('/');

  const next = typeof searchParams.next === 'string' ? searchParams.next : '/';
  return (
    <main className="grid min-h-screen bg-neutral-50 lg:grid-cols-2 dark:bg-neutral-950">
      {/* The form column. */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between gap-4">
          <Brand />
          {/* A full page load: the landing page brings its own stylesheet and scripts. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- see the line above */}
          <a href="/" className="arc-btn-ghost -mr-2 gap-1.5 !px-3">
            <ArrowLeft size={16} aria-hidden />
            Home
          </a>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          {searchParams.error ? (
            <p
              role="alert"
              className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
            >
              Sign-in failed. Please try again.
            </p>
          ) : null}
          <LoginForm next={next} initialMode={searchParams.mode === 'signup' ? 'signup' : 'signin'} />
        </div>

        <p className="text-xs text-neutral-500">© 2026 SysScribble</p>
      </div>

      {/* The product, on the landing page's dark ground. Decorative, so it is hidden on small screens. */}
      <aside
        aria-label="About SysScribble"
        className="arc-band hidden flex-col justify-center gap-10 overflow-hidden px-12 py-16 lg:flex xl:px-20"
      >
        <div className="max-w-md">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-300">Runs in the browser</p>
          <p className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-tight xl:text-5xl">Live notes and whiteboard for teams</p>
          <p className="mt-4 text-neutral-400">
            A document editor beside an infinite whiteboard. Every edit merges in real time, and each person joins a
            room as Owner, Editor or Viewer.
          </p>
        </div>
        <div className="-mr-32 xl:-mr-48">
          <AppPreview />
        </div>
      </aside>
    </main>
  );
}
