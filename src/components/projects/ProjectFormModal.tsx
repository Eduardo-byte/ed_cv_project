import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Loader2, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { isSafeHttpUrl } from '@/lib/utils';
import {
  PROJECT_STATUSES,
  PROJECT_STATUS_LABELS,
  PROJECT_TYPES,
  PROJECT_TYPE_LABELS,
  type CreateProjectPayload,
  type Project,
  type ProjectStatus,
  type ProjectType,
} from '@/types/project.type';

interface ProjectFormModalProps {
  isOpen: boolean;
  project: Project | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateProjectPayload) => Promise<void>;
}

interface FormState {
  title: string;
  description: string;
  projectType: ProjectType;
  status: ProjectStatus;
  priority: string;
  isFeatured: boolean;
  startDate: string;
  endDate: string;
  technologiesText: string;
  featuresText: string;
  metricsText: string;
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

function buildInitialState(project: Project | null): FormState {
  if (!project) {
    return {
      title: '',
      description: '',
      projectType: 'personal',
      status: 'completed',
      priority: '50',
      isFeatured: false,
      startDate: '',
      endDate: '',
      technologiesText: '',
      featuresText: '',
      metricsText: '',
      githubUrl: '',
      liveUrl: '',
      imageUrl: '',
    };
  }

  const metricsLines = Object.entries(project.metrics ?? {}).map(
    ([metricKey, metricValue]) => `${metricKey}: ${metricValue}`,
  );

  return {
    title: project.title,
    description: project.description,
    projectType: project.projectType,
    status: project.status,
    priority: String(project.priority ?? 0),
    isFeatured: project.isFeatured,
    startDate: project.startDate ?? '',
    endDate: project.endDate ?? '',
    technologiesText: (project.technologies ?? []).join(', '),
    featuresText: (project.features ?? []).join('\n'),
    metricsText: metricsLines.join('\n'),
    githubUrl: project.githubUrl ?? '',
    liveUrl: project.liveUrl ?? '',
    imageUrl: project.imageUrl ?? '',
  };
}

function parseMetrics(rawText: string): Record<string, string | number> {
  const result: Record<string, string | number> = {};
  for (const line of rawText.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const separatorIndex = trimmed.indexOf(':');
    if (separatorIndex <= 0) continue;
    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();
    if (key && value) {
      result[key] = value;
    }
  }
  return result;
}

export function ProjectFormModal({
  isOpen,
  project,
  isSaving,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<FormState>(() => buildInitialState(project));
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [isOpen]);

  const handleFieldChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (validationError) setValidationError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();
    const githubUrl = form.githubUrl.trim();
    const liveUrl = form.liveUrl.trim();
    const imageUrl = form.imageUrl.trim();

    if (title.length < 2) {
      setValidationError('Please enter a project title with at least 2 characters.');
      return;
    }
    if (description.length < 10) {
      setValidationError('Please write a description of at least 10 characters.');
      return;
    }
    if (githubUrl && !isSafeHttpUrl(githubUrl)) {
      setValidationError('GitHub URL must start with http:// or https://.');
      return;
    }
    if (liveUrl && !isSafeHttpUrl(liveUrl)) {
      setValidationError('Live Demo URL must start with http:// or https://.');
      return;
    }
    if (imageUrl && !isSafeHttpUrl(imageUrl)) {
      setValidationError('Preview Image URL must start with http:// or https://.');
      return;
    }

    const parsedPriority = Number.parseInt(form.priority, 10);
    const technologies = form.technologiesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const features = form.featuresText
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    const payload: CreateProjectPayload = {
      title,
      description,
      projectType: form.projectType,
      status: form.status,
      priority: Number.isNaN(parsedPriority) ? 0 : Math.max(0, Math.min(1000, parsedPriority)),
      isFeatured: form.isFeatured,
      startDate: form.startDate.trim() || null,
      endDate: form.endDate.trim() || null,
      technologies,
      features,
      metrics: parseMetrics(form.metricsText),
      githubUrl: githubUrl || null,
      liveUrl: liveUrl || null,
      imageUrl: imageUrl || null,
    };

    await onSubmit(payload);
  };

