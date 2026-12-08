// =====================================================================
// LittleBloom curriculum — two completely separate versions:
//   English version (en-*)  : only English content
//   Bangla version  (bn-*)  : only Bangla content
// Every topic is a "skill" with its own lessons, cards and practice games.
// =====================================================================
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const bnNum = (n) =>
  String(n)
    .split("")
    .map((d) => BN_DIGITS[d])
    .join("");
export const fmt = (lang, n) => (lang === "bn" ? bnNum(n) : String(n));

const EN_ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const EN_TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
export function enWords(n) {
  if (n === 100) return "One hundred";
  if (n < 20) return EN_ONES[n];
  const o = n % 10;
  return EN_TENS[Math.floor(n / 10)] + (o ? `-${EN_ONES[o].toLowerCase()}` : "");
}
const BN_NAMES = "এক,দুই,তিন,চার,পাঁচ,ছয়,সাত,আট,নয়,দশ,এগারো,বারো,তেরো,চৌদ্দ,পনেরো,ষোলো,সতেরো,আঠারো,উনিশ,বিশ,একুশ,বাইশ,তেইশ,চব্বিশ,পঁচিশ,ছাব্বিশ,সাতাশ,আঠাশ,ঊনত্রিশ,ত্রিশ,একত্রিশ,বত্রিশ,তেত্রিশ,চৌত্রিশ,পঁয়ত্রিশ,ছত্রিশ,সাঁইত্রিশ,আটত্রিশ,ঊনচল্লিশ,চল্লিশ,একচল্লিশ,বিয়াল্লিশ,তেতাল্লিশ,চুয়াল্লিশ,পঁয়তাল্লিশ,ছেচল্লিশ,সাতচল্লিশ,আটচল্লিশ,ঊনপঞ্চাশ,পঞ্চাশ,একান্ন,বায়ান্ন,তিপ্পান্ন,চুয়ান্ন,পঞ্চান্ন,ছাপ্পান্ন,সাতান্ন,আটান্ন,ঊনষাট,ষাট,একষট্টি,বাষট্টি,তেষট্টি,চৌষট্টি,পঁয়ষট্টি,ছেষট্টি,সাতষট্টি,আটষট্টি,ঊনসত্তর,সত্তর,একাত্তর,বাহাত্তর,তিয়াত্তর,চুয়াত্তর,পঁচাত্তর,ছিয়াত্তর,সাতাত্তর,আটাত্তর,ঊনআশি,আশি,একাশি,বিরাশি,তিরাশি,চুরাশি,পঁচাশি,ছিয়াশি,সাতাশি,আটাশি,ঊননব্বই,নব্বই,একানব্বই,বিরানব্বই,তিরানব্বই,চুরানব্বই,পঁচানব্বই,ছিয়ানব্বই,সাতানব্বই,আটানব্বই,নিরানব্বই,একশো".split(",");
export const numWord = (lang, n) => (lang === "bn" ? BN_NAMES[n - 1] : enWords(n));
export const speechLang = (lang) => (lang === "bn" ? "bn-BD" : "en-US");

