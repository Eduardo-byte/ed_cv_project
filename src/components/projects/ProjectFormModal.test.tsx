import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProjectFormModal } from './ProjectFormModal';
import type { Project } from '@/types/project.type';

const EXISTING_PROJECT: Project = {
  id: 'proj-edit-1',
  title: 'Finance App',
  description: 'Full-stack cashflow planner with local AI copilot.',
  projectType: 'personal',
  status: 'completed',
  technologies: ['React Native', 'NestJS 11'],
  features: ['24-month forecast'],
  metrics: { forecast: '24 Months' },
  startDate: '2026-05-01',
  endDate: '2026-12-01',
  githubUrl: 'https://github.com/Eduardo-byte/finance-app',
  liveUrl: null,
  imageUrl: null,
  priority: 95,
  isFeatured: true,
  createdAt: '2026-12-08T00:00:00.000Z',
  updatedAt: '2026-12-08T00:00:00.000Z',
};

describe('ProjectFormModal', () => {
  it('blocks empty submit and unsafe javascript: URLs with inline validation alerts', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <ProjectFormModal
        isOpen
        project={null}
        isSaving={false}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />,
    );

    await user.click(screen.getByRole('button', { name: /create project/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/at least 2 characters/i);
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/project title/i), 'Secure Platform');
    await user.type(
      screen.getByLabelText(/description/i),
      'Enterprise full-stack platform with strict RLS.',
    );
    await user.type(screen.getByLabelText(/github url/i), 'javascript:alert(1)');

    await user.click(screen.getByRole('button', { name: /create project/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/must start with http/i);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits a normalized CreateProjectPayload with parsed technologies, features, and metrics', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <ProjectFormModal
        isOpen
        project={null}
        isSaving={false}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />,
    );

    await user.type(screen.getByLabelText(/project title/i), 'Route Optimizer');
    await user.type(
      screen.getByLabelText(/description/i),
      'Multi-vehicle route optimization engine built on Google Routes.',
    );
    await user.selectOptions(screen.getByLabelText(/project type/i), 'company');
    await user.type(screen.getByLabelText(/technologies/i), 'NestJS 11, PostgreSQL, React 19');
    await user.type(screen.getByLabelText(/key features/i), 'VRP solver{enter}Live tracking');
    await user.type(screen.getByLabelText(/metrics/i), 'Coverage: UK Fleet{enter}Uptime: 99.9%');
    await user.click(screen.getByLabelText(/feature this project/i));

    await user.click(screen.getByRole('button', { name: /create project/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Route Optimizer',
          projectType: 'company',
          status: 'completed',
          isFeatured: true,
          technologies: ['NestJS 11', 'PostgreSQL', 'React 19'],
          features: ['VRP solver', 'Live tracking'],
          metrics: { Coverage: 'UK Fleet', Uptime: '99.9%' },
        }),
      );
    });
  });

  it('pre-populates existing project details in edit mode', () => {
    render(
      <ProjectFormModal
        isOpen
        project={EXISTING_PROJECT}
        isSaving={false}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { name: /edit project/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/project title/i)).toHaveValue('Finance App');
    expect(screen.getByLabelText(/technologies/i)).toHaveValue('React Native, NestJS 11');
    expect(screen.getByLabelText(/metrics/i)).toHaveValue('forecast: 24 Months');
    expect(screen.getByLabelText(/feature this project/i)).toBeChecked();
  });
});
