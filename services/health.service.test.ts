import { beforeEach, describe, expect, it, vi } from 'vitest';
import { publicFetch } from './auth';
import { getApiLiveness } from './health.service';

vi.mock('./auth', () => ({
  publicFetch: vi.fn(),
}));

describe('health.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('calls publicFetch on /health/live', async () => {
    const payload = {
      status: 'alive',
      message: 'Service is alive.',
      timestamp: '2026-12-09T11:00:00.000Z',
    };
    vi.mocked(publicFetch).mockResolvedValueOnce(payload);

    await expect(getApiLiveness()).resolves.toEqual(payload);
    expect(publicFetch).toHaveBeenCalledWith('/health/live');
  });
});
