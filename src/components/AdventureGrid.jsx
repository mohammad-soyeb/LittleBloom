import React from "react";
import { Link } from "react-router-dom";
import { SKILLS } from "../model.js";
import { Icon, SubjectArt } from "./UI.jsx";

export default function AdventureGrid({ mode = "learn" }) {
  return (
    <div className="adventure-grid">
      {SKILLS.map((skill, index) => (
        <Link
          className={`adventure-card ${skill.color}`}
          key={skill.id}
          to={`/${mode}/${skill.id}`}
        >
          <span className="adventure-number">0{index + 1}</span>
          <SubjectArt skill={skill} />
          <h2>{skill.name}</h2>
          <p>
            {mode === "practice"
              ? "Try three playful questions and discover what you know."
              : skill.note}
          </p>
          <span className="adventure-link">
            {mode === "practice" ? "Let’s practice" : "Let’s explore"}
            <Icon name="arrow" size={20} />
          </span>
        </Link>
      ))}
    </div>
  );
}
