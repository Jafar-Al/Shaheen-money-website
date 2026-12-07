/**
 * The console's server settings, read at runtime (astro:env/server), never
 * shipped to a browser. Development has safe fallbacks so `npm run dev`
 * works with nothing configured; production has none: a missing setting
 * makes sign-in refuse with "not configured" rather than guess.
 */
import { ADMIN_ACCOUNTS, ADMIN_DATA_SOURCE, ADMIN_DEMO, ADMIN_REQUIRE_MFA, ADMIN_SESSION_SECRET } from 'astro:env/server';
import { randomId } from './crypto';
import { resolveMode, type Mode } from './mode';
import { SECOND_FACTOR } from './second-factor';
import { connected } from './shaheen-source';

const DEV = import.meta.env.DEV;

/** Development only: a random secret per server start (sessions end on restart). */
const devSecret = DEV ? randomId(32) : '';

/** The key that signs session cookies, or null when production has none. */
export function sessionSecret(): string | null {
  if (ADMIN_SESSION_SECRET && ADMIN_SESSION_SECRET.length >= 32) return ADMIN_SESSION_SECRET;
  return DEV ? devSecret : null;
}

/** The figures and the accounts in use (the rules are in mode.ts). */
export function mode(): Mode {
  return resolveMode({
    connected,
    dev: DEV,
    demo: ADMIN_DEMO,
    dataSource: ADMIN_DATA_SOURCE,
    hasAccounts: !!(ADMIN_ACCOUNTS ?? '').trim(),
  });
}

/**
 * Real staff on a deployment (not the demo): lockouts, ending a session and
 * one-time codes must hold on every server instance, so the shared store is
 * required. Without it each serverless instance would keep its own counters
 * (a lockout could be dodged by landing on another instance) and signing out
 * could not revoke a copied cookie.
 */
export function sharedStoreRequired(): boolean {
  return !DEV && !mode().demoAccounts;
}

/** Where the figures come from: the Shaheen app's database, or generated demo data. */
export function dataSourceName(): 'shaheen' | 'demo' {
  return mode().dataSource;
}

/**
 * Staff must use a second factor in production unless explicitly turned off.
 * Never while the console's second factor is off (second-factor.ts).
 */
export function mfaRequired(): boolean {
  if (!SECOND_FACTOR) return false;
  if (ADMIN_REQUIRE_MFA) return ADMIN_REQUIRE_MFA === 'true';
  return !DEV;
}

export const SESSION = {
  /** Signed out after this long without a request. */
  idleMinutes: 30,
  /** Signed out this long after signing in, whatever happens. */
  absoluteHours: 8,
  cookie: DEV ? 'shaheen_ops' : '__Host-shaheen_ops',
  secureCookie: !DEV,
} as const;

export const LOCKOUT = {
  /** Failed sign-ins on one account before it is locked for the window. */
  perAccount: 5,
  /** Failed sign-ins from one address before it is locked for the window. */
  perAddress: 30,
  windowSeconds: 15 * 60,
} as const;
