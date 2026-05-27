import { ReactNode } from 'react';

interface AuthShellProps {
  left: ReactNode;
  right: ReactNode;
}

export default function AuthShell({ left, right }: AuthShellProps) {
  return (
    <div className="flex min-h-screen w-full bg-soft-gray">
      <aside className="hidden w-full max-w-[576px] flex-col justify-between bg-navy px-16 py-14 text-white lg:flex">
        {left}
      </aside>
      <section className="flex w-full flex-1 items-center justify-center px-6 py-12 sm:px-12">
        {right}
      </section>
    </div>
  );
}
