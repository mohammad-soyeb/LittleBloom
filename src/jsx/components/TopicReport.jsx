import React from "react";
import { Link } from "react-router-dom";
import { topicSummary } from "../../data/curriculum.js";
import { filterSessions } from "../../model.js";
import { useLearning } from "../context/LearningContext.jsx";
export default function TopicReport() {
  const { state, days } = useLearning();
  const rows = topicSummary(filterSessions(state.attempts, days));
  return (
    <section className="panel topic-report">
      <div className="panel-heading">
        <div>
          <h2>Exactly what needs practice?</h2>
          <p>
            First answers, including unfinished games. A topic needs 3 answers
            across 2 games before we label it.
          </p>
        </div>
      </div>
      {rows.length ? (
        <div className="activity-table-wrap">
          <table className="activity-table">
            <thead>
              <tr>
                <th>Skill</th>
                <th>First answers</th>
                <th>Avg. response</th>
                <th>Suggestion</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.questionId}>
                  <td>
                    <strong>{r.topic}</strong>
                  </td>
                  <td>
                    {r.correct} / {r.answers} ({r.accuracy}%)
                  </td>
                  <td>{(r.milliseconds / r.answers / 1000).toFixed(1)} sec</td>
                  <td>
                    {!r.sufficient ? (
                      "More answers needed"
                    ) : r.accuracy < 70 ? (
                      <Link to={`/practice/${r.skillId}`}>More practice</Link>
                    ) : (
                      "Growing confidence"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <h3>A new little journey</h3>
          <p>
            Finish some picture questions to see letter, number, color and shape
            details here.
          </p>
        </div>
      )}
    </section>
  );
}
