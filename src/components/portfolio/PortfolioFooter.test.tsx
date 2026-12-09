import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import * as apiHealthHook from '@/hooks/useApiHealth';
import { PortfolioFooter } from './PortfolioFooter';

vi.mock('@/hooks/useApiHealth', () => ({
  useApiHealth: vi.fn(),
}));

describe('PortfolioFooter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays the live API Online pill when health check succeeds', () => {
    vi.mocked(apiHealthHook.useApiHealth).mockReturnValue('online');

    render(
      <MemoryRouter>
        <PortfolioFooter isAuthenticated={false} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('status')).toHaveTextContent('API Online · NestJS 11');
    expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('href', '/cv');
    expect(screen.getByRole('link', { name: 'Admin Login' })).toHaveAttribute('href', '/auth/login');
  });

  it('displays API Waking Up cleanly when the health check is offline', () => {
    vi.mocked(apiHealthHook.useApiHealth).mockReturnValue('offline');

    render(
      <MemoryRouter>
        <PortfolioFooter isAuthenticated />
      </MemoryRouter>,
    );

    expect(screen.getByRole('status')).toHaveTextContent('API Waking Up');
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/dashboard');
  });
});
