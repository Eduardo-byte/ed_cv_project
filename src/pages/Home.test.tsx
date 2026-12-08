import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Home } from './Home';

vi.mock('@/lib/cvPdf', () => ({
  downloadGeneratedCV: vi.fn(),
}));

describe('Home page', () => {
  it('renders the hero profile, skills, about, and contact sections publicly', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Home isAuthenticated={false} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Eduardo Brito' })).toBeInTheDocument();
    expect(screen.getByAltText('Eduardo Brito')).toHaveAttribute('src', '/your_image.jpeg');
    expect(screen.getByRole('heading', { name: /skills & technologies/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /get in touch/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '/projects');
  });
});
