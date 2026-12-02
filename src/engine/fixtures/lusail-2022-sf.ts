// 2022 FIFA World Cup, semi-final: Argentina 3–0 Croatia. Messi scored a
// penalty and set up Álvarez's second goal after twisting past Gvardiol.
//
// Checked against Wikipedia "2022 FIFA World Cup knockout stage" (no article
// of its own) and ESPN (gameId 633847, line-ups and the AP report): both agree
// on both starting XIs, shirt numbers, the used substitutes and the goal
// minutes.
// Uncertain:
// - Unused substitutes (7 Argentina, 10 Croatia): ESPN only; Wikipedia lists
//   only the players who came on. ESPN gives initials, so first names are the
//   players' usual names.
// - Álvarez's first goal: a solo run with no assist in Wikipedia ("ran
//   through several Croatian defenders") and Sky Sports ("having carried the
//   ball from his own half"); only AP says the run "started after he
//   collected Messi's short pass". No assist, by the majority.
// - Messi's assist for the second: Wikipedia, AP, and ESPN's commentary
//   ("Assisted by Lionel Messi").
// - Croatia's half-time substitutions: 46' (Wikipedia) or 45' (ESPN).

import type { Match } from "../types";

export const lusail2022Sf: Match = {
  id: "2022-12-13-wc-sf-arg-cro",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Semi-final",
  date: "2022-12-13",
  venue: "Lusail Stadium, Lusail",
  // Wikipedia: "Messi twisted past Gvardiol on the byline". Approved by the user.
  hint: "Messi twisting past Gvardiol.",
  // difficulty-rater, approved by the user 2026-12-02 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "e-martinez", name: "Emiliano Martínez", number: 23 },
      { id: "molina", name: "Nahuel Molina", number: 26 },
      { id: "romero", name: "Cristian Romero", number: 13 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19 },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3 },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7 },
      { id: "paredes", name: "Leandro Paredes", number: 5 },
      { id: "e-fernandez", name: "Enzo Fernández", number: 24 },
      { id: "mac-allister", name: "Alexis Mac Allister", number: 20 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "alvarez", name: "Julián Álvarez", number: 9 },
      { id: "l-martinez", name: "Lisandro Martínez", number: 25, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
      { id: "dybala", name: "Paulo Dybala", number: 21, sub: true },
      { id: "correa", name: "Ángel Correa", number: 15, sub: true },
      { id: "foyth", name: "Juan Foyth", number: 2, sub: true },
      { id: "almada", name: "Thiago Almada", number: 16, sub: true },
      { id: "g-rodriguez", name: "Guido Rodríguez", number: 18, sub: true },
      { id: "armani", name: "Franco Armani", number: 1, sub: true },
      { id: "rulli", name: "Gerónimo Rulli", number: 12, sub: true },
      { id: "di-maria", name: "Ángel Di María", number: 11, sub: true },
      { id: "lautaro", name: "Lautaro Martínez", number: 22, sub: true },
      { id: "pezzella", name: "Germán Pezzella", number: 6, sub: true },
    ],
  },
  awayTeam: {
    id: "cro",
    name: "Croatia",
    colors: { primary: "#ff0000", secondary: "#ffffff" },
    players: [
      { id: "livakovic", name: "Dominik Livaković", number: 1 },
      { id: "juranovic", name: "Josip Juranović", number: 22 },
      { id: "lovren", name: "Dejan Lovren", number: 6 },
      { id: "gvardiol", name: "Joško Gvardiol", number: 20 },
      { id: "sosa", name: "Borna Sosa", number: 19 },
      { id: "brozovic", name: "Marcelo Brozović", number: 11 },
      { id: "modric", name: "Luka Modrić", number: 10 },
      { id: "kovacic", name: "Mateo Kovačić", number: 8 },
      { id: "pasalic", name: "Mario Pašalić", number: 15 },
      { id: "kramaric", name: "Andrej Kramarić", number: 9 },
      { id: "perisic", name: "Ivan Perišić", number: 4 },
      { id: "orsic", name: "Mislav Oršić", number: 18, sub: true },
      { id: "vlasic", name: "Nikola Vlašić", number: 13, sub: true },
      { id: "petkovic", name: "Bruno Petković", number: 16, sub: true },
      { id: "livaja", name: "Marko Livaja", number: 14, sub: true },
      { id: "majer", name: "Lovro Majer", number: 7, sub: true },
      { id: "sutalo", name: "Josip Šutalo", number: 24, sub: true },
      { id: "budimir", name: "Ante Budimir", number: 17, sub: true },
      { id: "stanisic", name: "Josip Stanišić", number: 2, sub: true },
      { id: "ivusic", name: "Ivica Ivušić", number: 23, sub: true },
      { id: "jakic", name: "Kristijan Jakić", number: 26, sub: true },
      { id: "erlic", name: "Martin Erlić", number: 5, sub: true },
      { id: "grbic", name: "Ivo Grbić", number: 12, sub: true },
      { id: "sucic", name: "Luka Sučić", number: 25, sub: true },
      { id: "vida", name: "Domagoj Vida", number: 21, sub: true },
      { id: "barisic", name: "Borna Barišić", number: 3, sub: true },
    ],
  },
  finalScore: { home: 3, away: 0 },
  events: [
    // Penalty, high into the top right corner.
    { type: "goal", team: "home", minute: 34, extra: 0, scorer: "messi", assist: null, ownGoal: false, kind: "penalty" },
    // A surging run from halfway through several Croatian defenders.
    { type: "goal", team: "home", minute: 39, extra: 0, scorer: "alvarez", assist: null, ownGoal: false },
    // Messi twisted past Gvardiol on the byline and teed the ball up for Álvarez.
    { type: "goal", team: "home", minute: 69, extra: 0, scorer: "alvarez", assist: "messi", ownGoal: false },
  ],
};
