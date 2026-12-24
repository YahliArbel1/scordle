// UEFA Euro 2012 final: Spain 4–0 Italy. UEFA: "a EURO final record result",
// and Spain's "hat-trick of tournament triumphs"; Wikipedia: "the greatest
// margin of victory in European Championship final history".
//
// Checked against ESPN (gameId 346764) and TNT Sports (mtc413778): both agree
// on both starting XIs, shirt numbers, the full benches and the substitutions.
// Assists from the UEFA.com match report, ESPN's commentary and Wikipedia.
// - 14' Silva: UEFA "met Cesc Fàbregas's delivery"; Wikipedia.
// - 41' Alba: UEFA "Xavi Hernández's through ball"; Wikipedia.
// - 84' Torres: ESPN commentary "Assisted by Xavi with a through ball";
//   Wikipedia.
// - 88' Mata: ESPN commentary; UEFA "Torres selflessly teed up Juan Mata".
// Uncertain:
// - Wikipedia's line-ups and assists were read only through the fetch tool's
//   summary, not quoted text.
// - ESPN and TNT give initials, so full names are the players' usual names.

import type { Match } from "../types";

export const kyiv2012: Match = {
  id: "2012-07-01-euro-final-esp-ita",
  competitionId: "euro",
  competition: "UEFA European Championship — Final",
  date: "2012-07-01",
  venue: "Olympic Stadium, Kyiv",
  // UEFA: Spain's "hat-trick of tournament triumphs". Approved by the user.
  hint: "Spain's third major title in a row.",
  // difficulty-rater proposed fame 1 (easy); the user chose medium, so
  // fame 2. Approved by the user 2026-12-24 (medium).
  difficultyRating: { fame: 2, score: 1, scorers: 2 },
  homeTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "casillas", name: "Iker Casillas", number: 1 },
      { id: "arbeloa", name: "Álvaro Arbeloa", number: 17 },
      { id: "pique", name: "Gerard Piqué", number: 3 },
      { id: "ramos", name: "Sergio Ramos", number: 15 },
      { id: "alba", name: "Jordi Alba", number: 18 },
      { id: "busquets", name: "Sergio Busquets", number: 16 },
      { id: "xavi", name: "Xavi", number: 8 },
      { id: "alonso", name: "Xabi Alonso", number: 14 },
      { id: "iniesta", name: "Andrés Iniesta", number: 6 },
      { id: "silva", name: "David Silva", number: 21 },
      { id: "fabregas", name: "Cesc Fàbregas", number: 10 },
      { id: "albiol", name: "Raúl Albiol", number: 2, sub: true },
      { id: "javi-martinez", name: "Javi Martínez", number: 4, sub: true },
      { id: "juanfran", name: "Juanfran", number: 5, sub: true },
      { id: "pedro", name: "Pedro", number: 7, sub: true },
      { id: "torres", name: "Fernando Torres", number: 9, sub: true },
      { id: "negredo", name: "Álvaro Negredo", number: 11, sub: true },
      { id: "valdes", name: "Víctor Valdés", number: 12, sub: true },
      { id: "mata", name: "Juan Mata", number: 13, sub: true },
      { id: "llorente", name: "Fernando Llorente", number: 19, sub: true },
      { id: "cazorla", name: "Santi Cazorla", number: 20, sub: true },
      { id: "navas", name: "Jesús Navas", number: 22, sub: true },
      { id: "reina", name: "Pepe Reina", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "ita",
    name: "Italy",
    colors: { primary: "#0064aa", secondary: "#ffffff" },
    players: [
      { id: "buffon", name: "Gianluigi Buffon", number: 1 },
      { id: "abate", name: "Ignazio Abate", number: 7 },
      { id: "barzagli", name: "Andrea Barzagli", number: 15 },
      { id: "bonucci", name: "Leonardo Bonucci", number: 19 },
      { id: "chiellini", name: "Giorgio Chiellini", number: 3 },
      { id: "pirlo", name: "Andrea Pirlo", number: 21 },
      { id: "marchisio", name: "Claudio Marchisio", number: 8 },
      { id: "de-rossi", name: "Daniele De Rossi", number: 16 },
      { id: "montolivo", name: "Riccardo Montolivo", number: 18 },
      { id: "cassano", name: "Antonio Cassano", number: 10 },
      { id: "balotelli", name: "Mario Balotelli", number: 9 },
      { id: "maggio", name: "Christian Maggio", number: 2, sub: true },
      { id: "ogbonna", name: "Angelo Ogbonna", number: 4, sub: true },
      { id: "motta", name: "Thiago Motta", number: 5, sub: true },
      { id: "balzaretti", name: "Federico Balzaretti", number: 6, sub: true },
      { id: "di-natale", name: "Antonio Di Natale", number: 11, sub: true },
      { id: "sirigu", name: "Salvatore Sirigu", number: 12, sub: true },
      { id: "giaccherini", name: "Emanuele Giaccherini", number: 13, sub: true },
      { id: "de-sanctis", name: "Morgan De Sanctis", number: 14, sub: true },
      { id: "borini", name: "Fabio Borini", number: 17, sub: true },
      { id: "giovinco", name: "Sebastian Giovinco", number: 20, sub: true },
      { id: "diamanti", name: "Alessandro Diamanti", number: 22, sub: true },
      { id: "nocerino", name: "Antonio Nocerino", number: 23, sub: true },
    ],
  },
  finalScore: { home: 4, away: 0 },
  events: [
    { type: "goal", team: "home", minute: 14, extra: 0, scorer: "silva", assist: "fabregas", ownGoal: false },
    { type: "goal", team: "home", minute: 41, extra: 0, scorer: "alba", assist: "xavi", ownGoal: false },
    { type: "goal", team: "home", minute: 84, extra: 0, scorer: "torres", assist: "xavi", ownGoal: false },
    { type: "goal", team: "home", minute: 88, extra: 0, scorer: "mata", assist: "torres", ownGoal: false },
  ],
};
