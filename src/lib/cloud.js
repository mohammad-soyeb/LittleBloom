import { supabase } from "./supabase.js";
let userId = null, timer, pending = null;
export const setCloudUser = (id) => { userId = id; pending = null; clearTimeout(timer); };
export async function flushCloud() {
  clearTimeout(timer);
  if (!pending) return true;
  const row = pending;
  const { error } = await supabase.from("parent_data").upsert(row);
  if (error) { console.error("Cloud save failed:", error.message); return false; }
  if (pending === row) pending = null;
  return true;
}
export function uploadCloud(data) {
  if (!supabase || !userId) return;
  pending = { user_id: userId, data };
  clearTimeout(timer);
  timer = setTimeout(flushCloud, 1000);
}
