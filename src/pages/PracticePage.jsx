import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { SKILLS } from "../model.js";
import { useLearning } from "../context/LearningContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import PracticeExercise from "../components/PracticeExercise.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

export default function PracticePage() {
  const { skillId } = useParams();
  const skill = SKILLS.find((s) => s.id === skillId);
  const { state, savePractice } = useLearning();
  const navigate = useNavigate();
  if (!skill) return <NotFoundPage />;
  return (
    <>
      <PageHeading
        title="Let’s give it a little try"
        description="Three questions. Take your time, and enjoy the discovery."
        eyebrow={skill.name.toUpperCase()}
      />
      <Link className="back-link" to="/practice">
        ← Choose another practice
      </Link>
      <PracticeExercise
        key={skill.id}
        skillId={skill.id}
        name={state.child.name}
        finish={savePractice}
        close={() => navigate("/")}
      />
      <p className="quiet-note preview-note">
        A completed result will appear on the parent’s progress, insights, and
        activity pages.
      </p>
    </>
  );
}
