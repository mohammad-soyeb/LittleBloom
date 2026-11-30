import React from "react";
import { useLearning } from "../context/LearningContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import AdventureGrid from "../components/AdventureGrid.jsx";
import { Icon } from "../components/UI.jsx";

export default function ChildHomePage() {
  const { state } = useLearning();
  return (
    <>
      <PageHeading
        title={`Ready to explore, ${state.child.name}?`}
        description="Choose a little world. Look, listen, and learn something lovely."
        eyebrow="LET’S LEARN TOGETHER"
      />
      <AdventureGrid />
      <div className="child-tip">
        <Icon name="sound" size={22} />
        <p>Open an adventure, then tap the sound button to hear an example.</p>
      </div>
      <p className="quiet-note preview-note">
        Three introductory adventures, ready to explore together.
      </p>
    </>
  );
}
