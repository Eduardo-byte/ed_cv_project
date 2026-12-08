import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Dashboard } from './Dashboard';
import { Settings } from './Settings';
import * as usersService from '../../services/users.service.js';
import * as projectsService from '../../services/projects.service';
import type { User } from '@/types/user.type';

vi.mock('../../services/users.service.js', () => ({
  getAllUsers: vi.fn(),
}));

vi.mock('../../services/projects.service', () => ({
  getProjectStats: vi.fn(),
}));

vi.mock('../../services/auth.js', () => ({
  handleResetUserPassword: vi.fn(),
  handleUpdateUserNameAndEmail: vi.fn(),
  inviteUser: vi.fn(),
  deleteMember: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const ADMIN_USER: User = {
  id: 'user-1',
  name: 'Eduardo',
  lastName: 'Brito',
  email: 'eduardo@example.com',
  role: 'admin',
};

const VIEWER_USER: User = {
  id: 'user-2',
  name: 'Guest',
  lastName: 'Viewer',
  email: 'viewer@example.com',
  role: 'viewer',
};

describe('Redesigned Dashboard and Settings pages', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(projectsService.getProjectStats).mockResolvedValue({
      total: 6,
      completed: 3,
      inProgress: 3,
      planned: 0,
      archived: 0,
      featured: 6,
      company: 3,
      personal: 3,
      freelance: 0,
    });
    vi.mocked(usersService.getAllUsers).mockResolvedValue([
      {
        id: 'user-1',
        firstName: 'Eduardo',
        lastName: 'Brito',
        email: 'eduardo@example.com',
        role: 'admin',
        status: 'Active',
      },
    ]);
  });

  it('renders the redesigned Dashboard with live project stats and Manage Projects CTA', async () => {
    render(
      <MemoryRouter>
        <Dashboard currentUser={ADMIN_USER} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /welcome back/i })).toBeInTheDocument();
    expect(screen.queryByText(/this is dashboard/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /manage projects/i })).toHaveAttribute(
      'href',
      '/dashboard/projects',
    );
    expect(screen.getByRole('link', { name: /view public portfolio/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /workspace settings/i })).toHaveAttribute(
      'href',
      '/dashboard/settings',
    );

    await waitFor(() => {
      expect(screen.getByText(/3 company · 3 personal · 0 freelance/i)).toBeInTheDocument();
    });
  });

  it('shows Team Management tab and directory table for admin users in Settings', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Settings currentUser={ADMIN_USER} />
      </MemoryRouter>,
    );

    const teamTab = screen.getByRole('tab', { name: /team management/i });
    await user.click(teamTab);

    await waitFor(() => {
      expect(screen.getByText('eduardo@example.com')).toBeInTheDocument();
    });
    expect(screen.getByRole('region', { name: /workspace team/i })).toBeInTheDocument();
  });

  it('shows read-only viewer notice and hides Team Management for viewer users', () => {
    render(
      <MemoryRouter>
        <Settings currentUser={VIEWER_USER} />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('tab', { name: /team management/i })).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(/read-only viewer access/i);
    expect(screen.getByLabelText(/first name/i)).toBeDisabled();
  });
});