// ---------------------------------------------------------------- skills
export const SKILL_DEFS = [
  { id: "en-capital", version: "en", group: "Letters", name: "Capital letters", shortName: "Capital letters", symbol: "A", color: "lilac", note: "Meet the big letters A to Z, with a picture for each." },
  { id: "en-small", version: "en", group: "Letters", name: "Small letters", shortName: "Small letters", symbol: "a", color: "mint", note: "Meet the small letters a to z, with a picture for each." },
  { id: "en-numbers", version: "en", group: "Numbers & maths", name: "Numbers 1–100", shortName: "Numbers", symbol: "123", color: "peach", note: "Digits, number names and counting from 1 to 100." },
  { id: "en-tables", version: "en", group: "Numbers & maths", name: "Tables 1–5", shortName: "Tables", symbol: "×", color: "sky", note: "Multiplication tables of 1, 2, 3, 4 and 5." },
  { id: "en-math", version: "en", group: "Numbers & maths", name: "Add & subtract", shortName: "Add & subtract", symbol: "+ −", color: "rose", note: "Simple addition and subtraction with apples." },
  { id: "en-animals", version: "en", group: "Animals", name: "Animals & their names", shortName: "Animals", symbol: "🐯", color: "butter", note: "Meet animal friends and learn their names and sounds." },
  { id: "en-colors-shapes", version: "en", group: "Colors & shapes", name: "Colors & shapes", shortName: "Colors & shapes", symbol: "🎨", color: "sky", note: "Find colors and shapes all around you." },
  { id: "bn-vowels", version: "bn", group: "বর্ণমালা", name: "স্বরবর্ণ", shortName: "স্বরবর্ণ", symbol: "অ", color: "lilac", note: "অ আ ই ঈ… ছবি দেখে স্বরবর্ণ শিখি।" },
  { id: "bn-consonants", version: "bn", group: "বর্ণমালা", name: "ব্যঞ্জনবর্ণ", shortName: "ব্যঞ্জনবর্ণ", symbol: "ক", color: "mint", note: "ক খ গ ঘ… ছবি দেখে ব্যঞ্জনবর্ণ শিখি।" },
  { id: "bn-numbers", version: "bn", group: "সংখ্যা ও অঙ্ক", name: "সংখ্যা ১–১০০", shortName: "সংখ্যা", symbol: "১২৩", color: "peach", note: "১ থেকে ১০০ পর্যন্ত অঙ্ক ও সংখ্যার নাম।" },
  { id: "bn-tables", version: "bn", group: "সংখ্যা ও অঙ্ক", name: "নামতা ১–৫", shortName: "নামতা", symbol: "×", color: "sky", note: "১, ২, ৩, ৪ ও ৫ এর নামতা।" },
  { id: "bn-math", version: "bn", group: "সংখ্যা ও অঙ্ক", name: "যোগ বিয়োগ গুণ ভাগ", shortName: "যোগ-বিয়োগ", symbol: "+ − × ÷", color: "rose", note: "আপেল দিয়ে সহজ যোগ, বিয়োগ, গুণ ও ভাগ।" },
  { id: "bn-animals", version: "bn", group: "পশু-পাখি", name: "পশু-পাখির নাম", shortName: "পশু-পাখি", symbol: "🐯", color: "butter", note: "পশু-পাখির নাম ও ডাক শিখি।" },
  { id: "bn-colors-shapes", version: "bn", group: "রং ও আকৃতি", name: "রং ও আকৃতি", shortName: "রং ও আকৃতি", symbol: "🎨", color: "sky", note: "চারপাশের রং আর আকৃতি চিনি।" },
];
export const SKILL_IDS = SKILL_DEFS.map((s) => s.id);
export const skillLang = (skillId) => (skillId?.startsWith("bn-") ? "bn" : "en");

// ---------------------------------------------------------------- items
const base = (skillId, kind, rest) => ({ skillId, lang: skillLang(skillId), kind, ...rest });

// English letters
const EN_WORDS = ["Apple","Ball","Cat","Dog","Elephant","Fish","Goat","Hat","Ice cream","Jellyfish","Kite","Lion","Moon","Nest","Owl","Penguin","Queen","Rainbow","Sun","Turtle","Umbrella","Violin","Whale","Xylophone","Yo-yo","Zebra"];
const EN_PICS = ["🍎","⚽","🐱","🐶","🐘","🐟","🐐","🎩","🍦","🪼","🪁","🦁","🌙","🪺","🦉","🐧","👑","🌈","☀️","🐢","☂️","🎻","🐳","🎹","🪀","🦓"];
const letterLevel = (i) => (i < 9 ? 1 : i < 18 ? 2 : 3);
export const EN_CAPITAL_ITEMS = EN_WORDS.map((word, i) => {
  const L = String.fromCharCode(65 + i);
  return base("en-capital", "letter", { id: `en-capital-${L.toLowerCase()}`, letter: L, other: L.toLowerCase(), word, picture: EN_PICS[i], symbol: L, trace: L, heading: word, speech: `Capital ${L} is for ${word}. Can you say ${word}?`, topic: `Capital ${L}`, level: letterLevel(i) });
});
export const EN_SMALL_ITEMS = EN_WORDS.map((word, i) => {
  const L = String.fromCharCode(97 + i);
  return base("en-small", "letter", { id: `en-small-${L}`, letter: L, other: L.toUpperCase(), word, picture: EN_PICS[i], symbol: L, trace: L, heading: word, speech: `Small ${L} is for ${word}. Can you say ${word}?`, topic: `Small ${L}`, level: letterLevel(i) });
});

