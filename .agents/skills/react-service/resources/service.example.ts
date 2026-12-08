import type { Notification, CreateNotificationPayload } from '../src/types/notification.types';
import { authFetch } from './auth';

/**
 * Service module for the notification domain. One module per backend
 * domain; every function is typed end-to-end and goes through authFetch.
 */

export async function getNotifications(): Promise<Notification[]> {
  return authFetch<Notification[]>('/notifications');
}

export async function markNotificationRead(id: string): Promise<Notification> {
  return authFetch<Notification>(`/notifications/${id}/read`, {
    method: 'PATCH',
  });
}

export async function createNotification(
  payload: CreateNotificationPayload,
): Promise<Notification> {
  return authFetch<Notification>('/notifications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}
