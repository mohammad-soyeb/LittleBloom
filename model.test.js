import test from 'node:test';
import assert from 'node:assert/strict';
import { accuracy, atDayOffset, createDemoState, filterSessions, recommendedSkill, skillSummary, rewardSummary, streakDays, atDayOffset as dayAgo } from '../src/model.js';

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
  assert.equal(skillSummary([{ skillId: 'en-numbers', correct: 5, total: 10 }], 'en-numbers').sufficient, false);
  assert.equal(skillSummary([{ skillId: 'en-numbers', correct: 1, total: 3 }, { skillId: 'en-numbers', correct: 2, total: 3 }], 'en-numbers').sufficient, false);
  assert.equal(skillSummary([{ skillId: 'en-numbers', correct: 2, total: 5 }, { skillId: 'en-numbers', correct: 3, total: 5 }], 'en-numbers').sufficient, true);
});
test('sample week recommends counting and calculates 74% overall accuracy', () => {
  const anchor = new Date('2026-11-06T12:00:00');
  const sessions = filterSessions(createDemoState(anchor).sessions, 7, anchor);
  assert.equal(accuracy(sessions), 74);
  assert.equal(recommendedSkill(sessions).id, 'en-numbers');
  assert.equal(skillSummary(sessions, 'en-numbers').accuracy, 55);
});

import { emptyState } from '../src/lib/store.js';
test('rewards: empty journal has no stars or badges; progress earns stars, streak and badges', () => {
  const empty = rewardSummary(emptyState());
  assert.equal(empty.stars, 0);
  assert.equal(empty.level, 1);
  assert.equal(empty.earned, 0);
  const anchor = new Date('2026-11-06T12:00:00');
  const s = emptyState();
  s.sessions = [0, 1, 2].map((d, i) => ({ id: 's' + i, skillId: 'en-animals', date: dayAgo(d, anchor), correct: 5, total: 5, minutes: 1 }));
  s.attempts = Array.from({ length: 10 }, (_, i) => ({ sessionId: 's0', questionId: 'q' + i, correct: true }));
  s.completedLessons['en-animals'] = ['en-animals-1'];
  s.completedLessons['bn-vowels'] = ['bn-vowels-1'];
  assert.equal(streakDays(s, anchor), 3);
  const r = rewardSummary(s, anchor);
  assert.equal(r.stars, 10 + 2 * 5 + 3 * 3);
  const earned = r.badges.filter((b) => b.earned).map((b) => b.id);
  for (const id of ['first-lesson', 'first-game', 'perfect', 'animal-friend', 'bangla-bulbul', 'streak-3'])
    assert.ok(earned.includes(id), id);
  assert.ok(!earned.includes('streak-7'));
  // yesterday still counts, a gap of two days breaks the streak
  assert.equal(streakDays(s, new Date('2026-11-07T12:00:00')), 3);
  assert.equal(streakDays(s, new Date('2026-11-09T12:00:00')), 0);
});
