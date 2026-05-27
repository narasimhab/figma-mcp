interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'beta' | 'accent';
}

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  const classes =
    variant === 'beta'
      ? 'rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700'
      : variant === 'accent'
      ? 'rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700'
      : 'rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700';

  return <span className={classes}>{children}</span>;
}
