// UEFA Euro 2016 final: Portugal 1–0 France after extra time. Ronaldo went
// off injured in the first half (Wikipedia, UEFA, AP).
//
// Checked against Wikipedia "UEFA Euro 2016 final" (the Details box and the
// match summary) and ESPN (gameId 438154, line-ups, commentary and the AP
// report): both agree on both starting XIs, shirt numbers, the used
// substitutes and the goal minute. Extra time: Wikipedia ("aet"), ESPN
// ("AET"), UEFA.com ("Classics: 2016 final", "109th-minute winner").
// João Moutinho's pass for Éder: ESPN's commentary ("Assisted by João
// Moutinho") and Transfermarkt (checked by the user); Wikipedia, UEFA and AP
// don't name the passer.
// Uncertain:
// - Unused substitutes (9 each): ESPN only; Wikipedia lists only the players
//   who came on. ESPN gives initials, so first names are the players' usual
//   names.

import type { Match } from "../types";

export const saintDenis2016: Match = {
  id: "2016-07-10-euro-final-por-fra",
  pool: "daily",
  competitionId: "euro",
  competition: "UEFA European Championship — Final",
  date: "2016-07-10",
  venue: "Stade de France, Saint-Denis",
  // Ronaldo went off injured (Wikipedia, UEFA, AP); Éder, a substitute,
  // scored the only goal. Approved by the user.
  hint: "Ronaldo's early injury and the unlikely hero.",
  // difficulty-rater, approved by the user 2026-12-05 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 3 },
  homeTeam: {
    id: "por",
    name: "Portugal",
    colors: { primary: "#da291c", secondary: "#046a38" },
    players: [
      { id: "rui-patricio", name: "Rui Patrício", number: 1 },
      { id: "cedric", name: "Cédric Soares", number: 21 },
      { id: "pepe", name: "Pepe", number: 3 },
      { id: "fonte", name: "José Fonte", number: 4 },
      { id: "guerreiro", name: "Raphaël Guerreiro", number: 5 },
      { id: "w-carvalho", name: "William Carvalho", number: 14 },
      { id: "renato-sanches", name: "Renato Sanches", number: 16 },
      { id: "adrien-silva", name: "Adrien Silva", number: 23 },
      { id: "joao-mario", name: "João Mário", number: 10 },
      { id: "nani", name: "Nani", number: 17 },
      { id: "ronaldo", name: "Cristiano Ronaldo", number: 7 },
      { id: "quaresma", name: "Ricardo Quaresma", number: 20, sub: true },
      { id: "moutinho", name: "João Moutinho", number: 8, sub: true },
      { id: "eder", name: "Éder", number: 9, sub: true },
      { id: "eliseu", name: "Eliseu", number: 19, sub: true },
      { id: "r-carvalho", name: "Ricardo Carvalho", number: 6, sub: true },
      { id: "andre-gomes", name: "André Gomes", number: 15, sub: true },
      { id: "vieirinha", name: "Vieirinha", number: 11, sub: true },
      { id: "danilo", name: "Danilo Pereira", number: 13, sub: true },
      { id: "bruno-alves", name: "Bruno Alves", number: 2, sub: true },
      { id: "rafa-silva", name: "Rafa Silva", number: 18, sub: true },
      { id: "lopes", name: "Anthony Lopes", number: 12, sub: true },
      { id: "eduardo", name: "Eduardo", number: 22, sub: true },
    ],
  },
  awayTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "lloris", name: "Hugo Lloris", number: 1 },
      { id: "sagna", name: "Bacary Sagna", number: 19 },
      { id: "koscielny", name: "Laurent Koscielny", number: 21 },
      { id: "umtiti", name: "Samuel Umtiti", number: 22 },
      { id: "evra", name: "Patrice Evra", number: 3 },
      { id: "sissoko", name: "Moussa Sissoko", number: 18 },
      { id: "pogba", name: "Paul Pogba", number: 15 },
      { id: "matuidi", name: "Blaise Matuidi", number: 14 },
      { id: "payet", name: "Dimitri Payet", number: 8 },
      { id: "griezmann", name: "Antoine Griezmann", number: 7 },
      { id: "giroud", name: "Olivier Giroud", number: 9 },
      { id: "coman", name: "Kingsley Coman", number: 20, sub: true },
      { id: "gignac", name: "André-Pierre Gignac", number: 10, sub: true },
      { id: "martial", name: "Anthony Martial", number: 11, sub: true },
      { id: "mangala", name: "Eliaquim Mangala", number: 13, sub: true },
      { id: "costil", name: "Benoît Costil", number: 23, sub: true },
      { id: "cabaye", name: "Yohan Cabaye", number: 6, sub: true },
      { id: "kante", name: "N'Golo Kanté", number: 5, sub: true },
      { id: "jallet", name: "Christophe Jallet", number: 2, sub: true },
      { id: "rami", name: "Adil Rami", number: 4, sub: true },
      { id: "digne", name: "Lucas Digne", number: 17, sub: true },
      { id: "schneiderlin", name: "Morgan Schneiderlin", number: 12, sub: true },
      { id: "mandanda", name: "Steve Mandanda", number: 16, sub: true },
    ],
  },
  finalScore: { home: 1, away: 0 },
  extraTime: true,
  events: [
    // A low shot from outside the box (Wikipedia, UEFA, ESPN); João
    // Moutinho's pass (ESPN commentary, Transfermarkt).
    { type: "goal", team: "home", minute: 109, extra: 0, scorer: "eder", assist: "moutinho", ownGoal: false },
  ],
};
