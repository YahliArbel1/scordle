// Israeli Premier League 2025/26, Round 20 (Tel Aviv derby):
// Maccabi Tel Aviv 1–2 Hapoel Tel Aviv, Bloomfield Stadium, 26 January 2026.
// Hapoel turned it around with two goals in stoppage time; Chico's winner was
// given only after a VAR check overturned the linesman's flag. Sources call it
// Hapoel's first derby win in 12 years (4,293 days, last on 26 April 2014).
//
// Sources:
// - Sport1 (Maariv) live report "הדרבי הכי מטורף: הפועל תל אביב הפכה עם צמד
//   בתוספת הזמן": both XIs and used subs with shirt numbers, goals, minutes,
//   set-ups, substitution minutes.
// - Walla Sport match report (sports.walla.co.il/item/3811685): XIs, used
//   subs, goals, minutes, set-ups.
// - Maccabi Tel Aviv club site, "Maccabi suffer 2-1 derby defeat": Maccabi's
//   XI and full bench (names, no numbers), goals.
// - Hapoel Tel Aviv club site, "Tel Aviv Is Red": Hapoel XI, subs with
//   minutes, English spellings, goals and set-ups; "Hapoel vs Maccabi: all
//   the details ahead of the derby": date, Maccabi at home, Round 20.
// - MyKhel line-up page: XIs and benches with shirt numbers, English names.
// - Also checked: Sportsmole (score, minutes), ynetnews, Jerusalem Post,
//   sportsrabbi.com (goals, set-ups, "12 years").
//
// Uncertain:
// - Altman's minute: 90+1 / "91st" (Hapoel club, ynetnews, Jerusalem Post,
//   sportsrabbi, Transfermarkt checked by the user) vs 90+2 (Sport1, Walla,
//   Sportsmole). 90+1 used, per the user.
// - Chico's minute: 90+4 in most sources; Sportsmole 90+6, a Walla column
//   "the 96th minute". Using 90+4.
// - Chico's goal: no source credits an assist. Sport1/Walla/JPost: after a
//   free kick and a scramble, Kraev's shot was cleared off the line by Ben
//   Hemo and Chico put in the rebound. Assist left null.
// - Unused subs: Hapoel's four (Kancepolsky, Rotman, Pinhas, Nassar) and all
//   unused subs' shirt numbers come from MyKhel and Transfermarkt (checked by
//   the user, 10 Dec 2026). MyKhel also lists three more
//   names per team (Maccabi: Joao Pedro, Braian, Jose Carlos; Hapoel: Joao
//   Victor, Luiz Fernando, Leonardo) that the Maccabi club's bench list does
//   not include, so they are left out. Transfermarkt doesn't list Hapoel's
//   three either (checked by the user, 10 Dec 2026).
// - English spellings chosen where sources differ: Ben Hemo (club; MyKhel
//   "Ben Hamo"), Jehezkel (club; MyKhel "Yehezkel"), Saied Abu Farchi (club;
//   MyKhel "Sayed Abu Farkhi"), Roi Mishpati (club; MyKhel "Roy Mashpati"),
//   Doron Leidner (MyKhel; Hapoel club "Leinder"), Daniel Dapaah (MyKhel;
//   Hapoel club "Dappa"), Roei Alkukin (Hapoel club; MyKhel "Roe Alkokin"),
//   Xande Silva (Hapoel club; others "Xander"), Loizos Loizou (MyKhel).
// - Team colors: not taken from a source (usual club colors).

import type { Match } from "../../types";

