import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Projects } from './Projects';
import * as projectsService from '../../services/projects.service';
import { toast } from 'sonner';
import type { Project, ProjectStats } from '@/types/project.type';

vi.mock('../../services/projects.service', () => ({
  getAllProjects: vi.fn(),
  getProjectStats: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Olivia AI Platform',
    description: 'Enterprise AI orchestration and microservices.',
    projectType: 'company',
    status: 'completed',
    technologies: ['NestJS 11', 'React 19', 'Supabase'],
    features: ['Zero-trust JWT auth', 'Role-based dashboard'],
    metrics: { uptime: '99.9%' },
    startDate: '2025-01-01',
    endDate: null,
    githubUrl: null,
    liveUrl: null,
    imageUrl: null,
    priority: 100,
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'proj-2',
    title: 'DJ Request Platform',
    description: 'Real-time WebSocket music request board for venues.',
    projectType: 'personal',
    status: 'in_progress',
    technologies: ['Node.js', 'WebSockets', 'PostgreSQL'],
    features: ['Live queue voting'],
    metrics: {},
    startDate: '2025-06-01',
    endDate: null,
    githubUrl: 'https://github.com/Eduardo-byte/dj-request',
    liveUrl: 'https://dj.example.com',
    imageUrl: null,
    priority: 80,
    isFeatured: false,
    createdAt: '2026-01-02T00:00:00.000Z',
    updatedAt: '2026-01-02T00:00:00.000Z',
  },
];

const MOCK_STATS: ProjectStats = {
  total: 2,
  completed: 1,
  inProgress: 1,
  planned: 0,
  archived: 0,
  featured: 1,
  company: 1,
  personal: 1,
  freelance: 0,
};

describe('Projects page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads projects and stats from the API and supports filtering, search, and reset', async () => {
    const user = userEvent.setup();
    vi.mocked(projectsService.getAllProjects).mockResolvedValue(MOCK_PROJECTS);
    vi.mocked(projectsService.getProjectStats).mockResolvedValue(MOCK_STATS);

    render(
      <MemoryRouter initialEntries={['/projects']}>
        <Projects />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Olivia AI Platform' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'DJ Request Platform' })).toBeInTheDocument();
    });

    // Filter by Company pill
    await user.click(screen.getByRole('button', { name: 'Company' }));
    expect(screen.getByRole('heading', { name: 'Olivia AI Platform' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'DJ Request Platform' })).not.toBeInTheDocument();

    // Reset filters restores both
    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByRole('heading', { name: 'DJ Request Platform' })).toBeInTheDocument();

    // Search for WebSockets matches only DJ Request Platform
    await user.type(screen.getByLabelText(/search projects/i), 'WebSockets');
    expect(screen.getByRole('heading', { name: 'DJ Request Platform' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Olivia AI Platform' })).not.toBeInTheDocument();

    // Unmatched search shows empty state with Clear Filters CTA
    await user.clear(screen.getByLabelText(/search projects/i));
    await user.type(screen.getByLabelText(/search projects/i), 'NonExistentStackXYZ');
    expect(screen.getByText(/no matching projects found/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByRole('heading', { name: 'Olivia AI Platform' })).toBeInTheDocument();
  });

  it('shows an error state and retries cleanly when the API fails', async () => {
    const user = userEvent.setup();
    vi.mocked(projectsService.getAllProjects)
      .mockRejectedValueOnce(new Error('Database temporarily unavailable.'))
      .mockResolvedValueOnce(MOCK_PROJECTS);
    vi.mocked(projectsService.getProjectStats).mockResolvedValue(MOCK_STATS);

    render(
      <MemoryRouter initialEntries={['/projects']}>
        <Projects />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText(/we could not load projects/i)).toBeInTheDocument();
      expect(screen.getByText('Database temporarily unavailable.')).toBeInTheDocument();
    });
    expect(toast.error).toHaveBeenCalledWith('Database temporarily unavailable.');

    await user.click(screen.getByRole('button', { name: /try again/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Olivia AI Platform' })).toBeInTheDocument();
    });
  });
});
