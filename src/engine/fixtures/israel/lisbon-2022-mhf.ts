// UEFA Champions League 2022–23, Group H, matchday 1: Benfica 2–0 Maccabi Haifa,
// 6 September 2022, Estádio da Luz, Lisbon.
//
// Sources:
// - ESPN line-ups page (gameId 652593): starting XI and full bench with
//   numbers, substitutions, goals with minutes, venue.
// - TNT Sports live-lineup page (mtc1351217) and myKhel line-up page: XI and
//   full bench with numbers (12 substitutes each, same players as ESPN).
// - UEFA.com group-stage recap of Benfica: score, scorers, minutes.
// - DFB data centre: both XIs with numbers, substitutions, goals with minutes.
// - Walla Sport and Sport1 (Maariv), in Hebrew, PortuGOAL and Times of Israel:
//   how each goal came about.
//
// Assists:
// - Rafa Silva: Grimaldo's cross (Walla, Sport1, PortuGOAL, Times of Israel, Yahoo).
// - Grimaldo: no passer named in Walla, PortuGOAL, Times of Israel or Yahoo, so null.
//
// Uncertain:
// - Rafa Silva's minute: 50 (UEFA.com, TNT, DFB, Walla, Sport1, PortuGOAL) or
//   49 (ESPN, Sporting Life, Times of Israel). 50 used.
// - Grimaldo's minute: 54 (UEFA.com, ESPN, DFB, Sporting Life, Walla) or 55
//   (TNT, PortuGOAL); Sport1 prints both. 54 used.
//   The user confirmed 50 and 54 on Transfermarkt.
// - Name spellings: Haifa names follow haifa-2022-juv.ts. Here "Mishpati"
//   (TNT, Wikipedia) is also "Mashpati" (ESPN, myKhel), "Levi" (ESPN) is "Levy" (TNT),
//   and "Inon Eliyahu" (Wikipedia) is "Yinon" (myKhel). "Odysseas
//   Vlachodimos" is "Odisseas" in myKhel and DFB.

import type { Match } from "../../types";

export const lisbon2022Mhf: Match = {
  id: "2022-09-06-ucl-group-ben-hai",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group H",
  date: "2022-09-06",
  venue: "Estádio da Luz, Lisbon",
  // Hint: matchday 1 and the venue (ESPN, Walla); wording by the user. Approved by the user.
  hint: "Haifa open their Champions League group stage at the Stadium of Light in Lisbon.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 3, score: 2, scorers: 2 },
  homeTeam: {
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
      { id: "enzo-fernandez", name: "Enzo Fernández", number: 13 },
      { id: "neres", name: "David Neres", number: 7 },
      { id: "rafa-silva", name: "Rafa Silva", number: 27 },
      { id: "joao-mario", name: "João Mário", number: 20 },
      { id: "goncalo-ramos", name: "Gonçalo Ramos", number: 88 },
      { id: "gilberto", name: "Gilberto", number: 2, sub: true },
      { id: "aursnes", name: "Fredrik Aursnes", number: 8, sub: true },
      { id: "diogo-goncalves", name: "Diogo Gonçalves", number: 17, sub: true },
      { id: "pinho", name: "Rodrigo Pinho", number: 18, sub: true },
      { id: "chiquinho", name: "Chiquinho", number: 22, sub: true },
      { id: "ristic", name: "Mihailo Ristić", number: 23, sub: true },
      { id: "brooks", name: "John Brooks", number: 25, sub: true },
      { id: "musa", name: "Petar Musa", number: 33, sub: true },
      { id: "araujo", name: "Henrique Araújo", number: 39, sub: true },
      { id: "paulo-bernardo", name: "Paulo Bernardo", number: 55, sub: true },
      { id: "helton-leite", name: "Helton Leite", number: 77, sub: true },
      { id: "draxler", name: "Julian Draxler", number: 93, sub: true },
    ],
  },
  awayTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "cohen", name: "Josh Cohen", number: 44 },
      { id: "sundgren", name: "Daniel Sundgren", number: 2 },
      { id: "batubinsika", name: "Dylan Batubinsika", number: 19 },
      { id: "seck", name: "Abdoulaye Seck", number: 30 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "haziza", name: "Dolev Haziza", number: 8 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "lavi", name: "Neta Lavi", number: 6 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "david", name: "Dean David", number: 21 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "atzili", name: "Omer Atzili", number: 7, sub: true },
      { id: "tchibota", name: "Mavis Tchibota", number: 11, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16, sub: true },
      { id: "podgoreanu", name: "Suf Podgoreanu", number: 17, sub: true },
      { id: "cornud", name: "Pierre Cornud", number: 27, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
    ],
  },
  finalScore: { home: 2, away: 0 },
  events: [
    // Grimaldo's cross from the left, Rafa finished from close range.
    { type: "goal", team: "home", minute: 50, extra: 0, scorer: "rafa-silva", assist: "grimaldo", ownGoal: false },
    // Grimaldo moved forward and shot from about 25 metres, in off the crossbar.
    { type: "goal", team: "home", minute: 54, extra: 0, scorer: "grimaldo", assist: null, ownGoal: false },
  ],
};
