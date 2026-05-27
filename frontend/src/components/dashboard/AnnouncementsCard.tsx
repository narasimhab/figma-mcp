import InfoCard, { ViewAllButton } from './InfoCard';

interface Announcement {
  title: string;
  date: string;
}

const announcements: Announcement[] = [
  { title: 'New Office Policy (Oct 21)', date: 'Oct 21' },
  { title: 'Quarterly Town Hall (Oct 19)', date: 'Oct 19' },
  { title: 'IT Security Update (Oct 17)', date: 'Oct 17' }
];

const MegaphoneIcon = (
  <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none">
    <path
      d="M3 11v2a2 2 0 002 2h1l3 4h2v-4l8 3V6L9 9H5a2 2 0 00-2 2z"
      fill="currentColor"
    />
  </svg>
);

export default function AnnouncementsCard() {
  return (
    <InfoCard title="Announcements" icon={MegaphoneIcon} iconTone="blue" action={<ViewAllButton />}>
      <ul className="space-y-3 text-sm">
        {announcements.map((a) => (
          <li key={a.title} className="flex items-center justify-between gap-4">
            <span className="text-slate-700">• {a.title}</span>
            <span className="text-xs font-medium text-slate-400">{a.date}</span>
          </li>
        ))}
      </ul>
    </InfoCard>
  );
}
