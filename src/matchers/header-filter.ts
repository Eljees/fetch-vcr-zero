import type { RequestMatcher } from './types.js';

export const headerFilterMatcher: RequestMatcher = {
  name: 'header-filter',
  keyPart: (req) => {
    const ct = req.headers['content-type'] ?? '';
    return `ct=${ct}`;
  },
};
