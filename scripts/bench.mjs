import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { createVcr } from '../dist/index.mjs';

const cassettePath = join(process.cwd(), '.tmp-bench-cassette.json');
rmSync(cassettePath, { force: true });
const mockFetch = async () => new Response('{"choices":[{"message":{"content":"ok"}}]}', { status: 200, headers: { 'content-type': 'application/json' } });

const rec = createVcr({ cassettePath, mode: 'record', baseFetch: mockFetch });
await globalThis.fetch('https://api.example.com/v1/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"msg":"hi"}' });
rec.restore();

const rep = createVcr({ cassettePath, mode: 'replay', baseFetch: mockFetch });
const iterations = 5000;
const start = performance.now();
for (let i = 0; i < iterations; i += 1) {
  const r = await globalThis.fetch('https://api.example.com/v1/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"msg":"hi"}' });
  await r.text();
}
const elapsedMs = performance.now() - start;
rep.restore();
if (existsSync(cassettePath)) rmSync(cassettePath, { force: true });
console.log(JSON.stringify({ workload: '5,000 offline cassette replays', elapsedMs: Number(elapsedMs.toFixed(2)), replaysPerSec: Math.round((iterations / elapsedMs) * 1000) }, null, 2));
