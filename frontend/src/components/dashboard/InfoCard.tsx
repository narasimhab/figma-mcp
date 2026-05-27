import { ReactNode } from 'react';

type IconTone = 'blue' | 'violet' | 'pink' | 'orange' | 'mint' | 'gray';

interface InfoCardProps {
  title: string;
  icon: ReactNode;
  iconTone?: IconTone;
  action?: ReactNode;
  children: ReactNode;
}

const toneToBg: Record<IconTone, string> = {
  blue: 'bg-soft-blue text-brand-500',
  violet: 'bg-soft-violet text-[#7c3aed]',
  pink: 'bg-soft-pink text-[#db2777]',
  orange: 'bg-soft-orange text-accent-orange',
  mint: 'bg-soft-mint text-accent-green',
  gray: 'bg-soft-gray text-slate-600'
};

export default function InfoCard({
  title,
  icon,
  iconTone = 'blue',
  action,
  children
}: InfoCardProps) {
  return (
    <article className="flex gap-6 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-card-sm">
      <div
        className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl ${toneToBg[iconTone]}`}
      >
        {icon}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="mb-4 flex items-center justify-between gap-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-900">{title}</h3>
          {action}
        </header>
        <div className="flex-1">{children}</div>
      </div>
    </article>
  );
}

export function ViewAllButton({ label = 'View All' }: { label?: string }) {
  return (
    <button
      type="button"
      className="rounded-full border border-brand-200 px-4 py-1.5 text-xs font-semibold text-brand-500 transition hover:bg-brand-50"
    >
      {label}
    </button>
  );
}

export function PrimaryPillButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="rounded-full bg-brand-500 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-600"
    >
      {label}
    </button>
  );
}
