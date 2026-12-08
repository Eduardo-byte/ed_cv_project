export const PROJECT_TYPES = ['company', 'personal', 'freelance'] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

export const PROJECT_STATUSES = [
  'completed',
  'in_progress',
  'planned',
  'archived',
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  company: 'Company',
  personal: 'Personal',
  freelance: 'Freelance',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
  planned: 'Planned',
  archived: 'Archived',
};

export interface Project {
  id: string;
  title: string;
  description: string;
  projectType: ProjectType;
  status: ProjectStatus;
  technologies: string[];
  features: string[];
  metrics: Record<string, string | number>;
  startDate: string | null;
  endDate: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  imageUrl: string | null;
  priority: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectStats {
  total: number;
  completed: number;
  inProgress: number;
  planned: number;
  archived: number;
  featured: number;
  company: number;
  personal: number;
  freelance: number;
}

export interface ProjectFilters {
  type?: ProjectType;
  status?: ProjectStatus;
  featured?: boolean;
  limit?: number;
  offset?: number;
}

export interface CreateProjectPayload {
  title: string;
  description: string;
  projectType: ProjectType;
  status?: ProjectStatus;
  technologies?: string[];
  features?: string[];
  metrics?: Record<string, string | number>;
  startDate?: string | null;
  endDate?: string | null;
  githubUrl?: string | null;
  liveUrl?: string | null;
  imageUrl?: string | null;
  priority?: number;
  isFeatured?: boolean;
}

export type UpdateProjectPayload = Partial<CreateProjectPayload>;

export interface DeleteProjectResponse {
  success: true;
  message: string;
}
