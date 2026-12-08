import React, { useState } from "react";
import { supabase } from "../../lib/supabase.js";

const TEXT = {
  login: ["Welcome back", "Log in"], signup: ["Create parent account", "Create account"],
  forgot: ["Reset password", "Send reset link"], recovery: ["Set a new password", "Save password"],
};

export default function LoginPage({ recovery, onDone }) {
  const [mode, setMode] = useState(recovery ? "recovery" : "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const go = (next, label) => (
    <button type="button" className="lg-link" onClick={() => { setMode(next); setMessage(""); setPassword(""); }}>{label}</button>
  );
  async function submit(e) {
    e.preventDefault();
    if (!supabase) return setMessage("Supabase is not connected yet.");
    setBusy(true);
    setMessage("");
    const url = window.location.origin + window.location.pathname;
    try {
      const { data, error } =
        mode === "login" ? await supabase.auth.signInWithPassword({ email, password })
        : mode === "signup" ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: url } })
        : mode === "forgot" ? await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${url}?recovery=1` })
        : await supabase.auth.updateUser({ password });
      if (error) setMessage(error.message);
      else if (mode === "recovery") onDone();
      else if (mode === "forgot" || (mode === "signup" && !data.session)) setMessage("Please check your email.");
    } catch {
      setMessage("Network problem. Please try again.");
    }
    setBusy(false);
  }
  return (
    <main className="lg">
      <section className="lg-side">
        <strong>littlebloom</strong>
        <h2>Big little discoveries.</h2>
        <p>Follow your child’s learning in English and Bangla.</p>
      </section>
      <section className="lg-main">
        <form className="lg-card" onSubmit={submit}>
          <h1>{TEXT[mode][0]}</h1>
          {mode !== "recovery" && (
            <label>Email
              <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
          )}
          {mode !== "forgot" && (
            <label>Password
              <input type={show ? "text" : "password"} required value={password}
                minLength={mode === "login" ? undefined : 8}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                onChange={(e) => setPassword(e.target.value)} />
            </label>
          )}
          {mode !== "forgot" && (
            <button type="button" className="lg-link" onClick={() => setShow(!show)}>{show ? "Hide password" : "Show password"}</button>
          )}
          <p role="status">{message}</p>
          <button className="lg-submit" disabled={busy}>{busy ? "Please wait…" : TEXT[mode][1]}</button>
          {mode === "login" && <>{go("forgot", "Forgot password?")}{go("signup", "New here? Create account")}</>}
          {(mode === "signup" || mode === "forgot") && go("login", "Back to log in")}
        </form>
      </section>
    </main>
  );
}
