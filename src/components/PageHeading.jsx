import React from "react";
import { useLearning } from "../context/LearningContext.jsx";
import { Icon } from "./UI.jsx";

export default function PageHeading({
  title,
  description,
  eyebrow = "YOUR LITTLE LEARNER’S WORLD",
  report = false,
  children,
}) {
  const { days, setDays } = useLearning();
  return (
    <div className="page-title-row">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title" tabIndex={-1}>
          {title}
          {!/[.!?]$/.test(String(title)) && <span>.</span>}
        </h1>
        {description && <p>{description}</p>}
      </div>
      {report ? (
        <label className="period-select">
          <Icon name="calendar" size={17} />
          <select
            aria-label="Report period"
            value={days}
            onChange={(event) => setDays(Number(event.target.value))}
          >
            <option value="7">Last 7 days</option>
            <option value="14">Last 14 days</option>
            <option value="30">Last 30 days</option>
          </select>
          <Icon name="chevron" size={15} />
        </label>
      ) : (
        children
      )}
    </div>
  );
}
