// 2022 FIFA World Cup, quarter-final: Netherlands 2–2 Argentina, after
// extra time; Argentina won 4–3 on penalties. Wikipedia: "referred to as
// the 'Battle of Lusail'", with a "FIFA World Cup record 18 yellow cards".
//
// Checked against Wikipedia ("2022 FIFA World Cup knockout stage" and
// "Battle of Lusail", line-up and penalty boxes quoted) and ESPN (gameId
// 633844, line-ups, commentary and report): both agree on both starting XIs,
// shirt numbers, the used substitutes, the goals, extra time and every
// shootout kick.
// - 35' Molina: Messi's through ball (Wikipedia, ESPN).
// - 73' Messi: penalty, after Dumfries fouled Acuña (Wikipedia, ESPN).
// - 90+11' Weghorst: Koopmeiners's free kick played to him under the wall
//   (Wikipedia, ESPN).
// Uncertain:
// - 83' Weghorst: Berghuis's cross from Wikipedia only; ESPN's report says
//   "on 82".
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.

import type { Match } from "../types";

export const lusail2022Qf: Match = {
  id: "2022-12-09-wc-qf-ned-arg",
  competitionId: "wc",
  competition: "FIFA World Cup — Quarter-final",
  date: "2022-12-09",
  venue: "Lusail Stadium, Lusail",
  hint: "'The Battle of Lusail', and Weghorst's surprise free-kick goal at the end.",
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "ned",
    name: "Netherlands",
    colors: { primary: "#f36c21", secondary: "#ffffff" },
    players: [
      { id: "noppert", name: "Andries Noppert", number: 23 },
      { id: "timber", name: "Jurriën Timber", number: 2 },
      { id: "van-dijk", name: "Virgil van Dijk", number: 4 },
      { id: "ake", name: "Nathan Aké", number: 5 },
      { id: "dumfries", name: "Denzel Dumfries", number: 22 },
      { id: "blind", name: "Daley Blind", number: 17 },
      { id: "de-roon", name: "Marten de Roon", number: 15 },
      { id: "f-de-jong", name: "Frenkie de Jong", number: 21 },
      { id: "gakpo", name: "Cody Gakpo", number: 8 },
      { id: "depay", name: "Memphis Depay", number: 10 },
      { id: "bergwijn", name: "Steven Bergwijn", number: 7 },
      { id: "berghuis", name: "Steven Berghuis", number: 11, sub: true },
      { id: "koopmeiners", name: "Teun Koopmeiners", number: 20, sub: true },
      { id: "l-de-jong", name: "Luuk de Jong", number: 9, sub: true },
      { id: "weghorst", name: "Wout Weghorst", number: 19, sub: true },
      { id: "lang", name: "Noa Lang", number: 12, sub: true },
      { id: "frimpong", name: "Jeremie Frimpong", number: 26, sub: true },
      { id: "janssen", name: "Vincent Janssen", number: 18, sub: true },
      { id: "klaassen", name: "Davy Klaassen", number: 14, sub: true },
      { id: "pasveer", name: "Remko Pasveer", number: 1, sub: true },
      { id: "de-ligt", name: "Matthijs de Ligt", number: 3, sub: true },
      { id: "taylor", name: "Kenneth Taylor", number: 24, sub: true },
      { id: "bijlow", name: "Justin Bijlow", number: 13, sub: true },
      { id: "malacia", name: "Tyrell Malacia", number: 16, sub: true },
      { id: "simons", name: "Xavi Simons", number: 25, sub: true },
      { id: "de-vrij", name: "Stefan de Vrij", number: 6, sub: true },
    ],
  },
  awayTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "e-martinez", name: "Emiliano Martínez", number: 23 },
      { id: "romero", name: "Cristian Romero", number: 13 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19 },
      { id: "li-martinez", name: "Lisandro Martínez", number: 25 },
      { id: "molina", name: "Nahuel Molina", number: 26 },
      { id: "acuna", name: "Marcos Acuña", number: 8 },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7 },
      { id: "e-fernandez", name: "Enzo Fernández", number: 24 },
      { id: "mac-allister", name: "Alexis Mac Allister", number: 20 },
      { id: "alvarez", name: "Julián Álvarez", number: 9 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "paredes", name: "Leandro Paredes", number: 5, sub: true },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3, sub: true },
      { id: "pezzella", name: "Germán Pezzella", number: 6, sub: true },
      { id: "la-martinez", name: "Lautaro Martínez", number: 22, sub: true },
      { id: "montiel", name: "Gonzalo Montiel", number: 4, sub: true },
      { id: "di-maria", name: "Ángel Di María", number: 11, sub: true },
      { id: "g-rodriguez", name: "Guido Rodríguez", number: 18, sub: true },
      { id: "correa", name: "Ángel Correa", number: 15, sub: true },
      { id: "dybala", name: "Paulo Dybala", number: 21, sub: true },
      { id: "foyth", name: "Juan Foyth", number: 2, sub: true },
      { id: "armani", name: "Franco Armani", number: 1, sub: true },
      { id: "almada", name: "Thiago Almada", number: 16, sub: true },
      { id: "rulli", name: "Gerónimo Rulli", number: 12, sub: true },
      { id: "gomez", name: "Papu Gómez", number: 17, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
    ],
  },
  finalScore: { home: 2, away: 2 },
  extraTime: true,
  // Shootout: Wikipedia's penalty box and prose, and ESPN's commentary,
  // agree on every kick; the Netherlands kicked first.
  penalties: {
    home: 3,
    away: 4,
    kicks: [
      { team: "home", taker: "van-dijk", result: "saved" },
      { team: "away", taker: "messi", result: "scored" },
      { team: "home", taker: "berghuis", result: "saved" },
      { team: "away", taker: "paredes", result: "scored" },
      { team: "home", taker: "koopmeiners", result: "scored" },
      { team: "away", taker: "montiel", result: "scored" },
      { team: "home", taker: "weghorst", result: "scored" },
      { team: "away", taker: "e-fernandez", result: "missed" },
      { team: "home", taker: "l-de-jong", result: "scored" },
      { team: "away", taker: "la-martinez", result: "scored" },
    ],
  },
  events: [
    // Messi's through ball (Wikipedia, ESPN).
    { type: "goal", team: "away", minute: 35, extra: 0, scorer: "molina", assist: "messi", ownGoal: false },
    // Penalty, Dumfries's foul on Acuña.
    { type: "goal", team: "away", minute: 73, extra: 0, scorer: "messi", assist: null, ownGoal: false, kind: "penalty" },
    // Header from Berghuis's cross (Wikipedia).
    { type: "goal", team: "home", minute: 83, extra: 0, scorer: "weghorst", assist: "berghuis", ownGoal: false },
    // Koopmeiners's free kick played to him (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 90, extra: 11, scorer: "weghorst", assist: "koopmeiners", ownGoal: false },
  ],
};
