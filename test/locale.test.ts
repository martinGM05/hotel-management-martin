import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogs, localeForPath } from '../src/i18n/catalogs.ts';

test('the root uses Spanish, and English is the only alternative', () => {
  assert.equal(localeForPath(undefined), 'es');
  assert.equal(localeForPath(['en']), 'en');
  assert.deepEqual(Object.keys(catalogs).sort(), ['en', 'es']);
  assert.equal(localeForPath(['fr']), null);
  assert.equal(localeForPath(['en', 'unknown']), null);
});
