const file = readdirSync('/input')[0];
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file).map(x => x^((x|32)-97>>>0<26&&32)));