import fs from 'node:fs';
const file = fs.readdirSync('/input')[0];
const values = fs.readFileSync('/input/' + file);
const output = values.map(value =>
  (value | 32) > 96 && (value | 32) < 123 ? value ^ 32 : value
);
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out', output);