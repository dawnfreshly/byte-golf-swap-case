const out = readdirSync('/input')[0];

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + out.slice(0, -2) + 'out', readFileSync('/input/' + out).map(x => x^32*((x|32)-97>>>0<26)))