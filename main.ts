const path = readdirSync('/input').join();

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + path.slice(0, -2) + 'out', readFileSync('/input/' + path).map(x => x^32*(26>(x|32)-97>>> 0)))