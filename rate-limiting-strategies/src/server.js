const express = require("express");
const { TokenBucket } = require("./tokenBucket");
const { LeakyBucket } = require("./leakyBucket");

const app = express();
const port = process.env.PORT || 3000;

const tokenBucket = new TokenBucket({ capacity: 5, refillPerSecond: 1 });
const leakyBucket = new LeakyBucket({ capacity: 5, leakPerSecond: 1 });

function rateLimit(limiter) {
  return (req, res, next) => {
    const key = req.ip;
    const result = limiter.consume(key);

    res.set("X-RateLimit-Remaining", String(result.remaining));
    if (!result.allowed) {
      res.set("Retry-After", String(result.retryAfter));
      return res.status(429).json({ message: "Too many requests. Please try again later.", retryAfterSeconds: result.retryAfter });
    }
    next();
  };
}

app.get("/token-bucket", rateLimit(tokenBucket), (req, res) => {
  res.json({ strategy: "Token Bucket", message: "Request allowed" });
});

app.get("/leaky-bucket", rateLimit(leakyBucket), (req, res) => {
  res.json({ strategy: "Leaky Bucket", message: "Request allowed" });
});

app.listen(port, () => console.log(`Server listening at http://localhost:${port}`));

