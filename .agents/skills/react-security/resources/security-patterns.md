# Security patterns

## Safe external URL rendering

Validate the scheme before rendering any dynamic URL. If this helper is
needed by a second call site, it belongs in `src/lib/` (see the
`react-shared-code` skill).

```ts
export function isSafeHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}
```

```tsx
{isSafeHttpUrl(profile.website) ? (
  <a href={profile.website} rel="noopener noreferrer" target="_blank">
    {profile.website}
  </a>
) : (
  <span>{profile.website}</span>
)}
```

`rel="noopener noreferrer"` is mandatory on every `target="_blank"` link.

## Generic auth error surface

```ts
try {
  await requestLogin(email, password);
} catch {
  // Don't echo provider internals or reveal whether the account exists.
  toast.error('Login failed. Check your credentials and try again.');
}
```

## What a leaked bundle looks like

Everything in `import.meta.env.VITE_*`, every string literal, and every
comment ships to the browser. Before adding config, ask: "is this fine on
a billboard?" If not, it goes in the backend.

## Redirect allow-listing

Never navigate to a URL taken from query params/state without checking it
is a relative, in-app path:

```ts
function safeRedirectPath(raw: string | null): string {
  return raw && raw.startsWith('/') && !raw.startsWith('//') ? raw : '/dashboard';
}
```
