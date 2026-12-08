// A brake on password guessing: five wrong tries lock that visitor + email for 15 minutes.
// Held in memory, so each server instance counts on its own. For a hard limit, add a Vercel Firewall rule.
const WINDOW = 15 * 60_000;
const failures = new Map<string, { n: number; until: number }>();

export function isLocked(key: string, now = Date.now()) {
  const f = failures.get(key);
  return !!f && f.n >= 5 && now < f.until;
}

export function noteFailure(key: string, now = Date.now()) {
  const f = failures.get(key);
  failures.set(key, { n: f && now < f.until ? f.n + 1 : 1, until: now + WINDOW });
}

export function clearFailures(key: string) {
  failures.delete(key);
}
