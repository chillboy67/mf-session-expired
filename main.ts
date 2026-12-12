// Entry for make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e.
// One line, at most 199 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Your session has expired, along with your patience, your half-typed form, and the password you were sure you remembered. Please log in again, from the beginning.");

// 161 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
