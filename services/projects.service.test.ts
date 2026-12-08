import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Project, ProjectStats } from '../src/types/project.type';
import { authFetch, publicFetch } from './auth';
import {
  createProject,
  deleteProject,
  getAllProjects,
  getFeaturedProjects,
  getProjectById,
  getProjectsByType,
  getProjectStats,
  searchProjects,
  updateProject,
} from './projects.service';

vi.mock('./auth', () => ({
  authFetch: vi.fn(),
  publicFetch: vi.fn(),
}));

const sampleProject: Project = {
  id: '11111111-1111-4111-8111-111111111111',
  title: 'Finance App',
  description: 'Couples financial planning platform.',
  projectType: 'personal',
  status: 'completed',
  technologies: ['React Native', 'NestJS 11'],
  features: ['Safe-to-Spend'],
  metrics: { forecast: '24 Months' },
  startDate: '2026-05-31',
  endDate: '2026-12-08',
  githubUrl: 'https://github.com/Eduardo-byte/finance-app',
  liveUrl: null,
  imageUrl: null,
  priority: 95,
  isFeatured: true,
  createdAt: '2026-12-08T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
};

describe('projects.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches all projects with optional filter query params via publicFetch', async () => {
    vi.mocked(publicFetch).mockResolvedValueOnce([sampleProject]);

    const result = await getAllProjects({
      type: 'personal',
      status: 'completed',
      featured: true,
      limit: 10,
      offset: 0,
    });

    expect(publicFetch).toHaveBeenCalledWith(
      '/projects?type=personal&status=completed&featured=true&limit=10&offset=0',
    );
    expect(result).toEqual([sampleProject]);
  });

  it('fetches single project, featured projects, type filter, search, and stats via publicFetch', async () => {
    vi.mocked(publicFetch).mockResolvedValueOnce(sampleProject);
    await expect(getProjectById(sampleProject.id)).resolves.toEqual(sampleProject);
    expect(publicFetch).toHaveBeenLastCalledWith(`/projects/${sampleProject.id}`);

    vi.mocked(publicFetch).mockResolvedValueOnce([sampleProject]);
    await getFeaturedProjects(4);
    expect(publicFetch).toHaveBeenLastCalledWith('/projects/featured?limit=4');

    vi.mocked(publicFetch).mockResolvedValueOnce([sampleProject]);
    await getProjectsByType('company', 5);
    expect(publicFetch).toHaveBeenLastCalledWith('/projects/type/company?limit=5');

    vi.mocked(publicFetch).mockResolvedValueOnce([sampleProject]);
    await searchProjects('  Finance  ', { type: 'personal', limit: 10 });
    expect(publicFetch).toHaveBeenLastCalledWith(
      '/projects/search?q=Finance&type=personal&limit=10',
    );

    const stats: ProjectStats = {
      total: 1,
      completed: 1,
      inProgress: 0,
      planned: 0,
      archived: 0,
      featured: 1,
      company: 0,
      personal: 1,
      freelance: 0,
    };
    vi.mocked(publicFetch).mockResolvedValueOnce(stats);
    await expect(getProjectStats()).resolves.toEqual(stats);
    expect(publicFetch).toHaveBeenLastCalledWith('/projects/stats');
  });

  it('creates, updates, and deletes projects via authFetch', async () => {
    vi.mocked(authFetch).mockResolvedValueOnce(sampleProject);
    await createProject({
      title: 'Finance App',
      description: 'Planning platform',
      projectType: 'personal',
    });
    expect(authFetch).toHaveBeenLastCalledWith('/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Finance App',
        description: 'Planning platform',
        projectType: 'personal',
      }),
    });

    vi.mocked(authFetch).mockResolvedValueOnce(sampleProject);
    await updateProject(sampleProject.id, { isFeatured: false });
    expect(authFetch).toHaveBeenLastCalledWith(`/projects/${sampleProject.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isFeatured: false }),
    });

    vi.mocked(authFetch).mockResolvedValueOnce({ success: true, message: 'Deleted' });
    await deleteProject(sampleProject.id);
    expect(authFetch).toHaveBeenLastCalledWith(`/projects/${sampleProject.id}`, {
      method: 'DELETE',
    });
  });

  it('propagates API errors cleanly', async () => {
    vi.mocked(publicFetch).mockRejectedValueOnce(new Error('Network offline'));

    await expect(getAllProjects()).rejects.toThrow('Network offline');
  });
});
