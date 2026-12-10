import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateQuestion, buildQuiz } from './quiz-lib.mjs';

const cats = new Map([['go', { id: 'go', section: 'tech', order: 1, name: 'Go', blurb: 'x' }]]);
const good = () => ({
  id: 'x', category: 'go', difficulty: 'easy', type: 'choice', question: 'Which?', options: ['a', 'b', 'c', 'd'], answer: 0,
  hint: 'h', explanation: 'e'.repeat(80), author: 'someone',
});
const err = (patch, re) => {
  const q = { ...good(), ...patch };
  for (const k of Object.keys(patch)) if (patch[k] === undefined) delete q[k];
  const errors = validateQuestion(q, 'quiz/tech/go/x.yaml', cats);
  assert.ok(errors.some((e) => re.test(e)), `${JSON.stringify(patch)} → ${errors.join(' | ') || 'no errors'}`);
};

test('a valid question has no errors', () => assert.deepEqual(validateQuestion(good(), 'quiz/tech/go/x.yaml', cats), []));
test('each rule reports its problem', () => {
  err({ options: ['a', 'b', 'c'] }, /exactly 4 options/);
  err({ options: ['a', 'a', 'c', 'd'] }, /duplicate option/);
  err({ answer: 4 }, /answer must be 0–3/);
  err({ difficulty: 'expert' }, /difficulty/);
  err({ category: 'nope' }, /unknown category/);
  err({ code: 'x()' }, /lang/);
  err({ id: 'y' }, /must be "x"/);
  err({ explanation: 'too short' }, /explanation.*at least 80/);
  err({ learn: 'https://x' }, /learn.*\/learn\//);
  err({ hint: undefined }, /hint/);
  err({ author: undefined }, /author/);
});

const write = (root, rel, body) => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), body); };
const yamlQ = (id, question, difficulty = 'easy') => `id: ${id}
category: go
difficulty: ${difficulty}
type: choice
question: ${question}
options: [a, b, c, d]
answer: 1
hint: h
explanation: ${'e'.repeat(80)}
author: someone
`;
const fixture = () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'quiz-'));
  write(root, 'quiz/categories.yaml', '- { id: go, section: tech, order: 1, name: Go, blurb: x }\n');
  return root;
};

test('buildQuiz counts and sorts', () => {
  const root = fixture();
  write(root, 'quiz/tech/go/b.yaml', yamlQ('b', 'Second?', 'hard'));
  write(root, 'quiz/tech/go/a.yaml', yamlQ('a', 'First?'));
  const { errors, index, bundles } = buildQuiz(root);
  assert.deepEqual(errors, []);
  assert.deepEqual(index.categories[0].counts, { easy: 1, medium: 0, hard: 1, total: 2 });
  assert.deepEqual(bundles.get('go').questions.map((q) => q.id), ['a', 'b']);
});
test('buildQuiz finds duplicate questions and ids', () => {
  const root = fixture();
  write(root, 'quiz/tech/go/a.yaml', yamlQ('a', 'What  is Go?'));
  write(root, 'quiz/tech/go/b.yaml', yamlQ('b', 'what is go?'));
  write(root, 'quiz/tech/go/sub/a.yaml', yamlQ('a', 'Other?'));
  const { errors } = buildQuiz(root);
  assert.ok(errors.some((e) => /duplicate question/.test(e)), errors.join('\n'));
  assert.ok(errors.some((e) => /also used by/.test(e)), errors.join('\n'));
});

import { execFileSync } from 'node:child_process';
import { runSnippet, matchesAnswer } from './run-code.mjs';
const hasGo = (() => { try { execFileSync('go', ['version']); return true; } catch { return false; } })();

test('runSnippet runs JavaScript', async () => assert.equal((await runSnippet('javascript', 'console.log([1,2,3].at(-1))')).out, '3'));
test('runSnippet runs Go, deadlock included', { skip: !hasGo }, async () =>
  assert.match((await runSnippet('go', 'package main\nfunc main(){ var ch chan int; ch <- 1 }')).out, /all goroutines are asleep/));
test('runSnippet stops a runaway snippet', async () => assert.rejects(runSnippet('javascript', 'for(;;){}', 500), /timed out/));
test('matchesAnswer compares the real output', () => {
  assert.equal(matchesAnswer('fatal error: all goroutines are asleep - deadlock!\n\ngoroutine 1 [chan send (nil chan)]:', 'Blocks forever (fatal error: all goroutines are asleep - deadlock!)'), true);
  assert.equal(matchesAnswer('3', '2'), false);
  assert.equal(matchesAnswer('1\n2\n3', '1 2 3'), true);
});

test('a comma in a one-line category entry is caught', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'quiz-'));
  write(root, 'quiz/categories.yaml', '- { id: go, section: tech, order: 1, name: Go, blurb: Goroutines, channels }\n');
  assert.ok(buildQuiz(root).errors.some((e) => /unknown keys channels/.test(e)));
});
