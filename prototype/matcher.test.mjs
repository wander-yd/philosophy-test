import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILES, matchProfiles } from './matcher.mjs';

test('catalog contains ten profiles and five constructs each', () => {
  assert.equal(PROFILES.length, 10);
  for (const profile of PROFILES) assert.equal(Object.keys(profile.cells).length, 5);
});

test('unknown and unresolved contested cells are excluded, not treated as midpoint', () => {
  const sparse = [{ name: 'Sparse profile', cells: {
    agency: ['U', null], self: ['Q', 'contested'],
    epistemicJustification: ['U', null], ethicalConflictPriority: ['U', null], moralScope: ['U', null],
  } }];
  const results = matchProfiles({ agency: 'A', self: 'B', epistemicJustification: 'mixed', ethicalConflictPriority: 'A', moralScope: 'mixed' }, sparse);
  assert.deepEqual(results, []);
});

test('two direct utilitarian positions can be compared without inventing other positions', () => {
  const results = matchProfiles({ ethicalConflictPriority: 'A', moralScope: 'A' });
  const util = results.find(x => x.name === 'Classical Utilitarianism');
  assert.ok(util);
  assert.equal(util.comparable, 2);
  assert.equal(util.agreements, 2);
  assert.equal(util.directEvidence, 2);
  assert.equal(util.agreementRate, 1);
});

test('direct and qualified evidence are reported separately', () => {
  const results = matchProfiles({ agency: 'A', self: 'B' });
  const hume = results.find(x => x.name === 'David Hume');
  assert.ok(hume);
  assert.equal(hume.directEvidence, 1);
  assert.equal(hume.qualifiedEvidence, 1);
});

test('skipped answers do not count toward coverage', () => {
  const results = matchProfiles({ agency: 'skip', self: 'skip', ethicalConflictPriority: 'A', moralScope: 'A' });
  const util = results.find(x => x.name === 'Classical Utilitarianism');
  assert.equal(util.comparable, 2);
});

test('one comparable construct is insufficient to rank a profile', () => {
  const results = matchProfiles({ agency: 'A' });
  assert.ok(results.every(x => x.comparable >= 2));
});

test('invalid answers are rejected', () => {
  assert.throws(() => matchProfiles({ agency: 50 }), /Invalid answer/);
});
