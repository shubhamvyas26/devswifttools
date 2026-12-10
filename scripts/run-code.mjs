#!/usr/bin/env node
// Runs every "output" question written in Go or JavaScript and checks the marked answer is what the code really prints.
// Usage: node scripts/run-code.mjs   (needs Go and Node on PATH; CI installs both)
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildQuiz } from './quiz-lib.mjs';

const RUN = { go: ['go', ['run', 'main.go'], 'main.go'], javascript: ['node', ['main.mjs'], 'main.mjs'], node: ['node', ['main.mjs'], 'main.mjs'] };
const squash = (s) => s.replace(/\s+/g, ' ').trim();

/** Runs a snippet in a temp folder; a non-zero exit (panic, thrown error) is output too. */
export function runSnippet(lang, code, timeoutMs = 10000) {
  const [cmd, args, file] = RUN[lang];
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'quiz-run-'));
  fs.writeFileSync(path.join(dir, file), code);
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { cwd: dir, timeout: timeoutMs, killSignal: 'SIGKILL', env: { ...process.env, GOFLAGS: '-mod=mod', GO111MODULE: 'off' } }, (err, stdout, stderr) => {
      fs.rmSync(dir, { recursive: true, force: true });
      if (err?.killed) return reject(new Error(`timed out after ${timeoutMs} ms`));
      resolve({ out: `${stdout}${stderr}`.trim() });
    });
  });
}

/** An option in parentheses names a message the output must contain ("Panics (panic: ...)"); otherwise it is the whole output. */
export function matchesAnswer(out, option) {
  const inner = option.match(/\(([^()]+)\)\s*$/);
  return inner ? squash(out).includes(squash(inner[1])) : squash(out) === squash(option);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const { errors, bundles } = buildQuiz(root);
  if (errors.length) { console.error('fix the problems from build-quiz first'); process.exit(1); }
  let failed = 0;
  for (const { questions } of bundles.values()) {
    for (const q of questions) {
      if (q.type !== 'output' || !RUN[q.lang]) continue;
      const where = `quiz/.../${q.category}/${q.id}.yaml`;
      try {
        const { out } = await runSnippet(q.lang, q.code);
        const also = q.options.filter((o, i) => i !== q.answer && matchesAnswer(out, o));
        if (also.length) { failed++; console.log(`FAIL ${where}: a wrong option also matches the output: "${also[0]}"`); }
        else if (matchesAnswer(out, q.options[q.answer])) console.log(`ok   ${where}`);
        else { failed++; console.log(`FAIL ${where}: answer is "${q.options[q.answer]}", but it printed:\n${out}\n`); }
      } catch (e) { failed++; console.log(`FAIL ${where}: ${e.message}`); }
    }
  }
  process.exit(failed ? 1 : 0);
}
