import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProjectCard } from './ProjectCard';
import type { Project } from '@/types/project.type';

const SAMPLE_PROJECT: Project = {
  id: '11111111-1111-4111-8111-111111111111',
  title: 'Finance App & Local-First AI Copilot',
  description: 'Full-stack household cashflow forecasting platform with Ollama AI.',
  projectType: 'personal',
  status: 'completed',
  technologies: ['React Native', 'NestJS 11', 'Supabase'],
  features: ['24-month cashflow forecasting', 'Offline-first local AI copilot'],
  metrics: { forecastHorizon: '24 Months', auth: 'Supabase RLS' },
  startDate: '2026-05-01',
  endDate: '2026-12-01',
  githubUrl: 'https://github.com/Eduardo-byte/finance-app',
  liveUrl: 'https://finance.example.com',
  imageUrl: 'https://cdn.example.com/finance.png',
  priority: 95,
  isFeatured: true,
  createdAt: '2026-12-08T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
};

describe('ProjectCard', () => {
  it('renders project metadata, metrics, stack chips, highlights, and safe external links', () => {
    render(<ProjectCard project={SAMPLE_PROJECT} />);

    expect(screen.getByRole('heading', { name: SAMPLE_PROJECT.title })).toBeInTheDocument();
    expect(screen.getByText('Personal')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(screen.getByText('May 2026 - Dec 2026')).toBeInTheDocument();
    expect(screen.getByText('24 Months')).toBeInTheDocument();
    expect(screen.getByText('React Native')).toBeInTheDocument();
    expect(screen.getByText('Key Highlights (2)')).toBeInTheDocument();

    const liveLink = screen.getByRole('link', { name: /live demo/i });
    expect(liveLink).toHaveAttribute('href', 'https://finance.example.com');
    expect(liveLink).toHaveAttribute('rel', 'noopener noreferrer');

    const githubLink = screen.getByRole('link', { name: /source code/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/Eduardo-byte/finance-app');
    expect(screen.getByAltText(`${SAMPLE_PROJECT.title} preview`)).toHaveAttribute(
      'src',
      'https://cdn.example.com/finance.png',
    );
  });

  it('blocks unsafe javascript: and data: URLs and renders enterprise case study notice', () => {
    const unsafeProject: Project = {
      ...SAMPLE_PROJECT,
      title: 'Enterprise Route Optimizer',
      projectType: 'company',
      githubUrl: 'javascript:alert(1)',
      liveUrl: 'data:text/html,<script>alert(1)</script>',
      imageUrl: 'javascript:void(0)',
    };

    render(<ProjectCard project={unsafeProject} />);

    expect(screen.queryByRole('link', { name: /live demo/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /source code/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText(/private enterprise case study/i)).toBeInTheDocument();
  });

  it('invokes onInspect with the project when Case Study is clicked', async () => {
    const user = userEvent.setup();
    const handleInspect = vi.fn();

    render(<ProjectCard project={SAMPLE_PROJECT} onInspect={handleInspect} />);

    await user.click(
      screen.getByRole('button', { name: `Case Study: ${SAMPLE_PROJECT.title}` }),
    );
    expect(handleInspect).toHaveBeenCalledWith(SAMPLE_PROJECT);
  });

  it('renders a Download App (APK) button with download attribute for .apk liveUrl projects', () => {
    const cadenceProject: Project = {
      ...SAMPLE_PROJECT,
      title: 'Cadence — Couples Financial Planning & Local-First AI Copilot',
      liveUrl: 'https://ed-cv-project-microservice.onrender.com/api/v1/downloads/cadence.apk',
    };

    render(<ProjectCard project={cadenceProject} />);

    const downloadLink = screen.getByRole('link', { name: /download app \(apk\)/i });
    expect(downloadLink).toHaveAttribute('download', 'cadence.apk');
    expect(downloadLink.getAttribute('href')).toContain('/downloads/cadence.apk');
    expect(screen.queryByRole('link', { name: /live demo/i })).not.toBeInTheDocument();
  });
});
