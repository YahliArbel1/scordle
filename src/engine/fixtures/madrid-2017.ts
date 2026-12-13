// 2016–17 La Liga, matchday 33: Real Madrid 2–3 Barcelona, at the Santiago
// Bernabéu. Messi's stoppage-time winner was his 500th goal for Barcelona
// (Sky Sports, ESPN, FC Barcelona's report); Madrid played the last minutes
// with ten men after Sergio Ramos's red card (Sky Sports, FC Barcelona).
//
// There is no Wikipedia article for this match. Sources:
// - ESPN (gameId 458756): line-ups page (both XIs and benches with numbers,
//   substitutions), match report, and commentary (75' to the end: James's and Messi's
//   winning goal with their assists, James on for Benzema at 82').
// - DFB data centre (datencenter.dfb.de): both XIs with numbers, the four
//   substitutions with minutes, every goal with its minute.
// - FC Barcelona's match report ("Epic late win reignites title race") and
//   ESPN Deportes' report (Spanish): how each goal was made.
// - Sky Sports' report: minutes and goal descriptions in its lead.
// Both XIs and every shirt number agree between ESPN and the DFB.
// Full names: from the DFB for the starters and the players who came on.
//
// Uncertain:
// - Unused substitutes (Casilla, Isco, Danilo, Morata; Cillessen, Turan,
//   Digne, D. Suárez, Aleñá, Mascherano) come from ESPN only (the DFB page
//   lists only the players who came on). ESPN prints them abbreviated; the
//   full names were written by us.
// - Casemiro's goal: Marcelo's cross, Ramos's shot hit the post and Casemiro
//   tapped in the rebound (FC Barcelona, ESPN Deportes), so no assist.
// - Rakitić's assist for Messi's first goal: ESPN's report ("picking up
//   Rakitic's pass at the semi-circle"); search results also credit him
//   (LaLiga's match log, messivsronaldo.app), not read directly. FC Barcelona
//   and ESPN Deportes don't name the passer.
// - Rakitić's goal: no source names an assist.
// - Marcelo's assist for James: ESPN's commentary ("Assisted by Marcelo with
//   a cross") and ESPN Deportes ("un centro de Marcelo"); FC Barcelona only
//   says "near-post strike".
// - Messi's winner: 90+2 on ESPN and "92nd-minute" in Sky Sports; the DFB
//   page says 90+3. Alba's assist: ESPN's commentary and FC Barcelona.

import type { Match } from "../types";

export const madrid2017: Match = {
  id: "2017-04-23-laliga-md33-rma-bar",
  competitionId: "laliga",
  competition: "La Liga — Matchday 33",
  date: "2017-04-23",
  venue: "Santiago Bernabéu, Madrid",
  // Messi held his shirt up to the Real Madrid fans after the winner (CBS
  // Sports, theScore, Goal). Approved by the user 2026-12-13.
  hint: "Messi holds his shirt up to the Bernabéu.",
  // difficulty-rater, approved by the user 2026-12-13 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "rma",
    name: "Real Madrid",
    colors: { primary: "#ffffff", secondary: "#00529f" },
    players: [
      { id: "navas", name: "Keylor Navas", number: 1 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "ramos", name: "Sergio Ramos", number: 4 },
      { id: "nacho", name: "Nacho Fernández", number: 6 },
      { id: "marcelo", name: "Marcelo", number: 12 },
      { id: "modric", name: "Luka Modrić", number: 19 },
      { id: "casemiro", name: "Casemiro", number: 14 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "bale", name: "Gareth Bale", number: 11 },
      { id: "benzema", name: "Karim Benzema", number: 9 },
      { id: "ronaldo", name: "Cristiano Ronaldo", number: 7 },
      { id: "casilla", name: "Kiko Casilla", number: 13, sub: true },
      { id: "danilo", name: "Danilo", number: 23, sub: true },
      { id: "kovacic", name: "Mateo Kovačić", number: 16, sub: true },
      { id: "isco", name: "Isco", number: 22, sub: true },
      { id: "asensio", name: "Marco Asensio", number: 20, sub: true },
      { id: "james", name: "James Rodríguez", number: 10, sub: true },
      { id: "morata", name: "Álvaro Morata", number: 21, sub: true },
    ],
  },
  awayTeam: {
    id: "bar",
    name: "Barcelona",
    colors: { primary: "#a50044", secondary: "#004d98" },
    players: [
      { id: "ter-stegen", name: "Marc-André ter Stegen", number: 1 },
      { id: "sergi-roberto", name: "Sergi Roberto", number: 20 },
      { id: "pique", name: "Gerard Piqué", number: 3 },
      { id: "umtiti", name: "Samuel Umtiti", number: 23 },
      { id: "alba", name: "Jordi Alba", number: 18 },
      { id: "rakitic", name: "Ivan Rakitić", number: 4 },
      { id: "busquets", name: "Sergio Busquets", number: 5 },
      { id: "iniesta", name: "Andrés Iniesta", number: 8 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "suarez", name: "Luis Suárez", number: 9 },
      { id: "alcacer", name: "Paco Alcácer", number: 17 },
      { id: "cillessen", name: "Jasper Cillessen", number: 13, sub: true },
      { id: "mascherano", name: "Javier Mascherano", number: 14, sub: true },
      { id: "digne", name: "Lucas Digne", number: 19, sub: true },
      { id: "d-suarez", name: "Denis Suárez", number: 6, sub: true },
      { id: "gomes", name: "André Gomes", number: 21, sub: true },
      { id: "alena", name: "Carles Aleñá", number: 28, sub: true },
      { id: "turan", name: "Arda Turan", number: 7, sub: true },
    ],
  },
  finalScore: { home: 2, away: 3 },
  events: [
    // Marcelo's cross, Ramos's shot hit the post, Casemiro tapped in the rebound.
    { type: "goal", team: "home", minute: 28, extra: 0, scorer: "casemiro", assist: null, ownGoal: false },
    // Rakitić's pass at the edge of the box; Messi went past the defenders and slotted past Navas.
    { type: "goal", team: "away", minute: 33, extra: 0, scorer: "messi", assist: "rakitic", ownGoal: false },
    // A left-footed strike from well outside the box.
    { type: "goal", team: "away", minute: 73, extra: 0, scorer: "rakitic", assist: null, ownGoal: false },
    // Marcelo's cross, James's near-post strike.
    { type: "goal", team: "home", minute: 85, extra: 0, scorer: "james", assist: "marcelo", ownGoal: false },
    // Sergi Roberto's run, André Gomes, Jordi Alba's ball to Messi in the box.
    { type: "goal", team: "away", minute: 90, extra: 2, scorer: "messi", assist: "alba", ownGoal: false },
  ],
};