// Bangla letters  [letter, word, picture]
const BN_VOWEL_DATA = [["অ","অজগর","🐍"],["আ","আম","🥭"],["ই","ইঁদুর","🐭"],["ঈ","ঈগল","🦅"],["উ","উট","🐪"],["ঊ","ঊষা","🌅"],["ঋ","ঋষি","🧙"],["এ","একতারা","🎸"],["ঐ","ঐরাবত","🐘"],["ও","ওড়না","🧣"],["ঔ","ঔষধ","💊"]];
const BN_CONSONANT_DATA = [["ক","কলা","🍌"],["খ","খরগোশ","🐰"],["গ","গরু","🐮"],["ঘ","ঘড়ি","⏰"],["ঙ","রঙ","🎨"],["চ","চাঁদ","🌙"],["ছ","ছাতা","☂️"],["জ","জাহাজ","🚢"],["ঝ","ঝিনুক","🐚"],["ঞ","মিঞা","🧔"],["ট","টমেটো","🍅"],["ঠ","ঠোঁট","👄"],["ড","ডাব","🥥"],["ঢ","ঢাক","🥁"],["ণ","ঘণ্টা","🔔"],["ত","তারা","⭐"],["থ","থালা","🍽️"],["দ","দরজা","🚪"],["ধ","ধান","🌾"],["ন","নৌকা","⛵"],["প","পাখি","🐦"],["ফ","ফুল","🌸"],["ব","বই","📖"],["ভ","ভাত","🍚"],["ম","মাছ","🐟"],["য","যন্ত্র","⚙️"],["র","রুটি","🍞"],["ল","লঙ্কা","🌶️"],["শ","শিয়াল","🦊"],["ষ","ষাঁড়","🐂"],["স","সূর্য","☀️"],["হ","হাতি","🐘"],["ড়","পাহাড়","⛰️"],["ঢ়","আষাঢ়","🌧️"],["য়","ময়ূর","🦚"],["ৎ","বিদ্যুৎ","⚡"],["ং","সিংহ","🦁"],["ঃ","দুঃখ","😢"],["ঁ","বাঁশি","🎵"]];
const bnLetterItems = (skillId, data) =>
  data.map(([letter, word, picture], i) => {
    const initial = word.startsWith(letter);
    return base(skillId, "bletter", {
      id: `${skillId}-${i + 1}`, letter, word, picture, initial, symbol: letter, trace: letter, heading: word,
      speech: initial ? `${letter} দিয়ে ${word}। বলো, ${word}।` : `${word} শব্দে ${letter} আছে। বলো, ${word}।`,
      topic: `বর্ণ ${letter}`, level: i < data.length / 3 ? 1 : i < (2 * data.length) / 3 ? 2 : 3,
    });
  });
export const BN_VOWEL_ITEMS = bnLetterItems("bn-vowels", BN_VOWEL_DATA);
export const BN_CONSONANT_ITEMS = bnLetterItems("bn-consonants", BN_CONSONANT_DATA);

// Numbers 1-100
const numberItems = (skillId) => {
  const lang = skillLang(skillId);
  return Array.from({ length: 100 }, (_, i) => {
    const n = i + 1;
    const word = numWord(lang, n);
    return base(skillId, "num", {
      id: `${skillId}-${n}`, n, symbol: fmt(lang, n), sub: word, trace: fmt(lang, n), heading: word,
      speech: lang === "bn" ? `${fmt(lang, n)} মানে ${word}।` : `This is the number ${word}. ${n <= 20 ? `Count with me: ${Array.from({ length: n }, (_, j) => j + 1).join(", ")}.` : ""}`,
      topic: lang === "bn" ? `সংখ্যা ${fmt(lang, n)}` : `Number ${n}`, level: n <= 20 ? 1 : n <= 60 ? 2 : 3,
    });
  });
};
export const EN_NUMBER_ITEMS = numberItems("en-numbers");
export const BN_NUMBER_ITEMS = numberItems("bn-numbers");

// Tables 1-5 (each table is a lesson of ten cards)
const tableItems = (skillId) => {
  const lang = skillLang(skillId);
  const out = [];
  for (let t = 1; t <= 5; t++)
    for (let n = 1; n <= 10; n++) {
      const p = t * n;
      out.push(base(skillId, "table", {
        id: `${skillId}-${t}-${n}`, t, n, product: p, symbol: `${fmt(lang, t)} × ${fmt(lang, n)}`, sub: `= ${fmt(lang, p)}`,
        heading: lang === "bn" ? `${numWord(lang, t)} ${numWord(lang, n)}-এ ${numWord(lang, p)}` : `${enWords(t)} times ${enWords(n).toLowerCase()} is ${enWords(p).toLowerCase()}`,
        speech: lang === "bn" ? `${numWord(lang, t)} ${numWord(lang, n)}-এ ${numWord(lang, p)}।` : `${enWords(t)} times ${enWords(n).toLowerCase()} equals ${enWords(p).toLowerCase()}.`,
        topic: lang === "bn" ? `নামতা ${fmt(lang, t)} × ${fmt(lang, n)}` : `Table ${t} × ${n}`, level: t <= 2 ? 1 : t === 3 ? 2 : 3,
      }));
    }
  return out;
};
export const EN_TABLE_ITEMS = tableItems("en-tables");
export const BN_TABLE_ITEMS = tableItems("bn-tables");

