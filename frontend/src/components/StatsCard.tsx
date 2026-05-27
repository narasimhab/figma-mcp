interface StatsCardProps {
  label: string;
  value: string;
  children?: React.ReactNode;
}

export default function StatsCard({ label, value, children }: StatsCardProps) {
  return (
    <div className="rounded-xl-2 border border-slate-200 bg-white p-5 shadow-card-lg">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-3xl font-semibold text-slate-900">{value}</p>
        {children}
      </div>
    </div>
  );
}
