import React from "react";
import PageHeading from "../components/PageHeading.jsx";
export default function HelpPage() {
  return (
    <>
      <PageHeading
        title="A little guide to LittleBloom"
        description="How learning, games and the parent journal work."
        eyebrow="A LITTLE HELP"
      />
      <section className="panel help-page-panel">
        <div className="help-list">
          <div>
            <p>
              <strong>Learning and resume</strong>Open the Learn page and choose the English Version or the Bangla Version (বাংলা ভার্সন) at the top. Each version has its own topics and uses only its own language: English has capital and small letters, numbers 1–100, tables 1–5, add and subtract, animals, and colors and shapes. Bangla has স্বরবর্ণ, ব্যঞ্জনবর্ণ, numbers ১–১০০, নামতা ১–৫, যোগ বিয়োগ গুণ ভাগ, animals, and colors and shapes. Letter and number cards also have a finger-tracing board. Your position is
              saved automatically. Visit every card and choose Complete lesson
              to add it to your progress. Completing the same lesson again does
              not count twice.
            </p>
          </div>
          <div>
            <p>
              <strong>Stars, levels and badges</strong>Every correct first answer
              earns a star, every finished lesson earns 5 and every finished game
              earns 3. Stars fill a level bar, learning on consecutive days builds
              a streak, and badges unlock as milestones are reached. Rewards are
              calculated from real saved progress, so resetting progress also
              resets them.
            </p>
          </div>
          <div>
            <p>
              <strong>Picture games</strong>Choose a challenge in letter and small-letter
              matching, apple counting, number words and adding, color and shape
              recognition, or animal names and sounds. Questions
              and answer positions change every game. A game contains 5–8 unique
              questions, depending on the selected challenge.
            </p>
          </div>
          <div>
            <p>
              <strong>First answers matter</strong>Answers lock after the first
              choice. Feedback helps the child learn, while the first answer,
              question, topic and elapsed response time are saved. Completed
              games contribute to the overall accuracy. Topic details also
              include first answers from unfinished games.
            </p>
          </div>
          <div>
            <p>
              <strong>Encouragement needs evidence</strong>A subject needs at
              least 10 answers across 2 completed games before a suggestion is
              assessed. A specific letter, number, color or shape needs at least
              3 answers across 2 games. Below 70% suggests extra practice. These
              are learning suggestions, not developmental assessments.
            </p>
          </div>
          <div>
            <p>
              <strong>Audio and device storage</strong>Listen uses your
              browser’s speech voice. If audio is unavailable, a written
              sentence remains available. Progress stays on this device and
              browser. It will not sync to another device until Supabase and
              parent sign-in are connected. Clearing browser data removes this
              journal.
            </p>
          </div>
          <div>
            <p>
              <strong>Earlier results</strong>Earlier sample records are
              archived and excluded from live reports. Real earlier practice
              scores are retained; detailed answer tracking starts with the new
              picture games.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
