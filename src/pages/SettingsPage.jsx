import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import PageHeading from "../components/PageHeading.jsx";
import { Dialog, Icon } from "../components/UI.jsx";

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
      <section className="panel settings-page-panel">
        <div className="settings-summary">
          <strong>Demo mode</strong>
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
          <strong>Restore the sample dashboard</strong>
          <p>
            This removes child-info edits and new practice results on this
            device and restores the original sample.
          </p>
          <button
            className="button secondary"
            onClick={() => setConfirming(true)}
          >
            Restore sample data
          </button>
        </div>
      </section>
      {confirming && (
        <Dialog
          title="Start fresh with sample data?"
          close={() => setConfirming(false)}
        >
          <p className="dialog-intro">
            Your child-info edits and new practice results on this device will
            be replaced with the original sample.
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
              Restore sample
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
