import { loadDemo, migrateState } from "./store.js";
import { uploadCloud } from "./cloud.js";
const KEY = "littlebloom-profiles";
export function loadProfiles() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data?.list?.length) {
      const list = data.list.map((p) => ({ id: p.id, state: migrateState(p.state) }));
      return { list, active: list.some((p) => p.id === data.active) ? data.active : list[0].id };
    }
  } catch {}
  return { active: "c1", list: [{ id: "c1", state: loadDemo() }] };
}
export function saveProfiles(data) {
  uploadCloud(data);
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
}
