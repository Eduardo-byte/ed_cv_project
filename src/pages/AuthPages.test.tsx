import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Login } from './Login';
import { Register } from './Register';
import { RequestPasswordReset } from './RequestPasswordReset';
import { ResetPassword } from './ResetPassword';
import * as authService from '../../services/auth.js';

vi.mock('../../services/auth.js', () => ({
  requestLogin: vi.fn(),
  requestMagicLink: vi.fn(),
  handleRegisterUser: vi.fn(),
  handleRequestResetPassword: vi.fn(),
  handleResetUserPassword: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('Redesigned Auth pages', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the Studio Login page without wireframe text and submits credentials', async () => {
    const user = userEvent.setup();
    vi.mocked(authService.requestLogin).mockResolvedValue(undefined as never);

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /welcome back/i })).toBeInTheDocument();
    expect(screen.queryByText(/preview layout/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/wireframe_spec/i)).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/email address/i), 'admin@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'Secret123!');
    await user.click(screen.getByRole('button', { name: /^sign in$/i }));

    await waitFor(() => {
      expect(authService.requestLogin).toHaveBeenCalledWith('admin@example.com', 'Secret123!');
    });
  });

  it('requires an email before sending a magic link on Login', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /email me a login link/i }));

    expect(authService.requestMagicLink).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/enter your email address first/i);
  });

  it('renders Register without wireframe copy and links back to /auth/login', () => {
    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /create your account/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/preview layout/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /sign in/i })).toHaveAttribute('href', '/auth/login');
  });

  it('renders RequestPasswordReset and ResetPassword forms cleanly', () => {
    const { unmount } = render(
      <MemoryRouter>
        <RequestPasswordReset />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /reset your password/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send reset link/i })).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter>
        <ResetPassword />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /set a new password/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save new password/i })).toBeInTheDocument();
  });
});
