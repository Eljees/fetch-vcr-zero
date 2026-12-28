import { createHash } from 'node:crypto';
import type { RequestMatcher } from './types.js';

export function hashBody(body: string): string {
  if (!body) return 'empty';
  return createHash('sha256').update(body).digest('hex').slice(0, 16);
}

export const bodyHashMatcher: RequestMatcher = {
  name: 'body-hash',
  keyPart: (req) => `body=${req.bodyHash}`,
};
