// 2022 FIFA World Cup, round of 16: Portugal 6–1 Switzerland. ESPN:
// "Goncalo Ramos replaced Cristiano Ronaldo and scored a hat trick";
// Wikipedia: Ronaldo left out of the starting XI, "a first in major
// tournaments since" Euro 2008.
//
// Checked against Wikipedia "2022 FIFA World Cup knockout stage" (line-up
// box quoted) and ESPN (gameId 633842): both agree on both starting XIs,
// shirt numbers, the used substitutes and all seven scorers and minutes.
// Uncertain:
// - Assists, each from one source: Ramos 17' (Félix's pass), Pepe 33'
//   (Bruno Fernandes's corner) and Ramos 51' (Dalot's cross) from ESPN's
//   report; Guerreiro 55' ("assisted by Ramos") from Wikipedia. Akanji's 58'
//   came from a corner with no player named.
// - Ramos 67' (Félix) and Leão 90+2' (Guerreiro): given by the user;
//   Wikipedia and ESPN name no assist, search results (Sky Sports, Yahoo)
//   agree, but those pages were not read.
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.
// - Switzerland's colours are new to the game (red/white).

import type { Match } from "../types";

export const lusail2022R16: Match = {
  id: "2022-12-06-wc-r16-por-sui",
  competitionId: "wc",
  competition: "FIFA World Cup — Round of 16",
  date: "2022-12-06",
  venue: "Lusail Stadium, Lusail",
  // Wikipedia: Ronaldo left out of the starting XI, "a first in major
  // tournaments since" Euro 2008. Approved by the user.
  hint: "Ronaldo is dropped from a major-tournament starting XI for the first time since Euro 2008.",
  // difficulty-rater, approved by the user 2026-12-26 (hard).
  difficultyRating: { fame: 2, score: 2, scorers: 3 },
  homeTeam: {
    id: "por",
    name: "Portugal",
    colors: { primary: "#da291c", secondary: "#046a38" },
    players: [
      { id: "costa", name: "Diogo Costa", number: 22 },
      { id: "dalot", name: "Diogo Dalot", number: 2 },
      { id: "pepe", name: "Pepe", number: 3 },
      { id: "dias", name: "Rúben Dias", number: 4 },
      { id: "guerreiro", name: "Raphaël Guerreiro", number: 5 },
      { id: "w-carvalho", name: "William Carvalho", number: 14 },
      { id: "otavio", name: "Otávio", number: 25 },
      { id: "b-silva", name: "Bernardo Silva", number: 10 },
      { id: "b-fernandes", name: "Bruno Fernandes", number: 8 },
      { id: "ramos", name: "Gonçalo Ramos", number: 26 },
      { id: "felix", name: "João Félix", number: 11 },
      { id: "horta", name: "Ricardo Horta", number: 21, sub: true },
      { id: "vitinha", name: "Vitinha", number: 16, sub: true },
      { id: "ronaldo", name: "Cristiano Ronaldo", number: 7, sub: true },
      { id: "neves", name: "Rúben Neves", number: 18, sub: true },
      { id: "leao", name: "Rafael Leão", number: 15, sub: true },
      { id: "andre-silva", name: "André Silva", number: 9, sub: true },
      { id: "antonio-silva", name: "António Silva", number: 24, sub: true },
      { id: "cancelo", name: "João Cancelo", number: 20, sub: true },
      { id: "joao-mario", name: "João Mário", number: 17, sub: true },
      { id: "nunes", name: "Matheus Nunes", number: 23, sub: true },
      { id: "sa", name: "José Sá", number: 12, sub: true },
      { id: "patricio", name: "Rui Patrício", number: 1, sub: true },
      { id: "palhinha", name: "João Palhinha", number: 6, sub: true },
    ],
  },
  awayTeam: {
    id: "sui",
    name: "Switzerland",
    colors: { primary: "#d52b1e", secondary: "#ffffff" },
    players: [
      { id: "sommer", name: "Yann Sommer", number: 1 },
      { id: "akanji", name: "Manuel Akanji", number: 5 },
      { id: "schar", name: "Fabian Schär", number: 22 },
      { id: "rodriguez", name: "Ricardo Rodriguez", number: 13 },
      { id: "xhaka", name: "Granit Xhaka", number: 10 },
      { id: "e-fernandes", name: "Edimilson Fernandes", number: 2 },
      { id: "sow", name: "Djibril Sow", number: 15 },
      { id: "freuler", name: "Remo Freuler", number: 8 },
      { id: "vargas", name: "Rubén Vargas", number: 17 },
      { id: "embolo", name: "Breel Embolo", number: 7 },
      { id: "shaqiri", name: "Xherdan Shaqiri", number: 23 },
      { id: "comert", name: "Eray Cömert", number: 18, sub: true },
      { id: "zakaria", name: "Denis Zakaria", number: 6, sub: true },
      { id: "seferovic", name: "Haris Seferovic", number: 9, sub: true },
      { id: "okafor", name: "Noah Okafor", number: 19, sub: true },
      { id: "jashari", name: "Ardon Jashari", number: 26, sub: true },
      { id: "omlin", name: "Jonas Omlin", number: 12, sub: true },
      { id: "fassnacht", name: "Christian Fassnacht", number: 16, sub: true },
      { id: "steffen", name: "Renato Steffen", number: 11, sub: true },
      { id: "elvedi", name: "Nico Elvedi", number: 4, sub: true },
      { id: "kohn", name: "Philipp Köhn", number: 24, sub: true },
      { id: "aebischer", name: "Michel Aebischer", number: 14, sub: true },
      { id: "frei", name: "Fabian Frei", number: 20, sub: true },
      { id: "kobel", name: "Gregor Kobel", number: 21, sub: true },
      { id: "rieder", name: "Fabian Rieder", number: 25, sub: true },
    ],
  },
  finalScore: { home: 6, away: 1 },
  events: [
    // Félix's pass (ESPN).
    { type: "goal", team: "home", minute: 17, extra: 0, scorer: "ramos", assist: "felix", ownGoal: false },
    // Bruno Fernandes's corner (ESPN).
    { type: "goal", team: "home", minute: 33, extra: 0, scorer: "pepe", assist: "b-fernandes", ownGoal: false },
    // Dalot's cross (ESPN).
    { type: "goal", team: "home", minute: 51, extra: 0, scorer: "ramos", assist: "dalot", ownGoal: false },
    // Assisted by Ramos (Wikipedia).
    { type: "goal", team: "home", minute: 55, extra: 0, scorer: "guerreiro", assist: "ramos", ownGoal: false },
    // From a corner (ESPN).
    { type: "goal", team: "away", minute: 58, extra: 0, scorer: "akanji", assist: null, ownGoal: false },
    // Félix set it up (the user; search results: Sky Sports, Yahoo).
    { type: "goal", team: "home", minute: 67, extra: 0, scorer: "ramos", assist: "felix", ownGoal: false },
    // Guerreiro's assist (the user; Yahoo's live blog, via search results).
    { type: "goal", team: "home", minute: 90, extra: 2, scorer: "leao", assist: "guerreiro", ownGoal: false },
  ],
};
