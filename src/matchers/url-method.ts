import type { RequestMatcher } from './types.js';

export const urlMethodMatcher: RequestMatcher = {
  name: 'url-method',
  keyPart: (req) => `${req.method.toUpperCase()} ${req.url}`,
};
