export const SKILLS = [
  { id: 'letters', name: 'Letters & sounds', shortName: 'Letters', symbol: 'Aa', color: 'lilac', total: 10, note: 'Meet letters, words, and their sounds.' },
  { id: 'numbers', name: 'Numbers & counting', shortName: 'Numbers', symbol: '123', color: 'peach', total: 8, note: 'Make little discoveries with numbers.' },
  { id: 'shapes', name: 'Colors & shapes', shortName: 'Colors & shapes', symbol: 'shapes', color: 'mint', total: 6, note: 'Explore a world of colors and shapes.' },
];
export function dayKey(date) { const d = new Date(date); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function atDayOffset(offset, anchor = new Date()) { const d = new Date(anchor); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - offset); return d.toISOString(); }
export function createDemoState(anchor = new Date()) {
  const rows = [[13,'letters',2],[12,'numbers',2],[11,'shapes',3],[10,'letters',3],[9,'numbers',2],[8,'shapes',3],[6,'letters',4],[6,'numbers',3],[5,'shapes',4],[4,'numbers',2],[3,'letters',5],[2,'numbers',3],[2,'shapes',5],[1,'letters',4],[0,'numbers',3],[0,'shapes',4]];
  return {
    version: 1, child: { name: 'Ayaan', age: 4, avatar: 'A' },
    sessions: rows.map(([days,skillId,correct],i)=>({ id:`sample-${i}`, skillId, date:atDayOffset(days,anchor), correct, total:5, minutes:skillId==='numbers'?6:5, kind:'sample', title:{letters:'Letter matching',numbers:'Count the little objects',shapes:'Color & shape discovery'}[skillId] })),
    completedLessons: { letters:['l1','l2','l3','l4','l5'], numbers:['n1','n2'], shapes:['s1','s2','s3','s4'] },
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
export const PRACTICE = {
  numbers: [
    { id:'count-3', prompt:'How many little dots can you count?', count:3, options:['2','3','4'], answer:'3' },
    { id:'count-5', prompt:'Count the dots. How many are there?', count:5, options:['4','6','5'], answer:'5' },
    { id:'count-4', prompt:'One more little count! How many dots?', count:4, options:['4','3','5'], answer:'4' },
  ],
  letters: [
    { id:'letter-a', prompt:'Apple starts with which letter?', word:'Apple', options:['A','B','C'], answer:'A' },
    { id:'letter-b', prompt:'Ball starts with which letter?', word:'Ball', options:['C','B','D'], answer:'B' },
    { id:'letter-c', prompt:'Cat starts with which letter?', word:'Cat', options:['B','A','C'], answer:'C' },
  ],
  shapes: [
    { id:'shape-circle', prompt:'Which one is a circle?', shape:true, options:['Circle','Square','Triangle'], answer:'Circle' },
    { id:'shape-triangle', prompt:'Can you find the triangle?', shape:true, options:['Square','Triangle','Circle'], answer:'Triangle' },
    { id:'shape-square', prompt:'Which one is a square?', shape:true, options:['Triangle','Circle','Square'], answer:'Square' },
  ],
};
export function scoreAnswers(skillId, answers) {
  const questions=PRACTICE[skillId];
  if(!questions || !Array.isArray(answers) || answers.length!==questions.length) throw new Error('Complete all questions before saving.');
  const ids=new Set();
  for(const answer of answers){ const q=questions.find(q=>q.id===answer.questionId); if(!q || ids.has(q.id) || !q.options.includes(answer.choice)) throw new Error('Invalid practice response.'); ids.add(q.id); }
  return {correct:answers.filter(a=>questions.find(q=>q.id===a.questionId).answer===a.choice).length,total:questions.length};
}
