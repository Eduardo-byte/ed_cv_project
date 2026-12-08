import { describe, expect, it, vi, beforeEach } from 'vitest';

// Mock authFetch — the single boundary every backend call goes through.
vi.mock('./auth', () => ({
  authFetch: vi.fn(),
}));

import { authFetch } from './auth';
import { getNotifications, createNotification } from './notification.service';
import type { Notification } from '../src/types/notification.types';

const mockNotification: Notification = {
  id: 'n-1',
  type: 'info',
  title: 'Welcome',
  message: 'Hello',
  read: false,
} as Notification;

describe('notification.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getNotifications calls the right endpoint and returns the data', async () => {
    vi.mocked(authFetch).mockResolvedValue([mockNotification]);

    const result = await getNotifications();

    expect(authFetch).toHaveBeenCalledWith('/notifications');
    expect(result).toEqual([mockNotification]);
  });

  it('createNotification sends a JSON POST body', async () => {
    vi.mocked(authFetch).mockResolvedValue(mockNotification);
    const payload = { title: 'Welcome', message: 'Hello', type: 'info' as const };

    await createNotification(payload);

    expect(authFetch).toHaveBeenCalledWith('/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  });

  it('propagates API errors to the caller', async () => {
    vi.mocked(authFetch).mockRejectedValue(new Error('Session expired. Please log in again.'));

    await expect(getNotifications()).rejects.toThrow('Session expired');
  });
});
