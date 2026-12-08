import { evaluateAnswer, findLesson, SKILL_IDS } from "../data/curriculum.js";
const KEY = "littlebloom-dashboard-demo-v1";
export function emptyState(child = { name: "Ayaan", age: 4, avatar: "A" }) {
  return {
    version: 2,
    child,
    sessions: [],
    attempts: [],
    completedLessons: Object.fromEntries(SKILL_IDS.map((id) => [id, []])),
    lessonProgress: {},
    lessonEvents: [],
    lastLessonId: null,
    archivedSamples: [],
  };
}
// Skill ids from earlier versions are mapped onto the new English / Bangla topics.
const LEGACY_SKILLS = { letters: "en-capital", numbers: "en-numbers", shapes: "en-colors-shapes", animals: "en-animals", bangla: "bn-consonants" };
export function migrateState(raw) {
  if (
    !raw ||
    typeof raw.child?.name !== "string" ||
    !Number.isInteger(raw.child.age) ||
    raw.child.age < 3 ||
    raw.child.age > 6
  )
    return emptyState();
  const base = emptyState({
    ...raw.child,
    avatar: raw.child.name.slice(0, 1).toUpperCase(),
  });
  const validSession = (s) =>
    s &&
    typeof s.id === "string" &&
    SKILL_IDS.includes(s.skillId) &&
    Number.isFinite(Date.parse(s.date)) &&
    Number.isInteger(s.total) &&
    s.total > 0 &&
    Number.isInteger(s.correct) &&
    s.correct >= 0 &&
    s.correct <= s.total &&
    Number.isFinite(s.minutes) &&
    s.minutes >= 0;
  const sessions = (Array.isArray(raw.sessions) ? raw.sessions : [])
    .map((s) => (s && LEGACY_SKILLS[s.skillId] ? { ...s, skillId: LEGACY_SKILLS[s.skillId] } : s))
    .filter(validSession);
  base.sessions = sessions.filter((s) => s.kind !== "sample");
  base.archivedSamples = [
    ...(Array.isArray(raw.archivedSamples) ? raw.archivedSamples : []),
    ...sessions.filter((s) => s.kind === "sample"),
  ];
  if (raw.version !== 2) return base;
  const seen = new Set();
  for (const a of Array.isArray(raw.attempts) ? raw.attempts : []) {
    if (typeof a.sessionId !== "string" || !Number.isFinite(Date.parse(a.date)))
      continue;
    const key = `${a.sessionId}:${a.questionId}`;
    if (seen.has(key)) continue;
    try {
      const checked = evaluateAnswer(a.questionId, a.choice);
      base.attempts.push({
        ...a,
        ...checked,
        responseMs:
          Number.isFinite(a.responseMs) && a.responseMs >= 0 ? a.responseMs : 0,
      });
      seen.add(key);
    } catch {}
  }
  for (const [id, p] of Object.entries(raw.lessonProgress || {})) {
    const l = findLesson(id);
    if (
      l &&
      Number.isInteger(p.step) &&
      p.step >= 0 &&
      p.step < l.items.length &&
      Number.isInteger(p.highest) &&
      p.highest >= p.step &&
      p.highest < l.items.length
    )
      base.lessonProgress[id] = p;
  }
  for (const skill of SKILL_IDS)
    base.completedLessons[skill] = Object.keys(base.lessonProgress).filter(
      (id) =>
        findLesson(id).skillId === skill && base.lessonProgress[id].completedAt,
    );
  base.lastLessonId = findLesson(raw.lastLessonId) ? raw.lastLessonId : null;
  base.lessonEvents = (
    Array.isArray(raw.lessonEvents) ? raw.lessonEvents : []
  ).filter(
    (e) => findLesson(e.lessonId) && Number.isFinite(Date.parse(e.date)),
  );
  return base;
}
export function loadDemo() {
  try {
    return migrateState(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return emptyState();
  }
}
export function saveDemo(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
