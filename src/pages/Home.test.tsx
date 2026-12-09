import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { toast } from 'sonner';
import * as projectsService from '../../services/projects.service';
import { Home } from './Home';

vi.mock('@/lib/cvPdf', () => ({
  downloadGeneratedCV: vi.fn(),
}));

vi.mock('../../services/projects.service', () => ({
  getFeaturedProjects: vi.fn(),
  getProjectStats: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('Home page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the hero profile, live featured projects, skills, about, and contact sections publicly', async () => {
    vi.mocked(projectsService.getFeaturedProjects).mockResolvedValue([
      {
        id: 'proj-1',
        title: 'Finance App — Local-First AI Copilot',
        description: 'Couples forward-looking financial planning platform.',
        projectType: 'personal',
        status: 'completed',
        technologies: ['React Native', 'NestJS 11'],
        features: ['Safe-to-Spend'],
        metrics: { tables: '25+ RLS' },
        startDate: '2026-05-31',
        endDate: '2026-12-08',
        githubUrl: 'https://github.com/Eduardo-byte/finance-app',
        liveUrl: null,
        imageUrl: null,
        priority: 95,
        isFeatured: true,
        createdAt: '2026-05-31T00:00:00Z',
        updatedAt: '2026-12-08T00:00:00Z',
      },
    ]);
    vi.mocked(projectsService.getProjectStats).mockResolvedValue({
      total: 11,
      completed: 9,
      inProgress: 2,
      planned: 0,
      archived: 0,
      featured: 11,
      company: 7,
      personal: 4,
      freelance: 0,
    });

    render(
      <MemoryRouter initialEntries={['/']}>
        <Home isAuthenticated={false} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Eduardo Brito' })).toBeInTheDocument();
    expect(screen.getByAltText('Eduardo Brito')).toHaveAttribute('src', '/your_image.jpeg');
    expect(screen.getByRole('heading', { name: /selected flagship systems/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /skills & technologies/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /get in touch/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: /preview cv/i })).toHaveAttribute('href', '/cv');

    expect(
      await screen.findByText('Finance App — Local-First AI Copilot'),
    ).toBeInTheDocument();
    expect(projectsService.getFeaturedProjects).toHaveBeenCalledWith(3);
  });

  it('surfaces a retry toast if reloading featured projects fails', async () => {
    const user = userEvent.setup();
    vi.mocked(projectsService.getFeaturedProjects).mockRejectedValue(new Error('API down'));
    vi.mocked(projectsService.getProjectStats).mockRejectedValue(new Error('API down'));

    render(
      <MemoryRouter initialEntries={['/']}>
        <Home isAuthenticated={false} />
      </MemoryRouter>,
    );

    const retryButton = await screen.findByRole('button', { name: /try again/i });
    expect(toast.error).not.toHaveBeenCalled();

    await user.click(retryButton);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('We could not load featured projects right now.');
    });
  });
});
