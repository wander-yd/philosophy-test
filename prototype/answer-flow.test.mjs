import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CONSTRUCTS } from './matcher.mjs';
import { QUESTIONS, prepareAnswers } from './answer-flow.mjs';
import { matchProfiles } from './matcher.mjs';

test('answer flow covers the five existing constructs exactly once', () => {
  assert.deepEqual(QUESTIONS.map(question => question.id), CONSTRUCTS);
  assert.equal(new Set(QUESTIONS.map(question => question.id)).size, 5);
});

test('each construct has English and Traditional Chinese prompt text and endpoint guidance', () => {
  for (const question of QUESTIONS) {
    assert.ok(question.prompt.en.length > 20);
    assert.ok(question.prompt.zh.length > 10);
    assert.ok(question.note.en.length > 10);
    assert.ok(question.note.zh.length > 10);
    assert.ok(question.endpoints.A.label.en);
    assert.ok(question.endpoints.A.label.zh);
    assert.ok(question.endpoints.A.detail.en);
    assert.ok(question.endpoints.A.detail.zh);
    assert.ok(question.endpoints.B.label.en);
    assert.ok(question.endpoints.B.label.zh);
    assert.ok(question.endpoints.B.detail.en);
    assert.ok(question.endpoints.B.detail.zh);
  }
});

test('prepareAnswers preserves selected categorical answers and defaults unanswered constructs to skip', () => {
  assert.deepEqual(prepareAnswers({ agency: 'A', self: 'mixed', moralScope: 'third' }), {
    agency: 'A',
    self: 'mixed',
    epistemicJustification: 'skip',
    ethicalConflictPriority: 'skip',
    moralScope: 'third',
  });
});

test('prepareAnswers accepts skip as a deliberate non-scoring response', () => {
  assert.equal(prepareAnswers({ agency: 'skip' }).agency, 'skip');
});

test('prepareAnswers rejects unknown constructs, invalid tokens and non-object input', () => {
  assert.throws(() => prepareAnswers({ unknown: 'A' }), /Unknown construct/);
  assert.throws(() => prepareAnswers({ agency: 'maybe' }), /Invalid answer/);
  assert.throws(() => prepareAnswers(null), /Answers must be an object/);
});

test('the browser page loads local modules and describes the prototype honestly', async () => {
  const html = await readFile(new URL('./answer-flow.html', import.meta.url), 'utf8');
  assert.match(html, /type="module"/);
  assert.match(html, /\.\/answer-flow\.mjs/);
  assert.match(html, /\.\/matcher\.mjs/);
  assert.match(html, /not the finished quiz/i);
  assert.match(html, /not saved or sent/i);
  assert.doesNotMatch(html, /https?:\/\//);
});


test('answer flow passes normalized answers into the existing matcher', () => {
  const answers = prepareAnswers({
    agency: 'A',
    self: 'B',
    epistemicJustification: 'mixed',
    ethicalConflictPriority: 'skip',
    moralScope: 'mixed',
  });
  const results = matchProfiles(answers);
  assert.equal(results[0].name, 'David Hume');
  assert.equal(results[0].agreements, 4);
  assert.equal(results[0].comparable, 4);
});

test('all skipped answers return no forced profile match', () => {
  const answers = prepareAnswers({});
  assert.deepEqual(matchProfiles(answers), []);
});
