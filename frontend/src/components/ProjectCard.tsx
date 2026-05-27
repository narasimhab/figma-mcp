import Badge from './Badge';
import ProgressBar from './ProgressBar';

interface ProjectCardProps {
  id: number;
  name: string;
  description: string;
  status: string;
  ownerName: string;
  dueDate: string;
  progress: number;
}

export default function ProjectCard({ name, description, status, ownerName, dueDate, progress }: ProjectCardProps) {
  return (
    <article className="rounded-xl-2 border border-slate-200 bg-white p-6 transition hover:shadow-card-lg">
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <div className="ml-2 flex-shrink-0">
          <Badge variant={status.toLowerCase() === 'beta' ? 'beta' : 'accent'}>{status}</Badge>
        </div>
      </div>

      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Owner</p>
          <p className="mt-2 text-sm text-slate-700">{ownerName}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Deadline</p>
          <p className="mt-2 text-sm text-slate-700">{new Date(dueDate).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Progress</p>
          <p className="mt-2 text-sm text-slate-700">{progress}%</p>
        </div>
      </div>

      <ProgressBar value={progress} />
    </article>
  );
}
