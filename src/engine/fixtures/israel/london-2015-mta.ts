// 2015–16 UEFA Champions League, Group G: Chelsea 4–0 Maccabi Tel Aviv,
// 16 September 2015, Stamford Bridge, London.
//
// Sources:
// - ESPN line-ups page and match report (gameId 434262): starting XI and full
//   bench with numbers, goals with minutes, venue.
// - TNT Sports live-lineup page (mtc784253): the same XI, bench, numbers and
//   goal minutes as ESPN.
// - Sports Mole team news (XI and bench, no numbers) and live commentary.
// - UEFA.com match report: how each goal came about.
// - English Wikipedia "2015–16 Maccabi Tel Aviv F.C. season": scorers,
//   minutes, Maccabi players' full names.
// - Walla Sport and Sport1 (Maariv) match reports, in Hebrew, and the Times of
//   Israel: how each goal came about.
//
// Uncertain:
// - Fàbregas's goal: he scored the rebound after Rajković saved Rémy's shot
//   (ESPN, Sports Mole, Walla, Sport1). The assist to Rémy is only from
//   Transfermarkt (checked by the user).
// - Oscar's minute: 45+4 (ESPN, TNT line-up page, Wikipedia, Sports Mole); a
//   TNT match story says 45+2. 45+4 used.
// - Name spellings: "Yuval Shpungin" (ESPN, Sports Mole) is "Spungin" on
//   Wikipedia and TNT; "Barak Itzhaki" (TNT, Sports Mole) is "Yitzhaki" on
//   Wikipedia. Two Maccabi players are called Tal Ben Haim; the forward is
//   "Tal Ben Haim II" (Wikipedia, ESPN, TNT).
// - Full names and accents of some players (the line-up sources print only
//   initials or surnames): Azpilicueta, Blackman, Ivanović, Matić, Traoré, Rémy.

import type { Match } from "../../types";

export const london2015Mta: Match = {
  id: "2015-09-16-ucl-group-che-mta",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group G",
  date: "2015-09-16",
  venue: "Stamford Bridge, London",
  // Hint: Walla: "שחזרו לליגת האלופות אחרי 11 שנה"; JPost: first group stage since 2004. Approved by the user.
  hint: "Maccabi's first Champions League group night in 11 years.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "che",
    name: "Chelsea",
    colors: { primary: "#034694", secondary: "#ffffff" },
    players: [
      { id: "begovic", name: "Asmir Begović", number: 1 },
      { id: "azpilicueta", name: "César Azpilicueta", number: 28 },
      { id: "zouma", name: "Kurt Zouma", number: 5 },
      { id: "cahill", name: "Gary Cahill", number: 24 },
      { id: "rahman", name: "Baba Rahman", number: 6 },
      { id: "loftus-cheek", name: "Ruben Loftus-Cheek", number: 36 },
      { id: "fabregas", name: "Cesc Fàbregas", number: 4 },
      { id: "willian", name: "Willian", number: 22 },
      { id: "oscar", name: "Oscar", number: 8 },
      { id: "hazard", name: "Eden Hazard", number: 10 },
      { id: "remy", name: "Loïc Rémy", number: 18 },
      { id: "ivanovic", name: "Branislav Ivanović", number: 2, sub: true },
      { id: "ramires", name: "Ramires", number: 7, sub: true },
      { id: "traore", name: "Bertrand Traoré", number: 14, sub: true },
      { id: "diego-costa", name: "Diego Costa", number: 19, sub: true },
      { id: "matic", name: "Nemanja Matić", number: 21, sub: true },
      { id: "terry", name: "John Terry", number: 26, sub: true },
      { id: "blackman", name: "Jamal Blackman", number: 27, sub: true },
    ],
  },
  awayTeam: {
    id: "mta",
    name: "Maccabi Tel Aviv",
    colors: { primary: "#ffd400", secondary: "#003399" },
    players: [
      { id: "rajkovic", name: "Predrag Rajković", number: 95 },
      { id: "shpungin", name: "Yuval Shpungin", number: 3 },
      { id: "tibi", name: "Eitan Tibi", number: 18 },
      { id: "ben-haim", name: "Tal Ben Haim", number: 26 },
      { id: "ben-harush", name: "Omri Ben Harush", number: 20 },
      { id: "alberman", name: "Gal Alberman", number: 6 },
      { id: "mitrovic", name: "Nikola Mitrović", number: 24 },
      { id: "igiebor", name: "Nosa Igiebor", number: 40 },
      { id: "rikan", name: "Avi Rikan", number: 22 },
      { id: "zahavi", name: "Eran Zahavi", number: 7 },
      { id: "ben-haim-ii", name: "Tal Ben Haim II", number: 11 },
      { id: "lifshitz", name: "Daniel Lifshitz", number: 1, sub: true },
      { id: "itzhaki", name: "Barak Itzhaki", number: 10, sub: true },
      { id: "micha", name: "Dor Micha", number: 15, sub: true },
      { id: "vermouth", name: "Gil Vermouth", number: 28, sub: true },
      { id: "carlos-garcia", name: "Carlos García", number: 31, sub: true },
      { id: "peretz", name: "Dor Peretz", number: 42, sub: true },
      { id: "radonjic", name: "Dejan Radonjić", number: 99, sub: true },
    ],
  },
  finalScore: { home: 4, away: 0 },
  events: [
    // Direct free kick from the left (UEFA, Times of Israel, Walla).
    { type: "goal", team: "home", minute: 15, extra: 0, scorer: "willian", assist: null, ownGoal: false, kind: "free-kick" },
    // Penalty, after Ben Haim's foul on Costa (UEFA, ESPN, Walla).
    { type: "goal", team: "home", minute: 45, extra: 4, scorer: "oscar", assist: null, ownGoal: false, kind: "penalty" },
    // A volley from Fàbregas's pass (UEFA, ESPN, Walla, Sport1).
    { type: "goal", team: "home", minute: 58, extra: 0, scorer: "diego-costa", assist: "fabregas", ownGoal: false },
    // The rebound after Rajković saved Rémy's shot (ESPN, Walla, Sport1).
    { type: "goal", team: "home", minute: 78, extra: 0, scorer: "fabregas", assist: "remy", ownGoal: false },
  ],
};
