/**
 * Loaded by the Next.js server of the container (`node --import`): removes the
 * internal `x-middleware-rewrite` header from its responses. Some hosts act
 * on it even when a container sends it: `/`, rewritten to `/en`, would be
 * requested again and redirected to `/` without end.
 *
 * `intlayer live` removes it itself after 10.0.0-canary.1: delete this file and
 * `NODE_OPTIONS` in `startContainer.ts` once updated.
 */
import { ServerResponse } from 'node:http';

const { writeHead } = ServerResponse.prototype;

ServerResponse.prototype.writeHead = function (...writeHeadArguments) {
  if (!this.headersSent) this.removeHeader('x-middleware-rewrite');

  return writeHead.apply(this, writeHeadArguments);
};
