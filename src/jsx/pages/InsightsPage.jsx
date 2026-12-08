import React from "react";
import TopicReport from "../components/TopicReport.jsx";
import { Link } from "react-router-dom";
import { SKILLS, skillSummary } from "../../model.js";
import { useLearning } from "../context/LearningContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import SuggestedPractice from "../components/SuggestedPractice.jsx";
import { Icon, SubjectArt } from "../components/UI.jsx";

export default function InsightsPage() {
  const { sessions } = useLearning();
  return (
    <>
      <PageHeading
        title="Growing their confidence"
        description="Find the little skills that need encouragement, and choose a playful next step."
        eyebrow="PRACTICE INSIGHTS"
        report
      />
      <div className="insights-page-grid">
        <SuggestedPractice />
        <section className="panel skill-insights">
          <div className="panel-heading">
            <div>
              <h2>A gentle look at each skill</h2>
              <p>Suggestions use several completed practice sessions.</p>
            </div>
          </div>
          <div className="skill-insight-list">
            {SKILLS.map((skill) => {
              const summary = skillSummary(sessions, skill.id);
              return (
                <div className="skill-insight-row" key={skill.id}>
                  <SubjectArt skill={skill} small />
                  <div>
                    <h3>{skill.label}</h3>
                    <p>
                      {summary.attempts} answers across {summary.sessions}{" "}
                      sessions
                    </p>
                    <span
                      className={`skill-status ${summary.sufficient && summary.accuracy < 70 ? "needs" : ""}`}
                    >
                      {!summary.sufficient
                        ? "More practice needed to assess"
                        : summary.accuracy < 70
                          ? "A little more practice"
                          : summary.accuracy >= 85
                            ? "Doing wonderfully"
                            : "Growing confidence"}
                    </span>
                  </div>
                  <strong>
                    {summary.accuracy == null ? "—" : `${summary.accuracy}%`}
                  </strong>
                  <Link
                    className="round-arrow"
                    to={`/practice/${skill.id}`}
                    aria-label={`Practice ${skill.label}`}
                  >
                    <Icon name="arrow" size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
          <p className="quiet-note">
            At least 10 first answers across 2 sessions are needed before
            suggesting extra practice. These are learning suggestions, not a
            developmental assessment.
          </p>
          <Link className="text-button" to="/help">
            How suggestions work
            <Icon name="help" size={15} />
          </Link>
        </section>
      </div>
      <TopicReport/>
    </>
  );
}
