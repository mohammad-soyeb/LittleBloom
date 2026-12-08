import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SKILLS } from "../../model.js";
import { useLearning } from "../context/LearningContext.jsx";
import { Icon, SubjectArt } from "../components/UI.jsx";
import PageHeading from "../components/PageHeading.jsx";

export default function ActivityPage() {
  const { state, sessions } = useLearning();
  const [expanded, setExpanded] = useState(false);
  const [skillFilter, setSkillFilter] = useState("all");
  const navigate = useNavigate();
  const sorted = sessions
    .filter((s) => skillFilter === "all" || s.skillId === skillFilter)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const dateLabel = (date) =>
    new Date(date).toLocaleDateString("en", { month: "short", day: "numeric" });
  return (
    <>
      <PageHeading
        title="Little moments, lately"
        description="Every completed practice session, with its first-answer score."
        eyebrow="RECENT ACTIVITY"
        report
      />
      <div className="activity-filter-row">
        <p>
          {sorted.length} completed session{sorted.length === 1 ? "" : "s"} in
          this period
        </p>
        <label>
          Subject
          <select
            aria-label="Activity subject"
            value={skillFilter}
            onChange={(event) => {
              setSkillFilter(event.target.value);
              setExpanded(false);
            }}
          >
            <option value="all">All subjects</option>
            {SKILLS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {state.lessonEvents.length > 0 && (
        <section className="panel lesson-history">
          <h2>Completed lessons</h2>
          {state.lessonEvents
            .filter(
              (e) => new Date(e.date) >= new Date(Date.now() - 30 * 86400000),
            )
            .slice(-10)
            .reverse()
            .map((e) => (
              <p key={e.id}>
                <strong>{e.title}</strong>
                <span>{dateLabel(e.date)} · Completed</span>
              </p>
            ))}
          <small>Most recent lesson completions, up to 30 days.</small>
        </section>
      )}
      <section className="panel activity-section" id="activity">
        <div className="panel-heading">
          <div>
            <h2>Practice history</h2>
            <p>A peek at what {state.child.name} has been exploring.</p>
          </div>
          {sorted.length > 5 && (
            <button
              className="text-button"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Show less" : "Show all results"}
              <Icon name="arrow" size={15} />
            </button>
          )}
        </div>
        {sorted.length ? (
          <div className="activity-table-wrap">
            <table className="activity-table">
              <thead>
                <tr>
                  <th>ACTIVITY</th>
                  <th>WHEN</th>
                  <th>FIRST ANSWERS</th>
                  <th>A LITTLE NOTE</th>
                </tr>
              </thead>
              <tbody>
                {(expanded ? sorted : sorted.slice(0, 5)).map((session) => {
                  const skill = SKILLS.find((s) => s.id === session.skillId);
                  return (
                    <tr key={session.id}>
                      <td>
                        <div className="activity-title">
                          <SubjectArt skill={skill} small />
                          <span>
                            <Link
                              className="result-link"
                              to={`/activity/${session.id}`}
                            >
                              {session.title} · View answers
                            </Link>
                            <small>
                              {skill.label}
                              {session.kind === "sample" && (
                                <span className="sample-label">Sample</span>
                              )}
                            </small>
                          </span>
                        </div>
                      </td>
                      <td>
                        {dateLabel(session.date)}
                        <small className="table-sub">
                          {session.minutes} min
                        </small>
                      </td>
                      <td>
                        <strong>
                          {session.correct}
                          <span className="score-total">
                            {" "}
                            / {session.total}
                          </span>
                        </strong>
                        <small className="table-sub">
                          {Math.round((session.correct / session.total) * 100)}%
                          correct
                        </small>
                      </td>
                      <td>
                        <span
                          className={`activity-note ${session.correct / session.total < 0.7 ? "keep" : ""}`}
                        >
                          <Icon
                            name={
                              session.correct / session.total < 0.7
                                ? "heart"
                                : "check"
                            }
                            size={13}
                          />
                          {session.correct / session.total < 0.7
                            ? "Keep exploring"
                            : "Lovely effort"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="book" size={28} />
            <h3>A fresh little page</h3>
            <p>
              No practice in this period yet. Try a quick activity to get
              started.
            </p>
            <button
              className="button secondary"
              onClick={() => navigate("/learn")}
            >
              Find an adventure
            </button>
          </div>
        )}
      </section>
    </>
  );
}
