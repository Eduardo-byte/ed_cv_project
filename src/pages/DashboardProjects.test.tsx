import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { DashboardProjects } from './DashboardProjects';
import * as projectsService from '../../services/projects.service';
import type { Project } from '@/types/project.type';
import type { User } from '@/types/user.type';

vi.mock('../../services/projects.service', () => ({
  getAllProjects: vi.fn(),
  createProject: vi.fn(),
  updateProject: vi.fn(),
  deleteProject: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const ADMIN_USER: User = {
  id: 'admin-1',
  name: 'Eduardo',
  lastName: 'Brito',
  email: 'eduardo@example.com',
  role: 'admin',
};

const STANDARD_USER: User = {
  id: 'user-2',
  name: 'Standard',
  lastName: 'User',
  email: 'user@example.com',
  role: 'user',
};

const SAMPLE_PROJECT: Project = {
  id: 'proj-1',
  title: 'Olivia AI Platform',
  description: 'Enterprise full-stack AI platform and microservices.',
  projectType: 'company',
  status: 'completed',
  technologies: ['NestJS 11', 'React 19'],
  features: ['RBAC', 'RLS'],
  metrics: {},
  startDate: '2025-01-01',
  endDate: null,
  githubUrl: null,
  liveUrl: null,
  imageUrl: null,
  priority: 90,
  isFeatured: false,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('DashboardProjects page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('allows admins to create, toggle featured, and delete projects', async () => {
    const user = userEvent.setup();
    vi.mocked(projectsService.getAllProjects).mockResolvedValue([SAMPLE_PROJECT]);
    vi.mocked(projectsService.createProject).mockResolvedValue({
      ...SAMPLE_PROJECT,
      id: 'proj-2',
      title: 'Finance App',
      projectType: 'personal',
    });
    vi.mocked(projectsService.updateProject).mockResolvedValue({
      ...SAMPLE_PROJECT,
      isFeatured: true,
    });
    vi.mocked(projectsService.deleteProject).mockResolvedValue({
      success: true,
      message: 'Deleted',
    });

    render(
      <MemoryRouter>
        <DashboardProjects currentUser={ADMIN_USER} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText('Olivia AI Platform')).toBeInTheDocument();
    });

    // Toggle featured star
    await user.click(screen.getByRole('button', { name: /mark olivia ai platform as featured/i }));
    await waitFor(() => {
      expect(projectsService.updateProject).toHaveBeenCalledWith('proj-1', { isFeatured: true });
    });

    // Create a new project via modal
    await user.click(screen.getByRole('button', { name: /add project/i }));
    await user.type(screen.getByLabelText(/project title/i), 'Finance App');
    await user.type(
      screen.getByLabelText(/description/i),
      'Household cashflow forecasting with local AI copilot.',
    );
    await user.click(screen.getByRole('button', { name: /create project/i }));

    await waitFor(() => {
      expect(projectsService.createProject).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Finance App')).toBeInTheDocument();
    });

    // Delete via confirmation modal
    await user.click(screen.getByRole('button', { name: /delete olivia ai platform/i }));
    await user.click(screen.getByRole('button', { name: /^delete project$/i }));

    await waitFor(() => {
      expect(projectsService.deleteProject).toHaveBeenCalledWith('proj-1');
      expect(screen.queryByText('Olivia AI Platform')).not.toBeInTheDocument();
    });
  });

  it('shows read-only banner and hides write buttons for non-admin accounts', async () => {
    vi.mocked(projectsService.getAllProjects).mockResolvedValue([SAMPLE_PROJECT]);

    render(
      <MemoryRouter>
        <DashboardProjects currentUser={STANDARD_USER} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText('Olivia AI Platform')).toBeInTheDocument();
    });

    expect(screen.getByRole('status')).toHaveTextContent(/read-only mode/i);
    expect(screen.queryByRole('button', { name: /add project/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /edit olivia ai platform/i })).not.toBeInTheDocument();
    expect(screen.getByText('Read only')).toBeInTheDocument();
  });

  it('renders error state and retries cleanly when fetching fails', async () => {
    const user = userEvent.setup();
    vi.mocked(projectsService.getAllProjects)
      .mockRejectedValueOnce(new Error('API unreachable.'))
      .mockResolvedValueOnce([SAMPLE_PROJECT]);

    render(
      <MemoryRouter>
        <DashboardProjects currentUser={ADMIN_USER} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText(/we could not load your projects/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /try again/i }));

    await waitFor(() => {
      expect(screen.getByText('Olivia AI Platform')).toBeInTheDocument();
    });
  });
});
