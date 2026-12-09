// 2021 Copa América final: Argentina 1–0 Brazil at the Maracanã. Di María
// scored the only goal.
//
// Checked against Wikipedia "2021 Copa América final" (the Details box and
// the match summary), ESPN (gameId 603182: line-ups, both benches, minutes)
// and Win Sports (winsports.co match page: line-ups and both full benches
// with numbers): all agree on both starting XIs, shirt numbers and the
// substitutes who came on. ESPN and Win Sports list Argentina first and
// agree on all twelve named substitutes per team (Wikipedia: "Maximum of
// twelve named substitutes"). Wikipedia lists only the substitutes who
// came on.
// - Di María: from Rodrigo De Paul's long pass (Wikipedia "receiving a long
//   pass from Rodrigo De Paul"; ESPN's report "a long ball forward from
//   Rodrigo De Paul, and Di Maria lobbed the stranded Ederson").
// Uncertain:
// - Unused Argentina substitutes: ESPN and Win Sports give initials only,
//   so first names (Agüero, Armani, Correa, Gómez, Marchesín, Lisandro
//   Martínez, Molina) are the players' usual names. Gómez is "A. Gómez"
//   on ESPN and "P. Gómez" on Win Sports.
// - Firmino's substitution: 46' (Wikipedia) or 45' (ESPN); Lodi and
//   Paquetá off at 76' (Wikipedia, ESPN) or 74' (Spanish Wikipedia); not
//   stored.
// - Some ESPN pages date the match 11 July (time zone); Wikipedia and
//   ESPN's main page say 10 July.

import type { Match } from "../types";

export const rio2021: Match = {
  id: "2021-07-10-copa-final-arg-bra",
  pool: "daily",
  competitionId: "copa",
  competition: "Copa América — Final",
  date: "2021-07-10",
  venue: "Maracanã, Rio de Janeiro",
  // ESPN"s report: "Lionel Messi won his first major title with Argentina".
  // Approved by the user.
  hint: "Messi's first major title with Argentina.",
  // difficulty-rater, approved by the user 2026-12-09 (easy).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "e-martinez", name: "Emiliano Martínez", number: 23 },
      { id: "montiel", name: "Gonzalo Montiel", number: 4 },
      { id: "romero", name: "Cristian Romero", number: 13 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19 },
      { id: "acuna", name: "Marcos Acuña", number: 8 },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7 },
      { id: "paredes", name: "Leandro Paredes", number: 5 },
      { id: "lo-celso", name: "Giovani Lo Celso", number: 20 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "lautaro-martinez", name: "Lautaro Martínez", number: 22 },
      { id: "di-maria", name: "Ángel Di María", number: 11 },
      { id: "g-rodriguez", name: "Guido Rodríguez", number: 18, sub: true },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3, sub: true },
      { id: "pezzella", name: "Germán Pezzella", number: 6, sub: true },
      { id: "n-gonzalez", name: "Nicolás González", number: 15, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
      { id: "aguero", name: "Sergio Agüero", number: 9, sub: true },
      { id: "armani", name: "Franco Armani", number: 1, sub: true },
      { id: "correa", name: "Ángel Correa", number: 21, sub: true },
      { id: "gomez", name: "Alejandro Gómez", number: 24, sub: true },
      { id: "marchesin", name: "Agustín Marchesín", number: 12, sub: true },
      { id: "lisandro-martinez", name: "Lisandro Martínez", number: 25, sub: true },
      { id: "molina", name: "Nahuel Molina", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "bra",
    name: "Brazil",
    colors: { primary: "#ffdc02", secondary: "#009c3b" },
    players: [
      { id: "ederson", name: "Ederson", number: 23 },
      { id: "danilo", name: "Danilo", number: 2 },
      { id: "marquinhos", name: "Marquinhos", number: 4 },
      { id: "thiago-silva", name: "Thiago Silva", number: 3 },
      { id: "lodi", name: "Renan Lodi", number: 16 },
      { id: "casemiro", name: "Casemiro", number: 5 },
      { id: "fred", name: "Fred", number: 8 },
      { id: "richarlison", name: "Richarlison", number: 7 },
      { id: "paqueta", name: "Lucas Paquetá", number: 17 },
      { id: "everton", name: "Everton", number: 19 },
      { id: "neymar", name: "Neymar", number: 10 },
      { id: "firmino", name: "Roberto Firmino", number: 20, sub: true },
      { id: "vinicius", name: "Vinícius Júnior", number: 18, sub: true },
      { id: "emerson", name: "Emerson Royal", number: 13, sub: true },
      { id: "gabriel-barbosa", name: "Gabriel Barbosa", number: 21, sub: true },
      { id: "alisson", name: "Alisson", number: 1, sub: true },
      { id: "alex-sandro", name: "Alex Sandro", number: 6, sub: true },
      { id: "militao", name: "Éder Militão", number: 14, sub: true },
      { id: "weverton", name: "Weverton", number: 12, sub: true },
      { id: "leo-ortiz", name: "Léo Ortiz", number: 22, sub: true },
      { id: "douglas-luiz", name: "Douglas Luiz", number: 25, sub: true },
      { id: "fabinho", name: "Fabinho", number: 15, sub: true },
      { id: "e-ribeiro", name: "Éverton Ribeiro", number: 11, sub: true },
    ],
  },
  finalScore: { home: 1, away: 0 },
  events: [
    // Rodrigo De Paul's long pass (Wikipedia, ESPN's report).
    { type: "goal", team: "home", minute: 22, extra: 0, scorer: "di-maria", assist: "de-paul", ownGoal: false },
  ],
};
