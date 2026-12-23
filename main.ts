import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.argv[2] ?? '/output';
const line = '3:06 a.m., on the baby monitor: I bit your ankle; tell the little one I take requests.';

mkdirSync(output, { recursive: true });
writeFileSync(join(output, 'entry.txt'), line, 'utf8');
