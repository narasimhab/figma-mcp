type StatTone = 'green' | 'orange' | 'slate';

interface StatTileProps {
  label: string;
  value: string;
  caption: string;
  tone?: StatTone;
}

const toneStyles: Record<StatTone, string> = {
  green: 'text-accent-green',
  orange: 'text-accent-orange',
  slate: 'text-slate-500'
};

export default function StatTile({ label, value, caption, tone = 'slate' }: StatTileProps) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-card-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-3 text-4xl font-bold tracking-tight text-slate-900">{value}</p>
      <p className={`mt-2 text-xs font-semibold ${toneStyles[tone]}`}>{caption}</p>
    </div>
  );
}
