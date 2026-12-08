import React from "react";
import { Link, useParams } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { QUESTION_BANK } from "../../data/curriculum.js";
import PageHeading from "../components/PageHeading.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
export default function SessionDetailPage() {
  const { sessionId } = useParams();
  const { state } = useLearning();
  const session = state.sessions.find((s) => s.id === sessionId);
  if (!session) return <NotFoundPage />;
  return (
    <>
      <PageHeading
        title="A closer look at this game"
        description={`${session.title} · ${new Date(session.date).toLocaleString()} · ${session.correct} of ${session.total} first answers correct`}
        eyebrow="PRACTICE RESULT"
      />
      <Link className="back-link" to="/activity">
        All activity
      </Link>
      <section className="panel session-detail">
        <div className="panel-heading report-heading">
          <h2>Question-by-question results</h2>
        </div>
        {session.answers?.some((a) => a.questionId.startsWith("q-")) ? (
          <div className="activity-table-wrap">
            <table className="activity-table">
              <thead>
                <tr>
                  <th>Question</th>
                  <th>First answer</th>
                  <th>Correct answer</th>
                  <th>Response time</th>
                </tr>
              </thead>
              <tbody>
                {session.answers.map((a) => {
                  const q = QUESTION_BANK.find((q) => q.id === a.questionId);
                  return (
                    <tr key={a.questionId}>
                      <td>
                        <strong>{a.topic}</strong>
                        <small className="table-sub">{q?.prompt}</small>
                      </td>
                      <td>
                        {a.choice} {a.correct ? "✓" : "✕"}
                      </td>
                      <td>{a.expected}</td>
                      <td>{(a.responseMs / 1000).toFixed(1)} sec</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty-state">
            This earlier result has an aggregate score. Detailed question
            tracking starts with the new games.
          </p>
        )}
      </section>
    </>
  );
}
