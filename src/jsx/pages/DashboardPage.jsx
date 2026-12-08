import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { GardenIllustration, Icon } from "../components/UI.jsx";
import EditChild from "../components/EditChild.jsx";
import PageHeading from "../components/PageHeading.jsx";

export default function DashboardPage() {
  const {
    state,
    days,
    sessions,
    percent,
    delta,
    totalCorrect,
    minutes,
    completed,
    totalLessons,
    updateChild,
  } = useLearning();
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();
  return (
    <>
      <PageHeading
        title="Watch their curiosity bloom"
        description="Your child’s details and a quick summary. Choose a report from the menu."
        eyebrow="YOUR PARENT DASHBOARD"
        report
      />
      <section className="child-banner" aria-label="Child information">
        <div className="child-banner-main">
          <div className="child-heading">
            <span className="child-avatar">
              {state.child.avatar}
              <span className="avatar-spark">✦</span>
            </span>
            <div>
              <p>YOUR LITTLE LEARNER</p>
              <h2>{state.child.name}</h2>
              <span>
                {state.child.age} years old<span className="middle-dot">·</span>
                Preschool explorer
              </span>
            </div>
            <button className="edit-child" onClick={() => setEditing(true)}>
              <Icon name="edit" size={15} />
              Edit info
            </button>
          </div>
          <div className="banner-bottom">
            <p>
              A little play today.
              <br />
              <strong>A world of possibilities tomorrow.</strong>
            </p>
            <button
              className="button primary"
              onClick={() => navigate("/learn")}
            >
              Start learning
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
        <div className="banner-art">
          <span className="garden-tag">
            <Icon name="star" size={13} />
            Growing at their own pace
          </span>
          <GardenIllustration />
        </div>
      </section>
      <section className="stats" aria-label="Learning summary">
        <div className="stat">
          <span className="stat-icon lilac">
            <Icon name="book" size={21} />
          </span>
          <div>
            <p>Lessons explored</p>
            <strong>
              {completed}
              <span>/ {totalLessons}</span>
            </strong>
            <small>Across all learning adventures</small>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon mint">
            <Icon name="chart" size={21} />
          </span>
          <div>
            <p>Practice accuracy</p>
            <strong>
              {percent ?? "—"}
              {percent != null && <span className="percent-sign">%</span>}
            </strong>
            <small>
              {delta != null ? (
                <span className={delta >= 0 ? "positive" : ""}>
                  {delta >= 0 ? "↗" : "↘"} {Math.abs(delta)} points{" "}
                  {delta >= 0 ? "up" : "down"} from previous {days} days
                </span>
              ) : (
                "From completed practice sessions"
              )}
            </small>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon peach">
            <Icon name="clock" size={21} />
          </span>
          <div>
            <p>Practice time</p>
            <strong>
              {minutes}
              <span>min</span>
            </strong>
            <small>Little moments of discovery</small>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon butter">
            <Icon name="star" size={21} />
          </span>
          <div>
            <p>Correct first answers</p>
            <strong>
              {totalCorrect}
              <span>/ {sessions.reduce((n, s) => n + s.total, 0)}</span>
            </strong>
            <small>Every effort is worth celebrating</small>
          </div>
        </div>
      </section>
      <div className="dashboard-reassurance">
        <Icon name="heart" size={19} />
        <p>
          A little curiosity goes a long way. Explore together, at their own
          pace.
        </p>
      </div>
      {editing && (
        <EditChild
          child={state.child}
          close={() => setEditing(false)}
          save={(child) => {
            updateChild(child);
            setEditing(false);
          }}
        />
      )}
      <a className="button primary xp-report" href="#/report">Weekly report</a>
    </>
  );
}
