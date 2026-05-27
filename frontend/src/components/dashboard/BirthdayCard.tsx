import InfoCard, { ViewAllButton } from './InfoCard';

interface Person {
  name: string;
  date: string;
}

const people: Person[] = [
  { name: 'Sarah Chen', date: 'Oct 22' },
  { name: 'Liam Patel', date: 'Oct 24' }
];

const CakeIcon = (
  <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none">
    <path d="M12 3v3M12 3l-1 1.5M12 3l1 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="4" y="11" width="16" height="9" rx="2" fill="currentColor" />
    <path d="M4 15c1 1 2 1 3 0s2-1 3 0 2 1 3 0 2-1 3 0 2 1 3 0" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="12" cy="8" r="1" fill="#fbbf24" />
  </svg>
);

export default function BirthdayCard() {
  return (
    <InfoCard title="Birthday Greetings" icon={CakeIcon} iconTone="pink" action={<ViewAllButton />}>
      <div className="flex flex-wrap gap-3">
        {people.map((p) => (
          <div
            key={p.name}
            className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-slate-500">
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 10a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 17a7 7 0 0114 0v.5H3V17z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-900 leading-none">{p.name}</p>
              <p className="mt-1 text-xs font-medium text-[#db2777]">{p.date}</p>
            </div>
          </div>
        ))}
      </div>
    </InfoCard>
  );
}
