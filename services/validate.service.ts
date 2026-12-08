import {
  RegisterError,
  type RegisterPayload,
  type ResetPassowrdPayload,
} from '../src/types/auth.type';
import {
  CONTACT_LIMITS,
  type ContactFieldErrors,
  type ContactPayload,
  type ContactValidationResult,
} from '../src/types/contact.type';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SPAM_KEYWORDS: readonly string[] = [
  'viagra',
  'casino',
  'lottery',
  'winner',
  'congratulations',
  'click here',
  'limited time',
  'act now',
  'free money',
  'guaranteed',
  'risk free',
  'no obligation',
];

export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validatePayload({ name, email, password }: RegisterPayload): RegisterPayload {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedPassword = password.trim();

  if (!trimmedName || !trimmedEmail || !trimmedPassword) {
    throw new RegisterError('Please fill in all fields.');
  }

  if (trimmedName.length < 2) {
    throw new RegisterError('Name must be at least 2 characters long.');
  }

  if (!validateEmail(trimmedEmail)) {
    throw new RegisterError('Please enter a valid email address.');
  }

  if (trimmedPassword.length < 6) {
    throw new RegisterError('Password must be at least 6 characters long.');
  }

  return { name: trimmedName, email: trimmedEmail, password: trimmedPassword } as RegisterPayload;
}

export function validateResetPayload(
  resetPasswordPayload: ResetPassowrdPayload,
): ResetPassowrdPayload {
  const trimmedNewPassword = resetPasswordPayload.newPassword.trim();

  if (!trimmedNewPassword) {
    throw new RegisterError('Please fill in all fields.');
  }

  if (trimmedNewPassword.length < 8) {
    throw new RegisterError('Password must be at least 8 characters long.');
  }

  return { newPassword: trimmedNewPassword } as ResetPassowrdPayload;
}

export function detectSpam(payload: ContactPayload): boolean {
  const rawMessage = payload.message.trim();
  const lowerCombined = `${payload.name} ${payload.subject ?? ''} ${rawMessage}`.toLowerCase();

  const linkMatches = rawMessage.match(/https?:\/\//gi) ?? [];
  if (linkMatches.length > CONTACT_LIMITS.MAX_LINKS) {
    return true;
  }

  const lettersOnly = rawMessage.replace(/[^a-zA-Z]/g, '');
  if (
    lettersOnly.length > CONTACT_LIMITS.MAX_CAPS_LENGTH &&
    lettersOnly === lettersOnly.toUpperCase()
  ) {
    return true;
  }

  if (/(.)\1{5,}/.test(rawMessage)) {
    return true;
  }

  return SPAM_KEYWORDS.some((keyword) => lowerCombined.includes(keyword));
}

export function normalizeContactPayload(payload: ContactPayload): ContactPayload {
  const trimmedSubject = payload.subject?.trim();

  return {
    name: payload.name.trim(),
    email: payload.email.trim().toLowerCase(),
    ...(trimmedSubject ? { subject: trimmedSubject } : {}),
    message: payload.message.trim(),
  };
}

export function validateContactForm(payload: ContactPayload): ContactValidationResult {
  const errors: ContactFieldErrors = {};
  const trimmedName = payload.name.trim();
  const trimmedEmail = payload.email.trim();
  const trimmedSubject = payload.subject?.trim() ?? '';
  const trimmedMessage = payload.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < CONTACT_LIMITS.MIN_NAME_LENGTH) {
    errors.name = 'Please enter at least 2 characters for your name.';
  } else if (trimmedName.length > CONTACT_LIMITS.MAX_NAME_LENGTH) {
    errors.name = 'Please keep your name under 100 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!validateEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length > CONTACT_LIMITS.MAX_SUBJECT_LENGTH) {
    errors.subject = 'Please keep the subject under 200 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please write a message before sending.';
  } else if (trimmedMessage.length < CONTACT_LIMITS.MIN_MESSAGE_LENGTH) {
    errors.message = 'Please write at least 10 characters in your message.';
  } else if (trimmedMessage.length > CONTACT_LIMITS.MAX_MESSAGE_LENGTH) {
    errors.message = 'Please keep your message under 5000 characters.';
  } else if (detectSpam(payload)) {
    errors.message = 'Your message looks like spam. Please rewrite it and try again.';
  }

  const errorList = Object.values(errors).filter(
    (message): message is string => Boolean(message),
  );

  return {
    isValid: errorList.length === 0,
    errors,
    firstError: errorList[0] ?? null,
  };
}
