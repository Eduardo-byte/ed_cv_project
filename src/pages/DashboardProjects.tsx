import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  FolderKanban,
  FolderSearch,
  Info,
  Plus,
  RefreshCw,
  Search,
} from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState, LoadingState } from '@/components/PageState';
import { DeleteProjectModal } from '@/components/projects/DeleteProjectModal';
import { ProjectFormModal } from '@/components/projects/ProjectFormModal';
import { ProjectTable } from '@/components/projects/ProjectTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';
import {
  PROJECT_TYPES,
  PROJECT_TYPE_LABELS,
  type CreateProjectPayload,
  type Project,
  type ProjectType,
} from '@/types/project.type';
import type { User } from '@/types/user.type';
import {
  createProject,
  deleteProject,
  getAllProjects,
  updateProject,
} from '../../services/projects.service';

interface DashboardProjectsProps {
  currentUser: User | null;
}

type TypeFilter = 'all' | ProjectType;

export function DashboardProjects({ currentUser }: DashboardProjectsProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [togglingProjectId, setTogglingProjectId] = useState<string | null>(null);

  const activeRequestRef = useRef(0);
  const isAdmin = currentUser?.role === 'admin';

  const fetchProjects = useCallback(async (requestId: number) => {
    try {
      const list = await getAllProjects();
      if (activeRequestRef.current !== requestId) return;
      setProjects(list);
      setErrorMessage(null);
    } catch (err) {
      if (activeRequestRef.current !== requestId) return;
      const message =
        err instanceof Error ? err.message : 'We could not load your projects right now.';
      setErrorMessage(message);
      toast.error(message);
    } finally {
      if (activeRequestRef.current === requestId) {
        setIsLoading(false);
      }
    }
  }, []);

  const handleRefresh = useCallback(() => {
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    setIsLoading(true);
    setErrorMessage(null);
    void fetchProjects(requestId);
  }, [fetchProjects]);

  useEffect(() => {
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    void fetchProjects(requestId);
    return () => {
      activeRequestRef.current += 1;
    };
  }, [fetchProjects]);

  const filteredProjects = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (typeFilter !== 'all' && project.projectType !== typeFilter) return false;
      if (!normalized) return true;
      const haystack = `${project.title} ${project.description} ${project.technologies.join(' ')}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [projects, searchQuery, typeFilter]);

  const handleOpenCreate = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    if (isSaving) return;
    setIsFormOpen(false);
    setEditingProject(null);
  };

  const handleSubmitForm = async (payload: CreateProjectPayload) => {
    setIsSaving(true);
    try {
      if (editingProject) {
        const updated = await updateProject(editingProject.id, payload);
        setProjects((previous) =>
          previous.map((item) => (item.id === updated.id ? updated : item)),
        );
        toast.success(`Saved changes to "${updated.title}".`);
      } else {
        const created = await createProject(payload);
        setProjects((previous) => [created, ...previous]);
        toast.success(`Added "${created.title}" to your portfolio.`);
      }
      setIsFormOpen(false);
      setEditingProject(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'We could not save this project right now.';
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleFeatured = async (project: Project) => {
    if (!isAdmin) return;
    setTogglingProjectId(project.id);
    try {
      const updated = await updateProject(project.id, { isFeatured: !project.isFeatured });
      setProjects((previous) =>
        previous.map((item) => (item.id === updated.id ? updated : item)),
      );
      toast.success(
        updated.isFeatured
          ? `"${updated.title}" is now featured.`
          : `"${updated.title}" removed from featured.`,
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'We could not update the featured status.';
      toast.error(message);
    } finally {
      setTogglingProjectId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!projectToDelete) return;
    setIsDeleting(true);
    try {
      await deleteProject(projectToDelete.id);
      setProjects((previous) => previous.filter((item) => item.id !== projectToDelete.id));
      toast.success(`Deleted "${projectToDelete.title}".`);
      setProjectToDelete(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'We could not delete this project right now.';
      toast.error(message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader
        icon={<FolderKanban size={20} aria-hidden="true" />}
        title="Projects Manager"
        subtitle="Create, update, prioritize, and feature projects on your live portfolio."
      >
        <Button asChild variant="outline" size="sm" className="gap-1.5">
          <Link to={PORTFOLIO_ROUTES.PROJECTS}>
            <span>Public Page</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </Button>

        {isAdmin && (
          <Button type="button" size="sm" onClick={handleOpenCreate} className="gap-1.5">
            <Plus size={15} aria-hidden="true" />
            <span>Add Project</span>
          </Button>
        )}
      </PageHeader>

      {!isAdmin && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
          <Info size={16} className="shrink-0 text-amber-400" aria-hidden="true" />
          <span>
            You are viewing the catalog in read-only mode. Only admin accounts can create, edit, or
            delete projects.
          </span>
        </div>
      )}

      <search aria-label="Filter managed projects">
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0F172A]/85 p-4 backdrop-blur-xl sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <Input
              aria-label="Filter projects by title or technology"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search managed projects..."
              className="pl-10 [&::-webkit-search-cancel-button]:hidden"
            />
          </div>

          <div className="w-full sm:w-48">
            <Select
              aria-label="Filter by project type"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value as TypeFilter)}
            >
              <option value="all">All Types</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {PROJECT_TYPE_LABELS[type]}
                </option>
              ))}
            </Select>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Refresh project catalog"
            disabled={isLoading}
            onClick={handleRefresh}
          >
            <RefreshCw size={16} aria-hidden="true" className={isLoading ? 'animate-spin' : ''} />
          </Button>
        </div>
      </search>

      {isLoading ? (
        <LoadingState label="Loading project catalog..." />
      ) : errorMessage ? (
        <EmptyState
          icon={<AlertCircle size={24} className="text-rose-400" aria-hidden="true" />}
          title="We could not load your projects"
          description={errorMessage}
        >
          <Button type="button" onClick={handleRefresh} className="gap-2">
            <RefreshCw size={14} aria-hidden="true" />
            <span>Try Again</span>
          </Button>
        </EmptyState>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={<FolderSearch size={24} aria-hidden="true" />}
          title="No projects match your filter"
          description={
            projects.length === 0
              ? 'Your portfolio catalog is currently empty. Add your first project to publish it live.'
              : 'Clear your search query or type filter to see all catalog entries.'
          }
        >
          {projects.length === 0 && isAdmin ? (
            <Button type="button" onClick={handleOpenCreate} className="gap-2">
              <Plus size={14} aria-hidden="true" />
              <span>Add First Project</span>
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setTypeFilter('all');
              }}
            >
              Clear Filters
            </Button>
          )}
        </EmptyState>
      ) : (
        <ProjectTable
          projects={filteredProjects}
          isAdmin={isAdmin}
          togglingProjectId={togglingProjectId}
          onEdit={handleOpenEdit}
          onDeleteRequest={setProjectToDelete}
          onToggleFeatured={handleToggleFeatured}
        />
      )}

      <ProjectFormModal
        key={editingProject?.id ?? (isFormOpen ? 'create-new' : 'closed')}
        isOpen={isFormOpen}
        project={editingProject}
        isSaving={isSaving}
        onClose={handleCloseForm}
        onSubmit={handleSubmitForm}
      />

      <DeleteProjectModal
        project={projectToDelete}
        isDeleting={isDeleting}
        onCancel={() => {
          if (!isDeleting) setProjectToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