// Basic maths: + − × ÷
const CALC = {
  add: { sym: "+", pairs: [[1, 1], [2, 1], [2, 2], [3, 2], [4, 3], [5, 4]], res: (a, b) => a + b },
  sub: { sym: "−", pairs: [[3, 1], [4, 2], [5, 2], [6, 3], [8, 4], [9, 5]], res: (a, b) => a - b },
  mul: { sym: "×", pairs: [[2, 2], [2, 3], [3, 3], [2, 4], [3, 4], [2, 5]], res: (a, b) => a * b },
  div: { sym: "÷", pairs: [[4, 2], [6, 3], [8, 2], [9, 3], [10, 5], [12, 4]], res: (a, b) => a / b },
};
const OP_WORDS = {
  en: { add: ["plus", "equals"], sub: ["minus", "equals"], mul: ["times", "equals"], div: ["divided by", "equals"] },
  bn: { add: ["যোগ", "সমান"], sub: ["বিয়োগ", "সমান"], mul: ["গুণ", "সমান"], div: ["ভাগ", "সমান"] },
};
export const OP_TITLES = { en: { add: "Addition", sub: "Subtraction", mul: "Multiplication", div: "Division" }, bn: { add: "যোগ", sub: "বিয়োগ", mul: "গুণ", div: "ভাগ" } };
const calcItems = (skillId, ops) => {
  const lang = skillLang(skillId);
  return ops.flatMap((op) =>
    CALC[op].pairs.map(([a, b], i) => {
      const r = CALC[op].res(a, b);
      const [w, eq] = OP_WORDS[lang][op];
      const word = (x) => (lang === "bn" ? numWord(lang, x) : enWords(x).toLowerCase());
      const heading = `${word(a)} ${w} ${word(b)} ${eq} ${word(r)}`;
      return base(skillId, "calc", {
        id: `${skillId}-${op}-${i + 1}`, op, a, b, res: r, symbol: `${fmt(lang, a)} ${CALC[op].sym} ${fmt(lang, b)}`, sub: `= ${fmt(lang, r)}`,
        heading: heading.charAt(0).toUpperCase() + heading.slice(1), speech: `${heading}.`,
        topic: lang === "bn" ? `${OP_TITLES.bn[op]} ${fmt(lang, a)} ${CALC[op].sym} ${fmt(lang, b)}` : `${OP_TITLES.en[op]} ${a} ${CALC[op].sym} ${b}`, level: i < 2 ? 1 : i < 4 ? 2 : 3,
      });
    }),
  );
};
export const EN_MATH_ITEMS = calcItems("en-math", ["add", "sub"]);
export const BN_MATH_ITEMS = calcItems("bn-math", ["add", "sub", "mul", "div"]);

