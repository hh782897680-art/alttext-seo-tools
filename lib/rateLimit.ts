type RateLimitEntry = {
  count: number;
  resetAt: number;
};

type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfter: number;
};

const defaultLimit = 12;
const defaultWindowSeconds = 10 * 60;

declare global {
  var altTextRateLimitStore: Map<string, RateLimitEntry> | undefined;
}

const store = globalThis.altTextRateLimitStore ?? new Map<string, RateLimitEntry>();
globalThis.altTextRateLimitStore = store;

export function checkRateLimit(request: Request): RateLimitResult {
  const limit = readPositiveInteger(process.env.RATE_LIMIT_REQUESTS, defaultLimit);
  const windowSeconds = readPositiveInteger(process.env.RATE_LIMIT_WINDOW_SECONDS, defaultWindowSeconds);
  const now = Date.now();
  const key = getClientKey(request);
  const current = store.get(key);

  cleanupExpiredEntries(now);

  if (!current || current.resetAt <= now) {
    const resetAt = now + windowSeconds * 1000;
    store.set(key, { count: 1, resetAt });

    return {
      allowed: true,
      limit,
      remaining: limit - 1,
      resetAt,
      retryAfter: 0
    };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      limit,
      remaining: 0,
      resetAt: current.resetAt,
      retryAfter: Math.ceil((current.resetAt - now) / 1000)
    };
  }

  current.count += 1;
  store.set(key, current);

  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - current.count),
    resetAt: current.resetAt,
    retryAfter: 0
  };
}

export function rateLimitHeaders(result: RateLimitResult) {
  return {
    "Retry-After": String(result.retryAfter),
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.ceil(result.resetAt / 1000))
  };
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    "local";

  return `alt-text:${ip}`;
}

function cleanupExpiredEntries(now: number) {
  if (store.size < 500) return;

  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}

function readPositiveInteger(value: string | undefined, fallback: number) {
  if (!value) return fallback;

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
