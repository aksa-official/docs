---
title: Webhook Signatures & Replay Protection
tab: reference
group: Reference
order: 90
pitch: Verify incoming Aksa webhook deliveries with HMAC-SHA256, constant-time comparison, and a 5-minute replay window.
---

# Webhook Signatures & Replay Protection

Every outgoing Aksa webhook delivery is signed with your app's webhook signing secret so your server can verify authenticity and reject replayed requests.

## Signature Headers

| Header | Description |
| --- | --- |
| `X-Aksa-Timestamp` | Unix timestamp in seconds when Aksa signed the delivery. |
| `X-Aksa-Signature` | Lowercase hex-encoded HMAC-SHA256 digest of the signing payload. |

## Signing Payload Format

Always compute the signature over the **exact raw request body** before parsing JSON:

```text
<X-Aksa-Timestamp>.<raw_request_body>
```

Re-serializing parsed JSON can alter key order or whitespace and cause valid signatures to fail.

## Verification Example (Node.js / TypeScript)

```ts
import crypto from "node:crypto";

const MAX_CLOCK_SKEW_SECONDS = 5 * 60; // 5 minutes

export function verifyWebhookSignature(options: {
  rawBody: string | Buffer;
  timestampHeader: string | undefined;
  signatureHeader: string | undefined;
  secret: string;
  nowSeconds?: number;
}): boolean {
  const { rawBody, timestampHeader, signatureHeader, secret } = options;
  if (!timestampHeader || !signatureHeader) {
    return false;
  }

  const timestamp = Number(timestampHeader);
  if (!Number.isInteger(timestamp)) {
    return false;
  }

  const now = options.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (Math.abs(now - timestamp) > MAX_CLOCK_SKEW_SECONDS) {
    return false;
  }

  const body = typeof rawBody === "string" ? rawBody : rawBody.toString("utf8");
  const payload = `${timestampHeader}.${body}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(payload, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  const actualBuf = Buffer.from(signatureHeader.trim().toLowerCase(), "hex");
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
```

## Rejecting Invalid Deliveries

Return `401 Unauthorized` immediately when the signature is missing, malformed, outside the 5-minute replay window, or does not match:

```json
{
  "error": {
    "code": "INVALID_WEBHOOK_SIGNATURE",
    "message": "Webhook signature verification failed or timestamp is outside the allowed window."
  }
}
```
