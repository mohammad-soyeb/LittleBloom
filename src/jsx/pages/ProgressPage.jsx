import React, { useState } from "react";
import { useLearning } from "../context/LearningContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import SubjectProgress from "../components/SubjectProgress.jsx";
import LearningChart from "../components/LearningChart.jsx";

export default function ProgressPage() {
  const { sessions, days } = useLearning();
  const [metric, setMetric] = useState("time");
  return (
    <>
      <PageHeading
        title="Their learning garden"
        description="Follow each subject, and see how small moments add up over time."
        eyebrow="LEARNING PROGRESS"
        report
      />
      <SubjectProgress />
      <div className="progress-page-chart">
        <LearningChart
          sessions={sessions}
          days={days}
          metric={metric}
          setMetric={setMetric}
        />
      </div>
    </>
  );
}
