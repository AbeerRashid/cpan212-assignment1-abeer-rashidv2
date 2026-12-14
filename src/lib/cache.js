// TODO (you): an in-memory cache where each entry expires after a set time.
// It needs a way to get a value (counting a hit or a miss), store a value,
// and report { entries, hits, misses, ttlSeconds }. The exact counting rules
// are on the assignment page. A Map with { value, expiresAt } entries works well.
export class TtlCache {
  constructor(ttlSeconds) {
    this.ttlSeconds = ttlSeconds; // TTL duration in seconds
    this.entries = new Map(); // stores key -> { value, expiresAt }
    this.hits = 0; // valid cache hits
    this.misses = 0; // cache misses (missing or expired)
  }

  get(key) {
    const item = this.entries.get(key);
    if (!item) {
      this.misses += 1; // missing entry counts as a miss
      return null;
    }

    // Expired entry -> delete and count as a miss
    if (Date.now() >= item.expiresAt) {
      this.entries.delete(key);
      this.misses += 1;
      return null;
    }

    this.hits += 1; // Fresh entry counts as a hit
    return item.value;
  }

  set(key, value) {
    // store value with expiration timestamp in ms
    const expiresAt = Date.now() + this.ttlSeconds * 1000;
    this.entries.set(key, { value, expiresAt });
  }

  stats() {
    const now = Date.now();
    let activeEntries = 0;

    // remove expired entries so only active ones are counted
    for (const [key, item] of this.entries.entries()) {
      if (now >= item.expiresAt) {
        this.entries.delete(key);
      } else {
        activeEntries += 1;
      }
    }

    return {
      entries: activeEntries,
      hits: this.hits,
      misses: this.misses,
      ttlSeconds: this.ttlSeconds,
    };
  }
}