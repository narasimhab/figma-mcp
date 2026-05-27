import DashboardHeader from '../components/dashboard/DashboardHeader';
import StatTile from '../components/dashboard/StatTile';
import AnnouncementsCard from '../components/dashboard/AnnouncementsCard';
import CertificationsCard from '../components/dashboard/CertificationsCard';
import BirthdayCard from '../components/dashboard/BirthdayCard';
import RewardsCard from '../components/dashboard/RewardsCard';
import AnniversaryCard from '../components/dashboard/AnniversaryCard';
import PoliciesCard from '../components/dashboard/PoliciesCard';
import HelpCenterCard from '../components/dashboard/HelpCenterCard';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="mx-auto w-full max-w-[1440px] px-8 py-8">
        <section className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
            <div className="relative w-full sm:w-80">
              <svg
                className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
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
              <input
                type="search"
                placeholder="Search anything..."
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <StatTile label="Total Employees" value="2,450" caption="+12% this month" tone="green" />
            <StatTile label="Active Projects" value="184" caption="+8 new projects" tone="green" />
            <StatTile label="Pending Requests" value="48" caption="Awaiting approvals" tone="orange" />
            <StatTile label="Overall Satisfaction" value="92%" caption="Employee engagement" tone="slate" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <AnnouncementsCard />
            <CertificationsCard />
            <BirthdayCard />
            <RewardsCard />
            <AnniversaryCard />
            <PoliciesCard />
          </div>
        </section>

        <section className="mt-12">
          <HelpCenterCard />
        </section>
      </main>
    </div>
  );
}
