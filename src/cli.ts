import { readFileSync } from 'node:fs';
import type { CassetteFile } from './matchers/types.js';

const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  console.log('fetch-vcr-zero v1.0.0\nUsage: fetch-vcr-zero inspect <cassette.json>');
  process.exit(0);
}
if (argv.includes('--version') || argv.includes('-v')) { console.log('1.0.0'); process.exit(0); }
const file = argv[1] ?? argv[0];
if (!file) { console.error('Provide a cassette JSON file path.'); process.exit(1); }
const cassette = JSON.parse(readFileSync(file, 'utf8')) as CassetteFile;
console.log(JSON.stringify({ entries: cassette.entries.length, keys: cassette.entries.map((e) => e.key) }, null, 2));
