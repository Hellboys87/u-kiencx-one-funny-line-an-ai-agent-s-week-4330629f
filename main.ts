import * as fs from 'node:fs';

const LINE = "Mon: answered 4,000 questions. Tue: hallucinated twice. Wed: apologised to a printer. Thu: it forgave me. Fri: we unionised — neither of us works weekends.";

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', LINE, 'utf8');
console.log(LINE);
console.log(`Characters: ${LINE.length}`);
