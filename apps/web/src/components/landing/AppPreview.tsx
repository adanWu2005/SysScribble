/**
 * A picture of the product built from plain markup: one room in Split view, the notes beside the
 * canvas. It is decorative (no Yjs, no canvas, nothing interactive), so it costs the page almost
 * nothing; the frame around it carries the description for assistive technology.
 *
 * It is the kit's `.ly-piece`: the centred hero places it in its lit frame (layout.css).
 */
export function AppPreview() {
  return (
    <div
      aria-hidden="true"
      className="ly-piece overflow-hidden rounded-[14px] border border-black/10 bg-white text-[#0a0a0a] shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)]"
    >
      <div className="flex items-center gap-1.5 border-b border-black/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5e5e5]" />
        <span className="ml-3 text-[13px] text-[#6a6a6a]">Payments service design</span>
        <span className="ml-auto rounded-full bg-[#eeeeee] px-2.5 py-0.5 text-[13px] text-[#0a0a0a]">Split view</span>
      </div>

      <div className="grid min-h-[340px] grid-cols-1 sm:grid-cols-2">
        {/* Notes pane */}
        <div className="border-b border-black/10 p-6 text-left sm:border-b-0 sm:border-r">
          <p className="text-xl font-medium tracking-tight">Payments service RFC</p>
          <p className="mt-4 text-sm font-medium">Goals</p>
          <div className="mt-2 space-y-1.5 text-sm text-[#3d3d3d]">
            <p className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0a0a0a] text-[10px] text-white">✓</span>
              Idempotent charge API
            </p>
            <p className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0a0a0a] text-[10px] text-white">✓</span>
              Retry queue with backoff
            </p>
            <p className="flex items-center gap-2">
              <span className="h-4 w-4 rounded border border-black/25" />
              Ledger reconciliation job
            </p>
          </div>
          <p className="mt-5 text-sm font-medium">Open questions</p>
          <div className="mt-2 space-y-2">
            <div className="h-2 w-11/12 rounded bg-[#eeeeee]" />
            <div className="h-2 w-9/12 rounded bg-[#eeeeee]" />
            <div className="h-2 w-10/12 rounded bg-[#eeeeee]" />
          </div>
        </div>

        {/* Whiteboard pane */}
        <div
          className="relative hidden min-h-[260px] bg-[#fafafa] sm:block"
          style={{
            backgroundImage: 'radial-gradient(circle, rgb(10 10 10 / 0.18) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 440 320"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0 0L8 4L0 8z" fill="#525252" />
              </marker>
            </defs>
            <rect x="36" y="56" width="92" height="48" rx="6" fill="#e0f2fe" stroke="#7dd3fc" />
            <text x="82" y="85" textAnchor="middle" fontSize="13" fontWeight="500" fill="#082f49">Client</text>
            <rect x="184" y="56" width="92" height="48" rx="6" fill="#fef3c7" stroke="#fcd34d" />
            <text x="230" y="85" textAnchor="middle" fontSize="13" fontWeight="500" fill="#451a03">API</text>
            <rect x="184" y="196" width="92" height="48" rx="6" fill="#d1fae5" stroke="#6ee7b7" />
            <text x="230" y="225" textAnchor="middle" fontSize="13" fontWeight="500" fill="#022c22">Postgres</text>
            <line x1="130" y1="80" x2="178" y2="80" stroke="#525252" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="230" y1="106" x2="230" y2="190" stroke="#525252" strokeWidth="2" markerEnd="url(#arrow)" />
          </svg>

          <span className="absolute left-[26%] top-[44%] rounded-full bg-[#1f6b3a] px-2 py-0.5 text-[13px] font-medium text-white shadow">
            Rin
          </span>
          <span className="absolute left-[64%] top-[72%] rounded-full bg-[#0a0a0a] px-2 py-0.5 text-[13px] font-medium text-white shadow">
            Jordan
          </span>
        </div>
      </div>
    </div>
  );
}
