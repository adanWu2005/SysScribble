import { DM_Mono, Instrument_Sans } from 'next/font/google';
import { AppPreview } from './AppPreview';
import { KitDocument } from './KitDocument';
import { KIT_HEAD_SCRIPT, KIT_STYLESHEETS, PAGE_CSS, kitTokens } from './kit';
import { Logo } from './Logo';

/** Where the buttons go. Sign-up opens the same form on its "Create account" side. */
export const SIGN_IN_HREF = '/login';
export const SIGN_UP_HREF = '/login?mode=signup';

/** The main action, word for word in the nav, the hero and the close. */
const MAIN_ACTION = 'Create a free room';

// The dealt pairing (Instrument Sans + DM Mono), fetched at build time and served from this origin.
const display = Instrument_Sans({ subsets: ['latin'], axes: ['wdth'], display: 'swap' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], display: 'swap' });

/*
 * type: software
 * deal: hero centred, nav nav-centre (nav-mega dealt; it is for 6 to 12 feature pages, this page has
 *   two sections), close close-word, footer footer-statement, rhythm space, buttons pill, mark: the
 *   client's own logo, ground sand, palette mint-pink-accounts, type instrument
 * moments: iris-opens on #setup (the one section on another ground)
 */

const SYNC_DIAGRAM = JSON.stringify({
  layout: 'sync',
  alt: "Your browser and Jordan's browser hold the same notes, canvas and cursors, merged both ways as you type.",
  left: {
    label: 'Your browser',
    icon: 'ui:monitor',
    meta: 'Editor',
    rows: [
      { label: 'Notes', meta: '3 edits' },
      { label: 'Canvas', meta: '2 shapes' },
      { label: 'Cursor', meta: 'live' },
    ],
  },
  link: { label: 'CRDT merge', icon: 'ui:refresh-cw' },
  right: {
    label: "Jordan's browser",
    icon: 'ui:monitor',
    meta: 'Editor',
    rows: [
      { label: 'Notes', meta: '3 edits' },
      { label: 'Canvas', meta: '2 shapes' },
      { label: 'Cursor', meta: 'live' },
    ],
  },
});

const SETUP_DIAGRAM = JSON.stringify({
  layout: 'hub',
  alt: 'One room holds the notes, the canvas and a voice huddle; it starts from a template, and people join by invite link or email.',
  center: { label: 'Your room', icon: 'ui:users' },
  spokes: [
    { label: 'Notes', icon: 'ui:file-text' },
    { label: 'Canvas', icon: 'ui:pen-tool' },
    { label: 'Huddle', icon: 'ui:mic' },
    { label: 'Invite link', icon: 'ui:link' },
    { label: 'Email invite', icon: 'ui:mail' },
    { label: 'Template', icon: 'ui:layout-template' },
  ],
});

const ROLES = [
  { role: 'Owner', line: 'Manages members and the room', on: true },
  { role: 'Editor', line: 'Writes notes and draws', on: true },
  { role: 'Viewer', line: 'Reads and follows along', on: false },
] as const;

const WAVE = [4, 7, 12, 9, 16, 11, 20, 14, 8, 17, 12, 6, 10, 18, 13, 7, 15, 9, 5, 11, 7, 4];

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function BrandName() {
  return (
    <>
      <span className="brand-mark" aria-hidden="true">
        <Logo size={28} />
      </span>
      SysScribble
    </>
  );
}

/**
 * The page signed-out visitors see at `/`, built on the tasteskill kit (see kit.ts). Its scripts are
 * same-origin module files that run only with this request's CSP nonce; the page has no inline
 * handlers. Links that leave the page are plain anchors, so the kit never reaches another page.
 */
