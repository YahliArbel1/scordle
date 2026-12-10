// UEFA Nations League 2026-27, League B, Group 3: Israel 0–3 Republic of
// Ireland, 27 September 2026, Nagyerdei Stadion, Debrecen (Hungary, a neutral
// venue). Israel were the home side.
//
// Sources:
// - UEFA full-time report (uefa.com/newsfiles/UNL/2027/2047982_FR.pdf): venue,
//   XIs and full benches with numbers, scorers, minutes.
// - ESPN line-ups page and report (gameId 401861072) and Sky Sports teams page
//   (554010): the same XIs, benches, numbers, scorers and minutes. Sky also
//   lists assists.
// - Irish Times live blog, Flashscore report and Sport1 (Maariv) report, in
//   Hebrew: how each goal came about.
//
// Assists:
// - Parrott: Abankwah (Sky, Irish Times, Flashscore, Sport1).
// - Idah: Moylan's through ball (Sky, ESPN, Irish Times, Flashscore, Sport1).
//
// Uncertain:
// - Moylan's goal: the Irish Times says he ran on to a Parrott knockdown. Sky
//   lists no assist, and ESPN, Flashscore and Sport1 describe a solo run
//   without naming a passer. null used, as on Transfermarkt
//   (checked by the user).
// - Parrott's minute: 13 (UEFA, ESPN, Sky) or 14 (Flashscore, Sport1). 13 used.
// - Name spellings: UEFA "Idan Toclomiti", ESPN and Sky "Toklomati" (used);
//   UEFA "Gabi Kanichowsky", ESPN "Gavriel" (used); ESPN "Stoioanov", UEFA and
//   Sky "Stoinov" (used).

import type { Match } from "../../types";

export const debrecen2026Irl: Match = {
  id: "2026-09-27-unl-group-isr-irl",
  pool: "daily",
  competitionId: "unl",
  competition: "UEFA Nations League — League B, Group 3",
  date: "2026-09-27",
  venue: "Nagyerdei Stadion, Debrecen",
  // Hint: RTÉ, TheJournal.ie, Irish Times, The National: boycott calls, the FAI's
  // vote to play, the squad's vote. Approved by the user.
  hint: "Played after months of debate in Ireland over a boycott.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 3 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "da-peretz", name: "Daniel Peretz", number: 1 },
      { id: "shlomo", name: "Raz Shlomo", number: 4 },
      { id: "kanichowsky", name: "Gavriel Kanichowsky", number: 16 },
      { id: "e-peretz", name: "Eliel Peretz", number: 15 },
      { id: "khalaili", name: "Anan Khalaili", number: 17 },
      { id: "turgeman", name: "Dor Turgeman", number: 19 },
      { id: "revivo", name: "Roy Revivo", number: 3 },
      { id: "mizrahi", name: "Guy Mizrahi", number: 14 },
      { id: "stoinov", name: "Nikita Stoinov", number: 13 },
      { id: "solomon", name: "Manor Solomon", number: 10 },
      { id: "gloukh", name: "Oscar Gloukh", number: 11 },
      { id: "dasa", name: "Eli Dasa", number: 2, sub: true },
      { id: "nachmias", name: "Idan Nachmias", number: 5, sub: true },
      { id: "levi", name: "Yarin Levi", number: 6, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "dor-peretz", name: "Dor Peretz", number: 8, sub: true },
      { id: "baribo", name: "Tai Baribo", number: 9, sub: true },
      { id: "feingold", name: "Ilay Feingold", number: 12, sub: true },
      { id: "glazer", name: "Omri Glazer", number: 18, sub: true },
      { id: "abada", name: "Liel Abada", number: 20, sub: true },
      { id: "toklomati", name: "Idan Toklomati", number: 21, sub: true },
      { id: "azoulay", name: "Ethan Azoulay", number: 22, sub: true },
      { id: "tzur", name: "Assaf Tzur", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "irl",
    name: "Republic of Ireland",
    colors: { primary: "#169b62", secondary: "#ffffff" },
    players: [
      { id: "kelleher", name: "Caoimhín Kelleher", number: 1 },
      { id: "abankwah", name: "James Abankwah", number: 2 },
      { id: "oshea", name: "Dara O'Shea", number: 4 },
      { id: "obrien", name: "Jake O'Brien", number: 5 },
      { id: "molumby", name: "Jayson Molumby", number: 6 },
      { id: "parrott", name: "Troy Parrott", number: 7 },
      { id: "idah", name: "Adam Idah", number: 10 },
      { id: "kitching", name: "Liam Kitching", number: 12 },
      { id: "coventry", name: "Conor Coventry", number: 14 },
      { id: "moylan", name: "Jack Moylan", number: 17 },
      { id: "manning", name: "Ryan Manning", number: 18 },
      { id: "scales", name: "Liam Scales", number: 3, sub: true },
      { id: "knight", name: "Jason Knight", number: 8, sub: true },
      { id: "cannon", name: "Thomas Cannon", number: 9, sub: true },
      { id: "azaz", name: "Finn Azaz", number: 11, sub: true },
      { id: "bagan", name: "Joel Bagan", number: 13, sub: true },
      { id: "egan", name: "John Egan", number: 15, sub: true },
      { id: "oleary", name: "Max O'Leary", number: 16, sub: true },
      { id: "elding", name: "Owen Elding", number: 19, sub: true },
      { id: "ogbene", name: "Chiedozie Ogbene", number: 20, sub: true },
      { id: "vata", name: "Rocco Vata", number: 21, sub: true },
      { id: "phillips", name: "Killian Phillips", number: 22, sub: true },
      { id: "dunne", name: "Jimmy Dunne", number: 23, sub: true },
    ],
  },
  finalScore: { home: 0, away: 3 },
  events: [
    // Molumby's cross was blocked back to Abankwah, who set up Parrott.
    { type: "goal", team: "away", minute: 13, extra: 0, scorer: "parrott", assist: "abankwah", ownGoal: false },
    // Moylan's through ball, Idah finished low.
    { type: "goal", team: "away", minute: 16, extra: 0, scorer: "idah", assist: "moylan", ownGoal: false },
    { type: "goal", team: "away", minute: 25, extra: 0, scorer: "moylan", assist: null, ownGoal: false },
  ],
};
