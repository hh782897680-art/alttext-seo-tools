type FreeQuotaEntry = {
  used: number;
};

declare global {
  var altTextFreeQuotaStore: Map<string, FreeQuotaEntry> | undefined;
}

const store = globalThis.altTextFreeQuotaStore ?? new Map<string, FreeQuotaEntry>();
globalThis.altTextFreeQuotaStore = store;

export function getFreeQuota(email: string) {
  const limit = readPositiveInteger(
    process.env.FREE_GENERATION_LIMIT || process.env.NEXT_PUBLIC_FREE_GENERATION_LIMIT,
    5
  );
  const key = normalizeEmail(email);
  const used = store.get(key)?.used || 0;

  return {
    limit,
    used,
    remaining: Math.max(0, limit - used)
  };
}

export function consumeFreeCredit(email: string) {
  const key = normalizeEmail(email);
  const quota = getFreeQuota(key);

  if (quota.remaining <= 0) {
    return {
      allowed: false,
      ...quota
    };
  }

  const nextUsed = quota.used + 1;
  store.set(key, { used: nextUsed });

  return {
    allowed: true,
    limit: quota.limit,
    used: nextUsed,
    remaining: Math.max(0, quota.limit - nextUsed)
  };
}

export function freeQuotaHeaders(quota: { limit: number; remaining: number; used?: number }) {
  return {
    "X-Free-Credits-Limit": String(quota.limit),
    "X-Free-Credits-Remaining": String(quota.remaining)
  };
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function readPositiveInteger(value: string | undefined, fallback: number) {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