export function Landing({ nonce }: { nonce?: string | undefined }) {
  return (
    <>
      {KIT_STYLESHEETS.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="taste-kit" />
      ))}
      <style href="sysscribble-landing" precedence="taste-page">
        {kitTokens(display.style.fontFamily, mono.style.fontFamily) + PAGE_CSS}
      </style>
      <meta name="site-kind" content="software" />
      <meta name="page-type" content="software" />
      <script nonce={nonce} suppressHydrationWarning>
        {KIT_HEAD_SCRIPT}
      </script>
      <KitDocument nonce={nonce} />

      <div className={`${display.className} contents`}>
        <header className="nav nav--centre">
          <div className="wrap nav__bar">
            <a className="skip-link" href="#top">
              Skip to content
            </a>
            <a className="nav__logo" href="#top">
              <BrandName />
            </a>
            <nav className="nav__links" aria-label="Main">
              <div className="nav__item">
                <a className="nav__link" href="#features">
                  Features
                </a>
              </div>
              <div className="nav__item">
                <a className="nav__link" href="#setup">
                  Setup
                </a>
              </div>
            </nav>
            <div className="nav__actions">
              <a className="nav__link" href={SIGN_IN_HREF}>
                Sign in
              </a>
              <a className="btn btn--primary" href={SIGN_UP_HREF}>
                {MAIN_ACTION}
              </a>
            </div>
            <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </header>

        <main id="top">
          <section className="hero hero--centred" data-enter aria-labelledby="hero-h">
            <div className="wrap">
              <div className="hero-text">
                <div className="hero__c">
                  <a className="pill" href="#features">
                    <span>Runs in the browser</span>
                    <span className="muted">Images and PDFs up to 10 MB</span>
                  </a>
                  <h1 id="hero-h">Live notes and whiteboard for teams</h1>
                  <p className="hero__lead">
                    SysScribble puts a document editor beside an infinite whiteboard. Every edit merges in real time,
                    and each person joins a room as Owner, Editor or Viewer.
                  </p>
                  <div className="btn-row">
                    <a className="btn btn--primary" href={SIGN_UP_HREF}>
                      {MAIN_ACTION}
                      <Arrow />
                    </a>
                    <a className="btn btn--secondary" href="#features">
                      See the features
                    </a>
                  </div>
                </div>
                <div
                  className="hero__window"
                  role="img"
                  aria-label="A SysScribble room in Split view: an RFC's notes beside a canvas diagram of a client, an API and Postgres, with two teammates' cursors"
                >
                  <AppPreview />
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="features" aria-labelledby="features-h" style={{ ['--hm' as string]: '2' }}>
            <div className="wrap">
              <div className="section-head">
                <h2 id="features-h">
                  Notes, canvas and voice in one room.{' '}
                  <span className="muted">Every edit reaches everyone as it happens.</span>
                </h2>
              </div>
              <div className="grid">
                <article className="card card--row card--open span-4">
                  <h3>Merges every edit live</h3>
                  <p>
                    Built on Yjs CRDTs over WebSockets, with live cursors and follow mode, so two people typing never
                    overwrite each other.
                  </p>
                  <div className="panel">
                    <div className="dg" data-diagram={SYNC_DIAGRAM} data-dg-still="" />
                  </div>
                </article>

                <article className="card card--row card--open span-4">
                  <h3>Sets a role for each person</h3>
                  <p>Owners invite people as Editors or Viewers. A Viewer reads and follows along but never changes a word.</p>
                  <div className="panel" role="img" aria-label="The room's roles: Owner and Editor can edit, Viewer cannot">
                    <div className="stage stage--fade-b">
                      <div className="at-right to-edge" style={{ ['--ax' as string]: '32px', ['--ay' as string]: '48px' }} data-ui-loop="">
                        <div className="ui ui-panel ui-toggles" data-ui="toggles" aria-hidden="true">
                          <div className="ui-head">
                            <svg className="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true">
                              <path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z" />
                              <path d="m5.8 8 1.6 1.6 3-3.2" />
                            </svg>
                            <div className="ui-title">Who can edit this room</div>
                            <span className="ui-spacer" />
                            <div className="ui-meta" data-tg-count="">
                              2 of 3 can edit
                            </div>
                          </div>
                          <ul className="ui-toggles__list">
                            {ROLES.map(({ role, line, on }) => (
                              <li className="ui-tg" key={role}>
                                <span className="ui-tg__text">
                                  <span className="ui-tg__label">{role}</span>
                                  <span className="ui-tg__sub">{line}</span>
                                </span>
                                <button
                                  className={on ? 'ui-switch is-on' : 'ui-switch'}
                                  type="button"
                                  role="switch"
                                  aria-checked={on}
                                  aria-label={`${role} can edit`}
                                  tabIndex={-1}
                                >
                                  <i />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="card card--row card--open span-4">
                  <h3>Opens a voice huddle in the room</h3>
                  <p>Talk the design through without leaving the room, then export the work to PNG, SVG or Markdown.</p>
                  <div className="panel" role="img" aria-label="A voice huddle in a room between Jordan and Rin">
                    <div className="stage stage--fade-b">
                      <div
                        className="at-rise to-edge fit"
                        style={{ ['--fit-max' as string]: '264px', ['--ax' as string]: 'max(24px, 50% - 132px)', ['--ay' as string]: '32px' }}
                      >
                        <div className="ui ui-panel ui-voice" data-ui="voice" aria-hidden="true">
                          <div className="ui-voice__top">
                            <span className="ui-chip ui-chip--ink">In a huddle</span>
                            <span className="ui-spacer" />
                            <span className="ui-voice__time" data-voice-time="">
                              04:12
                            </span>
                          </div>
                          <div className="ui-voice__orb" data-voice-orb="" />
                          <div className="ui-voice__who">
                            <span className="ui-voice__name">Jordan</span>
                            <span className="ui-voice__with">with Rin</span>
                          </div>
                          <div className="ui-voice__cap" data-voice-cap="">
                            Put the retry queue in front of the API.
                          </div>
                          <div className="ui-voice__bar">
                            <span className="ui-voice__btn" aria-hidden="true">
                              <svg className="ui-icon" viewBox="0 0 16 16">
                                <rect x="6" y="2" width="4" height="8" rx="2" />
                                <path d="M3.5 8a4.5 4.5 0 0 0 9 0M8 12.5V14" />
                              </svg>
                            </span>
                            <span className="ui-voice__wave" aria-hidden="true">
                              {WAVE.map((h, i) => (
                                <i key={i} style={{ ['--h' as string]: String(h) }} />
                              ))}
                            </span>
                            <span className="ui-voice__btn ui-voice__end" aria-hidden="true">
                              <svg className="ui-icon" viewBox="0 0 16 16">
                                <path d="M2.2 9.6c3.4-2.6 8.2-2.6 11.6 0l-1.1 1.9-2.5-.9V8.9a7.5 7.5 0 0 0-4.4 0v1.7l-2.5.9z" />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section
            className="section ground-inverse"
            id="setup"
            aria-labelledby="setup-h"
            data-moment="iris-opens"
            data-moment-opts='{"from": "base"}'
          >
            <div className="wrap">
              <div className="grid">
                <div className="span-5 stack-6">
                  <h2 id="setup-h">Set up a room in three steps</h2>
                  <p className="t-lead">Rooms start empty or from a template, and nobody needs an invite to read along.</p>
                  <ol className="setup-steps stack-4">
                    <li>
                      <strong>Create a room.</strong> Start blank, or pick an architecture or Kanban template.
                    </li>
                    <li>
                      <strong>Invite your team.</strong> Share a link, or send email invites with a role for each person.
                    </li>
                    <li>
                      <strong>Build together.</strong> Write the doc, draw the diagram and talk in a huddle, all live.
                    </li>
                  </ol>
                </div>
                <div className="panel span-6 start-7">
                  <div className="dg" data-diagram={SETUP_DIAGRAM} data-dg-still="" />
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
          <div className="wrap">
            <div className="closing__cta close--word">
              <div className="section-head--split">
                <div>
                  <h2 id="close-h">Your first room is free</h2>
                  <p className="t-lead">Sign up with GitHub, Google or email, then invite your team.</p>
                </div>
                <a className="btn btn--primary" href={SIGN_UP_HREF}>
                  {MAIN_ACTION}
                  <Arrow />
                </a>
              </div>
              <p className="close__word" aria-hidden="true">
                SysScribble
              </p>
            </div>
            <div className="closing__links">
              <div className="grid">
                <div className="span-4 stack-4">
                  <a className="nav__logo" href="#top">
                    <BrandName />
                  </a>
                  <p className="footer__lede">Live notes and whiteboard for teams, in one room.</p>
                </div>
                <div className="span-2 start-9 footer__col">
                  <h3>Product</h3>
                  <ul>
                    <li>
                      <a href="#features">Features</a>
                    </li>
                    <li>
                      <a href="#setup">Setup</a>
                    </li>
                  </ul>
                </div>
                <div className="span-2 footer__col">
                  <h3>Account</h3>
                  <ul>
                    <li>
                      <a href={SIGN_IN_HREF}>Sign in</a>
                    </li>
                    <li>
                      <a href={SIGN_UP_HREF}>Sign up</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="footer__legal">
                <span>© 2026 SysScribble</span>
              </div>
            </div>
          </div>
        </footer>
      </div>

    </>
  );
}
