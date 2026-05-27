interface BrandLogoProps {
  tone?: 'light' | 'dark';
}

export default function BrandLogo({ tone = 'light' }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-navy';
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-12 items-center justify-center gap-1 rounded-lg bg-brand-500">
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
      </div>
      <span className={`text-xl font-bold tracking-[0.12em] ${textColor}`}>CORPLINK</span>
    </div>
  );
}