// Animals  [en, bn, picture, enSound, bnSound, enFact]
const ANIMAL_DATA = [
  ["Cat","বিড়াল","🐱","Meow","মিউ মিউ","A cat purrs when it is happy."],
  ["Dog","কুকুর","🐶","Woof","ঘেউ ঘেউ","A dog wags its tail when it is happy."],
  ["Cow","গরু","🐮","Moo","হাম্বা","A cow gives us milk."],
  ["Duck","হাঁস","🦆","Quack","প্যাক প্যাক","A duck loves to swim in the pond."],
  ["Horse","ঘোড়া","🐴","Neigh","চিহিহি","A horse can run very fast."],
  ["Sheep","ভেড়া","🐑","Baa","ভ্যা ভ্যা","A sheep has soft, fluffy wool."],
  ["Pig","শূকর","🐷","Oink","ঘোঁৎ ঘোঁৎ","A pig likes to roll in the mud."],
  ["Chicken","মুরগি","🐔","Cluck","কক কক","A chicken lays eggs."],
  ["Lion","সিংহ","🦁","Roar","গর্জন","A lion is called the king of the jungle."],
  ["Elephant","হাতি","🐘","Trumpet","ফোঁস","An elephant has a long trunk."],
  ["Monkey","বানর","🐵","Ooh ooh","কিচিরমিচির","A monkey climbs trees and eats bananas."],
  ["Tiger","বাঘ","🐯","Grrr","হালুম","A tiger has beautiful stripes."],
  ["Giraffe","জিরাফ","🦒","Hum","গুনগুন","A giraffe has a very long neck."],
  ["Zebra","জেব্রা","🦓","Bray","হি হি","A zebra has black and white stripes."],
  ["Bear","ভাল্লুক","🐻","Growl","গরর","A bear loves to eat honey."],
  ["Rabbit","খরগোশ","🐰","Squeak","কিচ কিচ","A rabbit hops on strong back legs."],
  ["Frog","ব্যাঙ","🐸","Ribbit","ঘ্যাঙর ঘ্যাঙ","A frog jumps and lives near water."],
  ["Fish","মাছ","🐟","Blub","বুদবুদ","A fish swims with fins and gills."],
  ["Owl","পেঁচা","🦉","Hoot","হুম হুম","An owl is awake at night."],
  ["Butterfly","প্রজাপতি","🦋","Flap","ঝিরঝির","A butterfly has colorful wings."],
];
const animalItems = (skillId) => {
  const lang = skillLang(skillId);
  return ANIMAL_DATA.map(([en, bn, picture, enSound, bnSound, fact], i) => {
    const word = lang === "bn" ? bn : en;
    const sound = lang === "bn" ? bnSound : enSound;
    return base(skillId, "animal", {
      id: `${skillId}-${i + 1}`, word, sound, picture, heading: word,
      chip: lang === "bn" ? `${word} বলে “${sound}”` : `${word} says “${sound}”`,
      speech: lang === "bn" ? `এটি ${word}। ${word} বলে ${sound}। বলো, ${word}।` : `This is a ${en.toLowerCase()}. ${fact} A ${en.toLowerCase()} says ${sound}. Can you say ${en}?`,
      topic: lang === "bn" ? `পশু-পাখি ${word}` : `Animal ${word}`, level: i < 7 ? 1 : i < 14 ? 2 : 3,
    });
  });
};
export const EN_ANIMAL_ITEMS = animalItems("en-animals");
export const BN_ANIMAL_ITEMS = animalItems("bn-animals");

// Colors & shapes
const COLOR_DATA = [["Red","লাল","#e75154"],["Blue","নীল","#427ee4"],["Yellow","হলুদ","#f6cf45"],["Green","সবুজ","#42a76a"],["Orange","কমলা","#f29637"],["Purple","বেগুনি","#9a68ce"]];
const SHAPE_DATA = [
  ["Circle","বৃত্ত","It is round, with no corners.","এটি গোল, এর কোনো কোণ নেই।"],
  ["Square","বর্গ","It has four equal sides.","এর চারটি সমান বাহু আছে।"],
  ["Triangle","ত্রিভুজ","It has three sides.","এর তিনটি বাহু আছে।"],
  ["Rectangle","আয়তক্ষেত্র","It has four sides. Opposite sides are equal.","এর চারটি বাহু আছে, বিপরীত বাহু সমান।"],
  ["Star","তারা","This star has five points.","এই তারার পাঁচটি কোণ আছে।"],
];
const colorShapeItems = (skillId) => {
  const lang = skillLang(skillId);
  const colors = COLOR_DATA.map(([en, bn, hex]) => {
    const word = lang === "bn" ? bn : en;
    return base(skillId, "color", { id: `${skillId}-color-${en.toLowerCase()}`, word, hex, heading: word, speech: lang === "bn" ? `এই রঙের নাম ${word}। চারপাশে ${word} রঙের কিছু খুঁজে বের করো।` : `This color is ${en}. Can you find something ${en.toLowerCase()} around you?`, topic: lang === "bn" ? `রং ${word}` : `Color ${word}`, level: 1 });
  });
  const shapes = SHAPE_DATA.map(([en, bn, enHint, bnHint]) => {
    const word = lang === "bn" ? bn : en;
    return base(skillId, "shape", { id: `${skillId}-shape-${en.toLowerCase()}`, word, shapeName: en, heading: word, speech: lang === "bn" ? `এটি ${word}। ${bnHint}` : `This is a ${en.toLowerCase()}. ${enHint}`, topic: lang === "bn" ? `আকৃতি ${word}` : `Shape ${word}`, level: 2 });
  });
  return { colors, shapes };
};
const EN_CS = colorShapeItems("en-colors-shapes");
const BN_CS = colorShapeItems("bn-colors-shapes");
export const EN_COLOR_ITEMS = EN_CS.colors;
export const EN_SHAPE_ITEMS = EN_CS.shapes;
export const BN_COLOR_ITEMS = BN_CS.colors;
export const BN_SHAPE_ITEMS = BN_CS.shapes;

