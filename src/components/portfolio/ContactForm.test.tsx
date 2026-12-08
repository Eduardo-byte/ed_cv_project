import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './ContactForm';
import * as contactService from '../../../services/contact.service';
import { toast } from 'sonner';

vi.mock('../../../services/contact.service', () => ({
  sendContactMessage: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('ContactForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows inline validation errors and focuses the first invalid field on submit', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your email address.')).toBeInTheDocument();
    expect(screen.getByText('Please write a message before sending.')).toBeInTheDocument();
    expect(screen.getByLabelText(/your name/i)).toHaveFocus();
    expect(contactService.sendContactMessage).not.toHaveBeenCalled();
  });

  it('submits valid details, resets the form, and shows success feedback', async () => {
    const user = userEvent.setup();
    vi.mocked(contactService.sendContactMessage).mockResolvedValue({
      success: true,
      message: 'Message delivered cleanly.',
      timestamp: '2026-12-08T12:00:00.000Z',
    });

    render(<ContactForm />);

    await user.type(screen.getByLabelText(/your name/i), 'Ada Lovelace');
    await user.type(screen.getByLabelText(/email address/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/subject/i), 'Backend project');
    await user.type(
      screen.getByLabelText(/message/i),
      'Hello Eduardo, we would like to discuss a full-stack project with you.',
    );

    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(contactService.sendContactMessage).toHaveBeenCalledWith({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        subject: 'Backend project',
        message: 'Hello Eduardo, we would like to discuss a full-stack project with you.',
      });
    });

    expect(screen.getByRole('status')).toHaveTextContent('Message delivered cleanly.');
    expect(toast.success).toHaveBeenCalledWith('Message delivered cleanly.');
    expect(screen.getByLabelText(/your name/i)).toHaveValue('');
    expect(screen.getByLabelText(/message/i)).toHaveValue('');
  });

  it('surfaces backend failures cleanly with an alert and error toast', async () => {
    const user = userEvent.setup();
    vi.mocked(contactService.sendContactMessage).mockRejectedValue(
      new Error('Too many messages right now. Please try again later.'),
    );

    render(<ContactForm />);

    await user.type(screen.getByLabelText(/your name/i), 'Grace Hopper');
    await user.type(screen.getByLabelText(/email address/i), 'grace@example.com');
    await user.type(
      screen.getByLabelText(/message/i),
      'Checking in to discuss a microservice architecture review.',
    );

    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Too many messages right now. Please try again later.',
      );
    });

    expect(toast.error).toHaveBeenCalledWith(
      'Too many messages right now. Please try again later.',
    );
  });

  it('clears a field error as soon as the user starts correcting that field', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const emailInput = screen.getByLabelText(/email address/i);
    await user.type(emailInput, 'invalid-email');
    await user.tab();

    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();

    await user.clear(emailInput);
    await user.type(emailInput, 'fixed@example.com');

    expect(screen.queryByText('Please enter a valid email address.')).not.toBeInTheDocument();
  });

  it('silently accepts honeypot submissions without calling the backend', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const honeypotInput = document.getElementById('contact-company-website') as HTMLInputElement;
    await user.type(honeypotInput, 'https://spam.example');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(contactService.sendContactMessage).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Thank you for your message. I will get back to you soon.',
    );
  });
});
