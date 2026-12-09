import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { toast } from 'sonner';
import type { ContactMessage } from '@/types/contact.type';
import type { User } from '@/types/user.type';
import * as contactService from '../../services/contact.service';
import { DashboardMessages } from './DashboardMessages';

vi.mock('../../services/contact.service', () => ({
  getContactMessages: vi.fn(),
  deleteContactMessage: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const ADMIN_USER: User = {
  id: 'admin-1',
  name: 'Eduardo',
  lastName: 'Brito',
  email: 'edbrito.luis@gmail.com',
  role: 'admin',
};

const VIEWER_USER: User = {
  id: 'viewer-1',
  name: 'Guest',
  lastName: 'User',
  email: 'guest@example.com',
  role: 'user',
};

const SAMPLE_MESSAGES: ContactMessage[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Jane Recruiter',
    email: 'jane@techcorp.co.uk',
    subject: 'Lead Full-Stack Opportunity',
    message: 'Loved your fleet routing and Voice AI builds. Are you free for a call?',
    emailDelivered: true,
    deliveryProvider: 'resend',
    createdAt: '2026-12-09T10:15:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Alex Founder',
    email: 'alex@startup.io',
    subject: 'NestJS Consultation',
    message: 'Need help setting up Supabase RLS and NestJS guards.',
    emailDelivered: false,
    deliveryProvider: 'supabase_only',
    createdAt: '2026-12-08T18:30:00.000Z',
  },
];

describe('DashboardMessages page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    HTMLDialogElement.prototype.showModal = vi.fn(function showModal(this: HTMLDialogElement) {
      this.setAttribute('open', '');
    });
    HTMLDialogElement.prototype.close = vi.fn(function close(this: HTMLDialogElement) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    });
  });

  it('blocks non-admin users without fetching contact messages', () => {
    render(
      <MemoryRouter>
        <DashboardMessages currentUser={VIEWER_USER} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/admin access required/i)).toBeInTheDocument();
    expect(contactService.getContactMessages).not.toHaveBeenCalled();
  });

  it('loads admin inbox, switches selection, filters by search, replies via mailto, and deletes safely', async () => {
    const user = userEvent.setup();
    vi.mocked(contactService.getContactMessages).mockResolvedValue(SAMPLE_MESSAGES);
    vi.mocked(contactService.deleteContactMessage).mockResolvedValue({
      success: true,
      message: 'Message deleted.',
    });

    render(
      <MemoryRouter>
        <DashboardMessages currentUser={ADMIN_USER} />
      </MemoryRouter>,
    );

    const replyLink = await screen.findByRole('link', { name: /reply via email/i });
    expect(replyLink).toHaveAttribute(
      'href',
      'mailto:jane%40techcorp.co.uk?subject=Re%3A%20Lead%20Full-Stack%20Opportunity',
    );
    expect(
      screen.getAllByText(/loved your fleet routing and voice ai builds/i).length,
    ).toBeGreaterThanOrEqual(1);

    // Search filters down to the matching message
    await user.type(screen.getByLabelText(/search contact messages/i), 'Alex');
    expect(
      screen.getAllByText(/need help setting up supabase rls and nestjs guards/i).length,
    ).toBeGreaterThanOrEqual(1);
    await user.click(screen.getByRole('button', { name: /clear search/i }));

    // Delete the currently selected message via confirmation modal
    await user.click(screen.getByRole('button', { name: /^delete$/i }));
    expect(screen.getByRole('heading', { name: /delete this message\?/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /delete message/i }));

    await waitFor(() => {
      expect(contactService.deleteContactMessage).toHaveBeenCalledWith(
        '11111111-1111-4111-8111-111111111111',
      );
      expect(toast.success).toHaveBeenCalledWith('Message deleted.');
    });
  });
});
