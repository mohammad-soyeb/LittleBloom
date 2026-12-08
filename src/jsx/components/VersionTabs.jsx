import React from "react";
import { useLearning } from "../context/LearningContext.jsx";

// English / Bangla version switch — sits at the very top of the Learn and Practice pages.
export default function VersionTabs() {
  const { version, setVersion } = useLearning();
  return (
    <div className="version-tabs" role="tablist" aria-label="Version">
      <button role="tab" aria-selected={version === "en"} className={version === "en" ? "on en" : "en"} onClick={() => setVersion("en")}>
        <b aria-hidden="true">A</b> English Version
      </button>
      <button role="tab" aria-selected={version === "bn"} className={version === "bn" ? "on bn" : "bn"} onClick={() => setVersion("bn")}>
        <b aria-hidden="true">অ</b> বাংলা ভার্সন
      </button>
    </div>
  );
}
