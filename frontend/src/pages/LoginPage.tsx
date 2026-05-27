import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/auth/AuthShell';
import BrandLogo from '../components/auth/BrandLogo';
import InputField from '../components/auth/InputField';
import GoogleSSOButton from '../components/auth/GoogleSSOButton';
import DividerOr from '../components/auth/DividerOr';

const featurePills = ['People', 'Payroll', 'Wellness'];

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      navigate('/dashboard');
    } catch {
      setError('Unable to authenticate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      left={
        <>
          <BrandLogo />

          <div className="my-12 space-y-6">
            <h1 className="text-5xl font-bold leading-tight tracking-tight">
              Your workplace,
              <br />
              simplified.
            </h1>
            <p className="max-w-md text-base leading-relaxed text-brand-200">
              Manage people, projects, payroll and wellness — all in one place. Sign in to access your dashboard.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {featurePills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white"
              >
                {pill}
              </span>
            ))}
          </div>
        </>
      }
      right={
        <div className="w-full max-w-[440px] rounded-2xl bg-white p-10 shadow-card-lg">
          <header className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Sign in to your account
            </h2>
            <p className="text-sm text-slate-500">Welcome back! Please enter your details.</p>
          </header>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <InputField
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              showPasswordToggle
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-500 focus:ring-brand-100"
                />
                Remember me
              </label>
              <Link to="/forgot" className="text-xs font-semibold text-brand-500 hover:text-brand-600">
                Forgot password?
              </Link>
            </div>

            {error && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-accent-rose">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-brand-500 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="my-6">
            <DividerOr />
          </div>

          <GoogleSSOButton label="Continue with Google SSO" />

          <p className="mt-6 text-center text-xs text-slate-500">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="font-semibold text-brand-500 hover:text-brand-600">
              Sign up
            </Link>
          </p>
        </div>
      }
    />
  );
}