// ---------------------------------------------------------------- lessons
function chunk(items, size, skillId, titleOf) {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, i) => {
    const cards = items.slice(i * size, (i + 1) * size);
    return { id: `${skillId}-${i + 1}`, skillId, title: titleOf(cards, i), items: cards };
  });
}
function byGroup(items, skillId, keyOf, titleOf) {
  const keys = [...new Set(items.map(keyOf))];
  return keys.map((k, i) => ({ id: `${skillId}-${i + 1}`, skillId, title: titleOf(k), items: items.filter((x) => keyOf(x) === k) }));
}
const range2 = (cards) => `${cards[0].symbol} – ${cards.at(-1).symbol}`;
export const LESSONS = [
  ...chunk(EN_CAPITAL_ITEMS, 6, "en-capital", range2),
  ...chunk(EN_SMALL_ITEMS, 6, "en-small", range2),
  ...chunk(EN_NUMBER_ITEMS, 10, "en-numbers", (c) => `${c[0].n} to ${c.at(-1).n}`),
  ...byGroup(EN_TABLE_ITEMS, "en-tables", (x) => x.t, (t) => `Table of ${t}`),
  ...byGroup(EN_MATH_ITEMS, "en-math", (x) => x.op, (op) => OP_TITLES.en[op]),
  ...chunk(EN_ANIMAL_ITEMS, 5, "en-animals", (c) => c.map((x) => x.word).join(", ")),
  { id: "en-colors-shapes-1", skillId: "en-colors-shapes", title: "Colors", items: EN_COLOR_ITEMS },
  { id: "en-colors-shapes-2", skillId: "en-colors-shapes", title: "Shapes", items: EN_SHAPE_ITEMS },
  ...chunk(BN_VOWEL_ITEMS, 4, "bn-vowels", range2),
  ...chunk(BN_CONSONANT_ITEMS, 8, "bn-consonants", range2),
  ...chunk(BN_NUMBER_ITEMS, 10, "bn-numbers", (c) => `${bnNum(c[0].n)} থেকে ${bnNum(c.at(-1).n)}`),
  ...byGroup(BN_TABLE_ITEMS, "bn-tables", (x) => x.t, (t) => `${bnNum(t)} এর নামতা`),
  ...byGroup(BN_MATH_ITEMS, "bn-math", (x) => x.op, (op) => OP_TITLES.bn[op]),
  ...chunk(BN_ANIMAL_ITEMS, 5, "bn-animals", (c) => c.map((x) => x.word).join(", ")),
  { id: "bn-colors-shapes-1", skillId: "bn-colors-shapes", title: "রং", items: BN_COLOR_ITEMS },
  { id: "bn-colors-shapes-2", skillId: "bn-colors-shapes", title: "আকৃতি", items: BN_SHAPE_ITEMS },
];
export const findLesson = (id) => LESSONS.find((l) => l.id === id);
export const catalogFor = (skillId) => LESSONS.filter((l) => l.skillId === skillId);
export const ALL_ITEMS = LESSONS.flatMap((l) => l.items);

