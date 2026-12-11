import assert from 'node:assert/strict';
import { spawnSync, type SpawnSyncReturns } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Exercise the public project command, not a separate set of rules for CI.
const pnpm = process.env.npm_execpath;
assert.ok(pnpm, 'Run with pnpm run check:lint-policy');
const directory = mkdtempSync(join(tmpdir(), 'hotel-lint-'));
try {
  const fixture = join(directory, 'example.ts');
  for (const [type, expected] of [['unknown', 0], ['any', 1]] as const) {
    writeFileSync(fixture, `export type Input = ${type};\n`);
    const result: SpawnSyncReturns<string> = spawnSync(process.execPath, [pnpm, 'run', 'lint', fixture], { encoding: 'utf8' });
    if (result.error) throw result.error;
    const output = result.stdout + result.stderr;
    assert.equal(result.status, expected, output);
    if (expected !== 0) assert.match(output, /no-explicit-any/, output);
    console.log(`Verified explicit ${type}: exit ${expected}`);
  }
} finally {
  rmSync(directory, { recursive: true, force: true });
}
