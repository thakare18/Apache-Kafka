class LeakyBucket {
  constructor({ capacity, leakPerSecond }) {
    this.capacity = capacity;
    this.leakPerSecond = leakPerSecond;
    this.buckets = new Map();
  }

  consume(key) {
    const now = Date.now();
    const state = this.buckets.get(key) ?? { level: 0, updatedAt: now };
    const elapsedSeconds = (now - state.updatedAt) / 1000;

    state.level = Math.max(0, state.level - elapsedSeconds * this.leakPerSecond);
    state.updatedAt = now;

    if (state.level + 1 > this.capacity) {
      this.buckets.set(key, state);
      return { allowed: false, remaining: Math.floor(this.capacity - state.level), retryAfter: Math.ceil((state.level + 1 - this.capacity) / this.leakPerSecond) || 1 };
    }

    state.level += 1;
    this.buckets.set(key, state);
    return { allowed: true, remaining: Math.floor(this.capacity - state.level), retryAfter: 0 };
  }
}

module.exports = { LeakyBucket };

