'use client';

import { useEffect, useLayoutEffect } from 'react';
import { KIT_HTML_ATTRS, KIT_SCRIPTS } from './kit';

/**
 * Keeps the kit's attributes on <html> while the landing page is mounted and takes them off when it
 * goes, so a client-side navigation (signing out lands here; the logo on the sign-in page links
 * here) styles the page, and nothing of it stays on the next one. On a full load the head script
 * has already set them before the first paint; this is then a no-op.
 *
 * The kit's scripts rewrite parts of the DOM (diagrams, fragments, the moment), so they load only
 * after React has hydrated the page, never before: otherwise React would find markup it did not
 * render and throw it away. Each carries the request's nonce. A module runs once per document.
 */
export function KitDocument({ nonce }: { nonce?: string | undefined }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(KIT_HTML_ATTRS)) root.setAttribute(name, value);
    root.classList.add('m-enter', 'mo-js');
    const done = window.setTimeout(() => root.classList.add('m-enter-done', 'mo-safe'), 700);
    return () => {
      window.clearTimeout(done);
      for (const name of Object.keys(KIT_HTML_ATTRS)) root.removeAttribute(name);
      root.classList.remove('m-enter', 'm-enter-done', 'mo-js', 'mo-safe');
    };
  }, []);

  useEffect(() => {
    for (const src of KIT_SCRIPTS) {
      if (document.querySelector(`script[data-kit="${src}"]`)) continue;
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      script.dataset['kit'] = src;
      if (nonce) script.nonce = nonce;
      document.body.append(script);
    }
  }, [nonce]);

  return null;
}
