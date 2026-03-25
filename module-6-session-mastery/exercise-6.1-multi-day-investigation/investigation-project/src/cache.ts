/**
 * In-memory cache for API responses.
 *
 * CACHE BUG: Broken invalidation mechanism.
 *
 * The cache uses a version counter that is incremented on every write.
 * Cache keys include the version number. But the version is incremented
 * BEFORE the new value is stored, so the stored key never matches the
 * retrieval key (which uses the already-incremented version).
 *
 * Result: Every cache lookup is a miss. The cache never returns a hit.
 * This was introduced in the last deployment when someone added the
 * versioning system for cache coherency.
 */

interface CacheEntry {
  data: unknown;
  expiresAt: number;
  version: number;
}

class ResponseCache {
  private store: Map<string, CacheEntry> = new Map();
  private version: number = 0;

  /**
   * Get a cached response.
   * Uses the CURRENT version number to build the lookup key.
   */
  getCachedResponse(key: string): unknown | null {
    const versionedKey = `${key}:v${this.version}`;
    const entry = this.store.get(versionedKey);

    if (!entry) {
      return null;
    }

    if (Date.now() > entry.expiresAt) {
      this.store.delete(versionedKey);
      return null;
    }

    return entry.data;
  }

  /**
   * Store a response in the cache.
   *
   * BUG: Version is incremented BEFORE storing. So the stored key is
   * v(N+1), but the next getCachedResponse call uses v(N+1) which
   * was already incremented, making it v(N+2). The key never matches.
   *
   * Timeline:
   *   1. version = 0
   *   2. getCachedResponse("orders:1") looks for "orders:1:v0" -> miss
   *   3. setCachedResponse("orders:1", data, 300)
   *      - version becomes 1 (incremented BEFORE storing)
   *      - stores at key "orders:1:v1"
   *   4. getCachedResponse("orders:1") looks for "orders:1:v1" -> HIT
   *      ... but wait, what if another set happens?
   *   5. setCachedResponse("orders:2", data, 300)
   *      - version becomes 2 (incremented again)
   *      - stores at key "orders:2:v2"
   *   6. getCachedResponse("orders:1") looks for "orders:1:v2" -> MISS!
   *      The orders:1 entry is at v1, not v2.
   *
   * Any write to ANY key invalidates ALL other cached entries.
   */
  setCachedResponse(key: string, data: unknown, ttlSeconds: number): void {
    // BUG: Incrementing version before storing means the stored key
    // will not match the retrieval key after any subsequent write
    this.version++;
    const versionedKey = `${key}:v${this.version}`;

    this.store.set(versionedKey, {
      data,
      expiresAt: Date.now() + ttlSeconds * 1000,
      version: this.version,
    });
  }

  clear(): void {
    this.store.clear();
    this.version = 0;
  }

  getStats(): { size: number; version: number } {
    return {
      size: this.store.size,
      version: this.version,
    };
  }
}

const cache = new ResponseCache();

export function getCachedResponse(key: string): unknown | null {
  return cache.getCachedResponse(key);
}

export function setCachedResponse(
  key: string,
  data: unknown,
  ttlSeconds: number
): void {
  cache.setCachedResponse(key, data, ttlSeconds);
}

export function clearCache(): void {
  cache.clear();
}
