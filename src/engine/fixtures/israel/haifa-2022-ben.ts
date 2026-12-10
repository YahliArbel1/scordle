// UEFA Champions League 2022–23, Group H, matchday 6: Maccabi Haifa 1–6 Benfica,
// 2 November 2022, Sammy Ofer Stadium, Haifa.
//
// Sources:
// - ESPN line-ups, report and commentary pages (gameId 652679): starting XI and
//   full bench with numbers, substitutions, goals with minutes, venue, the
//   assists of the last three goals.
// - The Fishy match page: both squads with numbers (10 Haifa and 12 Benfica
//   substitutes, same players and numbers as ESPN), assists.
// - Goal.com line-ups page: XIs and benches with numbers (same Haifa bench).
// - Yahoo Sports match page: Haifa's XI and bench (same 10 substitutes), assists.
// - UEFA.com group-stage recap of Benfica: score, scorers, minutes, penalty.
// - Sport1 (Maariv) and Walla Sport, in Hebrew: XIs, how each goal came about.
// - Sports Mole match report: set-up of the first goal.
//
// Assists:
// - Ramos: Otamendi (Yahoo, The Fishy, Sports Mole, Sport1, Walla).
// - Musa: Bah's cross (ESPN report, Yahoo, The Fishy, Sport1, Walla).
// - Rafa Silva: Neres's pass (ESPN, Yahoo, The Fishy, Sport1, Walla).
// - Araújo: Bah's through ball (ESPN, Yahoo, The Fishy, Sport1, Walla).
// - João Mário: Chiquinho (ESPN, Yahoo, The Fishy); Sport1 and Walla name no passer.
//
// Uncertain:
// - Fifth Benfica goal: Sport1 and Walla, as read by our fetch tool, name
//   Gonçalves as the scorer; UEFA.com, ESPN, Goal.com, Yahoo and The Fishy all
//   have Henrique Araújo (used).
// - Chery's minute: 26 (UEFA.com, ESPN, Goal.com, Sport1, Walla) or 24 (The Fishy). 26 used.
// - João Mário's minute: 90+2 (UEFA.com, ESPN, Goal.com) or 93 (Sport1, Walla). 90+2 used.
// - Raz Meir's number: 22 (ESPN, Goal.com, The Fishy, Wikipedia) or 25 (Walla). 22 used.
// - Name spellings: Haifa names follow haifa-2022-juv.ts. Here "Fuchs" (ESPN)
//   is also "Fucs" (Goal.com, Yahoo) and "Fux" (The Fishy); "Roi
//   Mishpati" (Wikipedia, Goal.com, Yahoo) is also "Mashpati" (ESPN, The Fishy).

import type { Match } from "../../types";

export const haifa2022Ben: Match = {
  id: "2022-11-02-ucl-group-hai-ben",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group H",
  date: "2022-11-02",
  venue: "Sammy Ofer Stadium, Haifa",
  // Hint: Sport1: "מכבי חיפה נפרדה מליגת האלופות"; matchday 6 (UEFA.com). Approved by the user.
  hint: "Haifa's farewell to the Champions League group stage.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "cohen", name: "Josh Cohen", number: 44 },
      { id: "meir", name: "Raz Meir", number: 22 },
      { id: "seck", name: "Abdoulaye Seck", number: 30 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "cornud", name: "Pierre Cornud", number: 27 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "lavi", name: "Neta Lavi", number: 6 },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "david", name: "Dean David", number: 21 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "atzili", name: "Omer Atzili", number: 7, sub: true },
      { id: "tchibota", name: "Mavis Tchibota", number: 11, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "fuchs", name: "Roei Fuchs", number: 77, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
    ],
  },
  awayTeam: {
    id: "ben",
    name: "Benfica",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "vlachodimos", name: "Odysseas Vlachodimos", number: 99 },
      { id: "bah", name: "Alexander Bah", number: 6 },
      { id: "antonio-silva", name: "António Silva", number: 66 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 30 },
      { id: "grimaldo", name: "Alejandro Grimaldo", number: 3 },
      { id: "florentino", name: "Florentino Luís", number: 61 },
      { id: "aursnes", name: "Fredrik Aursnes", number: 8 },
      { id: "neres", name: "David Neres", number: 7 },
      { id: "rafa-silva", name: "Rafa Silva", number: 27 },
      { id: "joao-mario", name: "João Mário", number: 20 },
      { id: "goncalo-ramos", name: "Gonçalo Ramos", number: 88 },
      { id: "gilberto", name: "Gilberto", number: 2, sub: true },
      { id: "verissimo", name: "Lucas Veríssimo", number: 4, sub: true },
      { id: "diogo-goncalves", name: "Diogo Gonçalves", number: 17, sub: true },
      { id: "pinho", name: "Rodrigo Pinho", number: 18, sub: true },
      { id: "chiquinho", name: "Chiquinho", number: 22, sub: true },
      { id: "ristic", name: "Mihailo Ristić", number: 23, sub: true },
      { id: "brooks", name: "John Brooks", number: 25, sub: true },
      { id: "musa", name: "Petar Musa", number: 33, sub: true },
      { id: "joao-victor", name: "João Victor", number: 38, sub: true },
      { id: "araujo", name: "Henrique Araújo", number: 39, sub: true },
      { id: "paulo-bernardo", name: "Paulo Bernardo", number: 55, sub: true },
      { id: "helton-leite", name: "Helton Leite", number: 77, sub: true },
    ],
  },
  finalScore: { home: 1, away: 6 },
  events: [
    // Otamendi set up Ramos, who headed in.
    { type: "goal", team: "away", minute: 20, extra: 0, scorer: "goncalo-ramos", assist: "otamendi", ownGoal: false },
    // Penalty, after Bah handled Cornud's cross.
    { type: "goal", team: "home", minute: 26, extra: 0, scorer: "chery", assist: null, ownGoal: false, kind: "penalty" },
    // Bah's cross, Musa's diving header.
    { type: "goal", team: "away", minute: 59, extra: 0, scorer: "musa", assist: "bah", ownGoal: false },
    // Direct free kick (ESPN report, Sport1, Walla).
    { type: "goal", team: "away", minute: 69, extra: 0, scorer: "grimaldo", assist: null, ownGoal: false, kind: "free-kick" },
    // Neres's through ball.
    { type: "goal", team: "away", minute: 73, extra: 0, scorer: "rafa-silva", assist: "neres", ownGoal: false },
    // Bah's through ball.
    { type: "goal", team: "away", minute: 88, extra: 0, scorer: "araujo", assist: "bah", ownGoal: false },
    // Shot from outside the box.
    { type: "goal", team: "away", minute: 90, extra: 2, scorer: "joao-mario", assist: "chiquinho", ownGoal: false },
  ],
};
