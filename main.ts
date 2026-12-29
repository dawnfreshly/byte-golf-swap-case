import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
const input = readFileSync('/input/' + file);
const output = input.map(value => ((value | 32) - 97) >>> 0 < 26 ? value ^ 32 : value);
writeFileSync('/output/' + file.slice(0, -2) + 'out', output);