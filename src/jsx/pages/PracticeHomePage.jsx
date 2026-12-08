import React from "react";
import { useLearning } from "../context/LearningContext.jsx";
import { tr } from "../../lib/i18n.js";
import VersionTabs from "../components/VersionTabs.jsx";
import AdventureGrid from "../components/AdventureGrid.jsx";

export default function PracticeHomePage() {
  const { version } = useLearning();
  return (
    <>
      <VersionTabs />
      <h1 className="compact-title" id="page-title" tabIndex={-1} lang={version}>
        {tr(version, "practiceTitle")}
      </h1>
      <AdventureGrid mode="practice" />
      <p className="child-tip" lang={version}>
        💛 {tr(version, "practiceTip")}
      </p>
    </>
  );
}
