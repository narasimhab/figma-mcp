import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const navItem = (to: string, label: string, icon: JSX.Element) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `mb-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
          isActive ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-700 hover:bg-slate-50'
        }`
      }
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-transparent text-slate-600">
        {icon}
      </div>
      <span>{label}</span>
    </NavLink>
  );

  return (
    <div className="sticky top-6 space-y-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-brand-600" />
        <div>
          <p className="text-sm font-semibold text-slate-900">Figma MCP</p>
          <p className="text-xs text-slate-500">Workspace</p>
        </div>
      </div>

      <nav className="flex flex-col">
        {navItem(
          '/dashboard',
          'Dashboard',
          <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zM3 21h8v-6H3v6zM13 21h8V11h-8v10zM13 3v6h8V3h-8z" />
          </svg>
        )}

        {navItem(
          '/projects',
          'Projects',
          <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
          </svg>
        )}

        {navItem(
          '/teams',
          'Teams',
          <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        )}

        {navItem(
          '/settings',
          'Settings',
          <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06A2 2 0 114.27 18.9l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09c.67 0 1.25-.4 1.51-1a1.65 1.65 0 00-.33-1.82L3.27 6.27A2 2 0 115.9 3.73l.06.06a1.65 1.65 0 001.82.33H8.9c.6.2 1.27.2 1.88 0h.08a1.65 1.65 0 001.82-.33l.06-.06A2 2 0 1119.4 6.27l-.06.06a1.65 1.65 0 00-.33 1.82V8.9c.6.2 1.27.2 1.88 0h.08a1.65 1.65 0 001.82-.33z" />
          </svg>
        )}
      </nav>
    </div>
  );
}
