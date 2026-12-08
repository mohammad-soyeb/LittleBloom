import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SKILLS } from "../../model.js";
import { catalogFor } from "../../data/curriculum.js";
import { useLearning } from "../context/LearningContext.jsx";
import { SubjectArt } from "./UI.jsx";

const TABS = [["en", "English"], ["bn", "বাংলা"]];

function LessonList({ title, lessons, done }) {
  if (!lessons.length) return null;
  return (
    <div>
      <h4>{title} ({lessons.length})</h4>
      <ul className={done ? "vp-done" : "vp-left"}>
        {lessons.map((l) => (
          <li key={l.id}>
            <span aria-hidden="true">{done ? "✓" : "○"}</span> {l.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SubjectProgress() {
  const { state, version } = useLearning();
  const [tab, setTab] = useState(version);

  const topics = SKILLS.filter((s) => s.version === tab).map((skill) => {
    const lessons = catalogFor(skill.id);
    const finished = state.completedLessons[skill.id];
    return {
      skill,
      total: lessons.length,
      learned: lessons.filter((l) => finished.includes(l.id)),
      left: lessons.filter((l) => !finished.includes(l.id)),
    };
  });
  const done = topics.reduce((n, t) => n + t.learned.length, 0);
  const total = topics.reduce((n, t) => n + t.total, 0);

  return (
    <section id="learning" className="learning-section">
      <div className="vp-tabs" role="group" aria-label="Version">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={tab === id}
            className={tab === id ? "on" : ""} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="vp-total">{done} learned · {total - done} remaining</p>

      <div className="vp-list">
        {topics.map(({ skill, total, learned, left }) => (
          <details key={skill.id} className="vp-topic">
            <summary className="vp-row">
              <SubjectArt skill={skill} />
              <div className="vp-info">
                <strong>{skill.name}</strong>
                <progress value={learned.length} max={total} aria-label={`${skill.name} lessons`} />
                <small>{learned.length} learned · {left.length} remaining</small>
              </div>
              <span className="vp-arrow" aria-hidden="true">›</span>
            </summary>
            <div className="vp-detail">
              <LessonList title="শেখা হয়েছে / Learned" lessons={learned} done />
              <LessonList title="বাকি / Remaining" lessons={left} />
              <Link to={`/progress/${skill.id}`}>Practice details →</Link>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}