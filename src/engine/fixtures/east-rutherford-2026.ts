// 2026 FIFA World Cup final: Spain 1–0 Argentina, after extra time.
// Wikipedia: Argentina "failed to register a single shot in regulation
// time, a first for a World Cup final"; Emiliano Martínez's 11 saves "set a
// record for the most saves by a goalkeeper in a World Cup final".
//
// Checked against Wikipedia "2026 FIFA World Cup final" (line-up box quoted)
// and TNT Sports (mtc1579519): both agree on both starting XIs, shirt
// numbers, the used substitutes, extra time and the goal.
// - 106' Ferran Torres: Wikipedia "from a Nico Williams header"; TNT's
//   report: Williams headed down Pedro Porro's cross.
// Uncertain:
// - Goal minute: 106' (Wikipedia, TNT header) or 107' (TNT commentary).
// - Unused substitutes: TNT only (Wikipedia lists only those who came on).
//   TNT gives initials, so their full names are the players' usual names;
//   "J. López" is written as printed (no source gives his first name).
// - Enzo Fernández was sent off (second yellow, 90+3', Wikipedia). Paredes:
//   TNT's report says he was shown a red card after the final whistle;
//   Wikipedia says FIFA's match report did not penalise him.

import type { Match } from "../types";

export const eastRutherford2026: Match = {
  id: "2026-07-19-wc-final-esp-arg",
  competitionId: "wc",
  competition: "FIFA World Cup — Final",
  date: "2026-07-19",
  venue: "MetLife Stadium, East Rutherford",
  // ESPN: Argentina could not become "the first team to repeat as World Cup
  // champions in 64 years". Hint chosen by the user.
  hint: "Messi's bid for back-to-back world titles.",
  // difficulty-rater, approved by the user 2026-12-24 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 1 },
  homeTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "simon", name: "Unai Simón", number: 23 },
      { id: "porro", name: "Pedro Porro", number: 12 },
      { id: "cubarsi", name: "Pau Cubarsí", number: 22 },
      { id: "laporte", name: "Aymeric Laporte", number: 14 },
      { id: "cucurella", name: "Marc Cucurella", number: 24 },
      { id: "rodri", name: "Rodri", number: 16 },
      { id: "olmo", name: "Dani Olmo", number: 10 },
      { id: "ruiz", name: "Fabián Ruiz", number: 8 },
      { id: "yamal", name: "Lamine Yamal", number: 19 },
      { id: "oyarzabal", name: "Mikel Oyarzabal", number: 21 },
      { id: "baena", name: "Álex Baena", number: 15 },
      { id: "f-torres", name: "Ferran Torres", number: 7, sub: true },
      { id: "pedri", name: "Pedri", number: 20, sub: true },
      { id: "merino", name: "Mikel Merino", number: 6, sub: true },
      { id: "n-williams", name: "Nico Williams", number: 17, sub: true },
      { id: "zubimendi", name: "Martín Zubimendi", number: 18, sub: true },
      { id: "e-garcia", name: "Eric García", number: 4, sub: true },
      { id: "raya", name: "David Raya", number: 1, sub: true },
      { id: "pubill", name: "Marc Pubill", number: 2, sub: true },
      { id: "grimaldo", name: "Álex Grimaldo", number: 3, sub: true },
      { id: "llorente", name: "Marcos Llorente", number: 5, sub: true },
      { id: "gavi", name: "Gavi", number: 9, sub: true },
      { id: "pino", name: "Yeremy Pino", number: 11, sub: true },
      { id: "j-garcia", name: "Joan García", number: 13, sub: true },
      { id: "munoz", name: "Víctor Muñoz", number: 25, sub: true },
      { id: "iglesias", name: "Borja Iglesias", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "e-martinez", name: "Emiliano Martínez", number: 23 },
      { id: "montiel", name: "Gonzalo Montiel", number: 4 },
      { id: "romero", name: "Cristian Romero", number: 13 },
      { id: "li-martinez", name: "Lisandro Martínez", number: 6 },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3 },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7 },
      { id: "e-fernandez", name: "Enzo Fernández", number: 24 },
      { id: "mac-allister", name: "Alexis Mac Allister", number: 20 },
      { id: "gonzalez", name: "Nicolás González", number: 15 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "alvarez", name: "Julián Álvarez", number: 9 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19, sub: true },
      { id: "paredes", name: "Leandro Paredes", number: 5, sub: true },
      { id: "molina", name: "Nahuel Molina", number: 26, sub: true },
      { id: "medina", name: "Facundo Medina", number: 25, sub: true },
      { id: "simeone", name: "Giuliano Simeone", number: 17, sub: true },
      { id: "senesi", name: "Marcos Senesi", number: 2, sub: true },
      { id: "musso", name: "Juan Musso", number: 1, sub: true },
      { id: "barco", name: "Valentín Barco", number: 8, sub: true },
      { id: "lo-celso", name: "Giovani Lo Celso", number: 11, sub: true },
      { id: "rulli", name: "Gerónimo Rulli", number: 12, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
      { id: "almada", name: "Thiago Almada", number: 16, sub: true },
      { id: "paz", name: "Nico Paz", number: 18, sub: true },
      { id: "j-lopez", name: "J. López", number: 21, sub: true },
      { id: "la-martinez", name: "Lautaro Martínez", number: 22, sub: true },
    ],
  },
  finalScore: { home: 1, away: 0 },
  extraTime: true,
  events: [
    // Nico Williams's header (Wikipedia, TNT).
    { type: "goal", team: "home", minute: 106, extra: 0, scorer: "f-torres", assist: "n-williams", ownGoal: false },
  ],
};
