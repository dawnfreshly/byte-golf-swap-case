import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file).map(value => ((value | 32) - 97) >>> 0 < 26 ? value ^ 32 : value));