import { useEffect, useState } from 'react';
import { getApiLiveness } from '../../services/health.service';

export type ApiHealthState = 'checking' | 'online' | 'offline';

let cachedStatus: ApiHealthState | null = null;
let inFlightCheck: Promise<ApiHealthState> | null = null;

export function resetApiHealthCache(): void {
  cachedStatus = null;
  inFlightCheck = null;
}

function checkApiLivenessOnce(): Promise<ApiHealthState> {
  if (cachedStatus !== null) {
    return Promise.resolve(cachedStatus);
  }
  if (!inFlightCheck) {
    inFlightCheck = getApiLiveness()
      .then((response) => {
        const nextState: ApiHealthState = response.status === 'alive' ? 'online' : 'offline';
        cachedStatus = nextState;
        return nextState;
      })
      .catch(() => {
        cachedStatus = 'offline';
        return 'offline' as const;
      })
      .finally(() => {
        inFlightCheck = null;
      });
  }
  return inFlightCheck;
}

export function useApiHealth(): ApiHealthState {
  const [status, setStatus] = useState<ApiHealthState>(() => cachedStatus ?? 'checking');

  useEffect(() => {
    if (cachedStatus !== null) return;
    let isCancelled = false;

    void checkApiLivenessOnce().then((nextStatus) => {
      if (!isCancelled) {
        setStatus(nextStatus);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  return status;
}
