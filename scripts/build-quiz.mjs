#!/usr/bin/env node
// Validates every quiz question and writes quiz/dist/ (index.json plus one file per category), which the site loads.
// Usage: node scripts/build-quiz.mjs          rebuild quiz/dist/
//        node scripts/build-quiz.mjs --check  fail if any question is invalid (CI; quiz/dist/ is rebuilt on merge)
import fs from 'node:fs';
import path from 'node:path';
import { buildQuiz } from './quiz-lib.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const { errors, index, bundles } = buildQuiz(root);
const total = index.categories.reduce((n, c) => n + c.counts.total, 0);
if (errors.length) {
  console.error(`${errors.length} problem${errors.length > 1 ? 's' : ''}:\n${errors.map((e) => `  ${e}`).join('\n')}`);
  process.exit(1);
}
if (process.argv.includes('--check')) {
  console.log(`ok: ${total} questions in ${index.categories.length} categories`);
} else {
  const dist = path.join(root, 'quiz', 'dist');
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });
  fs.writeFileSync(path.join(dist, 'index.json'), JSON.stringify(index) + '\n');
  for (const [id, b] of bundles) fs.writeFileSync(path.join(dist, `${id}.json`), JSON.stringify(b) + '\n');
  console.log(`wrote quiz/dist: ${total} questions in ${index.categories.length} categories`);
}
