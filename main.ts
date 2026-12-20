import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Exact replacement order: keys, emails, cards.
function redact(s: string): string {
  return s
    .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
    .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
}

for (const f of readdirSync('/input')) {
  if (!f.endsWith('.in')) continue;
  writeFileSync('/output/' + f.replace(/\.in$/, '.out'), redact(readFileSync('/input/' + f, 'utf8')));
}
