// UEFA Europa League 2016–17, Group K, matchday 1: Inter Milan 0–2
// Hapoel Be'er Sheva, 15 September 2016, San Siro, Milan.
//
// Sources:
// - Inter.it match report (Italian) and Inter.it match centre (English):
//   starting XI, unused bench and substitutes with shirt numbers, goals, how
//   each goal came about, referee (Jakob Kehlet).
// - ESPN line-ups page (gameId 466386): XI and full bench with numbers (same
//   players and numbers as Inter.it), substitutions, goals with minutes,
//   venue, attendance 16,778.
// - ESPN match report: Vítor tapped in from close range (54'), Buzaglo
//   curled in a free kick (69').
// - Sport1 (Maariv) and Walla Sport match reports, in Hebrew: both XIs,
//   substitutions, how each goal came about.
// - English Wikipedia "2016–17 Hapoel Be'er Sheva F.C. season": date, venue,
//   scorers with minutes, attendance, referee; full English names of the
//   Be'er Sheva squad.
// - national-football-teams.com, used only to check Korhut's first name.
//
// Assists:
// - Vítor: Lúcio Maranhão's low ball across to the far post after a short
//   free kick (Inter.it "Maranhao che crossa teso sul secondo palo", Sport1
//   "מסירה מפתיעה ללוסיו... החלוץ הברזילאי המשיך למרכז ומיגל ויטור דחק
//   מקרוב לרשת", Walla "לוסיו העביר כדור רוחב... מיגל ויטור היה לא מכוסה").
// - Buzaglo: direct free kick (Inter.it, ESPN, Sport1, Walla), no assist.
//
// Uncertain:
// - Vítor's minute: 54 (ESPN, Wikipedia, Sport1, Walla) or 53 (Inter.it
//   report and match centre, which also shows 56 in its fixture box). 54 used,
//   as on Transfermarkt (checked by the user).
// - Melikson's sub minute: 66 (Inter.it, Walla) or 67 (ESPN, Sport1); not stored.
// - Full names: Inter.it and ESPN give surnames/initials only. Be'er Sheva
//   names follow English Wikipedia's squad table ("Ben Turjeman", "Vladimir
//   Brown"; Inter.it writes "Turjman", "Broun"); Korhut's first name
//   "Mihály" from national-football-teams. Inter first names are the usual
//   English spellings matching ESPN's initials (e.g. "L. Zonta" = Loris Zonta,
//   per Inter's 2016–17 squad list).

import type { Match } from "../../types";

export const milan2016Hbs: Match = {
  id: "2016-09-15-uel-group-int-hbs",
  pool: "daily",
  competitionId: "uel",
  competition: "UEFA Europa League — Group K",
  date: "2016-09-15",
  venue: "San Siro, Milan",
  // Hint: Sport1: Barak Bakhar's speech at San Siro. Approved by the user.
  hint: "Barak Bakhar's Be'er Sheva at San Siro.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "int",
    name: "Inter Milan",
    colors: { primary: "#0068a8", secondary: "#000000" },
    players: [
      { id: "handanovic", name: "Samir Handanović", number: 1 },
      { id: "dambrosio", name: "Danilo D'Ambrosio", number: 33 },
      { id: "ranocchia", name: "Andrea Ranocchia", number: 13 },
      { id: "murillo", name: "Jeison Murillo", number: 24 },
      { id: "nagatomo", name: "Yuto Nagatomo", number: 55 },
      { id: "melo", name: "Felipe Melo", number: 5 },
      { id: "medel", name: "Gary Medel", number: 17 },
      { id: "brozovic", name: "Marcelo Brozović", number: 77 },
      { id: "biabiany", name: "Jonathan Biabiany", number: 11 },
      { id: "palacio", name: "Rodrigo Palacio", number: 8 },
      { id: "eder", name: "Éder", number: 23 },
      { id: "icardi", name: "Mauro Icardi", number: 9, sub: true },
      { id: "banega", name: "Éver Banega", number: 19, sub: true },
      { id: "santon", name: "Davide Santon", number: 21, sub: true },
      { id: "miranda", name: "Miranda", number: 25, sub: true },
      { id: "carrizo", name: "Juan Pablo Carrizo", number: 30, sub: true },
      { id: "candreva", name: "Antonio Candreva", number: 87, sub: true },
      { id: "zonta", name: "Loris Zonta", number: 91, sub: true },
    ],
  },
  awayTeam: {
    id: "hbs",
    name: "Hapoel Be'er Sheva",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "goresh", name: "David Goresh", number: 1 },
      { id: "bitton", name: "Ben Bitton", number: 2 },
      { id: "vitor", name: "Miguel Vítor", number: 4 },
      { id: "tzedek", name: "Shir Tzedek", number: 5 },
      { id: "hoban", name: "Ovidiu Hoban", number: 12 },
      { id: "korhut", name: "Mihály Korhut", number: 69 },
      { id: "taha", name: "Loai Taha", number: 20 },
      { id: "ogu", name: "John Ogu", number: 30 },
      { id: "buzaglo", name: "Maor Buzaglo", number: 11 },
      { id: "nwakaeme", name: "Anthony Nwakaeme", number: 9 },
      { id: "lucio", name: "Lúcio Maranhão", number: 22 },
      { id: "turjeman", name: "Ben Turjeman", number: 3, sub: true },
      { id: "radi", name: "Maharan Radi", number: 7, sub: true },
      { id: "sahar", name: "Ben Sahar", number: 14, sub: true },
      { id: "brown", name: "Vladimir Brown", number: 15, sub: true },
      { id: "ohayon", name: "Matan Ohayon", number: 17, sub: true },
      { id: "melikson", name: "Maor Melikson", number: 24, sub: true },
      { id: "haimov", name: "Guy Haimov", number: 55, sub: true },
    ],
  },
  finalScore: { home: 0, away: 2 },
  events: [
    // Short free kick to Lúcio, his low ball across, Vítor unmarked at the far post.
    { type: "goal", team: "away", minute: 54, extra: 0, scorer: "vitor", assist: "lucio", ownGoal: false },
    // Buzaglo curled a direct free kick under the bar.
    { type: "goal", team: "away", minute: 69, extra: 0, scorer: "buzaglo", assist: null, ownGoal: false, kind: "free-kick" },
  ],
};
