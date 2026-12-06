# Rate Limiting — Token Bucket & Leaky Bucket

A small Node.js and Express project that implements Token Bucket and Leaky Bucket rate-limiting strategies.

## What is Rate Limiting?

Rate limiting is a guard that decides how many requests a user or IP address can make within a specific time period.

```text
Client → API Gateway / Rate Limiter → Backend API
```

When the limit is exceeded, the server returns `429 Too Many Requests`.

It protects the backend from:

- DDoS or abusive traffic
- Expensive API misuse
- Database overload
- Brute-force login attempts
- One user slowing down the experience for everyone else

## Token Bucket

Imagine a bucket that holds a maximum of **5 tokens**. Every request needs one token.

```text
Capacity: 5 tokens
Refill:   1 token / second

Request → token available? → allow 
Request → no token available? → reject with 429 
```

Token Bucket allows short bursts. A user can make five requests immediately, then must wait for tokens to refill.

**Best for:** Public APIs, login endpoints, and user actions where small bursts are acceptable.

## Leaky Bucket

Imagine a bucket where requests enter and leave at a fixed speed.

```text
Capacity: 5 requests
Leak rate: 1 request / second

Incoming request → bucket not full? → allow 
Incoming request → bucket full? → reject with 429 
```

Leaky Bucket smooths traffic. A burst can fill the bucket, but processing stays at a steady rate.

**Best for:** Protecting downstream services or databases by keeping traffic stable.

## Quick Comparison

| Point | Token Bucket | Leaky Bucket |
| --- | --- | --- |
| Burst traffic | Allows bursts | Smooths bursts |
| Rate behavior | Controls average rate | Focuses on constant output |
| Use case | API request quotas | Stable downstream processing |

## Run Locally

```bash
npm install
npm start
```

The server runs on `http://localhost:3000`.

## Test Token Bucket

Send six requests quickly:

```powershell
curl.exe http://localhost:3000/token-bucket
```

The first five requests are allowed. The sixth may return `429`. After waiting one second, one token refills.

## Test Leaky Bucket

```powershell
curl.exe http://localhost:3000/leaky-bucket
```

When the bucket capacity is exceeded, it returns `429`. After waiting, the bucket level decreases and requests can be allowed again.

## Project Structure

```text
src/
  server.js        # Express routes and middleware
  tokenBucket.js   # Burst-friendly rate limiter
  leakyBucket.js   # Smooth-traffic rate limiter
```

