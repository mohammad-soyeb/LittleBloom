import test from 'node:test';
import assert from 'node:assert/strict';
import { accuracy, atDayOffset, createDemoState, filterSessions, recommendedSkill, scoreAnswers, skillSummary } from '../src/model.js';

test('accuracy is weighted by answered questions and empty results are not zero', () => {
  assert.equal(accuracy([]), null);
  assert.equal(accuracy([{ correct: 1, total: 1 }, { correct: 0, total: 9 }]), 10);
});
test('report period includes the first and last day but excludes previous and future days', () => {
  const anchor = new Date('2026-11-06T12:00:00');
  const sessions = [0, 6, 7, -1].map(offset => ({ date: atDayOffset(offset, anchor) }));
  assert.equal(filterSessions(sessions, 7, anchor).length, 2);
});
test('suggestions require both 10 answers and 2 sessions', () => {
  assert.equal(skillSummary([{ skillId: 'numbers', correct: 5, total: 10 }], 'numbers').sufficient, false);
  assert.equal(skillSummary([{ skillId: 'numbers', correct: 1, total: 3 }, { skillId: 'numbers', correct: 2, total: 3 }], 'numbers').sufficient, false);
  assert.equal(skillSummary([{ skillId: 'numbers', correct: 2, total: 5 }, { skillId: 'numbers', correct: 3, total: 5 }], 'numbers').sufficient, true);
});
test('sample week recommends counting and calculates 74% overall accuracy', () => {
  const anchor = new Date('2026-11-06T12:00:00');
  const sessions = filterSessions(createDemoState(anchor).sessions, 7, anchor);
  assert.equal(accuracy(sessions), 74);
  assert.equal(recommendedSkill(sessions).id, 'numbers');
  assert.equal(skillSummary(sessions, 'numbers').accuracy, 55);
});
test('first-answer score is computed from the question bank', () => {
  assert.deepEqual(scoreAnswers('numbers', [{ questionId: 'count-3', choice: '3' }, { questionId: 'count-5', choice: '4' }, { questionId: 'count-4', choice: '4' }]), { correct: 2, total: 3 });
});
test('scoring rejects partial answers, duplicate questions, and invalid choices', () => {
  assert.throws(() => scoreAnswers('numbers', []));
  assert.throws(() => scoreAnswers('numbers', Array(3).fill({ questionId: 'count-3', choice: '3' })));
  assert.throws(() => scoreAnswers('numbers', [{ questionId: 'count-3', choice: '999' }, { questionId: 'count-5', choice: '5' }, { questionId: 'count-4', choice: '4' }]));
});
