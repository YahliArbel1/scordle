// 2022–23 UEFA Champions League play-off round, second leg:
// Red Star Belgrade 2–2 Maccabi Haifa (Haifa won 5–4 on aggregate),
// 23 August 2022, Rajko Mitić Stadium, Belgrade.
//
// Sources:
// - English Wikipedia "2022–23 Red Star Belgrade season" (date, venue,
//   scorers, minutes; Red Star full names) and "2022–23 Maccabi Haifa F.C.
//   season" (Haifa full names). Neither was found to have this match's line-ups.
// - ESPN line-ups page (gameId 651339): starting XI and full bench with
//   numbers, substitutions, goals with minutes.
// - TNT Sports live-lineup page (mtc1351119): XI and full bench with numbers
//   (12 substitutes each, same players and numbers as ESPN).
// - UEFA.com play-off round-up (English and German): how the goals came about.
// - Yahoo Sports and Mediotiempo match pages: minutes, assists; Yahoo also
//   has full names of Red Star's bench.
// - Walla Sport match report (item 3526054), in Hebrew: line-ups, set-ups.
//   Sport1 (article 937290) has the same headline and time, so the two are
//   counted as one source.
// - Jerusalem Post report (article 715506): how each goal came about.
//
// Assists:
// - Ivanić: Pešić's pass (Yahoo, Mediotiempo, Walla, JPost).
// - Sundgren: no passer named in any source, so null.
//
// Uncertain:
// - Pešić's goal: Yahoo, Mediotiempo and Transfermarkt (checked by the
//   user) list no assist, so null. Walla has
//   Katai's low cross, which Goldberg failed to clear, reaching Pešić; JPost
//   also describes Katai's run and Goldberg's failed clearance.
// - Minutes: TNT has 28, 44 and 45+6 for the first three goals; every other
//   source with exact minutes has 27, 43 and 45+5 (JPost has both 43 and 44
//   for Ivanić).
// - "Uri Dahan": ESPN and TNT give only "Dahan" / "U. Dahan"; the full name is
//   from his Wikipedia article (at Maccabi Haifa from 2021).
// - Full names written from initials/surnames: Neta Lavi, Ofri Arad, Maor Levi
//   (TNT "M. Levy", ESPN "Levi").
// - Name spellings: "Roei Fuchs" (Wikipedia "Roee Fucs"); "Roi Mishpati"
//   (Wikipedia; ESPN "Mashpati"); "Sun Menachem" (Wikipedia "Menahem");
//   "Dolev Haziza" (ESPN "Hazizia"); "El Fardou Ben Nabouhane" (Wikipedia,
//   ESPN; TNT "Ben").

import type { Match } from "../../types";

export const belgrade2022Rsb: Match = {
  id: "2022-08-23-ucl-playoff-rsb-hai",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Play-off round, second leg",
  date: "2022-08-23",
  venue: "Rajko Mitić Stadium, Belgrade",
  // Hint: UEFA.com (Group H), JPost (Haifa qualified). Approved by the user.
  hint: "The Greens' ticket to a Champions League group with PSG, Juventus and Benfica.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 1, score: 2, scorers: 3 },
  homeTeam: {
    id: "rsb",
    name: "Red Star Belgrade",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "borjan", name: "Milan Borjan", number: 82 },
      { id: "erakovic", name: "Strahinja Eraković", number: 25 },
      { id: "milunovic", name: "Nemanja Milunović", number: 19 },
      { id: "dragovic", name: "Aleksandar Dragović", number: 15 },
      { id: "rodic", name: "Milan Rodić", number: 23 },
      { id: "kanga", name: "Guélor Kanga", number: 8 },
      { id: "srnic", name: "Slavoljub Srnić", number: 55 },
      { id: "bukari", name: "Osman Bukari", number: 11 },
      { id: "ivanic", name: "Mirko Ivanić", number: 4 },
      { id: "katai", name: "Aleksandar Katai", number: 10 },
      { id: "pesic", name: "Aleksandar Pešić", number: 72 },
      { id: "popovic", name: "Zoran Popović", number: 1, sub: true },
      { id: "pavkov", name: "Milan Pavkov", number: 9, sub: true },
      { id: "mustapha", name: "Ibrahim Mustapha", number: 18, sub: true },
      { id: "kangwa", name: "Kings Kangwa", number: 20, sub: true },
      { id: "nikolic", name: "Veljko Nikolić", number: 22, sub: true },
      { id: "ben-nabouhane", name: "El Fardou Ben Nabouhane", number: 31, sub: true },
      { id: "sanogo", name: "Sékou Sanogo", number: 35, sub: true },
      { id: "stankovic", name: "Nikola Stanković", number: 38, sub: true },
      { id: "lekovic", name: "Stefan Leković", number: 44, sub: true },
      { id: "gobeljic", name: "Marko Gobeljić", number: 77, sub: true },
      { id: "mitrovic", name: "Stefan Mitrović", number: 80, sub: true },
      { id: "omoijuanfo", name: "Ohi Omoijuanfo", number: 99, sub: true },
    ],
  },
  awayTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "cohen", name: "Josh Cohen", number: 44 },
      { id: "sundgren", name: "Daniel Sundgren", number: 2 },
      { id: "planic", name: "Bogdan Planić", number: 5 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "haziza", name: "Dolev Haziza", number: 8 },
      { id: "lavi", name: "Neta Lavi", number: 6 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "cornud", name: "Pierre Cornud", number: 27 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "david", name: "Dean David", number: 21 },
      { id: "atzili", name: "Omer Atzili", number: 7, sub: true },
      { id: "tchibota", name: "Mavis Tchibota", number: 11, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16, sub: true },
      { id: "dahan", name: "Uri Dahan", number: 24, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "fuchs", name: "Roei Fuchs", number: 77, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
    ],
  },
  finalScore: { home: 2, away: 2 },
  events: [
    // Katai broke through on the left, Goldberg failed to clear, Pešić scored from close range.
    { type: "goal", team: "home", minute: 27, extra: 0, scorer: "pesic", assist: null, ownGoal: false },
    // Katai's back-heel to Pešić, who set up Ivanić.
    { type: "goal", team: "home", minute: 43, extra: 0, scorer: "ivanic", assist: "pesic", ownGoal: false },
    // Long-range shot, moments after Borjan saved Haziza's penalty.
    { type: "goal", team: "away", minute: 45, extra: 5, scorer: "sundgren", assist: null, ownGoal: false },
    // Atzili's free kick, turned into his own net by Pavkov.
    { type: "goal", team: "away", minute: 90, extra: 0, scorer: "pavkov", assist: null, ownGoal: true },
  ],
};
