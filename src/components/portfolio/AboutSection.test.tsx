import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AboutSection } from './AboutSection';

describe('AboutSection', () => {
  it('renders engineering overview, /cv link, languages, and engineering standards without education', () => {
    render(
      <MemoryRouter>
        <AboutSection />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /full interactive cv/i })).toHaveAttribute('href', '/cv');
    expect(screen.queryByText(/education & certifications/i)).not.toBeInTheDocument();
    expect(screen.getByText('Portuguese')).toBeInTheDocument();
    expect(screen.getByText('Security & RLS First')).toBeInTheDocument();
    expect(screen.getByText('Pino Observability')).toBeInTheDocument();
  });

  it('starts with the current role expanded and supports toggling individual roles and Expand all / Collapse all', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <AboutSection />
      </MemoryRouter>,
    );

    const detailsElements = Array.from(container.querySelectorAll('details'));
    expect(detailsElements).toHaveLength(3);
    expect(detailsElements[0]).toHaveAttribute('open');
    expect(detailsElements[1]).not.toHaveAttribute('open');
    expect(detailsElements[2]).not.toHaveAttribute('open');

    const toggleAllButton = screen.getByRole('button', { name: /expand all/i });
    expect(toggleAllButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggleAllButton);
    expect(screen.getByRole('button', { name: /collapse all/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(detailsElements.every((element) => element.hasAttribute('open'))).toBe(true);

    // Clicking an individual role toggles only that entry and resets Expand all state
    const profitQuantSummary = screen.getByText('Profit Quant').closest('summary');
    expect(profitQuantSummary).not.toBeNull();
    await user.click(profitQuantSummary!);
    expect(detailsElements[1]).not.toHaveAttribute('open');
    expect(screen.getByRole('button', { name: /expand all/i })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
