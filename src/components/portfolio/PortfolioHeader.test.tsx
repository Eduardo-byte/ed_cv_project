import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { PortfolioHeader } from './PortfolioHeader';
import * as cvPdf from '@/lib/cvPdf';
import { toast } from 'sonner';

vi.mock('@/lib/cvPdf', () => ({
  downloadGeneratedCV: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('PortfolioHeader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('marks the active route with aria-current="page" and shows Admin link when signed out', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <PortfolioHeader isAuthenticated={false} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Projects' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: /admin/i })).toHaveAttribute('href', '/auth/login');
  });

  it('shows Dashboard link when signed in', () => {
    render(
      <MemoryRouter initialEntries={['/projects']}>
        <PortfolioHeader isAuthenticated />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /dashboard/i })).toHaveAttribute('href', '/dashboard');
  });

  it('downloads the generated CV PDF when Download CV is clicked', async () => {
    const user = userEvent.setup();
    vi.mocked(cvPdf.downloadGeneratedCV).mockResolvedValue(undefined);
    render(
      <MemoryRouter>
        <PortfolioHeader />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /download cv/i }));

    expect(cvPdf.downloadGeneratedCV).toHaveBeenCalledTimes(1);
    expect(toast.success).toHaveBeenCalledWith('Your CV PDF download has started.');
  });

  it('toggles the mobile navigation menu and closes it on Escape', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <PortfolioHeader />
      </MemoryRouter>,
    );

    const toggleButton = screen.getByRole('button', { name: /open navigation menu/i });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-nav-menu')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById('mobile-nav-menu')).not.toBeInTheDocument();
  });
});
