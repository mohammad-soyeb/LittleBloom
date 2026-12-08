import test from "node:test";
import assert from "node:assert/strict";
import {
  LESSONS,
  SKILL_IDS,
  SKILL_DEFS,
  ALL_ITEMS,
  QUESTION_BANK,
  EN_CAPITAL_ITEMS,
  EN_SMALL_ITEMS,
  EN_NUMBER_ITEMS,
  BN_NUMBER_ITEMS,
  BN_VOWEL_ITEMS,
  BN_CONSONANT_ITEMS,
  EN_TABLE_ITEMS,
  BN_TABLE_ITEMS,
  EN_MATH_ITEMS,
  BN_MATH_ITEMS,
  EN_ANIMAL_ITEMS,
  BN_ANIMAL_ITEMS,
  bnNum,
  enWords,
  makePractice,
  evaluateAnswer,
  finishPractice,
  advanceLesson,
  topicSummary,
} from "../src/data/curriculum.js";
import { emptyState, migrateState } from "../src/lib/store.js";
test("two separate versions with the requested topics and counts", () => {
  assert.equal(SKILL_DEFS.filter((d) => d.version === "en").length, 7);
  assert.equal(SKILL_DEFS.filter((d) => d.version === "bn").length, 7);
  assert.equal(EN_CAPITAL_ITEMS.length, 26);
  assert.equal(EN_SMALL_ITEMS.length, 26);
  assert.equal(EN_NUMBER_ITEMS.length, 100);
  assert.equal(BN_NUMBER_ITEMS.length, 100);
  assert.equal(BN_VOWEL_ITEMS.length, 11);
  assert.equal(BN_CONSONANT_ITEMS.length, 39);
  assert.equal(EN_TABLE_ITEMS.length, 50);
  assert.equal(BN_TABLE_ITEMS.length, 50);
  assert.deepEqual([...new Set(EN_MATH_ITEMS.map((x) => x.op))], ["add", "sub"]);
  assert.deepEqual([...new Set(BN_MATH_ITEMS.map((x) => x.op))], ["add", "sub", "mul", "div"]);
  assert.equal(EN_ANIMAL_ITEMS.length, 20);
  assert.equal(BN_ANIMAL_ITEMS.length, 20);
  assert.equal(new Set(LESSONS.map((l) => l.id)).size, LESSONS.length);
  assert.equal(new Set(QUESTION_BANK.map((q) => q.id)).size, QUESTION_BANK.length);
  assert.equal(new Set(ALL_ITEMS.map((x) => x.id)).size, ALL_ITEMS.length);
  for (const l of LESSONS) assert.ok(SKILL_IDS.includes(l.skillId) && l.items.length > 0);
});
test("English pages contain no Bangla text and Bangla pages contain no English letters in content", () => {
  const bangla = /[\u0980-\u09FF]/;
  const latin = /[A-Za-z]/;
  for (const item of ALL_ITEMS) {
    const texts = [item.heading, item.sub, item.speech, item.word, item.symbol].filter(Boolean).map(String);
    for (const t of texts) {
      if (item.lang === "en") assert.ok(!bangla.test(t), `${item.id}: ${t}`);
      else assert.ok(!latin.test(t.replace(/[+×÷−=]/g, "")), `${item.id}: ${t}`);
    }
  }
  for (const q of QUESTION_BANK)
    for (const t of [q.prompt, q.answer, ...q.pool]) {
      if (q.lang === "en") assert.ok(!bangla.test(t), `${q.id}: ${t}`);
      else assert.ok(!latin.test(t), `${q.id}: ${t}`);
    }
});
test("number names and Bangla digits are correct", () => {
  assert.equal(enWords(23), "Twenty-three");
  assert.equal(enWords(100), "One hundred");
  assert.equal(bnNum(100), "১০০");
  assert.equal(BN_NUMBER_ITEMS[24].sub, "পঁচিশ");
  assert.equal(BN_NUMBER_ITEMS[99].sub, "একশো");
  assert.equal(EN_TABLE_ITEMS.find((x) => x.id === "en-tables-3-4").product, 12);
  assert.equal(BN_MATH_ITEMS.find((x) => x.id === "bn-math-div-1").res, 2);
});
test("each level creates a unique randomized game with valid options and answer", () => {
  for (const s of SKILL_IDS)
    for (const level of [1, 2, 3])
      for (let i = 0; i < 10; i++) {
        const qs = makePractice(s, level);
        assert.ok(qs.length >= 5 && qs.length <= 8);
        assert.equal(new Set(qs.map((q) => q.id)).size, qs.length);
        for (const q of qs) {
          assert.equal(new Set(q.options).size, 3);
          assert.ok(q.options.includes(q.answer));
          assert.equal(evaluateAnswer(q.id, q.answer).correct, true);
        }
      }
  assert.throws(() => makePractice("invalid"));
  assert.throws(() => makePractice("en-capital", 4));
});
test("scoring rejects incomplete, duplicate and invalid responses", () => {
  const qs = makePractice("en-numbers");
  const answers = qs.map((q) => ({ questionId: q.id, choice: q.answer }));
  assert.deepEqual(finishPractice(qs, answers), {
    correct: qs.length,
    total: qs.length,
  });
  assert.throws(() => finishPractice(qs, answers.slice(1)));
  assert.throws(() =>
    finishPractice(
      qs,
      answers.map(() => answers[0]),
    ),
  );
  assert.throws(() =>
    finishPractice(
      qs,
      answers.map((a) => ({ ...a, choice: "999" })),
    ),
  );
});
test("lesson completion requires ordered visits and is idempotent; resume survives migration", () => {
  const l = LESSONS[0];
  let s = emptyState();
  assert.throws(() => advanceLesson(s, l.id, 0, true));
  assert.throws(() => advanceLesson(s, l.id, 2));
  s = advanceLesson(s, l.id, 0);
  s = advanceLesson(s, l.id, 1);
  s = migrateState(s);
  assert.equal(s.lessonProgress[l.id].step, 1);
  for (let i = 2; i < l.items.length; i++) s = advanceLesson(s, l.id, i);
  s = advanceLesson(s, l.id, l.items.length - 1, true);
  s = advanceLesson(s, l.id, l.items.length - 1, true);
  assert.equal(s.completedLessons["en-capital"].length, 1);
  assert.equal(s.lessonEvents.length, 1);
  assert.equal(migrateState(s).completedLessons["en-capital"].length, 1);
});
test("migration preserves child and actual practice, archives demo records and drops invented completions", () => {
  const s = migrateState({
    version: 1,
    child: { name: "Mia", age: 5 },
    sessions: [
      {
        id: "real",
        kind: "practice",
        skillId: "letters",
        date: new Date().toISOString(),
        correct: 2,
        total: 3,
        minutes: 1,
      },
      {
        id: "fake",
        kind: "sample",
        skillId: "letters",
        date: new Date().toISOString(),
        correct: 3,
        total: 3,
        minutes: 1,
      },
    ],
    completedLessons: { letters: ["l1"] },
  });
  assert.equal(s.child.name, "Mia");
  assert.equal(s.sessions.length, 1);
  assert.equal(s.archivedSamples.length, 1);
  assert.equal(s.sessions[0].skillId, "en-capital");
  assert.deepEqual(s.completedLessons["en-capital"], []);
});
test("topic assessments need repeated evidence across games", () => {
  const a = {
    ...evaluateAnswer("q-en-capital-a", "B"),
    sessionId: "s1",
    responseMs: 2000,
  };
  let rows = topicSummary([a, { ...a }]);
  assert.equal(rows[0].sufficient, false);
  rows = topicSummary([
    a,
    { ...a, sessionId: "s2" },
    { ...a, sessionId: "s3", correct: true },
  ]);
  assert.equal(rows[0].sufficient, true);
  assert.equal(rows[0].accuracy, 33);
  assert.equal(rows[0].milliseconds, 6000);
});