  const isEditing = Boolean(project);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onClose={onClose}
      className="m-auto w-[min(46rem,calc(100vw-2rem))] max-h-[90vh] rounded-2xl border border-white/15 bg-[#0F172A] p-0 text-slate-100 shadow-2xl open:flex open:flex-col"
    >
      <div
        aria-hidden="true"
        className="h-1 w-full shrink-0 bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
      />

      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-white/[0.02] px-6 py-4">
        <div>
          <h1 id="project-modal-title" className="font-display text-lg font-bold text-white">
            {isEditing ? 'Edit Project' : 'Add New Project'}
          </h1>
          <p className="text-xs text-slate-400">
            {isEditing
              ? 'Update details and save to publish immediately.'
              : 'Add a new project or case study to your live portfolio.'}
          </p>
        </div>

        <button
          type="button"
          aria-label="Close project modal"
          onClick={onClose}
          disabled={isSaving}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0 text-rose-400" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="project-title">Project Title</Label>
              <Input
                id="project-title"
                type="text"
                autoFocus
                required
                value={form.title}
                onChange={(event) => handleFieldChange('title', event.target.value)}
                placeholder="e.g. Finance App & Local-First AI Copilot"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="project-description">Description</Label>
              <Textarea
                id="project-description"
                rows={3}
                required
                value={form.description}
                onChange={(event) => handleFieldChange('description', event.target.value)}
                placeholder="Summarize what you built, why it matters, and the key architecture decisions..."
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-type">Project Type</Label>
              <Select
                id="project-type"
                value={form.projectType}
                onChange={(event) =>
                  handleFieldChange('projectType', event.target.value as ProjectType)
                }
              >
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {PROJECT_TYPE_LABELS[type]}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-status">Status</Label>
              <Select
                id="project-status"
                value={form.status}
                onChange={(event) =>
                  handleFieldChange('status', event.target.value as ProjectStatus)
                }
              >
                {PROJECT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {PROJECT_STATUS_LABELS[status]}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-priority">Display Priority (0-1000)</Label>
              <Input
                id="project-priority"
                type="number"
                min={0}
                max={1000}
                value={form.priority}
                onChange={(event) => handleFieldChange('priority', event.target.value)}
              />
            </div>

            <div className="flex items-end pb-1">
              <label
                htmlFor="project-featured"
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-cyan-400/40"
              >
                <input
                  id="project-featured"
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(event) => handleFieldChange('isFeatured', event.target.checked)}
                  className="h-4 w-4 accent-cyan-400"
                />
                <span>Feature this project at top of portfolio</span>
              </label>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-start-date">Start Date (Optional)</Label>
              <Input
                id="project-start-date"
                type="date"
                value={form.startDate}
                onChange={(event) => handleFieldChange('startDate', event.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-end-date">End Date (Optional)</Label>
              <Input
                id="project-end-date"
                type="date"
                value={form.endDate}
                onChange={(event) => handleFieldChange('endDate', event.target.value)}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="project-technologies">Technologies (Comma-Separated)</Label>
              <Input
                id="project-technologies"
                type="text"
                value={form.technologiesText}
                onChange={(event) => handleFieldChange('technologiesText', event.target.value)}
                placeholder="React 19, TypeScript, NestJS 11, PostgreSQL"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-features">Key Features (One Per Line)</Label>
              <Textarea
                id="project-features"
                rows={3}
                value={form.featuresText}
                onChange={(event) => handleFieldChange('featuresText', event.target.value)}
                placeholder={'24-month cashflow forecasting\nRow-Level Security isolation'}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-metrics">Metrics (Key: Value Per Line)</Label>
              <Textarea
                id="project-metrics"
                rows={3}
                value={form.metricsText}
                onChange={(event) => handleFieldChange('metricsText', event.target.value)}
                placeholder={'Uptime: 99.9%\nArchitecture: Microservices'}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-github-url">GitHub URL (Optional)</Label>
              <Input
                id="project-github-url"
                type="url"
                value={form.githubUrl}
                onChange={(event) => handleFieldChange('githubUrl', event.target.value)}
                placeholder="https://github.com/Eduardo-byte/..."
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="project-live-url">Live Demo URL (Optional)</Label>
              <Input
                id="project-live-url"
                type="url"
                value={form.liveUrl}
                onChange={(event) => handleFieldChange('liveUrl', event.target.value)}
                placeholder="https://..."
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="project-image-url">Preview Image URL (Optional)</Label>
              <Input
                id="project-image-url"
                type="url"
                value={form.imageUrl}
                onChange={(event) => handleFieldChange('imageUrl', event.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-3 border-t border-white/10 bg-white/[0.02] px-6 py-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving} className="gap-2">
            {isSaving ? (
              <>
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save size={15} aria-hidden="true" />
                <span>{isEditing ? 'Save Changes' : 'Create Project'}</span>
              </>
            )}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
