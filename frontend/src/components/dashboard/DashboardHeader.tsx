import { useState } from 'react';

interface NavItemProps {
  label: string;
  active?: boolean;
  hasMenu?: boolean;
}

function NavItem({ label, active = false, hasMenu = false }: NavItemProps) {
  return (
    <button
      type="button"
      className={`group flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition ${
        active
          ? 'bg-white/10 text-white'
          : 'text-blue-200/80 hover:bg-white/5 hover:text-white'
      }`}
    >
      <span>{label}</span>
      {hasMenu && (
        <svg className="h-3 w-3 opacity-70" viewBox="0 0 12 12" fill="none">
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

interface UtilityPillProps {
  label: string;
  icon: React.ReactNode;
}

function UtilityPill({ label, icon }: UtilityPillProps) {
  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white/90 transition hover:bg-white/5"
    >
      <span className="text-white/80">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

export default function DashboardHeader() {
  const [active] = useState('Dashboard');

  return (
    <header className="bg-navy">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-8 px-8 py-4">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="flex h-[26px] w-[42px] items-center justify-center gap-1 rounded-md bg-brand-500/90">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </div>
            <span className="text-base font-bold tracking-[0.15em] text-white">CORPLINK</span>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            <NavItem label="Dashboard" active={active === 'Dashboard'} />
            <NavItem label="People" hasMenu />
            <NavItem label="Management" hasMenu />
            <NavItem label="Attendance" hasMenu />
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 lg:flex">
            <UtilityPill
              label="PAYROLL"
              icon={
                <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
                  <path d="M3 3h10v10H3z M3 6h10 M6 9h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            />
            <UtilityPill
              label="WELLNESS"
              icon={
                <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8h2l1.5-3 3 6 1.5-3 2 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            />
          </div>

          <button
            type="button"
            className="rounded-full p-1.5 text-blue-200/90 transition hover:bg-white/10 hover:text-white"
            aria-label="Notifications"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 2.5a4.5 4.5 0 014.5 4.5v2.382l1.34 2.013a.75.75 0 01-.624 1.165H4.784a.75.75 0 01-.624-1.165L5.5 9.382V7A4.5 4.5 0 0110 2.5zM8.25 14.5a1.75 1.75 0 003.5 0"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy">
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 10a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 17a7 7 0 0114 0v.5H3V17z" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
