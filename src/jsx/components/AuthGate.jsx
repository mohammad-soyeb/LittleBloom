import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import LoginPage from "../pages/LoginPage.jsx";
import CloudData from "./CloudData.jsx";

// Local testing only: VITE_AUTH_OFF=true in .env.local
const off = import.meta.env.DEV && import.meta.env.VITE_AUTH_OFF === "true";

export default function AuthGate({ children }) {
  const [session, setSession] = useState(undefined);
  const [recovery, setRecovery] = useState(() => window.location.search.includes("recovery=1"));
  useEffect(() => {
    if (off || !supabase) return setSession(null);
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
      setSession(next);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  const done = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setRecovery(false);
  };
  if (off) return children;
  if (session === undefined) return <p style={{ padding: 24 }}>Loading…</p>;
  if (session && recovery) return <LoginPage recovery onDone={done} />;
  if (!session) return <LoginPage />;
  return <CloudData key={session.user.id} userId={session.user.id}>{children}</CloudData>;
}
