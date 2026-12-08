import React from "react";
import { SKILLS, accuracy, filterSessions, skillSummary } from "../../model.js";
import { findLesson } from "../../data/curriculum.js";
import { useLearning } from "../context/LearningContext.jsx";

export default function ReportPage() {
  const { state } = useLearning();
  const sessions = filterSessions(state.sessions, 7);
  const lessons = filterSessions(
    Object.entries(state.lessonProgress || {})
      .filter(([, p]) => p.completedAt)
      .map(([id, p]) => ({ id, date: p.completedAt })), 7);
  const rows = SKILLS.map((s) => ({ ...s, ...skillSummary(sessions, s.id) })).filter((s) => s.sessions);
  const good = rows.filter((r) => r.accuracy >= 70);
  const weak = rows.filter((r) => r.accuracy < 70);
  const minutes = Math.round(sessions.reduce((n, s) => n + s.minutes, 0));
  const total = accuracy(sessions);
  const list = (items, empty) =>
    items.length ? <ul>{items.map((r) => <li key={r.id}>{r.label}: {r.accuracy}%</li>)}</ul> : <p>{empty}</p>;
  return (
    <article className="panel xp wr">
      <h1 id="page-title" tabIndex={-1}>Weekly report: {state.child.name}</h1>
      <p>Last 7 days, up to {new Date().toLocaleDateString("en-GB")}</p>
      <p><strong>{lessons.length}</strong> lessons completed · <strong>{sessions.length}</strong> practice games ·{" "}
        <strong>{minutes}</strong> minutes · Accuracy <strong>{total == null ? "—" : `${total}%`}</strong></p>
      <h2>Lessons learned</h2>
      {lessons.length ? (
        <ul>{lessons.map(({ id }) => {
          const l = findLesson(id);
          return <li key={id}>{SKILLS.find((s) => s.id === l.skillId)?.label}: {l.title}</li>;
        })}</ul>
      ) : <p>No lesson completed this week.</p>}
      <h2>Going well</h2>
      {list(good, "Not enough practice yet.")}
      <h2>Needs more practice</h2>
      {list(weak, "Nothing stands out this week.")}
      <h2>Next step</h2>
      <p>{weak[0] ? `Practise ${weak[0].label} together.` : "Try one new lesson and one practice game."}</p>
      <button type="button" className="button primary no-print" onClick={() => window.print()}>Print / Save PDF</button>
    </article>
  );
}
