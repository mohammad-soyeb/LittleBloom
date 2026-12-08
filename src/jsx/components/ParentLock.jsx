import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const KEY = "littlebloom-pin"; // keeps children out; not real security
let unlocked = false;
const getPin = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const setPin = (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch {} };
const digits = (v) => v.replace(/\D/g, "").slice(0, 4);

export function LockOnChild({ children }) {
  useEffect(() => { unlocked = false; }, []);
  return children;
}

export function ParentGate({ children }) {
  const [open, setOpen] = useState(() => unlocked || !getPin());
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [forgot, setForgot] = useState(null);
  useEffect(() => { if (open) unlocked = true; }, [open]);
  if (open) return children;
  const check = () => {
    const ok = forgot ? Number(value) === forgot[0] * forgot[1] : value === getPin();
    if (!ok) { setError("Not correct. Try again."); setValue(""); return; }
    if (forgot) setPin(null);
    setOpen(true);
  };
  const rand = () => 12 + Math.floor(Math.random() * 80);
  return (
    <div className="xp-lock">
      <h1>Parent space</h1>
      <label htmlFor="pin">{forgot ? `Remove PIN: ${forgot[0]} × ${forgot[1]} = ?` : "Enter your 4 digit PIN"}</label>
      <input id="pin" type={forgot ? "text" : "password"} inputMode="numeric" value={value}
        onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 5))}
        onKeyDown={(e) => e.key === "Enter" && check()} />
      <p role="alert">{error}</p>
      <button type="button" className="button primary" onClick={check}>Unlock</button>
      <button type="button" className="button secondary"
        onClick={() => { setForgot([rand(), rand()]); setValue(""); setError(""); }}>Forgot PIN</button>
      <Link to="/learn">Go to child learning</Link>
    </div>
  );
}

export function PinSettings() {
  const [saved, setSaved] = useState(() => !!getPin());
  const [value, setValue] = useState("");
  return (
    <section className="panel xp">
      <h2>Parent lock</h2>
      <p>{saved ? "Lock is on." : "Set a 4 digit PIN to keep children out of the parent space."}</p>
      <div className="xp-row">
        <input type="password" inputMode="numeric" value={value} aria-label="New PIN" placeholder="New PIN"
          onChange={(e) => setValue(digits(e.target.value))} />
        <button type="button" className="button primary" disabled={value.length !== 4}
          onClick={() => { setPin(value); unlocked = true; setSaved(true); setValue(""); }}>Save PIN</button>
        {saved && <button type="button" className="button secondary"
          onClick={() => { setPin(null); setSaved(false); }}>Turn off</button>}
      </div>
    </section>
  );
}
