import { catalogFor, SKILL_DEFS } from './data/curriculum.js';
export const SKILLS = SKILL_DEFS.map((d) => ({ ...d, label: `${d.version === 'bn' ? 'Bangla' : 'English'} · ${d.name}`, total: catalogFor(d.id).length }));
export function dayKey(date) { const d = new Date(date); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function atDayOffset(offset, anchor = new Date()) { const d = new Date(anchor); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - offset); return d.toISOString(); }
export function createDemoState(anchor = new Date()) {
  const rows = [[13,'en-capital',2],[12,'en-numbers',2],[11,'en-colors-shapes',3],[10,'en-capital',3],[9,'en-numbers',2],[8,'en-colors-shapes',3],[6,'en-capital',4],[6,'en-numbers',3],[5,'en-colors-shapes',4],[4,'en-numbers',2],[3,'en-capital',5],[2,'en-numbers',3],[2,'en-colors-shapes',5],[1,'en-capital',4],[0,'en-numbers',3],[0,'en-colors-shapes',4]];
  return {
    version: 1, child: { name: 'Ayaan', age: 4, avatar: 'A' },
    sessions: rows.map(([days,skillId,correct],i)=>({ id:`sample-${i}`, skillId, date:atDayOffset(days,anchor), correct, total:5, minutes:skillId==='en-numbers'?6:5, kind:'sample', title:{'en-capital':'Letter matching','en-numbers':'Count the little objects','en-colors-shapes':'Color & shape discovery'}[skillId] })),
    completedLessons: { 'en-capital':['l1','l2','l3','l4','l5'], 'en-numbers':['n1','n2'], 'en-colors-shapes':['s1','s2','s3','s4'] },
  };
}
export function filterSessions(sessions, days, anchor = new Date()) {
  const start = new Date(anchor); start.setHours(0,0,0,0); start.setDate(start.getDate() - days + 1);
  const end = new Date(anchor); end.setHours(23,59,59,999);
  return sessions.filter(s=>new Date(s.date)>=start && new Date(s.date)<=end);
}
export function accuracy(sessions) { const total=sessions.reduce((n,s)=>n+s.total,0); return total?Math.round(sessions.reduce((n,s)=>n+s.correct,0)/total*100):null; }
export function skillSummary(sessions, skillId) {
  const rows=sessions.filter(s=>s.skillId===skillId);
  const attempts=rows.reduce((n,s)=>n+s.total,0);
  return { accuracy:accuracy(rows), attempts, sessions:rows.length, sufficient:attempts>=10 && rows.length>=2 };
}
export function recommendedSkill(sessions) {
  const summaries=SKILLS.map(skill=>({...skill,...skillSummary(sessions,skill.id)}));
  return summaries.filter(s=>s.sufficient).sort((a,b)=>a.accuracy-b.accuracy)[0] || summaries.find(s=>!s.sufficient) || summaries[0];
}
export function dailySummary(sessions, days, anchor = new Date()) {
  return Array.from({length:days},(_,i)=>{
    const date=atDayOffset(days-1-i,anchor); const key=dayKey(date); const rows=sessions.filter(s=>dayKey(s.date)===key);
    return {date,key,label:new Date(date).toLocaleDateString('en',{weekday:'short'}),accuracy:accuracy(rows),minutes:rows.reduce((n,s)=>n+s.minutes,0),sessions:rows.length};
  });
}

// ---------- Rewards: stars, levels, streak and badges (all derived from saved progress) ----------
export const STARS_PER_LEVEL = 40;
export function streakDays(state, anchor = new Date()) {
  const days = new Set([
    ...(state.sessions || []).map((s) => dayKey(s.date)),
    ...(state.lessonEvents || []).map((e) => dayKey(e.date)),
  ]);
  const d = new Date(anchor);
  d.setHours(12, 0, 0, 0);
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
export const BADGES = [
  { id: 'first-lesson', name: 'First Step', icon: '🌱', hint: 'Finish 1 lesson', test: (m) => m.lessons >= 1 },
  { id: 'five-lessons', name: 'Lesson Lover', icon: '📚', hint: 'Finish 5 lessons', test: (m) => m.lessons >= 5 },
  { id: 'ten-lessons', name: 'Super Learner', icon: '🦸', hint: 'Finish 12 lessons', test: (m) => m.lessons >= 12 },
  { id: 'first-game', name: 'Game Starter', icon: '🎮', hint: 'Finish 1 practice game', test: (m) => m.games >= 1 },
  { id: 'perfect', name: 'Perfect Score', icon: '🏆', hint: 'Get every answer right in a game', test: (m) => m.perfect },
  { id: 'animal-friend', name: 'Animal Friend', icon: '🐯', hint: 'Finish an animals lesson', test: (m) => m.count('animals') >= 1 },
  { id: 'number-ninja', name: 'Number Ninja', icon: '🥷', hint: 'Finish 3 number lessons', test: (m) => m.count('numbers') >= 3 },
  { id: 'bangla-bulbul', name: 'বাংলা বুলবুল', icon: '🐦', hint: 'Finish a Bangla lesson', test: (m) => m.countPrefix('bn-') >= 1 },
  { id: 'streak-3', name: '3-Day Streak', icon: '🔥', hint: 'Learn 3 days in a row', test: (m) => m.streak >= 3 },
  { id: 'streak-7', name: 'Week Warrior', icon: '🚀', hint: 'Learn 7 days in a row', test: (m) => m.streak >= 7 },
  { id: 'star-100', name: 'Star Collector', icon: '⭐', hint: 'Collect 100 stars', test: (m) => m.stars >= 100 },
];
export function rewardSummary(state, anchor = new Date()) {
  const bySkill = Object.fromEntries(
    Object.entries(state.completedLessons || {}).map(([k, v]) => [k, v.length]),
  );
  const lessons = Object.values(bySkill).reduce((n, x) => n + x, 0);
  const correct = (state.attempts || []).filter((a) => a.correct).length;
  const games = (state.sessions || []).length;
  const stars = correct + lessons * 5 + games * 3;
  const metrics = {
    lessons,
    games,
    correct,
    stars,
    bySkill,
    count: (suffix) => Object.entries(bySkill).filter(([k]) => k.endsWith(suffix)).reduce((n, [, v]) => n + v, 0),
    countPrefix: (prefix) => Object.entries(bySkill).filter(([k]) => k.startsWith(prefix)).reduce((n, [, v]) => n + v, 0),
    streak: streakDays(state, anchor),
    perfect: (state.sessions || []).some((s) => s.total > 0 && s.correct === s.total),
  };
  const badges = BADGES.map(({ test, ...b }) => ({ ...b, earned: !!test(metrics) }));
  const into = stars % STARS_PER_LEVEL;
  return {
    stars,
    level: Math.floor(stars / STARS_PER_LEVEL) + 1,
    toNext: STARS_PER_LEVEL - into,
    progress: into / STARS_PER_LEVEL,
    streak: metrics.streak,
    badges,
    earned: badges.filter((b) => b.earned).length,
  };
}
