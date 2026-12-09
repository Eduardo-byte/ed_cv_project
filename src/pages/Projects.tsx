import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  FolderGit2,
  FolderSearch,
  RefreshCw,
  Star,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ApiActivityLog,
  type ApiActivityEntry,
} from '@/components/portfolio/ApiActivityLog';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';
import { PortfolioHeader } from '@/components/portfolio/PortfolioHeader';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { ProjectCaseStudyModal } from '@/components/portfolio/ProjectCaseStudyModal';
import {
  ProjectFilters,
  type ProjectStatusFilter,
  type ProjectTypeFilter,
} from '@/components/portfolio/ProjectFilters';
import { EmptyState, LoadingState } from '@/components/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';
import type { Project, ProjectStats } from '@/types/project.type';
import { getAllProjects, getProjectStats } from '../../services/projects.service';

interface ProjectsProps {
  isAuthenticated?: boolean;
}

const MAX_LOG_ENTRIES = 8;

function matchesSearchQuery(project: Project, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;

  const searchableText = [
    project.title,
    project.description,
    project.projectType,
    project.status,
    ...project.technologies,
    ...project.features,
  ]
    .join(' ')
    .toLowerCase();

  return searchableText.includes(normalizedQuery);
}

export function Projects({ isAuthenticated = false }: ProjectsProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<ProjectStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activityLog, setActivityLog] = useState<ApiActivityEntry[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<ProjectTypeFilter>('all');
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatusFilter>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const activeRequestRef = useRef(0);

  const recordActivity = useCallback((entry: Omit<ApiActivityEntry, 'id' | 'timestamp'>) => {
    const nextEntry: ApiActivityEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toLocaleTimeString(),
    };
    setActivityLog((previous) => [nextEntry, ...previous].slice(0, MAX_LOG_ENTRIES));
  }, []);

  const fetchPortfolioData = useCallback(
    async (requestId: number) => {
      const startedAt = performance.now();

      try {
        const [projectList, projectStats] = await Promise.all([
          getAllProjects(),
          getProjectStats().catch(() => null),
        ]);

        if (activeRequestRef.current !== requestId) return;

        const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
        setProjects(projectList);
        setStats(projectStats);
        setErrorMessage(null);
        recordActivity({
          method: 'GET',
          endpoint: '/api/v1/projects',
          status: 'ok',
          durationMs,
          summary: `${projectList.length} ${projectList.length === 1 ? 'project' : 'projects'} loaded`,
        });
      } catch (err) {
        if (activeRequestRef.current !== requestId) return;

        const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
        const friendlyMessage =
          err instanceof Error
            ? err.message
            : 'We could not load projects right now. Please try again.';
        setErrorMessage(friendlyMessage);
        toast.error(friendlyMessage);
        recordActivity({
          method: 'GET',
          endpoint: '/api/v1/projects',
          status: 'error',
          durationMs,
          summary: 'Request failed',
        });
      } finally {
        if (activeRequestRef.current === requestId) {
          setIsLoading(false);
        }
      }
    },
    [recordActivity],
  );

  const loadPortfolioData = useCallback(() => {
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    setIsLoading(true);
    setErrorMessage(null);
    void fetchPortfolioData(requestId);
  }, [fetchPortfolioData]);

  useEffect(() => {
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    void fetchPortfolioData(requestId);

    return () => {
      activeRequestRef.current += 1;
    };
  }, [fetchPortfolioData]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      if (selectedType !== 'all' && project.projectType !== selectedType) return false;
      if (selectedStatus !== 'all' && project.status !== selectedStatus) return false;
      if (featuredOnly && !project.isFeatured) return false;
      return matchesSearchQuery(project, normalizedQuery);
    });
  }, [projects, searchQuery, selectedType, selectedStatus, featuredOnly]);

  const summaryStats = useMemo(() => {
    if (stats) {
      return [
        { label: 'Total Projects', value: stats.total, icon: FolderGit2, accent: 'text-cyan-300' },
        { label: 'Completed', value: stats.completed, icon: CheckCircle2, accent: 'text-emerald-300' },
        { label: 'In Progress', value: stats.inProgress, icon: Clock, accent: 'text-amber-300' },
        { label: 'Featured', value: stats.featured, icon: Star, accent: 'text-indigo-300' },
      ];
    }

    return [
      { label: 'Total Projects', value: projects.length, icon: FolderGit2, accent: 'text-cyan-300' },
      {
        label: 'Completed',
        value: projects.filter((project) => project.status === 'completed').length,
        icon: CheckCircle2,
        accent: 'text-emerald-300',
      },
      {
        label: 'In Progress',
        value: projects.filter((project) => project.status === 'in_progress').length,
        icon: Clock,
        accent: 'text-amber-300',
      },
      {
        label: 'Featured',
        value: projects.filter((project) => project.isFeatured).length,
        icon: Star,
        accent: 'text-indigo-300',
      },
    ];
  }, [stats, projects]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedType('all');
    setSelectedStatus('all');
    setFeaturedOnly(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#070B14] text-slate-100">
      <PortfolioHeader isAuthenticated={isAuthenticated} />

      <main className="relative flex-1">
        {/* Atmospheric header banner */}
        <section className="relative overflow-hidden border-b border-white/10 px-4 py-14 sm:px-6 md:py-20">
          <div
            aria-hidden="true"
            className="studio-orb-float pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-600/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="studio-orb-pulse pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="studio-grid-bg pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]"
          />

          <div className="relative mx-auto max-w-6xl space-y-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <Badge variant="cyan">Live Engineering Portfolio</Badge>
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Projects &amp; <span className="studio-gradient-text">Case Studies</span>
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Production platforms, microservices, local-first AI apps, and client builds
                  served live from the NestJS API and PostgreSQL database.
                </p>
              </div>

              <Button asChild variant="outline" size="sm" className="w-fit gap-2">
                <Link to={PORTFOLIO_ROUTES.HOME}>
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Back to CV</span>
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {summaryStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-[#0F172A]/80 p-4 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-400">{stat.label}</span>
                      <Icon size={16} className={stat.accent} aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                      {isLoading && projects.length === 0 ? '—' : stat.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filters, Telemetry & Grid */}
        <section aria-labelledby="projects-catalog-heading" className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:px-6 md:py-16">
          <h2 id="projects-catalog-heading" className="sr-only">
            Project catalog
          </h2>

          <ProjectFilters
            searchQuery={searchQuery}
            selectedType={selectedType}
            selectedStatus={selectedStatus}
            featuredOnly={featuredOnly}
            totalCount={projects.length}
            visibleCount={filteredProjects.length}
            isLoading={isLoading}
            onSearchChange={setSearchQuery}
            onTypeChange={setSelectedType}
            onStatusChange={setSelectedStatus}
            onFeaturedToggle={() => setFeaturedOnly((previous) => !previous)}
            onResetFilters={handleResetFilters}
            onRefresh={loadPortfolioData}
          />

          <ApiActivityLog entries={activityLog} />

          {isLoading ? (
            <LoadingState label="Loading portfolio projects..." />
          ) : errorMessage ? (
            <EmptyState
              icon={<AlertCircle size={24} className="text-rose-400" aria-hidden="true" />}
              title="We could not load projects"
              description={errorMessage}
            >
              <Button type="button" onClick={loadPortfolioData} className="gap-2">
                <RefreshCw size={15} aria-hidden="true" />
                <span>Try Again</span>
              </Button>
            </EmptyState>
          ) : filteredProjects.length === 0 ? (
            <EmptyState
              icon={<FolderSearch size={24} aria-hidden="true" />}
              title="No matching projects found"
              description="Try adjusting your search keywords or resetting the active filters to see the full catalog."
            >
              <Button type="button" variant="outline" onClick={handleResetFilters}>
                Clear Filters
              </Button>
            </EmptyState>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <PortfolioFooter isAuthenticated={isAuthenticated} />
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
