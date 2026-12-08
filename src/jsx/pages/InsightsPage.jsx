import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import SuggestedPractice from "../components/SuggestedPractice.jsx";
import PracticeByVersion from "../components/PracticeByVersion.jsx";

export default function InsightsPage() {
  return (
    <>
      <PageHeading
        title="Growing their confidence"
        description="See what is going well and what needs more practice."
        eyebrow="PRACTICE INSIGHTS"
        report
      />
      <PracticeByVersion />
      <SuggestedPractice />
    </>
  );
}