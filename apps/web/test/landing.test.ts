import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import DashboardPage from '../src/app/page';
import { Landing } from '@/components/landing/Landing';
import { KIT_HEAD_SCRIPT, KIT_SCRIPTS, KIT_STYLESHEETS } from '@/components/landing/kit';

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  listRoomsForUser: vi.fn(),
  listPendingInvitesForEmail: vi.fn(),
  getOwnProfile: vi.fn(),
  sumMediaBytes: vi.fn(),
}));

vi.mock('@/lib/supabase/server', () => ({
  createSupabaseServerClient: async () => ({ auth: { getUser: mocks.getUser } }),
}));
vi.mock('@/lib/db/rooms', () => ({ listRoomsForUser: mocks.listRoomsForUser }));
vi.mock('@/lib/db/invites', () => ({ listPendingInvitesForEmail: mocks.listPendingInvitesForEmail }));
vi.mock('@/lib/db/profile', () => ({ getOwnProfile: mocks.getOwnProfile }));
vi.mock('@/lib/db/usage', () => ({ sumMediaBytes: mocks.sumMediaBytes }));
vi.mock('@/components/dashboard/DashboardShell', () => ({ DashboardShell: () => null }));

const html = () => renderToStaticMarkup(createElement(Landing));

beforeEach(() => vi.clearAllMocks());

describe('landing page', () => {
  it('carries the brand, the headline and every section', () => {
    const out = html();
    expect(out).toContain('SysScribble');
    expect(out).toContain('Live notes and whiteboard for teams');
    for (const text of ['Merges every edit live', 'Sets a role for each person', 'Opens a voice huddle in the room']) {
      expect(out).toContain(text);
    }
    for (const text of ['Set up a room in three steps', 'Create a room.', 'Invite your team.', 'Build together.', '© 2026 SysScribble']) {
      expect(out).toContain(text);
    }
  });

  it('links to the sign-in and sign-up forms and to its own sections', () => {
    const out = html();
    expect(out).toContain('href="/login"');
    expect(out).toContain('href="/login?mode=signup"');
    expect(out).toContain('href="#features"');
    expect(out).toContain('id="features"');
    expect(out).toContain('href="#setup"');
    expect(out).toContain('id="setup"');
  });

  it('runs only its constant head script, under the request nonce, and has no inline handlers', () => {
    const out = renderToStaticMarkup(createElement(Landing, { nonce: 'n0nce' }));
    const scripts = out.match(/<script[^>]*>/gi) ?? [];
    expect(scripts).toHaveLength(1);
    expect(scripts[0]).toContain('nonce="n0nce"');
    expect(scripts[0]).not.toMatch(/\ssrc=/i);
    expect(out).toContain(KIT_HEAD_SCRIPT);
    expect(out).not.toMatch(/\son[a-z]+=/i);
  });

  it('loads its kit only from this origin', () => {
    for (const src of [...KIT_SCRIPTS, ...KIT_STYLESHEETS]) expect(src).toMatch(/^\/assets\/[\w/.-]+$/);
    // the head script is a constant: no quotes or markup React would escape, nothing from a request
    expect(KIT_HEAD_SCRIPT).not.toMatch(/[<>&"']/);
  });
});

describe('GET / routing', () => {
  it('shows the landing page to a signed-out visitor, without reading any workspace data', async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null } });
    const out = renderToStaticMarkup(await DashboardPage());
    expect(out).toContain('Live notes and whiteboard for teams');
    expect(mocks.listRoomsForUser).not.toHaveBeenCalled();
    expect(mocks.listPendingInvitesForEmail).not.toHaveBeenCalled();
  });

  it('shows the dashboard, not the landing page, to a signed-in user', async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: 'u1', email: 'a@b.co' } } });
    mocks.listRoomsForUser.mockResolvedValue([]);
    mocks.listPendingInvitesForEmail.mockResolvedValue([]);
    mocks.getOwnProfile.mockResolvedValue({ displayName: 'Ada' });
    mocks.sumMediaBytes.mockResolvedValue(0);
    const out = renderToStaticMarkup(await DashboardPage());
    expect(out).not.toContain('Live notes and whiteboard for teams');
    expect(mocks.listRoomsForUser).toHaveBeenCalledWith('u1');
  });
});
