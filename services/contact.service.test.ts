import { beforeEach, describe, expect, it, vi } from 'vitest';
import { authFetch, publicFetch } from './auth';
import {
  deleteContactMessage,
  getContactMessages,
  sendContactMessage,
} from './contact.service';

vi.mock('./auth', () => ({
  authFetch: vi.fn(),
  publicFetch: vi.fn(),
}));

describe('contact.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('normalizes and posts a valid contact message via publicFetch', async () => {
    const response = {
      success: true as const,
      message: 'Thanks for reaching out.',
      timestamp: '2026-12-08T00:00:00.000Z',
    };
    vi.mocked(publicFetch).mockResolvedValueOnce(response);

    const result = await sendContactMessage({
      name: '  Jane Doe  ',
      email: '  JANE@Example.com  ',
      subject: '  Role Enquiry  ',
      message: '  Hello Eduardo, we would love to chat about a senior role.  ',
    });

    expect(result).toEqual(response);
    expect(publicFetch).toHaveBeenCalledWith('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Role Enquiry',
        message: 'Hello Eduardo, we would love to chat about a senior role.',
      }),
    });
  });

  it('rejects invalid input without calling the backend', async () => {
    await expect(
      sendContactMessage({
        name: 'A',
        email: 'invalid',
        message: 'short',
      }),
    ).rejects.toThrow('Please enter at least 2 characters for your name.');

    expect(publicFetch).not.toHaveBeenCalled();
  });

  it('blocks spammy messages before hitting the backend', async () => {
    await expect(
      sendContactMessage({
        name: 'Spam Bot',
        email: 'spam@example.com',
        message: 'Free money guaranteed! Click here for your casino lottery prize.',
      }),
    ).rejects.toThrow('Your message looks like spam');

    expect(publicFetch).not.toHaveBeenCalled();
  });

  it('fetches and deletes admin contact messages via authFetch', async () => {
    const sample = [
      {
        id: '11111111-1111-4111-8111-111111111111',
        name: 'Jane',
        email: 'jane@example.com',
        subject: 'Hello',
        message: 'Testing inbox.',
        emailDelivered: true,
        deliveryProvider: 'resend' as const,
        createdAt: '2026-12-09T10:00:00.000Z',
      },
    ];
    vi.mocked(authFetch).mockResolvedValueOnce(sample);
    vi.mocked(authFetch).mockResolvedValueOnce({ success: true, message: 'Message deleted.' });

    await expect(getContactMessages()).resolves.toEqual(sample);
    await expect(deleteContactMessage('11111111-1111-4111-8111-111111111111')).resolves.toEqual({
      success: true,
      message: 'Message deleted.',
    });
    expect(authFetch).toHaveBeenNthCalledWith(1, '/contact/messages');
    expect(authFetch).toHaveBeenNthCalledWith(
      2,
      '/contact/messages/11111111-1111-4111-8111-111111111111',
      { method: 'DELETE' },
    );
  });
});
