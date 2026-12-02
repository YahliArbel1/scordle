// 2011–12 Premier League, final day: Manchester City 3–2 Queens Park
// Rangers. City won their first league title since 1967–68 with two goals in
// stoppage time; Agüero's winner came at "93:20". QPR played with ten men
// from the 55th minute (Joey Barton, straight red card).
//
// Checked against Wikipedia "Manchester City F.C. 3–2 Queens Park Rangers
// F.C." and ESPN (gameId 318011): both agree on both starting XIs, both
// benches (7 each), every shirt number, the substitutions and the goal
// minutes. Full names from Wikipedia.
// ESPN names no assists, so the set-ups were also checked against Sky Sports
// ("Drama as City clinch title"), Opta Analyst ("Manchester City 3-2 QPR
// 2012") and UEFA.com ("Last-gasp City clinch Premier League title"):
// - Traoré's cross for Mackie: Wikipedia, Sky, Analyst.
// - Silva's corner for Džeko: Wikipedia, Analyst, UEFA.
// - Balotelli's ball for Agüero: Wikipedia, Analyst.
// Uncertain:
// - Touré's assist for Zabaleta: Sky ("Toure flicked the ball through") and
//   Analyst ("flicked it on into Zabaleta's path") say so; Wikipedia only
//   describes the shot and Kenny's palm. Search results also credit Touré
//   (Zabaleta's interview on mancity.com, worldfootball.net), but those pages
//   refuse automated fetches, so they weren't read. Kept, by the user's decision.
// - Cissé's goal: Wright-Phillips's lofted pass was headed on by Lescott (Sky,
//   Analyst), so no assist is given.
// - Agüero's minute: 90+4 in Wikipedia's match box and on ESPN; Wikipedia's
//   prose calls it "the 94th minute", the same moment.
// - Venue: Wikipedia's box says "City of Manchester Stadium", its lead and
//   ESPN say Etihad Stadium (the same ground).

import type { Match } from "../types";

export const manchester2012: Match = {
  id: "2012-05-13-pl-final-day-mci-qpr",
  pool: "daily",
  competitionId: "pl",
  competition: "Premier League — Final day",
  date: "2012-05-13",
  venue: "Etihad Stadium, Manchester",
  // Wikipedia: "The terms "93:20" and "AGÜEROOOOOO!!!" have entered Manchester
  // City folklore", the latter being Sky Sports commentator Martin Tyler's
  // live response to the goal. Approved by the user 2026-12-01.
  hint: "'AGÜEROOOOOO!'",
  // difficulty-rater, approved by the user 2026-12-02 (hard).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "mci",
    name: "Manchester City",
    colors: { primary: "#6cabdd", secondary: "#ffffff" },
    players: [
      { id: "hart", name: "Joe Hart", number: 25 },
      { id: "zabaleta", name: "Pablo Zabaleta", number: 5 },
      { id: "kompany", name: "Vincent Kompany", number: 4 },
      { id: "lescott", name: "Joleon Lescott", number: 6 },
      { id: "clichy", name: "Gaël Clichy", number: 22 },
      { id: "nasri", name: "Samir Nasri", number: 19 },
      { id: "toure", name: "Yaya Touré", number: 42 },
      { id: "barry", name: "Gareth Barry", number: 18 },
      { id: "silva", name: "David Silva", number: 21 },
      { id: "tevez", name: "Carlos Tevez", number: 32 },
      { id: "aguero", name: "Sergio Agüero", number: 16 },
      { id: "pantilimon", name: "Costel Pantilimon", number: 30, sub: true },
      { id: "richards", name: "Micah Richards", number: 2, sub: true },
      { id: "kolarov", name: "Aleksandar Kolarov", number: 13, sub: true },
      { id: "milner", name: "James Milner", number: 7, sub: true },
      { id: "de-jong", name: "Nigel de Jong", number: 34, sub: true },
      { id: "dzeko", name: "Edin Džeko", number: 10, sub: true },
      { id: "balotelli", name: "Mario Balotelli", number: 45, sub: true },
    ],
  },
  awayTeam: {
    id: "qpr",
    name: "Queens Park Rangers",
    colors: { primary: "#1d5ba4", secondary: "#ffffff" },
    players: [
      { id: "kenny", name: "Paddy Kenny", number: 1 },
      { id: "onuoha", name: "Nedum Onuoha", number: 42 },
      { id: "ferdinand", name: "Anton Ferdinand", number: 35 },
      { id: "hill", name: "Clint Hill", number: 3 },
      { id: "taiwo", name: "Taye Taiwo", number: 34 },
      { id: "mackie", name: "Jamie Mackie", number: 12 },
      { id: "derry", name: "Shaun Derry", number: 4 },
      { id: "barton", name: "Joey Barton", number: 17 },
      { id: "wright-phillips", name: "Shaun Wright-Phillips", number: 32 },
      { id: "cisse", name: "Djibril Cissé", number: 23 },
      { id: "zamora", name: "Bobby Zamora", number: 52 },
      { id: "cerny", name: "Radek Černý", number: 24, sub: true },
      { id: "gabbidon", name: "Danny Gabbidon", number: 6, sub: true },
      { id: "traore", name: "Armand Traoré", number: 13, sub: true },
      { id: "taarabt", name: "Adel Taarabt", number: 7, sub: true },
      { id: "buzsaky", name: "Ákos Buzsáky", number: 14, sub: true },
      { id: "campbell", name: "DJ Campbell", number: 9, sub: true },
      { id: "bothroyd", name: "Jay Bothroyd", number: 10, sub: true },
    ],
  },
  finalScore: { home: 3, away: 2 },
  events: [
    // Touré flicked it into Zabaleta's path; his shot went in off Kenny's palm.
    { type: "goal", team: "home", minute: 39, extra: 0, scorer: "zabaleta", assist: "toure", ownGoal: false },
    // Wright-Phillips's lofted pass, headed on by Lescott into Cissé's path.
    { type: "goal", team: "away", minute: 48, extra: 0, scorer: "cisse", assist: null, ownGoal: false },
    // Traoré's looped cross, Mackie's header past Hart.
    { type: "goal", team: "away", minute: 66, extra: 0, scorer: "mackie", assist: "traore", ownGoal: false },
    // Džeko's header from Silva's in-swinging corner.
    { type: "goal", team: "home", minute: 90, extra: 2, scorer: "dzeko", assist: "silva", ownGoal: false },
    // Agüero passed to Balotelli, who flicked it back into his path.
    { type: "goal", team: "home", minute: 90, extra: 4, scorer: "aguero", assist: "balotelli", ownGoal: false },
  ],
};
