import { bnNum } from "../data/curriculum.js";
// Interface text for the two child versions. The Bangla version shows only Bangla,
// the English version only English.
const T = {
  en: {
    tabLabel: "English Version", learn: "Learn", practice: "Practice", parent: "Parent dashboard",
    backHome: "Back to home", backGames: "Back to all games", backTopics: "Back to all topics", backLessons: "Back to lessons",
    hello: (n) => `Hello, ${n}!`, discover: "What will we discover today?",
    resume: (t) => `Continue: ${t}`, discovered: (a, b) => `★ ${a} of ${b} lessons discovered`,
    pickTopic: "Pick a topic", playGame: "Play a practice game", lessonsDone: (a, b) => `${a} of ${b} lessons`,
    explore: "Let’s explore", letsPractice: "Let’s practice", buddy: "Let’s learn together!",
    practiceTitle: "Pick a topic to practice", practiceTip: "No rush. Finish the game to save your stars.",
    cardOf: (a, b) => `Card ${a} of ${b}`, discoverTag: "LET’S DISCOVER", listen: "Listen", prev: "Previous", nextCard: "Next card", complete: "Complete lesson",
    trace: "Trace it", hideTrace: "Hide tracing", lessonComplete: "Lesson complete!", playPractice: "Play a practice game", nextLesson: "Next lesson", chooseTopic: "Choose a topic",
    lessonsHeading: "Pick a lesson", cards: (n) => `${n} cards`, start: "Start lesson", cont: "Continue", completed: "✓ Completed", lookLearned: "Look what you learned!",
    levels: ["Little explorer", "Growing discoverer", "Big adventurer"], levelDesc: ["Easy start", "A little more", "Big challenge"],
    chooseChallenge: "Choose your challenge", letsPlay: "Let’s play",
    qOf: (a, b) => `Question ${a} of ${b}`, hear: "Hear the question", nextQ: "Next question", finish: "Finish game",
    right: "✓ You found it! Lovely work.", wrong: (a) => `Good try! The answer is ${a}.`,
    saidRight: "Lovely work! You found it.", saidWrong: (a) => `Good try. The answer is ${a}.`,
    wonderful: (n) => `Wonderful effort, ${n}!`, firstCorrect: (c, t) => `${c} of ${t} first answers correct.`, starsAdded: (n) => `⭐ +${n} stars added!`,
    anotherGame: "Choose another game", traceHint: "Trace the big shape with your finger", traceNice: "🌟 Beautiful tracing!", again: "↺ Try again",
    treasure: (n) => `${n}’s treasure box`, starsLine: (s, n, l) => `${s} stars · ${n} more for level ${l}`, level: "LEVEL", streak: "day streak",
    nudge: (name) => `Practice ${name}`,
  },
  bn: {
    tabLabel: "বাংলা ভার্সন", learn: "শিখি", practice: "অনুশীলন", parent: "অভিভাবক",
    backHome: "হোমে ফিরে যাও", backGames: "সব খেলায় ফিরে যাও", backTopics: "সব বিষয়ে ফিরে যাও", backLessons: "পাঠের তালিকায় ফিরে যাও",
    hello: (n) => `হ্যালো, ${n}!`, discover: "আজ আমরা কী শিখব?",
    resume: (t) => `চালিয়ে যাও: ${t}`, discovered: (a, b) => `★ ${bnNum(b)}টির মধ্যে ${bnNum(a)}টি পাঠ শেষ`,
    pickTopic: "একটি বিষয় বেছে নাও", playGame: "অনুশীলনের খেলা খেলো", lessonsDone: (a, b) => `${bnNum(a)} / ${bnNum(b)} পাঠ`,
    explore: "চলো শিখি", letsPractice: "চলো অনুশীলন করি", buddy: "চলো একসাথে শিখি!",
    practiceTitle: "অনুশীলনের বিষয় বেছে নাও", practiceTip: "তাড়া নেই। খেলা শেষ করলে তারা পাবে।",
    cardOf: (a, b) => `কার্ড ${bnNum(a)} / ${bnNum(b)}`, discoverTag: "চলো জানি", listen: "শোনো", prev: "আগের", nextCard: "পরের কার্ড", complete: "পাঠ শেষ করো",
    trace: "আঙুল দিয়ে লেখো", hideTrace: "লেখা বন্ধ করো", lessonComplete: "পাঠ শেষ!", playPractice: "অনুশীলনের খেলা খেলো", nextLesson: "পরের পাঠ", chooseTopic: "বিষয় বেছে নাও",
    lessonsHeading: "একটি পাঠ বেছে নাও", cards: (n) => `${bnNum(n)}টি কার্ড`, start: "পাঠ শুরু করো", cont: "চালিয়ে যাও", completed: "✓ শেষ হয়েছে", lookLearned: "দেখো, তুমি কত শিখেছ!",
    levels: ["ছোট্ট অভিযাত্রী", "বেড়ে ওঠা আবিষ্কারক", "বড় অভিযাত্রী"], levelDesc: ["সহজ শুরু", "আরও একটু", "বড় চ্যালেঞ্জ"],
    chooseChallenge: "চ্যালেঞ্জ বেছে নাও", letsPlay: "চলো খেলি",
    qOf: (a, b) => `প্রশ্ন ${bnNum(a)} / ${bnNum(b)}`, hear: "প্রশ্নটি শোনো", nextQ: "পরের প্রশ্ন", finish: "খেলা শেষ করো",
    right: "✓ ঠিক উত্তর! দারুণ!", wrong: (a) => `আবার চেষ্টা করো! উত্তর হলো ${a}।`,
    saidRight: "দারুণ! তুমি পেরেছ।", saidWrong: (a) => `আবার চেষ্টা করো। উত্তর হলো ${a}।`,
    wonderful: (n) => `চমৎকার, ${n}!`, firstCorrect: (c, t) => `প্রথমবারে ${bnNum(t)}টির মধ্যে ${bnNum(c)}টি ঠিক।`, starsAdded: (n) => `⭐ +${bnNum(n)} তারা পেয়েছ!`,
    anotherGame: "আরেকটি খেলা বেছে নাও", traceHint: "আঙুল দিয়ে বড় আকারটির উপর দাগ টানো", traceNice: "🌟 সুন্দর লেখা!", again: "↺ আবার চেষ্টা",
    treasure: (n) => `${n}-এর তারার বাক্স`, starsLine: (s, n, l) => `${bnNum(s)}টি তারা · লেভেল ${bnNum(l)} এর জন্য আরও ${bnNum(n)}টি`, level: "লেভেল", streak: "দিন টানা",
    nudge: (name) => `${name} অনুশীলন`,
  },
};
export const tr = (lang, key, ...args) => {
  const v = T[lang][key];
  return typeof v === "function" ? v(...args) : v;
};
export const BADGE_BN = {
  "first-lesson": ["প্রথম ধাপ", "১টি পাঠ শেষ করো"],
  "five-lessons": ["পাঠপ্রেমী", "৫টি পাঠ শেষ করো"],
  "ten-lessons": ["সুপার শিক্ষার্থী", "১২টি পাঠ শেষ করো"],
  "first-game": ["খেলা শুরু", "১টি খেলা শেষ করো"],
  perfect: ["সব ঠিক", "একটি খেলায় সব উত্তর ঠিক দাও"],
  "animal-friend": ["পশুর বন্ধু", "পশু-পাখির একটি পাঠ শেষ করো"],
  "number-ninja": ["সংখ্যা নিনজা", "৩টি সংখ্যার পাঠ শেষ করো"],
  "bangla-bulbul": ["বাংলা বুলবুল", "একটি বাংলা পাঠ শেষ করো"],
  "streak-3": ["৩ দিন টানা", "টানা ৩ দিন শেখো"],
  "streak-7": ["সপ্তাহ বীর", "টানা ৭ দিন শেখো"],
  "star-100": ["তারা সংগ্রাহক", "১০০টি তারা জমাও"],
};
