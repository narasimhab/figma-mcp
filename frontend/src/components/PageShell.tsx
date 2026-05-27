import { ReactNode } from 'react';
import Sidebar from './Sidebar.tsx';
import TopNav from './TopNav.tsx';

interface PageShellProps {
  children: ReactNode;
}

export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-white py-8">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        {/* big rounded container matching Figma */}
        <div className="rounded-[28px] bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
          <div className="flex gap-6">
            <aside className="hidden w-72 shrink-0 md:block">
              <Sidebar />
            </aside>

            <div className="flex min-h-[72vh] w-full flex-col gap-6">
              <TopNav />

              <div className="rounded-xl-2 border border-slate-100 bg-white p-6">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
