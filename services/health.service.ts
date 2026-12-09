import { publicFetch } from './auth';

export interface HealthLiveResponse {
  status: string;
  message: string;
  timestamp: string;
}

export async function getApiLiveness(): Promise<HealthLiveResponse> {
  return publicFetch<HealthLiveResponse>('/health/live');
}
