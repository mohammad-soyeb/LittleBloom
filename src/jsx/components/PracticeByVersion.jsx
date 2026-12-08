import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SKILLS, filterSessions } from "../../model.js";
import { QUESTION_BANK, topicSummary } from "../../data/curriculum.js";
import { useLearning } from "../context/LearningContext.jsx";
import { SubjectArt } from "./UI.jsx";

const TABS = [["en", "English"], ["bn", "বাংলা"]];
const GROUPS = [
  ["good", "ভালো পারছে / Doing well", "✓"],
  ["needs", "আরও practice দরকার / Needs practice", "!"],
  ["checking", "যাচাই চলছে / Still checking", "…"],
  ["left", "Practice বাকি / Not practised", "○"],
];

function statusOf(rows) {
  if (!rows.length) return "left";
  const answers = rows.reduce((n, r) => n + r.answers, 0);
  const correct = rows.reduce((n, r) => n + r.correct, 0);
  const games = Math.max(...rows.map((r) => r.sessions));
  if (answers < 3 || games < 2) return "checking";
  return correct / answers < 0.7 ? "needs" : "good";
}

export default function PracticeByVersion() {
  const { state, days, version } = useLearning();
  const [tab, setTab] = useState(version);
  const rows = topicSummary(filterSessions(state.attempts, days));

  return (
    <section className="panel topic-report">
      <div className="vp-tabs" role="group" aria-label="Version">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={tab === id}
            className={tab === id ? "on" : ""} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="vp-total">Selected period er first answer theke</p>

      <div className="vp-list">
        {SKILLS.filter((s) => s.version === tab).map((skill) => {
          const topics = [...new Set(
            QUESTION_BANK.filter((q) => q.skillId === skill.id).map((q) => q.topic),
          )].map((name) => ({
            name,
            status: statusOf(rows.filter((r) => r.skillId === skill.id && r.topic === name)),
          }));
          const practised = topics.filter((t) => t.status !== "left").length;

          return (
            <details key={skill.id} className="vp-topic">
              <summary className="vp-row">
                <SubjectArt skill={skill} />
                <div className="vp-info">
                  <strong>{skill.name}</strong>
                  <progress value={practised} max={topics.length || 1} aria-label={`${skill.name} practice`} />
                  <small>{practised} practised · {topics.length - practised} remaining</small>
                </div>
                <span className="vp-arrow" aria-hidden="true">›</span>
              </summary>
              <div className="vp-detail">
                {GROUPS.map(([key, title, mark]) => {
                  const list = topics.filter((t) => t.status === key);
                  if (!list.length) return null;
                  return (
                    <div key={key}>
                      <h4>{title} ({list.length})</h4>
                      <ul className={`vp-${key}`}>
                        {list.map((t) => (
                          <li key={t.name}><span aria-hidden="true">{mark}</span> {t.name}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
                <Link to={`/practice/${skill.id}`}>Practice করুন →</Link>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}