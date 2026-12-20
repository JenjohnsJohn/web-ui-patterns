import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync('index.html','utf8');
for(const part of ["role=\"tablist\"", "role=\"tabpanel\""]) assert.ok(html.includes(part),part);
const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
for(const m of html.matchAll(/(?:for|aria-controls|aria-labelledby)="([^"]+)"/g))
  assert.ok(ids.includes(m[1]),m[1]);
