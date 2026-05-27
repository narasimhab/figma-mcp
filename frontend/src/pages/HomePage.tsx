import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-white p-6 sm:p-10">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-6 lg:w-1/2">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-200/80 px-4 py-2 text-sm text-slate-700">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500"></span>
            Designed for fast product reviews
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Build, track, and ship product experiences faster.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              A modern web application with analytics, permissions, and content management designed for teams to stay aligned and move from design to launch.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-700 sm:w-auto"
            >
              Start free trial
            </Link>
            <Link
              to="/login"
              className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
            >
              Sign in
            </Link>
          </div>
        </div>

        <div className="grid w-full max-w-2xl gap-6 lg:w-1/2">
          <article className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/40">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Analytics</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">Live experiment metrics</h2>
              </div>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">Beta</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Weekly active users</span>
                <span className="text-xl font-semibold text-slate-900">24.3k</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100">
                <div className="h-2.5 w-4/5 rounded-full bg-brand-600"></div>
              </div>
            </div>
          </article>

          <article className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/40 sm:grid-cols-2">
            {[
              { label: 'Projects', value: '16' },
              { label: 'Tasks', value: '142' },
              { label: 'Teams', value: '8' },
              { label: 'Revenue', value: '$21.4K' }
            ].map((item) => (
              <div key={item.label} className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
