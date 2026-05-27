import InfoCard, { ViewAllButton } from './InfoCard';

const CalendarIcon = (
  <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function AnniversaryCard() {
  return (
    <InfoCard
      title="Work Anniversary"
      icon={CalendarIcon}
      iconTone="mint"
      action={<ViewAllButton />}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-slate-500">
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 10a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 17a7 7 0 0114 0v.5H3V17z" />
          </svg>
        </div>
        <div className="text-left">
          <p className="text-sm font-semibold text-slate-900 leading-none">Sarah Chen</p>
          <p className="mt-1 text-xs font-medium text-accent-green">5 Years</p>
        </div>
      </div>
    </InfoCard>
  );
}