export const telAviv2026: Match = {
  id: "2026-01-26-ligat-haal-r20-mta-hta",
  pool: "daily",
  competitionId: "ligat-haal",
  competition: "Israeli Premier League — Round 20",
  date: "2026-01-26",
  venue: "Bloomfield Stadium, Tel Aviv",
  // The fans' nickname (the user); Hapoel's first league derby win since April
  // 2014 (Sport1, Walla, ynetnews, Jerusalem Post, Maccabi club site). Approved by the user.
  hint: "'Derby Chico': Hapoel's first derby win since 2014.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "mta",
    name: "Maccabi Tel Aviv",
    colors: { primary: "#ffd400", secondary: "#003399" },
    players: [
      { id: "melika", name: "Ofek Melika", number: 22 },
      { id: "heitor", name: "Heitor", number: 4 },
      { id: "shlomo", name: "Raz Shlomo", number: 13 },
      { id: "camara", name: "Mohamed Ali Camara", number: 5 },
      { id: "revivo", name: "Roy Revivo", number: 3 },
      { id: "noy", name: "Itamar Noy", number: 30 },
      { id: "peretz", name: "Dor Peretz", number: 42 },
      { id: "sissokho", name: "Issouf Sissokho", number: 28 },
      { id: "jehezkel", name: "Sagiv Jehezkel", number: 11 },
      { id: "abu-farchi", name: "Saied Abu Farchi", number: 34 },
      { id: "varela", name: "Helio Varela", number: 29 },
      { id: "ben-hemo", name: "Itay Ben Hemo", number: 41, sub: true },
      { id: "ben-harush", name: "Noam Ben Harush", number: 21, sub: true },
      { id: "shahar", name: "Ido Shahar", number: 36, sub: true },
      { id: "andrade", name: "Kervin Andrade", number: 10, sub: true },
      { id: "malede", name: "Yonas Malede", number: 15, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
      { id: "madmon", name: "Elad Madmon", number: 19, sub: true },
      { id: "lederman", name: "Ben Lederman", number: 23, sub: true },
      { id: "davida", name: "Osher Davida", number: 77, sub: true },
    ],
  },
  awayTeam: {
    id: "hta",
    name: "Hapoel Tel Aviv",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "tzur", name: "Assaf Tzur", number: 22 },
      { id: "coco", name: "Marcus Coco", number: 97 },
      { id: "archel", name: "Tal Archel", number: 18 },
      { id: "chico", name: "Chico", number: 4 },
      { id: "morgan", name: "Ziv Morgan", number: 3 },
      { id: "kraev", name: "Andrian Kraev", number: 6 },
      { id: "loizou", name: "Loizos Loizou", number: 75 },
      { id: "falcao", name: "Lucas Falcão", number: 98 },
      { id: "korine", name: "Roy Korine", number: 7 },
      { id: "mahamid", name: "Anas Mahamid", number: 19 },
      { id: "lemkin", name: "Amit Lemkin", number: 23 },
      { id: "leidner", name: "Doron Leidner", number: 16, sub: true },
      { id: "alkukin", name: "Roei Alkukin", number: 15, sub: true },
      { id: "dapaah", name: "Daniel Dapaah", number: 44, sub: true },
      { id: "altman", name: "Omri Altman", number: 51, sub: true },
      { id: "silva", name: "Xande Silva", number: 10, sub: true },
      { id: "kancepolsky", name: "El Yam Kancepolsky", number: 14, sub: true },
      { id: "rotman", name: "Liran Rotman", number: 26, sub: true },
      { id: "pinhas", name: "Sagi Pinhas", number: 55, sub: true },
      { id: "nassar", name: "Yazen Nassar", number: 72, sub: true },
    ],
  },
  finalScore: { home: 1, away: 2 },
  events: [
    // Varela's ball from the left; Peretz's shot (Sport1: deflected by Chico).
    { type: "goal", team: "home", minute: 32, extra: 0, scorer: "peretz", assist: "varela", ownGoal: false },
    // Header from Silva's cross from the right.
    { type: "goal", team: "away", minute: 90, extra: 1, scorer: "altman", assist: "silva", ownGoal: false },
    // Rebound after a free kick; given after a VAR check.
    { type: "goal", team: "away", minute: 90, extra: 4, scorer: "chico", assist: null, ownGoal: false },
  ],
};
