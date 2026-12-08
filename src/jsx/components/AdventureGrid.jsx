import React from "react";
import { Link } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { SKILLS } from "../../model.js";
import { tr } from "../../lib/i18n.js";
import { Icon, SubjectArt } from "./UI.jsx";

// Topics of the chosen version, grouped (letters · numbers & maths · animals · colors & shapes).
export default function AdventureGrid({ mode = "learn" }) {
  const { state, version } = useLearning();
  const skills = SKILLS.filter((s) => s.version === version);
  const groups = [...new Set(skills.map((s) => s.group))];
  return (
    <div className="topic-groups" lang={version}>
      {groups.map((g) => (
        <section key={g} className="topic-group" aria-label={g}>
          <h2 className="topic-group-title">{g}</h2>
          <div className="adventure-grid">
            {skills
              .filter((s) => s.group === g)
              .map((skill) => (
                <Link className={`adventure-card ${skill.color}`} key={skill.id} to={`/${mode}/${skill.id}`}>
                  <SubjectArt skill={skill} />
                  <div className="adventure-text">
                    <h3>{skill.name}</h3>
                    <p>
                      {mode === "learn"
                        ? tr(version, "lessonsDone", state.completedLessons[skill.id].length, skill.total)
                        : tr(version, "letsPractice")}
                    </p>
                  </div>
                  <span className="adventure-link" aria-hidden="true">
                    <Icon name="arrow" size={18} />
                  </span>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
