import React from "react";
import { supabase } from "../../lib/supabase.js";
import { flushCloud } from "../../lib/cloud.js";

export default function LogoutButton() {
  if (!supabase) return null;
  const logout = async () => {
    if (!(await flushCloud())) return window.alert("Could not save. Check your internet and try again.");
    const { error } = await supabase.auth.signOut();
    if (error) return window.alert(error.message);
    ["littlebloom-profiles", "littlebloom-dashboard-demo-v1", "littlebloom-pin"].forEach((k) => localStorage.removeItem(k));
  };
  return <button type="button" className="logout-btn" onClick={logout}>Log out</button>;
}
