// Your Session Has Expired: The One-Line Version That Hurts.
// The session, the patience, the form and the password all expire together.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'Your session has expired, along with your patience, your half-typed form, and the password you were sure you remembered. Please log in again, from the beginning.';

writeFileSync(outDir + '/entry.txt', line);

// Everything expires at once; 'from the beginning' lands the pain.
