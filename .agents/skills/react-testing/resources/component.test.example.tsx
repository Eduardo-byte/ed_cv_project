import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { Team } from '@/pages/Team.js';
import type { User } from '@/types/user.type.js';

// Mock at the service boundary — never fetch, never Supabase internals.
vi.mock('../../services/users.service.js', () => ({
  getAllUsers: vi.fn(),
}));

import { getAllUsers } from '../../services/users.service.js';

const mockUsers: User[] = [
  {
    id: '1a2b3c4d-0000-4000-8000-000000000001',
    name: 'User',
    lastName: 'One',
    email: 'user1@example.com',
    role: 'user',
  },
];

describe('Team', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows a loading state while the request is in flight', () => {
    vi.mocked(getAllUsers).mockReturnValue(new Promise(() => {}));
    render(<Team />);
    expect(screen.getByText(/loading team/i)).toBeInTheDocument();
  });

  it('renders one card per team member on success', async () => {
    vi.mocked(getAllUsers).mockResolvedValue(mockUsers);
    render(<Team />);
    expect(await screen.findByText(/user one/i)).toBeInTheDocument();
  });

  it('shows the empty state when there are no members', async () => {
    vi.mocked(getAllUsers).mockResolvedValue([]);
    render(<Team />);
    expect(await screen.findByText(/no team members yet/i)).toBeInTheDocument();
  });

  it('shows the error message when the request fails', async () => {
    vi.mocked(getAllUsers).mockRejectedValue(new Error('Request failed'));
    render(<Team />);
    expect(await screen.findByText('Request failed')).toBeInTheDocument();
  });

  it('marks a member as selected on click', async () => {
    const user = userEvent.setup();
    vi.mocked(getAllUsers).mockResolvedValue(mockUsers);
    render(<Team />);

    await user.click(await screen.findByRole('button', { name: /select/i }));

    await waitFor(() =>
      expect(screen.getByRole('button', { name: /selected/i })).toBeInTheDocument(),
    );
  });
});
