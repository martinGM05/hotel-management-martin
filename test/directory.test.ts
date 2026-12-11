import test from 'node:test';
import assert from 'node:assert/strict';
import { findStaff } from '../src/staff/directory.ts';

test('a demo search matches names or teams without case or accent sensitivity', () => {
  assert.deepEqual(findStaff('  ines ').map(person => person.id), ['st-01']);
  assert.deepEqual(findStaff('reception').map(person => person.id), ['st-01', 'st-04']);
});
test('empty, unmatched and repeated searches are safe', () => {
  assert.equal(findStaff('').length, 5);
  assert.deepEqual(findStaff('unlisted'), []);
  assert.equal(findStaff(['multiple', 'inputs']).length, 5);
  assert.deepEqual(findStaff('  '), findStaff(''));
});

test('searches the visible team name in either supported language', () => {
  assert.deepEqual(findStaff('limpieza', 'es').map(person => person.id), ['st-02', 'st-05']);
  assert.deepEqual(findStaff('maintenance', 'en').map(person => person.id), ['st-03']);
});