test("first answers survive reload, are rechecked, and duplicate writes are ignored", () => {
  const s = emptyState();
  const a = {
    ...evaluateAnswer("q-en-capital-a", "A"),
    sessionId: "one",
    date: new Date().toISOString(),
    responseMs: 1700,
  };
  s.attempts = [{ ...a, correct: false }, a];
  const restored = migrateState(JSON.parse(JSON.stringify(s)));
  assert.equal(restored.attempts.length, 1);
  assert.equal(restored.attempts[0].correct, true);
  assert.equal(restored.attempts[0].responseMs, 1700);
  assert.equal(topicSummary([a, a])[0].answers, 1);
});
test("all lessons can complete exactly once and every subject count persists", () => {
  let s = emptyState();
  for (const l of LESSONS) {
    for (let i = 0; i < l.items.length; i++)
      s = advanceLesson(s, l.id, i, i === l.items.length - 1);
  }
  s = migrateState(s);
  assert.equal(s.lessonEvents.length, LESSONS.length);
  for (const id of SKILL_IDS)
    assert.equal(s.completedLessons[id].length, LESSONS.filter((l) => l.skillId === id).length, id);
});
test("new question types are valid", () => {
  const find = (id) => QUESTION_BANK.find((q) => q.id === id);
  assert.equal(find("q-en-animals-1").answer, "Cat");
  assert.equal(find("q-sound-en-animals-2").answer, "Dog");
  assert.equal(find("q-bn-animals-1").answer, "বিড়াল");
  assert.equal(find("q-case-en-small-b").answer, "b");
  assert.equal(find("q-case-en-small-b").prompt.includes("B"), true);
  assert.equal(find("q-word-en-numbers-7").answer, "Seven");
  assert.equal(find("q-bn-tables-3-4").answer, "১২");
  assert.equal(find("q-en-math-add-3").answer, "4");
  assert.equal(find("q-bn-consonants-1").answer, "ক");
  assert.equal(find("q-find-bn-consonants-5").answer, "ঙ");
  assert.equal(find("q-bn-consonants-5"), undefined); // ঙ is not an initial letter, so no picture-start question
  assert.equal(evaluateAnswer("q-sound-en-animals-3", "Cow").correct, true);
  assert.throws(() => evaluateAnswer("q-en-animals-1", "Dragon"));
});
