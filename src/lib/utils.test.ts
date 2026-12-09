import { describe, expect, it, vi } from 'vitest';
import {
  cn,
  extractDownloadFilename,
  formatMetricLabel,
  formatProjectPeriod,
  isApkDownloadUrl,
  isSafeHttpUrl,
  resolveProjectDownloadUrl,
  scrollToSection,
} from './utils';

describe('utils', () => {
  describe('cn', () => {
    it('merges Tailwind utility classes cleanly', () => {
      expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
    });
  });

  describe('isSafeHttpUrl', () => {
    it('allows valid http and https URLs', () => {
      expect(isSafeHttpUrl('https://github.com/Eduardo-byte')).toBe(true);
      expect(isSafeHttpUrl('http://localhost:3001')).toBe(true);
    });

    it('blocks javascript:, data:, ftp:, blank, and malformed URLs', () => {
      expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
      expect(isSafeHttpUrl('JAVASCRIPT:void(0)')).toBe(false);
      expect(isSafeHttpUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
      expect(isSafeHttpUrl('ftp://example.com')).toBe(false);
      expect(isSafeHttpUrl('')).toBe(false);
      expect(isSafeHttpUrl(null)).toBe(false);
      expect(isSafeHttpUrl('not a url')).toBe(false);
    });
  });

  describe('formatProjectPeriod', () => {
    it('formats start and end date ranges in en-GB UTC month-year', () => {
      expect(formatProjectPeriod('2026-05-31', '2026-12-08')).toBe('May 2026 - Dec 2026');
    });

    it('formats open-ended start dates with Present', () => {
      expect(formatProjectPeriod('2024-10-01', null)).toBe('Oct 2024 - Present');
    });

    it('returns null when neither date is valid', () => {
      expect(formatProjectPeriod(null, null)).toBeNull();
      expect(formatProjectPeriod('invalid', undefined)).toBeNull();
    });
  });

  describe('formatMetricLabel', () => {
    it('formats snake_case, kebab-case, camelCase, and preserves engineering acronyms', () => {
      expect(formatMetricLabel('daily_capacity')).toBe('Daily Capacity');
      expect(formatMetricLabel('forecast-horizon')).toBe('Forecast Horizon');
      expect(formatMetricLabel('routeLatency')).toBe('Route Latency');
      expect(formatMetricLabel('ai_tiers')).toBe('AI Tiers');
      expect(formatMetricLabel('crm_vrp_rls')).toBe('CRM VRP RLS');
    });
  });

  describe('APK download URL helpers', () => {
    it('detects safe .apk URLs and extracts clean download filenames', () => {
      expect(
        isApkDownloadUrl('https://ed-cv-project-microservice.onrender.com/api/v1/downloads/cadence.apk'),
      ).toBe(true);
      expect(isApkDownloadUrl('https://ed-cv-project.onrender.com')).toBe(false);
      expect(isApkDownloadUrl('javascript:alert(1)//cadence.apk')).toBe(false);
      expect(
        extractDownloadFilename('https://example.com/api/v1/downloads/cadence.apk'),
      ).toBe('cadence.apk');
    });

    it('resolves /downloads/* URLs against the configured backend origin', () => {
      expect(
        resolveProjectDownloadUrl(
          'https://ed-cv-project-microservice.onrender.com/api/v1/downloads/cadence.apk',
          'http://localhost:3001/api/v1',
        ),
      ).toBe('http://localhost:3001/api/v1/downloads/cadence.apk');

      expect(
        resolveProjectDownloadUrl(
          'https://github.com/Eduardo-byte/ed-cv-project-microservice/releases/latest/download/cadence.apk',
          'http://localhost:3001/api/v1',
        ),
      ).toBe(
        'https://github.com/Eduardo-byte/ed-cv-project-microservice/releases/latest/download/cadence.apk',
      );

      expect(
        resolveProjectDownloadUrl('https://ed-cv-project.onrender.com', 'http://localhost:3001/api/v1'),
      ).toBe('https://ed-cv-project.onrender.com');
    });
  });

  describe('scrollToSection', () => {
    it('returns false when the target section does not exist', () => {
      expect(scrollToSection('missing-section')).toBe(false);
    });

    it('scrolls smoothly with header offset when the target section exists', () => {
      const section = document.createElement('section');
      section.id = 'skills';
      section.getBoundingClientRect = () =>
        ({
          top: 300,
          bottom: 500,
          left: 0,
          right: 100,
          width: 100,
          height: 200,
          x: 0,
          y: 300,
          toJSON: () => ({}),
        }) as DOMRect;
      document.body.appendChild(section);

      const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

      expect(scrollToSection('skills', 80)).toBe(true);
      expect(scrollToSpy).toHaveBeenCalledWith({ top: 220, behavior: 'smooth' });

      scrollToSpy.mockRestore();
      section.remove();
    });
  });
});
