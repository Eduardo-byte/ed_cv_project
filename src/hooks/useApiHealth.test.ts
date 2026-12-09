import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import * as healthService from '../../services/health.service';
import { resetApiHealthCache, useApiHealth } from './useApiHealth';

vi.mock('../../services/health.service', () => ({
  getApiLiveness: vi.fn(),
}));

describe('useApiHealth', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetApiHealthCache();
  });

  it('resolves to online when /health/live responds alive and caches the result', async () => {
    vi.mocked(healthService.getApiLiveness).mockResolvedValueOnce({
      status: 'alive',
      message: 'Service is alive.',
      timestamp: '2026-12-09T11:00:00.000Z',
    });

    const { result } = renderHook(() => useApiHealth());
    expect(result.current).toBe('checking');

    await waitFor(() => {
      expect(result.current).toBe('online');
    });

    // Second mount reuses cached result without refetching
    const secondHook = renderHook(() => useApiHealth());
    expect(secondHook.result.current).toBe('online');
    expect(healthService.getApiLiveness).toHaveBeenCalledTimes(1);
  });

  it('resolves to offline when /health/live fails', async () => {
    vi.mocked(healthService.getApiLiveness).mockRejectedValueOnce(new Error('Network down'));

    const { result } = renderHook(() => useApiHealth());

    await waitFor(() => {
      expect(result.current).toBe('offline');
    });
  });
});
