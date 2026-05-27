export default function TopNav() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-slate-100 p-2">
          <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11 19a8 8 0 100-16 8 8 0 000 16z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="hidden md:block">
          <input
            className="w-80 rounded-full border border-slate-100 bg-slate-50 px-4 py-2 text-sm outline-none placeholder:text-slate-400"
            placeholder="Search projects, tasks..."
          />
        </div>
      </div>

      <div className="mx-auto max-w-md text-center">
        <h2 className="text-xl font-semibold text-slate-900">Dashboard</h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
            <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118.6 14.6L18 14V11a6 6 0 10-12 0v3l-.6.6a2.032 2.032 0 01-.995.995L3 17h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
