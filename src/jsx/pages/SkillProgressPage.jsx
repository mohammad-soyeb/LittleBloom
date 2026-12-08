import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SKILLS, skillSummary } from "../../model.js";
import { useLearning } from "../context/LearningContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import LearningChart from "../components/LearningChart.jsx";
import { Icon, SubjectArt } from "../components/UI.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

export default function SkillProgressPage() {
  const { skillId } = useParams();
  const skill = SKILLS.find((s) => s.id === skillId);
  const { sessions, days } = useLearning();
  const [metric, setMetric] = useState("accuracy");
  if (!skill) return <NotFoundPage />;
  const summary = skillSummary(sessions, skill.id);
  return (
    <>
      <PageHeading
        title={skill.name}
        description="A closer look at this part of their learning journey."
        eyebrow="SUBJECT PROGRESS"
        report
      />
      <Link className="back-link" to="/progress">
        ← All learning progress
      </Link>
      <section className="panel skill-detail-panel">
        <SubjectArt skill={skill} />
        <div className="detail-metrics">
          <div>
            <strong>
              {summary.accuracy == null ? "—" : `${summary.accuracy}%`}
            </strong>
            <span>Practice accuracy</span>
          </div>
          <div>
            <strong>{summary.attempts}</strong>
            <span>Questions answered</span>
          </div>
          <div>
            <strong>{summary.sessions}</strong>
            <span>Practice sessions</span>
          </div>
        </div>
        <p className="quiet-note">
          {summary.sufficient
            ? "There is enough practice to show a suggestion."
            : "Suggestions need at least 10 answers across 2 completed sessions."}
        </p>
        <Link className="button primary" to={`/practice/${skill.id}`}>
          Try a little practice
          <Icon name="arrow" size={17} />
        </Link>
      </section>
      <div className="progress-page-chart">
        <LearningChart
          sessions={sessions.filter((s) => s.skillId === skill.id)}
          days={days}
          metric={metric}
          setMetric={setMetric}
        />
      </div>
    </>
  );
}
