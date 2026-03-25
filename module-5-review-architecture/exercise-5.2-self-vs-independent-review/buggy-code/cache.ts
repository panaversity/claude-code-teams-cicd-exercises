interface CacheEntry<T> {
  value: T;
  expiresAt: number;
  createdAt: number;
}

interface CacheStats {
  hits: number;
  misses: number;
  evictions: number;
  size: number;
}

export class InMemoryCache<T> {
  private store: Map<string, CacheEntry<T>> = new Map();
  private stats: CacheStats = { hits: 0, misses: 0, evictions: 0, size: 0 };
  private maxSize: number;
  private defaultTtl: number;

  constructor(maxSize: number = 1000, defaultTtlSeconds: number = 3600) {
    this.maxSize = maxSize;
    this.defaultTtl = defaultTtlSeconds;
  }

  /**
   * Get a value from the cache.
   *
   * BUG 1: Race condition. Between checking if the entry exists and
   * returning the value, another operation could delete or overwrite
   * the entry. In a multi-threaded or async environment with concurrent
   * get/set/delete operations, this can return stale or undefined data.
   */
  get(key: string): T | undefined {
    const entry = this.store.get(key);

    if (!entry) {
      this.stats.misses++;
      return undefined;
    }

    if (Date.now() > entry.expiresAt) {
      // Entry expired, delete it
      this.store.delete(key);
      this.stats.evictions++;
      this.stats.size--;
      this.stats.misses++;
      return undefined;
    }

    // RACE: Between the check above and this return, another async operation
    // could have deleted or overwritten this entry. The value we return
    // may no longer match what is in the store.
    this.stats.hits++;
    return entry.value;
  }

  /**
   * Set a value in the cache.
   *
   * BUG 2: TTL overflow. When ttlSeconds is very large (e.g., Number.MAX_SAFE_INTEGER),
   * multiplying by 1000 causes a numeric overflow, resulting in a negative expiresAt.
   * This means the entry will appear immediately expired on the next get() call.
   */
  set(key: string, value: T, ttlSeconds?: number): void {
    const ttl = ttlSeconds ?? this.defaultTtl;

    // TTL OVERFLOW BUG: ttl * 1000 can overflow Number.MAX_SAFE_INTEGER
    // For example, ttl = 9007199254740 (valid seconds = ~285,000 years)
    // ttl * 1000 = 9007199254740000 which exceeds MAX_SAFE_INTEGER
    // This produces an incorrect expiresAt value
    const expiresAt = Date.now() + ttl * 1000;

    if (this.store.size >= this.maxSize && !this.store.has(key)) {
      this.evictOldest();
    }

    const isNew = !this.store.has(key);
    this.store.set(key, {
      value,
      expiresAt,
      createdAt: Date.now(),
    });

    if (isNew) {
      this.stats.size++;
    }
  }

  delete(key: string): boolean {
    const existed = this.store.delete(key);
    if (existed) {
      this.stats.size--;
    }
    return existed;
  }

  clear(): void {
    this.store.clear();
    this.stats.size = 0;
  }

  getStats(): CacheStats {
    return { ...this.stats };
  }

  private evictOldest(): void {
    let oldestKey: string | null = null;
    let oldestTime = Infinity;

    for (const [key, entry] of this.store) {
      if (entry.createdAt < oldestTime) {
        oldestTime = entry.createdAt;
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.store.delete(oldestKey);
      this.stats.evictions++;
      this.stats.size--;
    }
  }
}
