import InfoCard, { ViewAllButton } from './InfoCard';

const policies = ['Links to Remote Work', 'Code of Conduct'];

const FileIcon = (
  <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none">
    <path
      d="M6 3h8l4 4v14a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z"
      fill="currentColor"
    />
    <path d="M14 3v4h4M9 11h6M9 14h6M9 17h4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export default function PoliciesCard() {
  return (
    <InfoCard title="Policies" icon={FileIcon} iconTone="violet" action={<ViewAllButton />}>
      <ul className="text-sm">
        {policies.map((p) => (
          <li
            key={p}
            className="flex items-center justify-between gap-4 border-b border-slate-100 py-2 last:border-b-0"
          >
            <span className="text-slate-700">{p}</span>
            <svg className="h-3 w-3 text-slate-400" viewBox="0 0 12 12" fill="none">
              <path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
        ))}
      </ul>
    </InfoCard>
  );
}
