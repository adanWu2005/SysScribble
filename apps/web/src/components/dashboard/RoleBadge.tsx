import type { RoomRole } from '@wb/shared';

const STYLES: Readonly<Record<RoomRole, string>> = {
  OWNER: 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300',
  EDITOR: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300',
  VIEWER: 'bg-slate-200 text-slate-700 dark:bg-slate-500/25 dark:text-slate-300',
};

/** The role as a colored pill. Text as well as color, so it never relies on color alone. */
export function RoleBadge({ role }: { role: RoomRole }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${STYLES[role]}`}>
      {role}
    </span>
  );
}
