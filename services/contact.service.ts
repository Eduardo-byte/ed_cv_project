import type { ContactPayload, ContactResponse } from '../src/types/contact.type';
import { publicFetch } from './auth';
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
