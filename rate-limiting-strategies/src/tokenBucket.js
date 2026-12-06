class TokenBucket {
  constructor({ capacity, refillPerSecond }) {
    this.capacity = capacity;
    this.refillPerSecond = refillPerSecond;
    this.buckets = new Map();
  }

  consume(key) {
    const now = Date.now();
    const state = this.buckets.get(key) ?? { tokens: this.capacity, updatedAt: now };
    const elapsedSeconds = (now - state.updatedAt) / 1000;

    state.tokens = Math.min(this.capacity, state.tokens + elapsedSeconds * this.refillPerSecond);
    state.updatedAt = now;

    if (state.tokens < 1) {
      this.buckets.set(key, state);
      return { allowed: false, remaining: Math.floor(state.tokens), retryAfter: Math.ceil((1 - state.tokens) / this.refillPerSecond) };
    }

    state.tokens -= 1;
    this.buckets.set(key, state);
    return { allowed: true, remaining: Math.floor(state.tokens), retryAfter: 0 };
  }
}

module.exports = { TokenBucket };

