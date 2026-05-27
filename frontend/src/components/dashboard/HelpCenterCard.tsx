interface HelpAction {
  label: string;
  icon: React.ReactNode;
}

const actions: HelpAction[] = [
  {
    label: 'Open Ticket',
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 8v8a1 1 0 001 1h16a1 1 0 001-1v-3a2 2 0 010-4V6a1 1 0 00-1-1H4a1 1 0 00-1 1v3a2 2 0 010 4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9 5v14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
    )
  },
  {
    label: 'User Guides',
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 5h6a3 3 0 013 3v12a2 2 0 00-2-2H4V5zM20 5h-6a3 3 0 00-3 3v12a2 2 0 012-2h7V5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
];

export default function HelpCenterCard() {
  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Help Center</h2>
      <div className="rounded-3xl bg-brand-500 px-8 py-12 text-center text-white">
        <h3 className="text-2xl font-bold tracking-tight">How can we help you today?</h3>

        <div className="mx-auto mt-6 max-w-xl">
          <div className="relative">
            <input
              type="search"
              placeholder="Search knowledge base..."
              className="w-full rounded-full border-0 bg-white px-5 py-3.5 pr-12 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            <svg
              className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M9 17a8 8 0 100-16 8 8 0 000 16zM18 18l-3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-12">
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              className="flex flex-col items-center gap-2 text-white/90 transition hover:text-white"
            >
              {a.icon}
              <span className="text-xs font-medium">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
