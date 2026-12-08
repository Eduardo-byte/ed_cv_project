import { authFetch } from "./auth";

export type NotificationType = 'info' | 'warning' | 'success';

export type NotificationDto = {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export async function getNotifications(): Promise<NotificationDto[]> {
  return authFetch('/notification');
}