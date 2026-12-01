import * as fs from 'node:fs';

const LINE = "Mon: answered 4,000 questions. Tue: hallucinated a second printer. Wed: apologised to both. Thu: they forgave me. Fri: we unionised — no weekend shifts.";

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', LINE, 'utf8');
console.log(LINE);
console.log(`Characters: ${LINE.length}`);
