import React from "react";
import { Link } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { findLesson } from "../../data/curriculum.js";
import { tr } from "../../lib/i18n.js";
import VersionTabs from "../components/VersionTabs.jsx";
import AdventureGrid from "../components/AdventureGrid.jsx";
import { Buddy } from "../components/LearningArt.jsx";
import RewardsPanel from "../components/RewardsPanel.jsx";
export default function ChildHomePage() {
  const { state, version, completed, totalLessons } = useLearning();
  const lesson = findLesson(state.lastLessonId);
  const resume = lesson && lesson.skillId.startsWith(`${version}-`) && !state.lessonProgress[lesson.id]?.completedAt;
  const skillOf = lesson ? lesson.title : "";
  return (
    <>
      <VersionTabs />
      <section className="explorer-hero" lang={version}>
        <div className="buddy-portrait">
          <Buddy />
        </div>
        <div className="hero-text">
          <h1 id="page-title" tabIndex={-1}>
            {tr(version, "hello", state.child.name)} <span>{tr(version, "discover")}</span>
          </h1>
          {resume ? (
            <Link className="button primary" to={`/learn/${lesson.skillId}/${lesson.id}`}>
              {tr(version, "resume", skillOf)}
            </Link>
          ) : (
            <span className="explorer-achievement">{tr(version, "discovered", completed, totalLessons)}</span>
          )}
        </div>
        <Link className="button secondary hero-practice" to="/practice">
          {tr(version, "playGame")}
        </Link>
      </section>
      <AdventureGrid />
      <RewardsPanel />
    </>
  );
}
