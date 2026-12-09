import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Validates that a dynamic URL uses http(s) before passing it into href/src,
 * blocking javascript:, data:, and other unsafe URI schemes.
 */
export function isSafeHttpUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function formatMonthYear(isoDate: string): string | null {
  const parts = isoDate.split('-');
  if (parts.length < 2) return null;
  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;

  if (!Number.isInteger(year) || !Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return null;
  }

  const utcDate = new Date(Date.UTC(year, monthIndex, 1));
  return utcDate.toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatProjectPeriod(
  startDate: string | null | undefined,
  endDate: string | null | undefined,
): string | null {
  const formattedStart = startDate ? formatMonthYear(startDate) : null;
  const formattedEnd = endDate ? formatMonthYear(endDate) : null;

  if (formattedStart && formattedEnd) {
    return `${formattedStart} - ${formattedEnd}`;
  }
  if (formattedStart) {
    return `${formattedStart} - Present`;
  }
  if (formattedEnd) {
    return formattedEnd;
  }
  return null;
}

const UPPERCASE_METRIC_ACRONYMS = new Set([
  'ai',
  'api',
  'crm',
  'e2e',
  'gbp',
  'jwt',
  'pdf',
  'rls',
  'sra',
  'ui',
  'uk',
  'url',
  'vrp',
  'wav',
]);

export function formatMetricLabel(key: string): string {
  return key
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (UPPERCASE_METRIC_ACRONYMS.has(lower)) {
        return lower.toUpperCase();
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function isApkDownloadUrl(url: string | null | undefined): boolean {
  if (!isSafeHttpUrl(url)) return false;
  try {
    return new URL(url).pathname.toLowerCase().endsWith('.apk');
  } catch {
    return false;
  }
}

export function extractDownloadFilename(url: string): string {
  try {
    const lastSegment = new URL(url).pathname.split('/').filter(Boolean).pop();
    return lastSegment || 'app.apk';
  } catch {
    return 'app.apk';
  }
}

export function resolveProjectDownloadUrl(
  url: string | null | undefined,
  backendBaseUrl: string | undefined = import.meta.env.VITE_BACKEND_URL,
): string | null {
  if (!isSafeHttpUrl(url)) return null;
  if (!backendBaseUrl) return url;

  try {
    const parsedUrl = new URL(url);
    const downloadsMarker = '/downloads/';
    const downloadsIndex = parsedUrl.pathname.toLowerCase().indexOf(downloadsMarker);
    if (downloadsIndex === -1) return url;

    const normalizedBackend = backendBaseUrl.trim().replace(/\/+$/, '');
    if (!isSafeHttpUrl(normalizedBackend)) return url;

    const relativeDownloadPath = parsedUrl.pathname.slice(downloadsIndex);
    return `${normalizedBackend}${relativeDownloadPath}`;
  } catch {
    return url;
  }
}

export function scrollToSection(sectionId: string, headerOffset = 80): boolean {
  const target = document.getElementById(sectionId);
  if (!target) return false;
  const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: targetTop, behavior: 'smooth' });
  return true;
}
