const SENSITIVE_HEADER_RE = /^(authorization|x-api-key|api-key|cookie|set-cookie|proxy-authorization)$/i;

export function redactHeaders(headers: Readonly<Record<string, string>>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) {
    out[k] = SENSITIVE_HEADER_RE.test(k) ? '[REDACTED]' : v;
  }
  return out;
}
