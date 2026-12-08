import {
  Archive,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Code2,
  Pencil,
  Star,
  Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatProjectPeriod } from '@/lib/utils';
import {
  PROJECT_STATUS_LABELS,
  PROJECT_TYPE_LABELS,
  type Project,
  type ProjectStatus,
  type ProjectType,
} from '@/types/project.type';

interface ProjectTableProps {
  projects: readonly Project[];
  isAdmin: boolean;
  togglingProjectId: string | null;
  onEdit: (project: Project) => void;
  onDeleteRequest: (project: Project) => void;
  onToggleFeatured: (project: Project) => void;
}

const TYPE_BADGE: Record<ProjectType, { variant: 'inverted' | 'cyan' | 'violet'; icon: typeof Building2 }> = {
  company: { variant: 'inverted', icon: Building2 },
  personal: { variant: 'cyan', icon: Code2 },
  freelance: { variant: 'violet', icon: Briefcase },
};

const STATUS_BADGE: Record<
  ProjectStatus,
  { variant: 'success' | 'warning' | 'cyan' | 'default'; icon: typeof CheckCircle2 }
> = {
  completed: { variant: 'success', icon: CheckCircle2 },
  in_progress: { variant: 'warning', icon: Clock },
  planned: { variant: 'cyan', icon: Calendar },
  archived: { variant: 'default', icon: Archive },
};

export function ProjectTable({
  projects,
  isAdmin,
  togglingProjectId,
  onEdit,
  onDeleteRequest,
  onToggleFeatured,
}: ProjectTableProps) {
  return (
    <Card>
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
      />
      <CardHeader className="flex-row items-center justify-between gap-4 space-y-0">
        <div>
          <CardTitle id="projects-table-heading">Portfolio Catalog</CardTitle>
          <CardDescription>
            Live entries synced with Supabase and served on your public Projects page.
          </CardDescription>
        </div>
        <Badge variant="cyan">{projects.length} entries</Badge>
      </CardHeader>

      <CardContent className="p-0">
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="projects-table-heading"
          className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <table className="w-full min-w-[740px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th scope="col" className="px-5 py-3.5">
                  Project
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Type
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Status
                </th>
                <th scope="col" className="px-4 py-3.5 text-center">
                  Priority
                </th>
                <th scope="col" className="px-4 py-3.5 text-center">
                  Featured
                </th>
                <th scope="col" className="px-5 py-3.5 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {projects.map((project) => {
                const typeStyle = TYPE_BADGE[project.projectType] ?? TYPE_BADGE.personal;
                const statusStyle = STATUS_BADGE[project.status] ?? STATUS_BADGE.completed;
                const TypeIcon = typeStyle.icon;
                const StatusIcon = statusStyle.icon;
                const period = formatProjectPeriod(project.startDate, project.endDate);
                const isToggling = togglingProjectId === project.id;

                return (
                  <tr key={project.id} className="transition-colors hover:bg-white/[0.03]">
                    <th scope="row" className="max-w-xs px-5 py-4 font-normal">
                      <p className="truncate font-semibold text-white">{project.title}</p>
                      <p className="mt-0.5 truncate text-xs text-slate-400">
                        {period ? `${period} · ` : ''}
                        {project.technologies.slice(0, 3).join(', ') || 'No stack tags'}
                      </p>
                    </th>

                    <td className="px-4 py-4">
                      <Badge variant={typeStyle.variant}>
                        <TypeIcon size={12} aria-hidden="true" />
                        <span>{PROJECT_TYPE_LABELS[project.projectType]}</span>
                      </Badge>
                    </td>

                    <td className="px-4 py-4">
                      <Badge variant={statusStyle.variant}>
                        <StatusIcon size={12} aria-hidden="true" />
                        <span>{PROJECT_STATUS_LABELS[project.status]}</span>
                      </Badge>
                    </td>

                    <td className="px-4 py-4 text-center font-mono text-xs font-semibold text-slate-200">
                      {project.priority}
                    </td>

                    <td className="px-4 py-4 text-center">
                      <button
                        type="button"
                        disabled={!isAdmin || isToggling}
                        aria-pressed={project.isFeatured}
                        aria-label={
                          project.isFeatured
                            ? `Remove ${project.title} from featured`
                            : `Mark ${project.title} as featured`
                        }
                        onClick={() => onToggleFeatured(project)}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          project.isFeatured
                            ? 'border-amber-400/45 bg-amber-500/20 text-amber-300'
                            : 'border-white/10 bg-white/5 text-slate-500 hover:text-slate-200'
                        } ${isAdmin ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'}`}
                      >
                        <Star
                          size={15}
                          aria-hidden="true"
                          className={project.isFeatured ? 'fill-amber-300' : ''}
                        />
                      </button>
                    </td>

                    <td className="px-5 py-4 text-right">
                      {isAdmin ? (
                        <div className="inline-flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            aria-label={`Edit ${project.title}`}
                            onClick={() => onEdit(project)}
                            className="gap-1.5 text-cyan-300 hover:bg-cyan-500/15 hover:text-cyan-200"
                          >
                            <Pencil size={13} aria-hidden="true" />
                            <span>Edit</span>
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            aria-label={`Delete ${project.title}`}
                            onClick={() => onDeleteRequest(project)}
                            className="gap-1.5 text-rose-400 hover:bg-rose-500/15 hover:text-rose-300"
                          >
                            <Trash2 size={13} aria-hidden="true" />
                            <span>Delete</span>
                          </Button>
                        </div>
                      ) : (
                        <Badge variant="default">Read only</Badge>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
