import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import { Dialog, Icon } from "../components/UI.jsx";

import ChildProfiles from "../components/ChildProfiles.jsx";
import { PinSettings } from "../components/ParentLock.jsx";

export default function SettingsPage() {
  const { resetDemo } = useLearning();
  const [confirming, setConfirming] = useState(false);
  return (
    <>
      <PageHeading
        title="Your dashboard settings"
        description="A few practical details about this early preview."
        eyebrow="SETTINGS"
      />
      <ChildProfiles />
      <PinSettings />
      <section className="panel settings-page-panel">
        <div className="settings-summary">
          <strong>Device storage</strong>
          <p>
            Child details and practice results stay in this browser. Supabase
            syncing and parent sign-in will be added in the final project stage.
          </p>
        </div>
        <div className="settings-summary">
          <strong>Your little learner’s details</strong>
          <p>
            Child information belongs at the top of the parent dashboard. Edit
            their name and age there.
          </p>
          <Link className="button secondary" to="/">
            Go to parent dashboard
            <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="settings-reset">
          <strong>Reset learning progress</strong>
          <p>
            This clears saved lesson progress and practice results on this
            device. Your child’s name and age will stay.
          </p>
          <button
            className="button secondary"
            onClick={() => setConfirming(true)}
          >
            Reset progress
          </button>
        </div>
      </section>
      {confirming && (
        <Dialog
          title="Reset all learning progress?"
          close={() => setConfirming(false)}
        >
          <p className="dialog-intro">
            Saved lessons, resume positions and practice results will be cleared
            from this browser. Your child’s name and age will stay.
          </p>
          <div className="dialog-actions">
            <button
              className="button secondary"
              onClick={() => setConfirming(false)}
            >
              Keep my changes
            </button>
            <button
              className="button primary"
              onClick={() => {
                resetDemo();
                setConfirming(false);
              }}
            >
              Reset progress
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
