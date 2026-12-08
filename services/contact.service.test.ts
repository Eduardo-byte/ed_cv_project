import { beforeEach, describe, expect, it, vi } from 'vitest';
import { publicFetch } from './auth';
import { sendContactMessage } from './contact.service';

vi.mock('./auth', () => ({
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
});
