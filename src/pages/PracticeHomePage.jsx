import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import AdventureGrid from "../components/AdventureGrid.jsx";
import { Icon } from "../components/UI.jsx";

export default function PracticeHomePage() {
  return (
    <>
      <PageHeading
        title="A little practice, a lot of discovery"
        description="Pick a skill and give it a try. Every little effort counts."
        eyebrow="LET’S PLAY & PRACTICE"
      />
      <AdventureGrid mode="practice" />
      <div className="child-tip">
        <Icon name="heart" size={22} />
        <p>
          There’s no rush. Finish all three questions to save a result for your
          parent.
        </p>
      </div>
    </>
  );
}
