import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { setCloudUser } from "../../lib/cloud.js";

export default function CloudData({ userId, children }) {
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    supabase.from("parent_data").select("data").eq("user_id", userId).maybeSingle()
      .then(({ data: row, error }) => {
        if (!active) return;
        if (error) return setStatus(error.message);
        localStorage.removeItem("littlebloom-dashboard-demo-v1");
        if (row) localStorage.setItem("littlebloom-profiles", JSON.stringify(row.data));
        else localStorage.removeItem("littlebloom-profiles");
        setCloudUser(userId);
        setStatus("ready");
      });
    return () => { active = false; setCloudUser(null); };
  }, [userId]);
  if (status === "ready") return children;
  return <p style={{ padding: 24 }}>{status === "loading" ? "Loading…" : `Could not load: ${status}`}</p>;
}
