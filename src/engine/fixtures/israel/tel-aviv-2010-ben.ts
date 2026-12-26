// UEFA Champions League 2010–11, Group B, matchday 5: Hapoel Tel Aviv 3–0
// Benfica. UEFA.com: "the first Israeli UEFA Champions League group stage
// win since 2004" and "the club's debut success in the competition"; Fox
// Sports: Hapoel's "first ever victory in the Champions League group stage".
//
// Line-ups and shirt numbers: Eurosport / TNT Sports live-lineup page and
// ESPN (gameId 307829) agree on both XIs and benches. Goals: Eurosport,
// ESPN and English Wikipedia ("2010–11 UEFA Champions League group stage")
// for the minutes; UEFA.com, Walla, Fox Sports and Sky Sports for how they
// were scored.
// - 24' Zahavi: header from Abutbul's free kick (UEFA.com, Walla, Fox
//   Sports), deflected off David Luiz (UEFA.com); credited to Zahavi.
// - 74' Douglas da Silva: from a corner, the ball fell to him off Javi
//   García (UEFA.com, Walla). No assist.
// - 90+2' Zahavi: on a counter-attack (Walla, Ynet), from Shivhon's pass
//   (ESPN commentary: "Assisted by Yossi Shivhon"; Fox Sports: "from Yossi
//   Shivhon's centre").
// Hint (approved by the user): "first group-stage win", UEFA.com and Fox Sports.
// Uncertain:
// - 74': Transfermarkt (the user) credits Ben Sahar, whose shot Javi García
//   cleared to Douglas (Walla); no other source names an assist, so none.
// - ESPN's page gives the venue as Ramat Gan; UEFA.com, Walla and English
//   Wikipedia say Bloomfield.
// - Names: Eurosport gives initials, ESPN first names; ESPN spells
//   Shechter's first name "Etey" (we write the usual "Itay").
// - Colours: both clubs play in red and white; Benfica is shown the other
//   way round so the two teams look different (our choice).

import type { Match } from "../../types";

export const telAviv2010Ben: Match = {
  id: "2010-11-24-ucl-group-hta-ben",
  competitionId: "ucl",
  competition: "UEFA Champions League — Group B",
  date: "2010-11-24",
  venue: "Bloomfield Stadium, Tel Aviv",
  hint: "Hapoel Tel Aviv's first Champions League group-stage win.",
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "hta",
    name: "Hapoel Tel Aviv",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "enyeama", name: "Vincent Enyeama", number: 1 },
      { id: "douglas", name: "Douglas da Silva", number: 3 },
      { id: "bondar", name: "Dani Bondar", number: 4 },
      { id: "fransman", name: "Bevan Fransman", number: 6 },
      { id: "ben-dayan", name: "Dedi Ben Dayan", number: 19 },
      { id: "yadin", name: "Avihay Yadin", number: 26 },
      { id: "vermouth", name: "Gil Vermouth", number: 14 },
      { id: "zahavi", name: "Eran Zahavi", number: 16 },
      { id: "abutbul", name: "Shay Abutbul", number: 18 },
      { id: "tamuz", name: "Toto Tamuz", number: 99 },
      { id: "shechter", name: "Itay Shechter", number: 9 },
      { id: "shivhon", name: "Yossi Shivhon", number: 7, sub: true },
      { id: "sahar", name: "Ben Sahar", number: 11, sub: true },
      { id: "badir", name: "Walid Badir", number: 10, sub: true },
      { id: "marey", name: "Victor Marey", number: 12, sub: true },
      { id: "ben-shaanan", name: "Galil Ben Shaanan", number: 22, sub: true },
      { id: "kende", name: "Omri Kende", number: 23, sub: true },
      { id: "shish", name: "Gal Shish", number: 25, sub: true },
    ],
  },
  awayTeam: {
    id: "ben",
    name: "Benfica",
    colors: { primary: "#ffffff", secondary: "#e30613" },
    players: [
      { id: "roberto", name: "Roberto", number: 12 },
      { id: "luisao", name: "Luisão", number: 4 },
      { id: "maxi-pereira", name: "Maxi Pereira", number: 14 },
      { id: "coentrao", name: "Fábio Coentrão", number: 18 },
      { id: "david-luiz", name: "David Luiz", number: 23 },
      { id: "javi-garcia", name: "Javi García", number: 6 },
      { id: "salvio", name: "Eduardo Salvio", number: 8 },
      { id: "aimar", name: "Pablo Aimar", number: 10 },
      { id: "gaitan", name: "Nicolás Gaitán", number: 20 },
      { id: "saviola", name: "Javier Saviola", number: 30 },
      { id: "kardec", name: "Alan Kardec", number: 31 },
      { id: "cardozo", name: "Óscar Cardozo", number: 7, sub: true },
      { id: "c-martins", name: "Carlos Martins", number: 17, sub: true },
      { id: "jara", name: "Franco Jara", number: 11, sub: true },
      { id: "amorim", name: "Rúben Amorim", number: 5, sub: true },
      { id: "julio-cesar", name: "Júlio César", number: 13, sub: true },
      { id: "peixoto", name: "César Peixoto", number: 25, sub: true },
      { id: "sidnei", name: "Sidnei", number: 27, sub: true },
    ],
  },
  finalScore: { home: 3, away: 0 },
  events: [
    // Header from Abutbul's free kick (UEFA.com, Walla, Fox Sports).
    { type: "goal", team: "home", minute: 24, extra: 0, scorer: "zahavi", assist: "abutbul", ownGoal: false },
    // From a corner, off Javi García (UEFA.com, Walla).
    { type: "goal", team: "home", minute: 74, extra: 0, scorer: "douglas", assist: null, ownGoal: false },
    // Counter-attack, Shivhon's pass (ESPN, Fox Sports).
    { type: "goal", team: "home", minute: 90, extra: 2, scorer: "zahavi", assist: "shivhon", ownGoal: false },
  ],
};
