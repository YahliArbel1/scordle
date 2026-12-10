// 2015–16 UEFA Champions League, Group G: Maccabi Tel Aviv 0–4 Chelsea,
// 24 November 2015, Sammy Ofer Stadium, Haifa.
//
// Sources:
// - ESPN line-ups page (gameId 434200): starting XI and full bench with
//   numbers, goals with minutes, venue.
// - TNT Sports live-lineup page (mtc784245): the same XI, bench, numbers and
//   goal minutes as ESPN.
// - Sports Mole live commentary: XI and bench (no numbers), goals.
// - UEFA.com match report and FourFourTwo: how each goal came about.
// - English Wikipedia "2015–16 Maccabi Tel Aviv F.C. season": scorers,
//   minutes, Maccabi players' full names.
// - Walla Sport match report, in Hebrew, and Maccabi Tel Aviv's website: XI
//   and how each goal came about.
//
// Uncertain:
// - Cahill's goal: Rajković saved his header from Willian's corner and Cahill
//   scored the rebound himself (UEFA, Walla, Maccabi's site). No source read
//   credits an assist, and nor does Transfermarkt (checked by the user), so null.
// - Name spellings: "Barak Itzhaki" (TNT, Sports Mole) is "Yitzhaki" on
//   Wikipedia. Two Maccabi players are called Tal Ben Haim; the forward is
//   "Tal Ben Haim II" (Wikipedia, ESPN, TNT).
// - Full names and accents of some players (the line-up sources print only
//   initials or surnames): Azpilicueta, Blackman, Ivanović, Matić, Mikel, Rémy.

import type { Match } from "../../types";

export const haifa2015Che: Match = {
  id: "2015-11-24-ucl-group-mta-che",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group G",
  date: "2015-11-24",
  venue: "Sammy Ofer Stadium, Haifa",
  // Hint: UEFA ("former Blues defender", straight red), Walla. Approved by the user.
  hint: "Tal Ben Haim sees red against his old club.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "mta",
    name: "Maccabi Tel Aviv",
    colors: { primary: "#ffd400", secondary: "#003399" },
    players: [
      { id: "rajkovic", name: "Predrag Rajković", number: 95 },
      { id: "dasa", name: "Eli Dasa", number: 2 },
      { id: "ben-haim", name: "Tal Ben Haim", number: 26 },
      { id: "carlos-garcia", name: "Carlos García", number: 31 },
      { id: "ben-harush", name: "Omri Ben Harush", number: 20 },
      { id: "alberman", name: "Gal Alberman", number: 6 },
      { id: "peretz", name: "Dor Peretz", number: 42 },
      { id: "igiebor", name: "Nosa Igiebor", number: 40 },
      { id: "rikan", name: "Avi Rikan", number: 22 },
      { id: "zahavi", name: "Eran Zahavi", number: 7 },
      { id: "ben-haim-ii", name: "Tal Ben Haim II", number: 11 },
      { id: "lifshitz", name: "Daniel Lifshitz", number: 1, sub: true },
      { id: "ben-basat", name: "Eden Ben Basat", number: 9, sub: true },
      { id: "itzhaki", name: "Barak Itzhaki", number: 10, sub: true },
      { id: "azulay", name: "Shlomi Azulay", number: 16, sub: true },
      { id: "tibi", name: "Eitan Tibi", number: 18, sub: true },
      { id: "mitrovic", name: "Nikola Mitrović", number: 24, sub: true },
      { id: "vermouth", name: "Gil Vermouth", number: 28, sub: true },
    ],
  },
  awayTeam: {
    id: "che",
    name: "Chelsea",
    colors: { primary: "#034694", secondary: "#ffffff" },
    players: [
      { id: "begovic", name: "Asmir Begović", number: 1 },
      { id: "azpilicueta", name: "César Azpilicueta", number: 28 },
      { id: "cahill", name: "Gary Cahill", number: 24 },
      { id: "terry", name: "John Terry", number: 26 },
      { id: "rahman", name: "Baba Rahman", number: 6 },
      { id: "fabregas", name: "Cesc Fàbregas", number: 4 },
      { id: "matic", name: "Nemanja Matić", number: 21 },
      { id: "willian", name: "Willian", number: 22 },
      { id: "oscar", name: "Oscar", number: 8 },
      { id: "hazard", name: "Eden Hazard", number: 10 },
      { id: "diego-costa", name: "Diego Costa", number: 19 },
      { id: "ivanovic", name: "Branislav Ivanović", number: 2, sub: true },
      { id: "zouma", name: "Kurt Zouma", number: 5, sub: true },
      { id: "mikel", name: "John Obi Mikel", number: 12, sub: true },
      { id: "pedro", name: "Pedro", number: 17, sub: true },
      { id: "remy", name: "Loïc Rémy", number: 18, sub: true },
      { id: "blackman", name: "Jamal Blackman", number: 27, sub: true },
      { id: "loftus-cheek", name: "Ruben Loftus-Cheek", number: 36, sub: true },
    ],
  },
  finalScore: { home: 0, away: 4 },
  events: [
    // The rebound after Rajković saved Cahill's own header from Willian's corner (UEFA, Walla).
    { type: "goal", team: "away", minute: 20, extra: 0, scorer: "cahill", assist: null, ownGoal: false },
    // Direct free kick (UEFA, FourFourTwo, Walla).
    { type: "goal", team: "away", minute: 73, extra: 0, scorer: "willian", assist: null, ownGoal: false, kind: "free-kick" },
    // A header from Baba Rahman's cross (UEFA, FourFourTwo, Walla).
    { type: "goal", team: "away", minute: 77, extra: 0, scorer: "oscar", assist: "rahman", ownGoal: false },
    // A header from Oscar's corner (Maccabi's site, FourFourTwo).
    { type: "goal", team: "away", minute: 90, extra: 1, scorer: "zouma", assist: "oscar", ownGoal: false },
  ],
};
