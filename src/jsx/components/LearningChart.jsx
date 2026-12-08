import React, { useState } from "react";
import { accuracy, dailySummary } from "../../model.js";

export default function LearningChart({ sessions, days, metric, setMetric }) {
  const [hover, setHover] = useState(null);
  const daily = dailySummary(sessions, days);
  const max =
    metric === "accuracy" ? 100 : Math.max(15, ...daily.map((d) => d.minutes));
  const steps =
    metric === "accuracy"
      ? [0, 25, 50, 75, 100]
      : Array.from({ length: 4 }, (_, i) => Math.round((max * i) / 3));
  const barSpace = 584 / days;
  const barWidth = Math.min(34, barSpace * 0.55);
  const value =
    metric === "accuracy"
      ? accuracy(sessions)
      : sessions.reduce((sum, s) => sum + s.minutes, 0);
  return (
    <section className="panel rhythm" id="rhythm">
      <div className="panel-heading">
        <div>
          <h2>A little every day</h2>
          <p>Small moments. Growing confidence.</p>
        </div>
        <div className="segmented" aria-label="Chart measure">
          <button
            aria-pressed={metric === "time"}
            className={metric === "time" ? "selected" : ""}
            onClick={() => {
              setMetric("time");
              setHover(null);
            }}
          >
            Time
          </button>
          <button
            aria-pressed={metric === "accuracy"}
            className={metric === "accuracy" ? "selected" : ""}
            onClick={() => {
              setMetric("accuracy");
              setHover(null);
            }}
          >
            Accuracy
          </button>
        </div>
      </div>
      <div className="chart-value">
        {value ?? "—"}
        <span>{metric === "accuracy" ? "% correct" : "min of practice"}</span>
        <span className="chart-period">over the last {days} days</span>
      </div>
      <div className="chart-wrap">
        <svg
          viewBox="0 0 650 206"
          role="img"
          aria-label={`${metric === "accuracy" ? "Daily practice accuracy" : "Daily practice minutes"} for the last ${days} days`}
        >
          {steps.map((n, i) => (
            <g key={i}>
              <line
                x1="38"
                y1={154 - (n / max) * 125}
                x2="634"
                y2={154 - (n / max) * 125}
                stroke="#edf0e8"
                strokeDasharray="3 5"
              />
              <text
                x="26"
                y={158 - (n / max) * 125}
                textAnchor="end"
                className="chart-label"
              >
                {n}
                {metric === "accuracy" ? "%" : ""}
              </text>
            </g>
          ))}
          {daily.map((day, i) => {
            const v = metric === "accuracy" ? day.accuracy || 0 : day.minutes;
            const x = 44 + i * barSpace + (barSpace - barWidth) / 2;
            const y = 154 - (v / max) * 125;
            const showLabel =
              days <= 7 || i % Math.ceil(days / 7) === 0 || i === days - 1;
            const label =
              days === 7
                ? day.label
                : new Date(day.date).toLocaleDateString("en", {
                    day: "numeric",
                    month: "short",
                  });
            return (
              <g
                key={day.key}
                tabIndex="0"
                aria-label={`${label}: ${metric === "accuracy" ? (day.accuracy == null ? "no practice" : `${day.accuracy}% correct`) : `${day.minutes} minutes`}`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              >
                <rect
                  x={x - 5}
                  y="20"
                  width={barWidth + 10}
                  height="137"
                  fill="transparent"
                />
                <rect
                  x={x}
                  y={v ? y : 151}
                  width={barWidth}
                  height={v ? 154 - y : 3}
                  rx={Math.min(7, barWidth / 2)}
                  fill={hover === i || i === days - 1 ? "#41684e" : "#cfdda9"}
                />
                {showLabel && (
                  <text
                    x={x + barWidth / 2}
                    y="180"
                    textAnchor="middle"
                    className="chart-label"
                  >
                    {i === days - 1 ? "Today" : label}
                  </text>
                )}
                {hover === i && (
                  <g>
                    <rect
                      x={Math.min(568, Math.max(38, x + barWidth / 2 - 36))}
                      y={Math.max(1, y - 29)}
                      width="72"
                      height="24"
                      rx="6"
                      fill="#294735"
                    />
                    <text
                      x={Math.min(604, Math.max(74, x + barWidth / 2))}
                      y={Math.max(17, y - 13)}
                      textAnchor="middle"
                      fill="white"
                      fontSize="10"
                    >
                      {metric === "accuracy"
                        ? day.accuracy == null
                          ? "No practice"
                          : `${day.accuracy}% correct`
                        : `${day.minutes} min`}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="chart-footnote">
        <span className="legend-dot" />
        {metric === "accuracy"
          ? "Based on first answers in completed practice sessions."
          : "A few playful minutes can make a lovely difference."}
      </p>
    </section>
  );
}
