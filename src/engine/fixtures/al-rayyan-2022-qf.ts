// 2022 FIFA World Cup, quarter-final: Croatia 1–1 Brazil, after extra time;
// Croatia won 4–2 on penalties. ESPN: Neymar's goal moved him "level with
// legend Pele" as Brazil's all-time top scorer; Wikipedia: Livaković made
// "eleven saves, the most in a single match at the tournament".
//
// Checked against Wikipedia "2022 FIFA World Cup knockout stage" (line-up
// and penalty boxes quoted) and ESPN (gameId 633843, line-ups, commentary
// and report): both agree on both starting XIs, shirt numbers, the used
// substitutes, the goals, extra time and the shootout.
// - 117' Petković: "Assisted by Mislav Orsic" (ESPN); Oršić's cross
//   (Wikipedia).
// Uncertain:
// - Paquetá's assist for Neymar (105+1'): Wikipedia says Neymar received
//   "the ball back from Lucas Paquetá"; ESPN names no assist.
// - Rodrygo's kick: saved (Wikipedia's prose, ESPN) though Wikipedia's box
//   marks it missed. Marquinhos hit the post (Wikipedia, ESPN commentary);
//   ESPN's line-up box says saved.
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.
// - ESPN gives the city as Doha; Wikipedia Al Rayyan.

import type { Match } from "../types";

export const alRayyan2022Qf: Match = {
  id: "2022-12-09-wc-qf-cro-bra",
  competitionId: "wc",
  competition: "FIFA World Cup — Quarter-final",
  date: "2022-12-09",
  venue: "Education City Stadium, Al Rayyan",
  hint: "Neymar's big moment is not enough to save Brazil.",
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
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
      { id: "petkovic", name: "Bruno Petković", number: 16, sub: true },
      { id: "vlasic", name: "Nikola Vlašić", number: 13, sub: true },
      { id: "majer", name: "Lovro Majer", number: 7, sub: true },
      { id: "budimir", name: "Ante Budimir", number: 17, sub: true },
      { id: "orsic", name: "Mislav Oršić", number: 18, sub: true },
      { id: "grbic", name: "Ivo Grbić", number: 12, sub: true },
      { id: "stanisic", name: "Josip Stanišić", number: 2, sub: true },
      { id: "barisic", name: "Borna Barišić", number: 3, sub: true },
      { id: "erlic", name: "Martin Erlić", number: 5, sub: true },
      { id: "livaja", name: "Marko Livaja", number: 14, sub: true },
      { id: "vida", name: "Domagoj Vida", number: 21, sub: true },
      { id: "ivusic", name: "Ivica Ivušić", number: 23, sub: true },
      { id: "sutalo", name: "Josip Šutalo", number: 24, sub: true },
      { id: "sucic", name: "Luka Sučić", number: 25, sub: true },
      { id: "jakic", name: "Kristijan Jakić", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "bra",
    name: "Brazil",
    colors: { primary: "#ffdc02", secondary: "#009c3b" },
    players: [
      { id: "alisson", name: "Alisson", number: 1 },
      { id: "militao", name: "Éder Militão", number: 14 },
      { id: "marquinhos", name: "Marquinhos", number: 4 },
      { id: "thiago-silva", name: "Thiago Silva", number: 3 },
      { id: "danilo", name: "Danilo", number: 2 },
      { id: "paqueta", name: "Lucas Paquetá", number: 7 },
      { id: "casemiro", name: "Casemiro", number: 5 },
      { id: "raphinha", name: "Raphinha", number: 11 },
      { id: "neymar", name: "Neymar", number: 10 },
      { id: "vinicius", name: "Vinícius Júnior", number: 20 },
      { id: "richarlison", name: "Richarlison", number: 9 },
      { id: "antony", name: "Antony", number: 19, sub: true },
      { id: "rodrygo", name: "Rodrygo", number: 21, sub: true },
      { id: "pedro", name: "Pedro", number: 25, sub: true },
      { id: "alex-sandro", name: "Alex Sandro", number: 6, sub: true },
      { id: "fred", name: "Fred", number: 8, sub: true },
      { id: "weverton", name: "Weverton", number: 12, sub: true },
      { id: "dani-alves", name: "Dani Alves", number: 13, sub: true },
      { id: "fabinho", name: "Fabinho", number: 15, sub: true },
      { id: "guimaraes", name: "Bruno Guimarães", number: 17, sub: true },
      { id: "everton-ribeiro", name: "Éverton Ribeiro", number: 22, sub: true },
      { id: "ederson", name: "Ederson", number: 23, sub: true },
      { id: "bremer", name: "Gleison Bremer", number: 24, sub: true },
      { id: "martinelli", name: "Gabriel Martinelli", number: 26, sub: true },
    ],
  },
  finalScore: { home: 1, away: 1 },
  extraTime: true,
  // Shootout: Wikipedia's penalty box and prose and ESPN's commentary;
  // Croatia kicked first.
  penalties: {
    home: 4,
    away: 2,
    kicks: [
      { team: "home", taker: "vlasic", result: "scored" },
      { team: "away", taker: "rodrygo", result: "saved" },
      { team: "home", taker: "majer", result: "scored" },
      { team: "away", taker: "casemiro", result: "scored" },
      { team: "home", taker: "modric", result: "scored" },
      { team: "away", taker: "pedro", result: "scored" },
      { team: "home", taker: "orsic", result: "scored" },
      { team: "away", taker: "marquinhos", result: "missed" },
    ],
  },
  events: [
    // After receiving the ball back from Paquetá (Wikipedia).
    { type: "goal", team: "away", minute: 105, extra: 1, scorer: "neymar", assist: "paqueta", ownGoal: false },
    // Oršić's cross (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 117, extra: 0, scorer: "petkovic", assist: "orsic", ownGoal: false },
  ],
};
