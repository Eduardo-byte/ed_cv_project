import type {
  ContactMessage,
  ContactPayload,
  ContactResponse,
  DeleteContactMessageResponse,
} from '../src/types/contact.type';
import { authFetch, publicFetch } from './auth';
import { normalizeContactPayload, validateContactForm } from './validate.service';

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResponse> {
  const validation = validateContactForm(payload);
  if (!validation.isValid) {
    throw new Error(validation.firstError ?? 'Please check your details and try again.');
  }

  const normalizedPayload = normalizeContactPayload(payload);

  return publicFetch<ContactResponse>('/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(normalizedPayload),
  });
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  return authFetch<ContactMessage[]>('/contact/messages');
}

export async function deleteContactMessage(
  messageId: string,
): Promise<DeleteContactMessageResponse> {
  return authFetch<DeleteContactMessageResponse>(
    `/contact/messages/${encodeURIComponent(messageId)}`,
    {
      method: 'DELETE',
    },
  );
}
