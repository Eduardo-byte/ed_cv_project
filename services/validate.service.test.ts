import { describe, expect, it } from 'vitest';
import { RegisterError } from '../src/types/auth.type';
import {
  detectSpam,
  normalizeContactPayload,
  validateContactForm,
  validateEmail,
  validatePayload,
  validateResetPayload,
} from './validate.service';

describe('validate.service', () => {
  describe('validateEmail', () => {
    it('accepts valid email addresses and rejects malformed ones', () => {
      expect(validateEmail('eduardo@example.com')).toBe(true);
      expect(validateEmail('  eduardo@example.com  ')).toBe(true);
      expect(validateEmail('not-an-email')).toBe(false);
      expect(validateEmail('missing@domain')).toBe(false);
    });
  });

  describe('validatePayload', () => {
    it('trims and lowercases valid registration input', () => {
      const result = validatePayload({
        name: '  Eduardo Brito  ',
        email: '  EDUARDO@Example.com  ',
        password: '  secret123  ',
      });

      expect(result).toEqual({
        name: 'Eduardo Brito',
        email: 'eduardo@example.com',
        password: 'secret123',
      });
    });

    it('throws RegisterError when fields are missing or invalid', () => {
      expect(() =>
        validatePayload({ name: 'E', email: 'eduardo@example.com', password: 'secret123' }),
      ).toThrow(RegisterError);

      expect(() =>
        validatePayload({ name: 'Eduardo', email: 'bad', password: 'secret123' }),
      ).toThrow(RegisterError);

      expect(() =>
        validatePayload({ name: 'Eduardo', email: 'eduardo@example.com', password: '123' }),
      ).toThrow(RegisterError);
    });
  });

  describe('validateResetPayload', () => {
    it('accepts passwords with at least 8 characters and rejects shorter ones', () => {
      expect(validateResetPayload({ newPassword: '  longpassword1  ' })).toEqual({
        newPassword: 'longpassword1',
      });

      expect(() => validateResetPayload({ newPassword: 'short' })).toThrow(RegisterError);
    });
  });

  describe('contact validation & spam detection', () => {
    it('accepts a clean contact form submission', () => {
      const result = validateContactForm({
        name: 'Sarah Jones',
        email: 'sarah@company.co.uk',
        subject: 'Full-stack role',
        message: 'Hi Eduardo, we saw your portfolio and would like to schedule an interview.',
      });

      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual({});
      expect(result.firstError).toBeNull();
    });

    it('flags missing fields, invalid email, and oversized subject', () => {
      const result = validateContactForm({
        name: '  ',
        email: 'bad-email',
        subject: 'x'.repeat(201),
        message: 'hi',
      });

      expect(result.isValid).toBe(false);
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.subject).toBeDefined();
      expect(result.errors.message).toBeDefined();
    });

    it('detects excessive links, excessive uppercase, repeated characters, and spam keywords', () => {
      expect(
        detectSpam({
          name: 'Bot',
          email: 'bot@example.com',
          message: 'https://a.com https://b.com https://c.com https://d.com check these out',
        }),
      ).toBe(true);

      expect(
        detectSpam({
          name: 'Shouter',
          email: 'loud@example.com',
          message: 'THIS IS AN ENTIRELY UPPERCASE MESSAGE THAT KEEPS SHOUTING FOR OVER FIFTY LETTERS',
        }),
      ).toBe(true);

      expect(
        detectSpam({
          name: 'Repeater',
          email: 'repeat@example.com',
          message: 'Hellooooooooo there friend',
        }),
      ).toBe(true);

      expect(
        detectSpam({
          name: 'Promo',
          email: 'promo@example.com',
          message: 'Limited time offer with guaranteed returns!',
        }),
      ).toBe(true);
    });

    it('normalizes whitespace and drops blank optional subject', () => {
      expect(
        normalizeContactPayload({
          name: '  Jane  ',
          email: '  JANE@TEST.COM ',
          subject: '   ',
          message: '  Hello there friend!  ',
        }),
      ).toEqual({
        name: 'Jane',
        email: 'jane@test.com',
        message: 'Hello there friend!',
      });
    });
  });
});
