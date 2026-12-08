import React from "react";
import { useNavigate } from "react-router-dom";
import { SKILLS, skillSummary } from "../../model.js";
import { useLearning } from "../context/LearningContext.jsx";
import { Icon, SubjectArt } from "./UI.jsx";

export default function SubjectProgress() {
  const { state, sessions } = useLearning();
  const navigate = useNavigate();
  return (
    <section id="learning" className="learning-section">
      <div className="section-heading">
        <div>
          <h2>Progress by subject</h2>
          <p>
            All-time lesson progress and practice accuracy in your selected
            period.
          </p>
        </div>
        <button className="text-button" onClick={() => navigate("/help")}>
          How progress works
          <Icon name="help" size={15} />
        </button>
      </div>
      <div className="subject-grid">
        {SKILLS.map((skill) => {
          const summary = skillSummary(sessions, skill.id);
          const count = state.completedLessons[skill.id].length;
          return (
            <article className="subject-card" key={skill.id}>
              <div className="subject-card-top">
                <SubjectArt skill={skill} />
                <span
                  className={`skill-status ${summary.sufficient && summary.accuracy < 70 ? "needs" : ""}`}
                >
                  {!summary.sufficient
                    ? "Getting to know you"
                    : summary.accuracy < 70
                      ? "A little more practice"
                      : summary.accuracy >= 85
                        ? "Doing wonderfully"
                        : "Growing confidence"}
                </span>
              </div>
              <h3>{skill.label}</h3>
              <p>{skill.note}</p>
              <div className="progress-caption">
                <span>Lessons explored</span>
                <strong>
                  {count}
                  <span> / {skill.total}</span>
                </strong>
              </div>
              <div
                className={`progress-track ${skill.color}`}
                role="progressbar"
                aria-label={`${skill.label} lessons explored`}
                aria-valuenow={count}
                aria-valuemin={0}
                aria-valuemax={skill.total}
              >
                <i style={{ width: `${(count / skill.total) * 100}%` }} />
              </div>
              <div className="subject-card-foot">
                <span>
                  <strong>
                    {summary.accuracy == null ? "—" : `${summary.accuracy}%`}
                  </strong>{" "}
                  practice accuracy
                </span>
                <button
                  className="round-arrow"
                  aria-label={`View ${skill.label} details`}
                  onClick={() => navigate(`/progress/${skill.id}`)}
                >
                  <Icon name="arrow" size={17} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
