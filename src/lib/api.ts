import { Role } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';
const CROSS_DOMAIN_TOKEN_KEY = 'yospa_session_token';

function isLocalHostname(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

function getRegistrableRootDomain(hostname: string): string {
  const clean = hostname.toLowerCase().replace(/\.$/, '');
  const parts = clean.split('.');
  if (parts.length <= 2) return clean;
  return parts.slice(-2).join('.');
}

/**
 * Returns true only when the browser origin and NEXT_PUBLIC_API_URL live on
 * different registrable root domains (e.g. vercel.app vs duckdns.org).
 * Same-domain production (yospa.ma <-> api.yospa.ma) and local dev
 * (localhost <-> 127.0.0.1) return false and use direct HttpOnly cookies.
 */
export function isCrossDomainApi(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const apiUrl = new URL(API_BASE_URL);
    const currentHost = window.location.hostname;
    const apiHost = apiUrl.hostname;
    if (isLocalHostname(currentHost) && isLocalHostname(apiHost)) {
      return false;
    }
    return getRegistrableRootDomain(currentHost) !== getRegistrableRootDomain(apiHost);
  } catch {
    return false;
  }
}

function getCrossDomainToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(CROSS_DOMAIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

function setCrossDomainToken(token: string | null) {
  if (typeof window === 'undefined') return;
  try {
    if (token) {
      window.sessionStorage.setItem(CROSS_DOMAIN_TOKEN_KEY, token);
    } else {
      window.sessionStorage.removeItem(CROSS_DOMAIN_TOKEN_KEY);
    }
  } catch {
    // Ignore sessionStorage errors in restricted browser modes
  }
}

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;
  data?: unknown;
  retryAfter?: number;

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[]>,
    data?: unknown,
    retryAfter?: number
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
    this.data = data;
    this.retryAfter = retryAfter;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

/**
 * Validates a redirect target path based on user role.
 * Accepts only safe relative paths starting with a single "/",
 * rejecting "//", backslashes, control characters, protocol URLs,
 * and any path starting with "/login".
 * - "/platform..." is allowed only for a superuser.
 * - "/dashboard..." is allowed only for non-superusers.
 * - Otherwise falls back to the role's home (/platform for superuser, /dashboard for non-superusers).
 */
export function getSafeRedirectPath(
  path: string | null | undefined,
  role?: Role | null
): string {
  const defaultHome = role === 'superuser' ? '/platform' : '/dashboard';
  if (!path || typeof path !== 'string') return defaultHome;
  const trimmed = path.trim();
  // Must start with exactly one "/" and reject protocol-relative "//"
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return defaultHome;
  // Reject backslashes which can be used for open redirects (e.g. /\evil.com)
  if (trimmed.includes('\\')) return defaultHome;
  // Reject ASCII control characters
  if (/[\x00-\x1F\x7F]/.test(trimmed)) return defaultHome;
  // Reject protocol indicators (e.g. javascript:, http:, https:)
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return defaultHome;
  // Reject any path starting with /login to avoid loops
  if (trimmed === '/login' || trimmed.startsWith('/login?') || trimmed.startsWith('/login/')) {
    return defaultHome;
  }
  // Role checks:
  // If role is explicitly provided, enforce strict role boundaries:
  if (role !== undefined) {
    if (role === 'superuser') {
      return (trimmed === '/platform' || trimmed.startsWith('/platform/')) ? trimmed : defaultHome;
    }
    // Tenant users (owner, admin, staff, or null non-superuser):
    return (trimmed === '/dashboard' || trimmed.startsWith('/dashboard/')) ? trimmed : defaultHome;
  }
  // If role is omitted (e.g. unauthenticated 401 redirect), keep any safe dashboard or platform path:
  if (
    trimmed === '/dashboard' ||
    trimmed.startsWith('/dashboard/') ||
    trimmed === '/platform' ||
    trimmed.startsWith('/platform/')
  ) {
    return trimmed;
  }
  return defaultHome;
}

type UnauthorizedHandler = (currentPath?: string) => void;
let onUnauthorizedHandler: UnauthorizedHandler | null = null;

export function setOnUnauthorizedHandler(handler: UnauthorizedHandler | null) {
  onUnauthorizedHandler = handler;
}

type DeactivatedHandler = () => void;
let onDeactivatedHandler: DeactivatedHandler | null = null;

export function setOnDeactivatedHandler(handler: DeactivatedHandler | null) {
  onDeactivatedHandler = handler;
}

type RateLimitHandler = (message: string, retryAfter?: number) => void;
let onRateLimitHandler: RateLimitHandler | null = null;

export function setOnRateLimitHandler(handler: RateLimitHandler | null) {
  onRateLimitHandler = handler;
}

interface FetchOptions extends RequestInit {
  skipUnauthorizedHandler?: boolean;
}

export async function apiFetch<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { skipUnauthorizedHandler = false, headers, ...customOptions } = options;
  const crossDomain = isCrossDomainApi();

  let targetUrl = `${API_BASE_URL}${endpoint}`;
  if (crossDomain && endpoint === '/login') {
    targetUrl = '/api/auth/login';
  } else if (crossDomain && endpoint === '/logout') {
    targetUrl = '/api/auth/logout';
  }

  const crossDomainToken = crossDomain && endpoint !== '/login' ? getCrossDomainToken() : null;

  const defaultHeaders: HeadersInit = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    ...(crossDomainToken ? { 'Authorization': `Bearer ${crossDomainToken}` } : {}),
    ...headers,
  };

  let response: Response;
  try {
    response = await fetch(targetUrl, {
      ...customOptions,
      credentials: 'include',
      headers: defaultHeaders,
    });
  } catch {
    if (crossDomain && endpoint === '/logout') {
      setCrossDomainToken(null);
    }
    // Network error, likely offline
    throw new ApiError('Offline', 0);
  }


  // Parse JSON response if available
  let data: (Record<string, unknown> & { message?: string; errors?: Record<string, string[]> }) | null = null;
  if (response.status !== 204) {
    try {
      data = (await response.json()) as Record<string, unknown> & { message?: string; errors?: Record<string, string[]> };
    } catch {
      // Not JSON (e.g., plain text like "Offline"). Fallback to raw text.
      try {
        const text = await response.text();
        data = { message: text };
      } catch {
        data = null;
      }
    }
  }

  // Handle 401 Unauthorized (expired or missing session).
  // Skip expiry handling when probing session silently or when the path is "/login".
  if (response.status === 401 && endpoint !== '/login') {
    if (crossDomain) {
      setCrossDomainToken(null);
    }
    if (!skipUnauthorizedHandler && typeof window !== 'undefined' && onUnauthorizedHandler) {
      const currentPath = window.location.pathname + window.location.search;
      onUnauthorizedHandler(currentPath);
    }
    throw new ApiError('Unauthenticated', 401);
  }

  // Handle 403 Deactivated account ("Your account has been deactivated.")
  // Triggers redirect to login with deactivated banner.
  if (response.status === 403 && data?.message === 'Your account has been deactivated.') {
    if (crossDomain) {
      setCrossDomainToken(null);
    }
    if (typeof window !== 'undefined') {
      if (onDeactivatedHandler) {
        onDeactivatedHandler();
      } else if (window.location.pathname !== '/login') {
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- Hard redirect required to evict session on account deactivation
        window.location.href = '/login?deactivated=1';
      }
    }
    throw new ApiError('Your account has been deactivated.', 403, data?.errors, data);
  }

  // Handle 429 Too Many Requests (Rate Limiting).
  // A 429 must NOT evict the session and must NOT redirect.
  if (response.status === 429) {
    const retryAfterHeader = response.headers.get('Retry-After');
    let retryAfter: number | undefined;
    if (retryAfterHeader) {
      const parsed = parseInt(retryAfterHeader, 10);
      if (!isNaN(parsed) && parsed >= 0) {
        retryAfter = parsed;
      }
    }

    const message = data?.message || 'Too many requests, please slow down';

    if (endpoint !== '/login' && onRateLimitHandler) {
      onRateLimitHandler(message, retryAfter);
    }

    throw new ApiError(message, 429, data?.errors, data, retryAfter);
  }

  if (!response.ok) {
    throw new ApiError(
      data?.message || 'An error occurred while fetching the API.',
      response.status,
      data?.errors,
      data
    );
  }

  if (crossDomain) {
    if (endpoint === '/login' && typeof data?.token === 'string' && data.token) {
      setCrossDomainToken(data.token);
    } else if (endpoint === '/logout') {
      setCrossDomainToken(null);
    }
  }

  return data as T;
}
