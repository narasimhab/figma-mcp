import { FormEvent, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/auth/AuthShell';
import BrandLogo from '../components/auth/BrandLogo';
import InputField from '../components/auth/InputField';
import GoogleSSOButton from '../components/auth/GoogleSSOButton';
import DividerOr from '../components/auth/DividerOr';

interface Benefit {
  label: string;
  tone: 'green' | 'blue' | 'orange';
}

const benefits: Benefit[] = [
  { label: 'Unified employee directory & org chart', tone: 'green' },
  { label: 'Automated payroll & approvals', tone: 'blue' },
  { label: 'Wellness, rewards and recognition', tone: 'orange' }
];

const toneToBg: Record<Benefit['tone'], string> = {
  green: 'bg-accent-green',
  blue: 'bg-brand-500',
  orange: 'bg-accent-orange'
};

function scorePassword(value: string): { score: 0 | 1 | 2 | 3 | 4; label: string; tone: string } {
  if (!value) return { score: 0, label: '', tone: 'text-slate-400' };
  let s = 0;
  if (value.length >= 8) s += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) s += 1;
  if (/\d/.test(value)) s += 1;
  if (/[^A-Za-z0-9]/.test(value)) s += 1;
  const safe = Math.min(4, s) as 0 | 1 | 2 | 3 | 4;
  const labels: Record<number, string> = {
    0: 'Too short',
    1: 'Weak',
    2: 'Fair',
    3: 'Strong',
    4: 'Excellent'
  };
  const tones: Record<number, string> = {
    0: 'text-slate-400',
    1: 'text-accent-rose',
    2: 'text-accent-orange',
    3: 'text-accent-green',
    4: 'text-accent-green'
  };
  return { score: safe, label: labels[safe], tone: tones[safe] };
}

export default function SignupPage() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const strength = useMemo(() => scorePassword(password), [password]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!firstName || !lastName || !email || !company || !password) {
      setError('All fields are required.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid work email.');
      return;
    }
    if (!agree) {
      setError('Please accept the Terms of Service and Privacy Policy.');
      return;
    }
    if (strength.score < 2) {
      setError('Choose a stronger password.');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      navigate('/dashboard');
    } catch {
      setError('Unable to create your account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      left={
        <>
          <BrandLogo />

          <div className="my-10 space-y-8">
            <div className="space-y-5">
              <h1 className="text-4xl font-bold leading-tight tracking-tight">
                Join CORPLINK.
                <br />
                Grow with your team.
              </h1>
              <p className="max-w-md text-base leading-relaxed text-brand-200">
                Create an account to track projects, manage your people, run payroll and celebrate wellness milestones — from day one.
              </p>
            </div>

            <ul className="space-y-4">
              {benefits.map((b) => (
                <li key={b.label} className="flex items-center gap-3.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${toneToBg[b.tone]} text-xs font-bold text-white`}
                  >
                    ✓
                  </span>
                  <span className="text-sm font-medium text-white">{b.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="rounded-xl border border-white/15 bg-white/[0.06] p-5">
            <blockquote className="text-sm leading-relaxed text-white">
              “CORPLINK gives us a real-time view of every employee, project and approval — in one elegant dashboard.”
            </blockquote>
            <figcaption className="mt-3 text-xs text-brand-200">
              Sarah Chen — People Ops Lead
            </figcaption>
          </figure>
        </>
      }
      right={
        <div className="w-full max-w-[480px] rounded-2xl bg-white p-9 shadow-card-lg">
          <header className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Create your account
            </h2>
            <p className="text-sm text-slate-500">
              Start your 30-day free trial. No credit card required.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="First name"
                placeholder="Sarah"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <InputField
                label="Last name"
                placeholder="Chen"
                autoComplete="family-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            <InputField
              label="Work email"
              type="email"
              placeholder="sarah@yourcompany.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputField
              label="Company name"
              placeholder="Acme Inc."
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />

            <InputField
              label="Password"
              type="password"
              placeholder="Create a strong password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              showPasswordToggle
            />

            {password && (
              <div className="flex items-center gap-3">
                <div className="flex flex-1 gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full ${
                        i < strength.score ? 'bg-accent-green' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className={`text-xs font-semibold ${strength.tone}`}>{strength.label}</span>
              </div>
            )}

            <label className="flex items-start gap-2.5 text-xs leading-snug text-slate-500">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-500 focus:ring-brand-100"
              />
              <span>
                I agree to the{' '}
                <Link to="/terms" className="font-semibold text-brand-500 hover:text-brand-600">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="font-semibold text-brand-500 hover:text-brand-600">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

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
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <div className="my-6">
            <DividerOr />
          </div>

          <GoogleSSOButton label="Sign up with Google SSO" />

          <p className="mt-6 text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-500 hover:text-brand-600">
              Sign in
            </Link>
          </p>
        </div>
      }
    />
  );
}
