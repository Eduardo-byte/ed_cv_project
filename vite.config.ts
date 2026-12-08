/// <reference types="vitest/config" />
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

function extractOrigin(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  try {
    return new URL(rawUrl.trim()).origin;
  } catch {
    return null;
  }
}

function cspOriginsPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const origins = [
    extractOrigin(env.VITE_BACKEND_URL),
    extractOrigin(env.VITE_SUPABASE_URL),
  ].filter((origin): origin is string => Boolean(origin));

  const connectSources = Array.from(new Set(origins)).join(' ');

  return {
    name: 'inject-csp-connect-origins',
    transformIndexHtml(html) {
      return html.replace('__CSP_CONNECT_ORIGINS__', connectSources);
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), cspOriginsPlugin(mode)],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
}));
