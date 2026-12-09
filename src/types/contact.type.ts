export const CONTACT_LIMITS = {
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 100,
  MAX_SUBJECT_LENGTH: 200,
  MIN_MESSAGE_LENGTH: 10,
  MAX_MESSAGE_LENGTH: 5000,
  MAX_LINKS: 3,
  MAX_CAPS_LENGTH: 50,
} as const;

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export const CONTACT_DELIVERY_PROVIDERS = [
  'resend',
  'smtp',
  'supabase_only',
  'none',
] as const;
export type ContactDeliveryProvider = (typeof CONTACT_DELIVERY_PROVIDERS)[number];

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  emailDelivered: boolean;
  deliveryProvider: ContactDeliveryProvider;
  createdAt: string;
}

export interface DeleteContactMessageResponse {
  success: true;
  message: string;
}

export interface ContactResponse {
  success: true;
  message: string;
  timestamp: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFieldErrors;
  firstError: string | null;
}
