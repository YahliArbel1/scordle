// 2022 FIFA World Cup, Group C: Argentina 1–2 Saudi Arabia. Saudi Arabia
// ended Argentina's 36-match unbeaten run; Gracenote called it the "most
// surprising" win in World Cup history.
//
// Checked against Wikipedia "2022 FIFA World Cup Group C" (no article of its
// own) and ESPN (gameId 633794): both agree on both starting XIs, shirt
// numbers, the used substitutes and the goals. The AP report on ESPN
// describes the goals and the penalty.
// Uncertain:
// - Unused substitutes (11 Argentina, 9 Saudi Arabia): ESPN only; Wikipedia
//   lists only the players who came on. ESPN gives initials, so their first
//   names are the players' usual names.
// - Al-Buraikan's assist for Al-Shehri: from search results only (ESPN's
//   commentary credits him; Al Jazeera mentions a long ball); those pages
//   couldn't be read, and the pages read (Wikipedia, AP, Sky Sports, Opta
//   Analyst) describe only the finish. The user confirmed it on 365Scores
//   (365scores.com) and decided to credit it.
// - Al-Dawsari's goal: a solo goal (Sky Sports, AP, Analyst): no assist.
// - Saudi name spellings differ between sources (Al-Tombakti / Al-Tambakti,
//   Al-Bulaihi / Al-Bulayhi, Al-Buraikan / Al-Brikan); Wikipedia's are used.
// - Al-Abed off for Al-Amri: 88' (ESPN) or 89' (Wikipedia).

import type { Match } from "../types";

export const lusail2022Group: Match = {
  id: "2022-11-22-wc-group-arg-ksa",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Group stage",
  date: "2022-11-22",
  venue: "Lusail Stadium, Lusail",
  // AP: "one of the biggest World Cup upsets ever"; Wikipedia: "many calling it
  // one of the biggest World Cup upsets of all time". Approved by the user.
  hint: "One of the biggest upsets in World Cup history.",
  // difficulty-rater, approved by the user 2026-12-02 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 3 },
  homeTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "e-martinez", name: "Emiliano Martínez", number: 23 },
      { id: "molina", name: "Nahuel Molina", number: 26 },
      { id: "romero", name: "Cristian Romero", number: 13 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19 },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3 },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7 },
      { id: "paredes", name: "Leandro Paredes", number: 5 },
      { id: "di-maria", name: "Ángel Di María", number: 11 },
      { id: "gomez", name: "Papu Gómez", number: 17 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "lautaro", name: "Lautaro Martínez", number: 22 },
      { id: "l-martinez", name: "Lisandro Martínez", number: 25, sub: true },
      { id: "alvarez", name: "Julián Álvarez", number: 9, sub: true },
      { id: "e-fernandez", name: "Enzo Fernández", number: 24, sub: true },
      { id: "acuna", name: "Marcos Acuña", number: 8, sub: true },
      { id: "almada", name: "Thiago Almada", number: 16, sub: true },
      { id: "armani", name: "Franco Armani", number: 1, sub: true },
      { id: "rulli", name: "Gerónimo Rulli", number: 12, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
      { id: "pezzella", name: "Germán Pezzella", number: 6, sub: true },
      { id: "mac-allister", name: "Alexis Mac Allister", number: 20, sub: true },
      { id: "g-rodriguez", name: "Guido Rodríguez", number: 18, sub: true },
      { id: "dybala", name: "Paulo Dybala", number: 21, sub: true },
      { id: "foyth", name: "Juan Foyth", number: 2, sub: true },
      { id: "montiel", name: "Gonzalo Montiel", number: 4, sub: true },
      { id: "correa", name: "Ángel Correa", number: 15, sub: true },
    ],
  },
  awayTeam: {
    id: "ksa",
    name: "Saudi Arabia",
    colors: { primary: "#006c35", secondary: "#ffffff" },
    players: [
      { id: "al-owais", name: "Mohammed Al-Owais", number: 21 },
      { id: "abdulhamid", name: "Saud Abdulhamid", number: 12 },
      { id: "al-tombakti", name: "Hassan Al-Tombakti", number: 17 },
      { id: "al-bulaihi", name: "Ali Al-Bulaihi", number: 5 },
      { id: "al-shahrani", name: "Yasser Al-Shahrani", number: 13 },
      { id: "al-malki", name: "Abdulellah Al-Malki", number: 8 },
      { id: "al-buraikan", name: "Firas Al-Buraikan", number: 9 },
      { id: "al-faraj", name: "Salman Al-Faraj", number: 7 },
      { id: "kanno", name: "Mohamed Kanno", number: 23 },
      { id: "s-al-dawsari", name: "Salem Al-Dawsari", number: 10 },
      { id: "al-shehri", name: "Saleh Al-Shehri", number: 11 },
      { id: "al-abed", name: "Nawaf Al-Abed", number: 18, sub: true },
      { id: "al-ghannam", name: "Sultan Al-Ghannam", number: 2, sub: true },
      { id: "al-amri", name: "Abdulelah Al-Amri", number: 4, sub: true },
      { id: "asiri", name: "Haitham Asiri", number: 25, sub: true },
      { id: "al-breik", name: "Mohammed Al-Breik", number: 6, sub: true },
      { id: "al-aqidi", name: "Nawaf Al-Aqidi", number: 22, sub: true },
      { id: "al-najei", name: "Sami Al-Najei", number: 16, sub: true },
      { id: "al-yami", name: "Mohammed Al-Yami", number: 1, sub: true },
      { id: "bahebri", name: "Hattan Bahebri", number: 19, sub: true },
      { id: "otayf", name: "Abdullah Otayf", number: 14, sub: true },
      { id: "madu", name: "Abdullah Madu", number: 3, sub: true },
      { id: "al-hassan", name: "Ali Al-Hassan", number: 15, sub: true },
      { id: "al-aboud", name: "Abdulrahman Al-Aboud", number: 20, sub: true },
      { id: "n-al-dawsari", name: "Nasser Al-Dawsari", number: 24, sub: true },
    ],
  },
  finalScore: { home: 1, away: 2 },
  events: [
    // Penalty, for Abdulhamid's foul on Paredes (after a VAR review).
    { type: "goal", team: "home", minute: 10, extra: 0, scorer: "messi", assist: null, ownGoal: false, kind: "penalty" },
    // A low angled shot through Romero's legs into the bottom corner.
    { type: "goal", team: "away", minute: 48, extra: 0, scorer: "al-shehri", assist: "al-buraikan", ownGoal: false },
    // Brought down a high ball inside the area, beat two defenders, and shot past Martínez.
    { type: "goal", team: "away", minute: 53, extra: 0, scorer: "s-al-dawsari", assist: null, ownGoal: false },
  ],
};
