import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-6 py-10">
      <div className="max-w-xl rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-xl shadow-slate-200/40">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">404</p>
        <h1 className="mt-6 text-4xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-4 text-slate-600">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link to="/" className="mt-8 inline-flex rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700">
          Go back home
        </Link>
      </div>
    </main>
  );
}
