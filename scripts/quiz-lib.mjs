// Quiz sources: quiz/categories.yaml plus one YAML file per question under quiz/<section>/<category>/.
// validateQuestion checks one question; buildQuiz validates them all and returns what goes in quiz/dist/.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const DIFFICULTIES = ['easy', 'medium', 'hard'];
const TYPES = ['choice', 'output', 'bug'];
const LANGS = ['go', 'javascript', 'node', 'sql', 'yaml', 'bash', 'text'];
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MIN_EXPLANATION = 80;
const CAT_KEYS = ['id', 'section', 'order', 'name', 'blurb', 'learn'];
const str = (v) => typeof v === 'string' && v.trim() !== '';
const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();

export function validateQuestion(q, rel, cats) {
  const e = [];
  const id = path.basename(rel, '.yaml');
  if (!q || typeof q !== 'object' || Array.isArray(q)) return [`${rel}: must be a YAML mapping`];
  if (q.id !== id) e.push(`${rel}: "id" must be "${id}" (the file name)`);
  if (!ID.test(id)) e.push(`${rel}: file name must be lowercase words joined by "-"`);
  if (!cats.has(q.category)) e.push(`${rel}: unknown category "${q.category}" (see quiz/categories.yaml)`);
  if (!DIFFICULTIES.includes(q.difficulty)) e.push(`${rel}: difficulty must be one of ${DIFFICULTIES.join(', ')}`);
  if (!TYPES.includes(q.type)) e.push(`${rel}: type must be one of ${TYPES.join(', ')}`);
  for (const k of ['question', 'hint', 'author']) if (!str(q[k])) e.push(`${rel}: "${k}" must be a non-empty string`);
  if (!Array.isArray(q.options) || q.options.length !== 4 || !q.options.every(str)) e.push(`${rel}: needs exactly 4 options, each a non-empty string (put quotes around an option that contains ": ")`);
  else if (new Set(q.options.map(norm)).size !== 4) e.push(`${rel}: duplicate option`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) e.push(`${rel}: answer must be 0–3 (the option's position, counting from 0)`);
  if (!str(q.explanation) || q.explanation.trim().length < MIN_EXPLANATION) e.push(`${rel}: explanation must be at least ${MIN_EXPLANATION} characters: say why the answer is right`);
  if (q.code !== undefined && (!str(q.code) || !LANGS.includes(q.lang))) e.push(`${rel}: code needs "lang", one of ${LANGS.join(', ')}`);
  if (q.type === 'output' && q.code === undefined) e.push(`${rel}: an "output" question needs code`);
  if (q.learn !== undefined && !(typeof q.learn === 'string' && /^\/learn\/[a-z0-9/-]+$/.test(q.learn))) e.push(`${rel}: learn must be a site path starting with /learn/`);
  return e;
}

const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((x) =>
  x.isDirectory() ? (x.name === 'dist' ? [] : walk(path.join(d, x.name))) : x.name.endsWith('.yaml') ? [path.join(d, x.name)] : []) : [];

export function buildQuiz(root) {
  const errors = [];
  const quizDir = path.join(root, 'quiz');
  const catFile = path.join(quizDir, 'categories.yaml');
  let list = [];
  try { list = parse(fs.readFileSync(catFile, 'utf8')) ?? []; } catch (x) { errors.push(`quiz/categories.yaml: ${x.message}`); }
  const cats = new Map();
  for (const c of list) {
    if (!c || !ID.test(c.id) || !['tech', 'everyday'].includes(c.section) || !str(c.name) || !str(c.blurb) || !Number.isInteger(c.order)) errors.push(`quiz/categories.yaml: bad entry ${JSON.stringify(c)}`);
    else if (Object.keys(c).some((k) => !CAT_KEYS.includes(k))) errors.push(`quiz/categories.yaml: "${c.id}" has unknown keys ${Object.keys(c).filter((k) => !CAT_KEYS.includes(k)).join(', ')} (a comma in a one-line entry splits the text: quote it)`)
    else if (cats.has(c.id)) errors.push(`quiz/categories.yaml: "${c.id}" listed twice`);
    else cats.set(c.id, c);
  }

  const ids = new Map();
  const texts = new Map();
  const byCat = new Map([...cats.keys()].map((k) => [k, []]));
  for (const file of walk(quizDir).filter((f) => f !== catFile).sort()) {
    const rel = path.relative(root, file);
    let q;
    try { q = parse(fs.readFileSync(file, 'utf8')); } catch (x) { errors.push(`${rel}: not valid YAML (${x.message})`); continue; }
    const e = validateQuestion(q, rel, cats);
    const folder = path.basename(path.dirname(file));
    if (!e.length && folder !== q.category && path.basename(path.dirname(path.dirname(file))) !== q.category) e.push(`${rel}: is in folder "${folder}" but says category "${q.category}"`);
    if (ids.has(q?.id)) e.push(`${rel}: id "${q.id}" is also used by ${ids.get(q.id)}`);
    const key = `${q?.category}:${typeof q?.question === 'string' ? norm(q.question) : ''}`;
    if (texts.has(key) && q?.code === undefined) e.push(`${rel}: duplicate question, same text as ${texts.get(key)}`);
    errors.push(...e);
    if (e.length) continue;
    ids.set(q.id, rel);
    texts.set(key, rel);
    const { id, category, difficulty, type, question, code, lang, options, answer, hint, explanation, learn, author } = q;
    byCat.get(category).push({ id, category, difficulty, type, question, code, lang, options, answer, hint, explanation: explanation.trim(), learn, author });
  }

  const order = { tech: 0, everyday: 1 };
  const index = {
    version: 1,
    categories: [...cats.values()].sort((a, b) => order[a.section] - order[b.section] || a.order - b.order).map((c) => {
      const qs = byCat.get(c.id);
      const n = (d) => qs.filter((q) => q.difficulty === d).length;
      return { ...c, counts: { easy: n('easy'), medium: n('medium'), hard: n('hard'), total: qs.length } };
    }),
  };
  const bundles = new Map([...byCat].map(([id, qs]) => [id, { category: id, questions: qs.sort((a, b) => a.id.localeCompare(b.id)) }]));
  return { errors, index, bundles };
}