// ---------------------------------------------------------------- question bank
const idsOf = (n) => Array.from({ length: n }, (_, i) => i + 1);
const near = (n, step, max, min = 1) => [n - step, n + step, n - 1, n + 1, n + 2, n - 2, n + 10, n - 10].filter((x, i, a) => x >= min && x <= max && x !== n && a.indexOf(x) === i);
function mk(item, suffix, game, prompt, answer, pool, extra = {}) {
  return { id: `q-${suffix ? `${suffix}-` : ""}${item.id}`, skillId: item.skillId, lang: item.lang, item, topic: item.topic, level: item.level, game, prompt, answer, pool, ...extra };
}
function questionsFor(item) {
  const L = item.lang;
  const bn = L === "bn";
  const f = (n) => fmt(L, n);
  switch (item.kind) {
    case "letter": {
      const upper = item.skillId === "en-capital";
      const own = (x) => x.letter;
      const pool = (upper ? EN_CAPITAL_ITEMS : EN_SMALL_ITEMS).map(own);
      const otherPool = (upper ? EN_SMALL_ITEMS : EN_CAPITAL_ITEMS).map(own);
      return [
        mk(item, "", "Picture matching", `Which ${upper ? "capital" : "small"} letter does ${item.word.toLowerCase()} start with?`, item.letter, pool, { type: "letter-picture" }),
        mk(item, "case", upper ? "Match the letters" : "Match the letters", `Which ${upper ? "capital" : "small"} letter matches ${item.other}?`, item.letter, pool, { type: "letter-case", showSymbol: item.other, _unused: otherPool.length }),
      ];
    }
    case "bletter": {
      const pool = (item.skillId === "bn-vowels" ? BN_VOWEL_ITEMS : BN_CONSONANT_ITEMS).map((x) => x.letter);
      const out = [mk(item, "find", "বর্ণ চিনি", "এই বর্ণটি কোনটি?", item.letter, pool, { type: "bn-find", showSymbol: item.letter })];
      if (item.initial) out.unshift(mk(item, "", "ছবি মেলাও", `${item.word} কোন বর্ণ দিয়ে শুরু হয়?`, item.letter, pool, { type: "bn-letter" }));
      return out;
    }
    case "num": {
      const max = 100;
      const digits = idsOf(max).map(f);
      const words = idsOf(max).map((n) => numWord(L, n));
      return [
        mk(item, "", bn ? "গুনে দেখো" : "Counting", item.n <= 20 ? (bn ? "কতগুলো আপেল গুনতে পারো?" : "How many apples can you count?") : bn ? "কতগুলো ব্লক আছে? (লম্বা ব্লক = দশ)" : "How many blocks are there? (a tall block is ten)", f(item.n), digits, { type: "count", distractors: near(item.n, 3, max).map(f) }),
        mk(item, "word", bn ? "সংখ্যার নাম" : "Number names", bn ? "এই সংখ্যাটির নাম কী?" : `What is the name of this number?`, numWord(L, item.n), words, { type: "number-word", showSymbol: f(item.n), distractors: near(item.n, 1, max).map((n) => numWord(L, n)) }),
      ];
    }
    case "table": {
      const pool = idsOf(50).map(f);
      return [mk(item, "", bn ? "নামতা" : "Tables", bn ? `${f(item.t)} × ${f(item.n)} = কত?` : `What is ${item.t} × ${item.n}?`, f(item.product), pool, { type: "table", distractors: [item.product - item.t, item.product + item.t, item.product - 1, item.product + 1, item.product + 2].filter((x) => x >= 1 && x !== item.product).map(f) })];
    }
    case "calc": {
      const pool = Array.from({ length: 61 }, (_, i) => f(i));
      const sym = CALC[item.op].sym;
      return [mk(item, "", bn ? "সহজ অঙ্ক" : "Easy maths", bn ? `${f(item.a)} ${sym} ${f(item.b)} = কত?` : `What is ${item.a} ${sym} ${item.b}?`, f(item.res), pool, { type: "calc", distractors: [item.res - 1, item.res + 1, item.res + 2, item.res - 2, item.res + 3].filter((x) => x >= 0 && x !== item.res).map(f) })];
    }
    case "animal": {
      const names = ANIMAL_DATA.map((a) => (bn ? a[1] : a[0]));
      const emoji = Object.fromEntries(ANIMAL_DATA.map((a) => [bn ? a[1] : a[0], { type: "emoji", value: a[2] }]));
      return [
        mk(item, "", bn ? "পশু-পাখির নাম" : "Animal names", bn ? "এই প্রাণীটির নাম কী?" : "What is the name of this animal?", item.word, names, { type: "animal-name" }),
        mk(item, "sound", bn ? "কার ডাক?" : "Animal sounds", bn ? `কে ডাকে “${item.sound}”?` : `Which animal says “${item.sound}”?`, item.word, names, { type: "animal-sound", hidePicture: true, optionVisual: emoji }),
      ];
    }
    case "color": {
      const names = COLOR_DATA.map((c) => (bn ? c[1] : c[0]));
      const vis = Object.fromEntries(COLOR_DATA.map((c) => [bn ? c[1] : c[0], { type: "swatch", hex: c[2] }]));
      return [mk(item, "", bn ? "রং চিনি" : "Colors", bn ? "এই বেলুনের রং কী?" : "What color is this balloon?", item.word, names, { type: "color", optionVisual: vis })];
    }
    case "shape": {
      const names = SHAPE_DATA.map((s) => (bn ? s[1] : s[0]));
      const vis = Object.fromEntries(SHAPE_DATA.map((s) => [bn ? s[1] : s[0], { type: "shape", name: s[0] }]));
      return [mk(item, "", bn ? "আকৃতি চিনি" : "Shapes", bn ? "কোন আকৃতিটি দেখছ?" : "Which shape can you see?", item.word, names, { type: "shape", optionVisual: vis })];
    }
    default:
      return [];
  }
}
export const QUESTION_BANK = ALL_ITEMS.flatMap(questionsFor).map(({ _unused, ...q }) => q);

