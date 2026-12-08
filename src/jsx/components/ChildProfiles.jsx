import React, { useState } from "react";
import { useLearning } from "../context/LearningContext.jsx";

export default function ChildProfiles() {
  const { profiles, activeId, switchChild, addChild, removeChild } = useLearning();
  const [name, setName] = useState("");
  const [age, setAge] = useState(4);
  const add = () => {
    if (!name.trim()) return;
    addChild(name.trim(), age);
    setName("");
  };
  return (
    <section className="panel xp">
      <h2>Child profiles</h2>
      {profiles.map((p) => (
        <div className="xp-row" key={p.id}>
          <button type="button" className={`button ${p.id === activeId ? "primary" : "secondary"}`}
            aria-pressed={p.id === activeId} onClick={() => switchChild(p.id)}>{p.name} ({p.age})</button>
          {profiles.length > 1 && (
            <button type="button" className="button secondary"
              onClick={() => window.confirm(`Delete ${p.name} and all progress?`) && removeChild(p.id)}>Delete</button>
          )}
        </div>
      ))}
      <div className="xp-row">
        <input value={name} maxLength={30} placeholder="Child name" aria-label="Child name"
          onChange={(e) => setName(e.target.value)} />
        <select value={age} aria-label="Age" onChange={(e) => setAge(Number(e.target.value))}>
          {[3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} years</option>)}
        </select>
        <button type="button" className="button primary" onClick={add}>Add child</button>
      </div>
    </section>
  );
}
