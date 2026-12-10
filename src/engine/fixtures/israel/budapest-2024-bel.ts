// 2024–25 UEFA Nations League, League A Group 2: Israel 1–0 Belgium,
// 17 November 2024, Bozsik Aréna, Budapest (Israel's home match, played in
// Hungary).
//
// Sources:
// - English Wikipedia "2024–25 UEFA Nations League A" (date, venue, score,
//   scorer and minute, referee Sebastian Gishamer, attendance 675).
// - ESPN line-ups page (gameId 699018): starting XI and full bench with
//   numbers, substitutions, goal with minute.
// - t-online.de live ticker, in German: starting XI with numbers, the unused
//   substitutes by name, substitutions, the goal with Saba as "Vorlage".
// - Sport1 (Maariv) live report, in Hebrew: starting XI with numbers, the
//   substitutes who came on with numbers, the goal: "ירדן שועה קיבל כדור
//   ברחבה מדיא סבע ובקור רוח אופייני ירה לרשת".
// - Walla Sport and Ynet, in Hebrew: Shua's debut, came on at 74, goal at 86.
// - Jerusalem Post report: a Belgian pass in the box went to Dia Saba, Shua
//   scored.
//
// Assist:
// - Shua's goal: Dia Saba (t-online "Vorlage", Sport1, JPost). Ynet says the
//   press led by Saba won the ball, without naming a passer.
//
// Uncertain:
// - Shirt numbers of the unused substitutes, and of Belgium's Sambi Lokonga,
//   Bassette and Sardella: ESPN only (t-online names them without numbers).
// - Goal minute: 86 (Wikipedia, ESPN, t-online, Walla, Ynet); JPost writes
//   85, Sport1's timeline 84. 86 used, as on Transfermarkt, which also
//   credits Saba (checked by the user).
// - Name spellings: ESPN writes "Dolev Hazizia", "Ethane Azoulay", "Nikita
//   Stoioanov"; the usual spellings Haziza, Ethan Azoulay and Stoinov
//   (t-online "Stoinov") are used. "Roi Mishpati" follows
//   Wikipedia and his club (ESPN "Roei Mashpati"). "Dan Biton", "Ilay
//   Feingold", "Anan Khalaili", "Yoav Gerafi", "Dor Turgeman" follow ESPN.
//   "Loïs Openda" with its accent (ESPN "Lois Openda").

import type { Match } from "../../types";

export const budapest2024Bel: Match = {
  id: "2024-11-17-unl-group-isr-bel",
  pool: "daily",
  competitionId: "unl",
  competition: "UEFA Nations League — League A, Group 2",
  date: "2024-11-17",
  venue: "Bozsik Aréna, Budapest",
  // Hint: Walla: "בכורה החלומית"; Walla and Ynet: his debut, coming on at 74. Approved by the user.
  hint: "Yarden Shua's dream debut for Israel, off the bench.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "daniel-peretz", name: "Daniel Peretz", number: 1 },
      { id: "dasa", name: "Eli Dasa", number: 2 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "shlomo", name: "Raz Shlomo", number: 4 },
      { id: "nachmias", name: "Idan Nachmias", number: 5 },
      { id: "dor-peretz", name: "Dor Peretz", number: 8 },
      { id: "solomon", name: "Manor Solomon", number: 10 },
      { id: "gloukh", name: "Oscar Gloukh", number: 15 },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16 },
      { id: "david", name: "Dean David", number: 21 },
      { id: "jaber", name: "Mahmoud Jaber", number: 22 },
      { id: "gandelman", name: "Omri Gandelman", number: 6, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "saba", name: "Dia Saba", number: 9, sub: true },
      { id: "haziza", name: "Dolev Haziza", number: 11, sub: true },
      { id: "feingold", name: "Ilay Feingold", number: 12, sub: true },
      { id: "khalaili", name: "Anan Khalaili", number: 13, sub: true },
      { id: "stoinov", name: "Nikita Stoinov", number: 14, sub: true },
      { id: "biton", name: "Dan Biton", number: 17, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 18, sub: true },
      { id: "turgeman", name: "Dor Turgeman", number: 19, sub: true },
      { id: "azoulay", name: "Ethan Azoulay", number: 20, sub: true },
      { id: "gerafi", name: "Yoav Gerafi", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "bel",
    name: "Belgium",
    colors: { primary: "#e30613", secondary: "#fdda24" },
    players: [
      { id: "casteels", name: "Koen Casteels", number: 1 },
      { id: "al-dakhil", name: "Ameen Al Dakhil", number: 20 },
      { id: "faes", name: "Wout Faes", number: 4 },
      { id: "debast", name: "Zeno Debast", number: 2 },
      { id: "castagne", name: "Timothy Castagne", number: 21 },
      { id: "mangala", name: "Orel Mangala", number: 18 },
      { id: "vermeeren", name: "Arthur Vermeeren", number: 7 },
      { id: "lukebakio", name: "Dodi Lukébakio", number: 14 },
      { id: "engels", name: "Arne Engels", number: 8 },
      { id: "trossard", name: "Leandro Trossard", number: 11 },
      { id: "openda", name: "Loïs Openda", number: 9 },
      { id: "vandevoordt", name: "Maarten Vandevoordt", number: 12, sub: true },
      { id: "sels", name: "Matz Sels", number: 13, sub: true },
      { id: "sambi-lokonga", name: "Albert Sambi Lokonga", number: 6, sub: true },
      { id: "mbangula", name: "Samuel Mbangula", number: 15, sub: true },
      { id: "sardella", name: "Killian Sardella", number: 17, sub: true },
      { id: "bakayoko", name: "Johan Bakayoko", number: 19, sub: true },
      { id: "bassette", name: "Norman Bassette", number: 22, sub: true },
      { id: "smets", name: "Matte Smets", number: 23, sub: true },
    ],
  },
  finalScore: { home: 1, away: 0 },
  events: [
    // A Belgian pass in the box went to Saba, who set up Shua (t-online,
    // Sport1, JPost).
    { type: "goal", team: "home", minute: 86, extra: 0, scorer: "shua", assist: "saba", ownGoal: false },
  ],
};
