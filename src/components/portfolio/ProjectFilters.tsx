import { RefreshCw, RotateCcw, Search, Star, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import {
  PROJECT_STATUSES,
  PROJECT_STATUS_LABELS,
  PROJECT_TYPES,
  PROJECT_TYPE_LABELS,
  type ProjectStatus,
  type ProjectType,
} from '@/types/project.type';

export type ProjectTypeFilter = 'all' | ProjectType;
export type ProjectStatusFilter = 'all' | ProjectStatus;

interface ProjectFiltersProps {
  searchQuery: string;
  selectedType: ProjectTypeFilter;
  selectedStatus: ProjectStatusFilter;
  featuredOnly: boolean;
  totalCount: number;
  visibleCount: number;
  isLoading: boolean;
  onSearchChange: (value: string) => void;
  onTypeChange: (value: ProjectTypeFilter) => void;
  onStatusChange: (value: ProjectStatusFilter) => void;
  onFeaturedToggle: () => void;
  onResetFilters: () => void;
  onRefresh: () => void;
}

const TYPE_OPTIONS: readonly { value: ProjectTypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...PROJECT_TYPES.map((type) => ({ value: type, label: PROJECT_TYPE_LABELS[type] })),
];

export function ProjectFilters({
  searchQuery,
  selectedType,
  selectedStatus,
  featuredOnly,
  totalCount,
  visibleCount,
  isLoading,
  onSearchChange,
  onTypeChange,
  onStatusChange,
  onFeaturedToggle,
  onResetFilters,
  onRefresh,
}: ProjectFiltersProps) {
  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedType !== 'all' ||
    selectedStatus !== 'all' ||
    featuredOnly;

  return (
    <search aria-label="Filter portfolio projects">
      <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0F172A]/85 p-5 backdrop-blur-xl shadow-xl">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Search Input */}
          <div className="space-y-1.5 lg:col-span-6">
            <Label htmlFor="project-search">Search Projects</Label>
            <div className="relative">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search by title, stack, or feature..."
                className="pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search text"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Status Select */}
          <div className="space-y-1.5 sm:col-span-6 lg:col-span-3">
            <Label htmlFor="project-status-filter">Status</Label>
            <Select
              id="project-status-filter"
              value={selectedStatus}
              onChange={(event) => onStatusChange(event.target.value as ProjectStatusFilter)}
            >
              <option value="all">All Statuses</option>
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {PROJECT_STATUS_LABELS[status]}
                </option>
              ))}
            </Select>
          </div>

          {/* Featured Toggle + Refresh */}
          <div className="flex items-end gap-2.5 lg:col-span-3">
            <Button
              type="button"
              variant={featuredOnly ? 'default' : 'outline'}
              aria-pressed={featuredOnly}
              onClick={onFeaturedToggle}
              className="flex-1 gap-1.5"
            >
              <Star size={14} aria-hidden="true" />
              <span>Featured</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Refresh projects from API"
              disabled={isLoading}
              onClick={onRefresh}
            >
              <RefreshCw
                size={16}
                aria-hidden="true"
                className={cn(isLoading && 'animate-spin')}
              />
            </Button>
          </div>
        </div>

        {/* Category Pills + Result Summary */}
        <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Project type">
            {TYPE_OPTIONS.map((option) => {
              const isSelected = selectedType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onTypeChange(option.value)}
                  className={cn(
                    'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
                    isSelected
                      ? 'studio-btn-gradient border-indigo-400/40 text-white shadow-md shadow-indigo-500/25'
                      : 'border-white/15 bg-slate-900/75 text-slate-300 hover:border-cyan-400/50 hover:text-white',
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <p aria-live="polite" className="font-mono text-xs text-slate-400">
              Showing <span className="font-semibold text-white">{visibleCount}</span> of{' '}
              <span className="font-semibold text-white">{totalCount}</span> projects
            </p>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onResetFilters}
                className="h-8 gap-1.5 text-xs text-cyan-300 hover:text-cyan-200"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </search>
  );
}
