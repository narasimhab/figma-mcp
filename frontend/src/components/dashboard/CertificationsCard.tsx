import InfoCard from './InfoCard';

interface Cert {
  label: string;
  value: number;
  display: string;
  color: string;
}

const certs: Cert[] = [
  { label: 'GDPR', value: 85, display: '85%', color: '#2563eb' },
  { label: 'Marketing', value: 100, display: '✓', color: '#16a34a' },
  { label: 'Project', value: 60, display: '◷', color: '#f97316' }
];

function Ring({ cert }: { cert: Cert }) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - cert.value / 100);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-14 w-14">
        <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r={radius} stroke="#e2e8f0" strokeWidth="4" fill="none" />
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke={cert.color}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-xs font-bold"
            style={{ color: cert.color }}
          >
            {cert.display}
          </span>
        </div>
      </div>
      <p className="mt-2 text-xs font-medium text-slate-500">{cert.label}</p>
    </div>
  );
}

const AwardIcon = (
  <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="9" r="6" fill="currentColor" />
    <path d="M8 14l-2 7 6-3 6 3-2-7" fill="currentColor" />
  </svg>
);

export default function CertificationsCard() {
  return (
    <InfoCard title="Certifications" icon={AwardIcon} iconTone="violet">
      <div className="flex items-center justify-between gap-2">
        {certs.map((c) => (
          <Ring key={c.label} cert={c} />
        ))}
      </div>
    </InfoCard>
  );
}
