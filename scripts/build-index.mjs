#!/usr/bin/env node
// Validates every schema in schemas/ and writes schemas/index.json, which the site loads.
// Usage: node scripts/build-index.mjs          rebuild the index
//        node scripts/build-index.mjs --check  fail if a schema is invalid or the index is out of date (CI)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = path.join(root, 'schemas');
const indexPath = path.join(dir, 'index.json');
const tokens = new Set(JSON.parse(fs.readFileSync(path.join(root, 'tokens.json'), 'utf8')).map((t) => t.token));
const TOKEN = /\{\{\s*([^}|\s]+)(\|unique)?\s*\}\}/g;
const errors = [];
const schemas = [];
const ids = new Map();

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.json') && path.join(d, e.name) !== indexPath ? [path.join(d, e.name)] : []);

for (const file of walk(dir).sort()) {
  const rel = path.relative(root, file);
  let s;
  try { s = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { errors.push(`${rel}: not valid JSON (${e.message})`); continue; }
  const id = path.basename(file, '.json');
  if (s.id !== id) errors.push(`${rel}: "id" must be "${id}" (the file name)`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) errors.push(`${rel}: file name must be lowercase words joined by "-"`);
  for (const k of ['name', 'category', 'description']) if (typeof s[k] !== 'string' || !s[k].trim()) errors.push(`${rel}: "${k}" must be a non-empty string`);
  if (!s.schema || typeof s.schema !== 'object' || Array.isArray(s.schema)) errors.push(`${rel}: "schema" must be an object (one record)`);
  if (ids.has(id)) errors.push(`${rel}: id "${id}" is also used by ${ids.get(id)}`);
  ids.set(id, rel);
  for (const [, t] of JSON.stringify(s.schema ?? {}).matchAll(TOKEN)) if (!tokens.has(t)) errors.push(`${rel}: unknown token {{${t}}} (see tokens.json)`);
  schemas.push({ id: s.id, name: s.name, category: s.category, description: s.description, schema: s.schema });
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
schemas.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
const out = JSON.stringify({ version: 1, count: schemas.length, schemas }, null, 2) + '\n';
if (process.argv.includes('--check')) {
  if (!fs.existsSync(indexPath) || fs.readFileSync(indexPath, 'utf8') !== out) {
    console.error('schemas/index.json is out of date. Run: node scripts/build-index.mjs');
    process.exit(1);
  }
  console.log(`${schemas.length} schemas ok`);
} else {
  fs.writeFileSync(indexPath, out);
  console.log(`wrote schemas/index.json (${schemas.length} schemas)`);
}
