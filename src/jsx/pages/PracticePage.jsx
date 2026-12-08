import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { SKILLS } from "../../model.js";
import { skillLang } from "../../data/curriculum.js";
import { tr } from "../../lib/i18n.js";
import { useLearning } from "../context/LearningContext.jsx";
import PracticeExercise from "../components/PracticeExercise.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
export default function PracticePage() {
  const { skillId } = useParams();
  const skill = SKILLS.find((s) => s.id === skillId);
  const { state, savePractice } = useLearning();
  const navigate = useNavigate();
  const [level, setLevel] = useState(null);
  if (!skill) return <NotFoundPage />;
  const lang = skillLang(skillId);
  return level ? (
    <PracticeExercise
      key={`${skillId}-${level}`}
      skillId={skillId}
      level={level}
      name={state.child.name}
      finish={savePractice}
      close={() => navigate("/")}
    />
  ) : (
    <div lang={lang}>
      <h1 className="compact-title" id="page-title" tabIndex={-1}>
        <span className={`title-chip ${skill.color}`} aria-hidden="true">{skill.symbol}</span>
        {skill.name} · {tr(lang, "chooseChallenge")}
      </h1>
      <div className="challenge-grid">
        {[1, 2, 3].map((n, i) => (
          <button className={`challenge-card ${skill.color}`} key={n} onClick={() => setLevel(n)}>
            <span aria-hidden="true">{["🌱", "🌼", "🌳"][i]}</span>
            <h2>{tr(lang, "levels")[i]}</h2>
            <p>{tr(lang, "levelDesc")[i]}</p>
            <strong>{tr(lang, "letsPlay")}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
