// 2014 FIFA World Cup final: Germany 1–0 Argentina after extra time. Götze,
// a substitute, scored the only goal.
//
// Checked against Wikipedia "2014 FIFA World Cup final" (the Details box and
// the match summary), ESPN (gameId 383239: line-ups and both benches) and
// the DFB data center (starting XIs, numbers and the substitutions): all
// agree on both starting XIs, shirt numbers and the substitutes who came on.
// Wikipedia: Khedira was injured in the warm-up and Kramer started instead.
// Extra time: Wikipedia ("aet"; "it remained 0–0 at half time", no goal
// until extra time), ESPN ("AET").
// - Götze: Schürrle's cross (Wikipedia, ESPN's report "Andre Schurrle's
//   cross", The FA's report).
// Uncertain:
// - Unused substitutes (7 Germany, 9 Argentina): ESPN only. ESPN gives
//   initials, so first names are the players' usual names.
// - Lavezzi's substitution: 46' (Wikipedia) or 45' (ESPN); not stored.

import type { Match } from "../types";

export const rio2014: Match = {
  id: "2014-07-13-wc-final-ger-arg",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Final",
  date: "2014-07-13",
  venue: "Maracanã, Rio de Janeiro",
  // Written by the user.
  hint: "Messi's first World Cup final.",
  // difficulty-rater, approved by the user 2026-12-05 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 1 },
  homeTeam: {
    id: "ger",
    name: "Germany",
    colors: { primary: "#ffffff", secondary: "#000000" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "lahm", name: "Philipp Lahm", number: 16 },
      { id: "boateng", name: "Jérôme Boateng", number: 20 },
      { id: "hummels", name: "Mats Hummels", number: 5 },
      { id: "howedes", name: "Benedikt Höwedes", number: 4 },
      { id: "kramer", name: "Christoph Kramer", number: 23 },
      { id: "schweinsteiger", name: "Bastian Schweinsteiger", number: 7 },
      { id: "kroos", name: "Toni Kroos", number: 18 },
      { id: "muller", name: "Thomas Müller", number: 13 },
      { id: "klose", name: "Miroslav Klose", number: 11 },
      { id: "ozil", name: "Mesut Özil", number: 8 },
      { id: "schurrle", name: "André Schürrle", number: 9, sub: true },
      { id: "gotze", name: "Mario Götze", number: 19, sub: true },
      { id: "mertesacker", name: "Per Mertesacker", number: 17, sub: true },
      { id: "zieler", name: "Ron-Robert Zieler", number: 12, sub: true },
      { id: "draxler", name: "Julian Draxler", number: 14, sub: true },
      { id: "ginter", name: "Matthias Ginter", number: 3, sub: true },
      { id: "grosskreutz", name: "Kevin Großkreutz", number: 2, sub: true },
      { id: "podolski", name: "Lukas Podolski", number: 10, sub: true },
      { id: "weidenfeller", name: "Roman Weidenfeller", number: 22, sub: true },
      { id: "durm", name: "Erik Durm", number: 15, sub: true },
    ],
  },
  awayTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "romero", name: "Sergio Romero", number: 1 },
      { id: "zabaleta", name: "Pablo Zabaleta", number: 4 },
      { id: "demichelis", name: "Martín Demichelis", number: 15 },
      { id: "garay", name: "Ezequiel Garay", number: 2 },
      { id: "rojo", name: "Marcos Rojo", number: 16 },
      { id: "mascherano", name: "Javier Mascherano", number: 14 },
      { id: "biglia", name: "Lucas Biglia", number: 6 },
      { id: "e-perez", name: "Enzo Pérez", number: 8 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "lavezzi", name: "Ezequiel Lavezzi", number: 22 },
      { id: "higuain", name: "Gonzalo Higuaín", number: 9 },
      { id: "aguero", name: "Sergio Agüero", number: 20, sub: true },
      { id: "palacio", name: "Rodrigo Palacio", number: 18, sub: true },
      { id: "gago", name: "Fernando Gago", number: 5, sub: true },
      { id: "basanta", name: "José Basanta", number: 23, sub: true },
      { id: "andujar", name: "Mariano Andújar", number: 21, sub: true },
      { id: "orion", name: "Agustín Orión", number: 12, sub: true },
      { id: "r-alvarez", name: "Ricardo Álvarez", number: 19, sub: true },
      { id: "campagnaro", name: "Hugo Campagnaro", number: 3, sub: true },
      { id: "a-fernandez", name: "Augusto Fernández", number: 13, sub: true },
      { id: "m-rodriguez", name: "Maxi Rodríguez", number: 11, sub: true },
      { id: "di-maria", name: "Ángel Di María", number: 7, sub: true },
      { id: "f-fernandez", name: "Federico Fernández", number: 17, sub: true },
    ],
  },
  finalScore: { home: 1, away: 0 },
  extraTime: true,
  events: [
    // Schürrle's cross (Wikipedia, ESPN, The FA).
    { type: "goal", team: "home", minute: 113, extra: 0, scorer: "gotze", assist: "schurrle", ownGoal: false },
  ],
};
