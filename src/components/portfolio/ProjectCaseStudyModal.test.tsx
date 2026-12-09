import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { Project } from '@/types/project.type';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';

const ENTERPRISE_PROJECT: Project = {
  id: '22222222-2222-4222-8222-222222222222',
  title: 'Multi-Tenant Fleet Routing & Maps Microservice',
  description: 'Centralized spatial computing and VRP routing microservice.',
  projectType: 'company',
  status: 'completed',
  technologies: ['NestJS 11', 'Google Route Optimization API (VRP)', 'Supabase', 'RS256 RSA JWT'],
  features: ['1,000+ daily stops via optimizeTours', 'Persistent Supabase geocoding cache'],
  metrics: { daily_capacity: '1,000+ Stops', route_latency: '~300ms' },
  startDate: '2026-05-12',
  endDate: '2026-11-26',
  githubUrl: 'javascript:alert(1)',
  liveUrl: null,
  imageUrl: null,
  priority: 92,
  isFeatured: true,
  createdAt: '2026-05-12T00:00:00Z',
  updatedAt: '2026-11-26T00:00:00Z',
};

const CUSTOM_PROJECT: Project = {
  ...ENTERPRISE_PROJECT,
  id: '33333333-3333-4333-8333-333333333333',
  title: 'Custom Experimental Dashboard',
  projectType: 'personal',
  githubUrl: 'https://github.com/Eduardo-byte/custom-demo',
  liveUrl: 'https://demo.example.com',
};

describe('ProjectCaseStudyModal', () => {
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function showModal(this: HTMLDialogElement) {
      this.setAttribute('open', '');
    });
    HTMLDialogElement.prototype.close = vi.fn(function close(this: HTMLDialogElement) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    });
  });

  it('opens natively via showModal and renders enriched architecture flow, decisions, metrics, and NDA-safe footer', () => {
    const handleClose = vi.fn();
    const { container } = render(
      <MemoryRouter>
        <ProjectCaseStudyModal project={ENTERPRISE_PROJECT} onClose={handleClose} />
      </MemoryRouter>,
    );

    const dialog = container.querySelector('dialog');
    expect(dialog).not.toBeNull();
    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Multi-Tenant Fleet Routing & Maps Microservice',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/problem & business context/i)).toBeInTheDocument();
    expect(screen.getByText(/architecture flow/i)).toBeInTheDocument();
    expect(screen.getByText('4096-bit RS256 Guard')).toBeInTheDocument();
    expect(screen.getByText(/key engineering decisions/i)).toBeInTheDocument();
    expect(screen.getByText('1,000+ Stops')).toBeInTheDocument();
    expect(screen.getByText(/private enterprise system \(nda-safe case study\)/i)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /source code/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /discuss a similar build/i })).toHaveAttribute(
      'href',
      '/#contact',
    );

    fireEvent(dialog!, new Event('close'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('renders cleanly for non-flagship projects using live Supabase fields and safe external links', () => {
    render(
      <MemoryRouter>
        <ProjectCaseStudyModal project={CUSTOM_PROJECT} onClose={vi.fn()} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Custom Experimental Dashboard' }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/architecture flow/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /live demo/i })).toHaveAttribute(
      'href',
      'https://demo.example.com',
    );
    expect(screen.getByRole('link', { name: /source code/i })).toHaveAttribute(
      'href',
      'https://github.com/Eduardo-byte/custom-demo',
    );
  });
});
