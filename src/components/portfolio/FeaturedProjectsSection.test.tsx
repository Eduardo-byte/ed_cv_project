import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import type { Project, ProjectStats } from '@/types/project.type';
import { FeaturedProjectsSection } from './FeaturedProjectsSection';

const SAMPLE_STATS: ProjectStats = {
  total: 11,
  completed: 9,
  inProgress: 2,
  planned: 0,
  archived: 0,
  featured: 11,
  company: 7,
  personal: 4,
  freelance: 0,
};

const SAMPLE_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Finance App — Local-First AI Copilot',
    description: 'Forward-looking couples finance platform with 24-month cash flow forecasts.',
    projectType: 'personal',
    status: 'completed',
    technologies: ['React Native', 'NestJS 11', 'Supabase', 'Ollama', 'Gemma 4', 'Jest'],
    features: ['Integer-pence accounting'],
    metrics: { forecast_horizon: '24 Months', tables: '25+ RLS', extra_metric: 'Hidden' },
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
  {
    id: 'proj-2',
    title: 'Multi-Tenant Fleet Routing Microservice',
    description: 'Centralized Google Cloud VRP routing microservice with RS256 auth.',
    projectType: 'company',
    status: 'completed',
    technologies: ['NestJS 11', 'Google VRP'],
    features: ['1,000+ daily stops'],
    metrics: { daily_capacity: '1,000+ Stops' },
    startDate: '2026-05-12',
    endDate: '2026-11-26',
    githubUrl: 'javascript:alert(1)',
    liveUrl: null,
    imageUrl: null,
    priority: 92,
    isFeatured: true,
    createdAt: '2026-05-12T00:00:00Z',
    updatedAt: '2026-11-26T00:00:00Z',
  },
];

describe('FeaturedProjectsSection', () => {
  it('renders loading skeletons while featured projects are fetching', () => {
    render(
      <MemoryRouter>
        <FeaturedProjectsSection
          projects={[]}
          stats={null}
          isLoading
          errorMessage={null}
          onRetry={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/loading featured projects/i)).toHaveAttribute('aria-busy', 'true');
  });

  it('renders a retryable error state and invokes onRetry when Try Again is clicked', async () => {
    const user = userEvent.setup();
    const handleRetry = vi.fn();

    render(
      <MemoryRouter>
        <FeaturedProjectsSection
          projects={[]}
          stats={null}
          isLoading={false}
          errorMessage="We could not load featured projects right now."
          onRetry={handleRetry}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'We could not load featured projects right now.',
    );
    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(handleRetry).toHaveBeenCalledTimes(1);
  });

  it('renders an empty state when no featured projects are returned', () => {
    render(
      <MemoryRouter>
        <FeaturedProjectsSection
          projects={[]}
          stats={null}
          isLoading={false}
          errorMessage={null}
          onRetry={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText(/featured projects will appear here soon/i)).toBeInTheDocument();
  });

  it('renders flagship project cards with formatted metrics, tech overflow, safe links, and dynamic total count CTA', () => {
    render(
      <MemoryRouter>
        <FeaturedProjectsSection
          projects={SAMPLE_PROJECTS}
          stats={SAMPLE_STATS}
          isLoading={false}
          errorMessage={null}
          onRetry={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /view all 11 projects/i })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.getByText('11 Live Systems · 9 Completed')).toBeInTheDocument();
    expect(screen.getByText('Forecast Horizon')).toBeInTheDocument();
    expect(screen.getByText('24 Months')).toBeInTheDocument();
    expect(screen.getByText('+2 more')).toBeInTheDocument();

    const sourceLink = screen.getByRole('link', { name: /source/i });
    expect(sourceLink).toHaveAttribute('href', 'https://github.com/Eduardo-byte/finance-app');

    // Unsafe javascript: URL is stripped so the enterprise card falls back to NDA-safe text
    expect(screen.getByText(/private enterprise case study/i)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /live demo/i })).not.toBeInTheDocument();
  });
});
