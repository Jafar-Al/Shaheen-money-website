/**
 * The second factor (authenticator codes), on or off for the whole console.
 *
 * Off: staff sign in with their email
 * and password only, money and refunds are confirmed in the dialog without a
 * code, and `npm run admin:add` does not set up an authenticator. Lockouts,
 * the audit log, idempotency and every permission check stay as they are.
 *
 * To bring it back, set this to true and redeploy: sign-in asks for the code
 * again for every account that has one, money and refunds ask for a fresh
 * code, and ADMIN_REQUIRE_MFA applies again. Accounts made while it was off
 * have no authenticator: add them again with `npm run admin:add`.
 *
 * A plain module (no astro:env) so the account script can read it too.
 */
export const SECOND_FACTOR = false;
