import InfoCard, { ViewAllButton } from './InfoCard';

const TrophyIcon = (
  <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none">
    <path
      d="M6 4h12v3a6 6 0 11-12 0V4zM4 5h2v2a4 4 0 01-4-4h2zM18 5h2v2a4 4 0 004-4h-2v2a4 4 0 01-4 4M10 14h4l-.5 3h-3z M8 20h8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="currentColor"
    />
  </svg>
);

const MedalIcon = (
  <svg className="h-7 w-7 text-accent-orange" viewBox="0 0 24 24" fill="none">
    <path d="M7 3l3 6M17 3l-3 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="15" r="6" fill="currentColor" />
    <path d="M12 12l1 3h-2z" fill="#fff" />
  </svg>
);

export default function RewardsCard() {
  return (
    <InfoCard
      title="Rewards"
      icon={TrophyIcon}
      iconTone="orange"
      action={<ViewAllButton label="Give Bravo" />}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Points</p>
          <p className="mt-1 text-3xl font-bold text-brand-500">1,450 XP</p>
        </div>
        <div className="flex flex-col items-center">
          {MedalIcon}
          <p className="mt-1 text-xs font-medium text-slate-500">Star of Month</p>
        </div>
      </div>
    </InfoCard>
  );
}
