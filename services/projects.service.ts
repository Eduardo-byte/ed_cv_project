import type {
  CreateProjectPayload,
  DeleteProjectResponse,
  Project,
  ProjectFilters,
  ProjectStats,
  ProjectType,
  UpdateProjectPayload,
} from '../src/types/project.type';
import { authFetch, publicFetch } from './auth';

function buildQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      searchParams.set(key, String(value));
    }
  }
  const serialized = searchParams.toString();
  return serialized.length > 0 ? `?${serialized}` : '';
}

export async function getAllProjects(filters: ProjectFilters = {}): Promise<Project[]> {
  const query = buildQueryString({
    type: filters.type,
    status: filters.status,
    featured: filters.featured,
    limit: filters.limit,
    offset: filters.offset,
  });
  return publicFetch<Project[]>(`/projects${query}`);
}

export async function getProjectById(projectId: string): Promise<Project> {
  return publicFetch<Project>(`/projects/${encodeURIComponent(projectId)}`);
}

export async function getFeaturedProjects(limit?: number): Promise<Project[]> {
  const query = buildQueryString({ limit });
  return publicFetch<Project[]>(`/projects/featured${query}`);
}

export async function getProjectsByType(type: ProjectType, limit?: number): Promise<Project[]> {
  const query = buildQueryString({ limit });
  return publicFetch<Project[]>(`/projects/type/${encodeURIComponent(type)}${query}`);
}

export async function searchProjects(
  keyword: string,
  options: { type?: ProjectType; limit?: number } = {},
): Promise<Project[]> {
  const trimmedKeyword = keyword.trim();
  const query = buildQueryString({
    q: trimmedKeyword,
    type: options.type,
    limit: options.limit,
  });
  return publicFetch<Project[]>(`/projects/search${query}`);
}

export async function getProjectStats(): Promise<ProjectStats> {
  return publicFetch<ProjectStats>('/projects/stats');
}

export async function createProject(payload: CreateProjectPayload): Promise<Project> {
  return authFetch<Project>('/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function updateProject(
  projectId: string,
  payload: UpdateProjectPayload,
): Promise<Project> {
  return authFetch<Project>(`/projects/${encodeURIComponent(projectId)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function deleteProject(projectId: string): Promise<DeleteProjectResponse> {
  return authFetch<DeleteProjectResponse>(`/projects/${encodeURIComponent(projectId)}`, {
    method: 'DELETE',
  });
}