export function shuffle(list, random = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export function makePractice(skillId, level = 1, random = Math.random) {
  if (!SKILL_IDS.includes(skillId) || ![1, 2, 3].includes(level)) throw Error("Invalid practice selection.");
  let pool = QUESTION_BANK.filter((q) => q.skillId === skillId && q.level === level);
  if (pool.length < 6) pool = QUESTION_BANK.filter((q) => q.skillId === skillId);
  return shuffle(pool, random)
    .slice(0, 8)
    .map((q) => {
      const wrong = [...new Set((q.distractors?.length >= 2 ? q.distractors : q.pool).filter((x) => x !== q.answer))];
      if (wrong.length < 2) wrong.push(...q.pool.filter((x) => x !== q.answer && !wrong.includes(x)).slice(0, 2 - wrong.length));
      return { ...q, options: shuffle([q.answer, ...shuffle(wrong, random).slice(0, 2)], random) };
    });
}
export function evaluateAnswer(questionId, choice) {
  const q = QUESTION_BANK.find((q) => q.id === questionId);
  if (!q) throw Error("Unknown question.");
  if (!q.pool.includes(choice)) throw Error("Invalid answer.");
  return { questionId: q.id, skillId: q.skillId, topic: q.topic, game: q.game, choice, expected: q.answer, correct: choice === q.answer };
}
export function finishPractice(questions, answers) {
  if (!questions.length || questions.length !== answers.length || new Set(questions.map((q) => q.id)).size !== questions.length)
    throw Error("Finish every question.");
  const seen = new Set();
  const scored = answers.map((a) => {
    const q = questions.find((q) => q.id === a.questionId);
    if (!q || seen.has(q.id) || !q.options.includes(a.choice)) throw Error("Invalid or repeated response.");
    seen.add(q.id);
    return evaluateAnswer(a.questionId, a.choice);
  });
  return { correct: scored.filter((a) => a.correct).length, total: scored.length };
}
export function topicSummary(attempts) {
  const map = new Map();
  const seen = new Set();
  for (const a of attempts) {
    const key = `${a.sessionId}:${a.questionId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (!a.questionId?.startsWith("q-")) continue;
    const row = map.get(a.questionId) || {
      questionId: a.questionId,
      topic: a.topic,
      skillId: a.skillId,
      answers: 0,
      correct: 0,
      sessions: new Set(),
      milliseconds: 0,
    };
    row.answers++;
    row.correct += a.correct ? 1 : 0;
    row.sessions.add(a.sessionId);
    row.milliseconds += a.responseMs || 0;
    map.set(a.questionId, row);
  }
  return [...map.values()]
    .map((r) => ({
      ...r,
      sessions: r.sessions.size,
      accuracy: Math.round((r.correct / r.answers) * 100),
      sufficient: r.answers >= 3 && r.sessions.size >= 2,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}
export function advanceLesson(
  state,
  lessonId,
  step,
  complete = false,
  now = new Date().toISOString(),
) {
  const lesson = findLesson(lessonId);
  if (
    !lesson ||
    !Number.isInteger(step) ||
    step < 0 ||
    step >= lesson.items.length
  )
    throw Error("Invalid lesson step.");
  const old = state.lessonProgress?.[lessonId];
  const highest = old?.highest ?? 0;
  if (step > highest + 1) throw Error("Read the lesson in order.");
  const nextHighest = Math.max(highest, step);
  if (complete && nextHighest !== lesson.items.length - 1)
    throw Error("Read every card before completing.");
  const wasComplete = !!old?.completedAt;
  const progress = {
    step,
    highest: nextHighest,
    updatedAt: now,
    completedAt: old?.completedAt || (complete ? now : null),
  };
  return {
    ...state,
    lessonProgress: { ...state.lessonProgress, [lessonId]: progress },
    lastLessonId: lessonId,
    completedLessons: {
      ...state.completedLessons,
      [lesson.skillId]: complete
        ? [...new Set([...state.completedLessons[lesson.skillId], lessonId])]
        : state.completedLessons[lesson.skillId],
    },
    lessonEvents:
      complete && !wasComplete
        ? [
            ...(state.lessonEvents || []),
            {
              id: `lesson-${lessonId}-${now}`,
              lessonId,
              skillId: lesson.skillId,
              title: lesson.title,
              date: now,
            },
          ]
        : state.lessonEvents || [],
  };
}
