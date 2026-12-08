import React from "react";
import { useLearning } from "../context/LearningContext.jsx";
import { BADGE_BN, tr } from "../../lib/i18n.js";

export function StarChip() {
  const { rewards } = useLearning();
  return (
    <span className="star-chip" aria-label={`${rewards.stars} stars, level ${rewards.level}`}>
      <span aria-hidden="true">⭐</span>
      <strong>{rewards.stars}</strong>
    </span>
  );
}

export default function RewardsPanel() {
  const { rewards, state, version } = useLearning();
  const bn = version === "bn";
  return (
    <section className="rewards-panel" aria-labelledby="rewards-title">
      <div className="level-orb" aria-hidden="true">
        <small>{tr(version, "level")}</small>
        <strong>{rewards.level}</strong>
      </div>
      <div className="rewards-info">
        <h2 id="rewards-title">{tr(version, "treasure", state.child.name)}</h2>
        <p>{tr(version, "starsLine", rewards.stars, rewards.toNext, rewards.level + 1)}</p>
        <div className="star-meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(rewards.progress * 100)}>
          <i style={{ width: `${Math.max(6, rewards.progress * 100)}%` }} />
        </div>
      </div>
      <ul className="badge-row" aria-label={`${rewards.earned} / ${rewards.badges.length}`}>
        {rewards.badges.map((b) => {
          const [name, hint] = bn ? BADGE_BN[b.id] : [b.name, b.hint];
          return (
            <li key={b.id} className={`badge ${b.earned ? "earned" : "locked"}`} title={hint}>
              <span className="badge-icon" aria-hidden="true">{b.earned ? b.icon : "🔒"}</span>
              <strong>{name}</strong>
            </li>
          );
        })}
      </ul>
      <div className={`streak-card ${rewards.streak ? "on" : ""}`}>
        <span aria-hidden="true">🔥</span>
        <strong>{rewards.streak}</strong>
        <small>{tr(version, "streak")}</small>
      </div>
    </section>
  );
}
