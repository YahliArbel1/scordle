// UEFA Euro 2024, Group F: Georgia 2–0 Portugal. UEFA: "EURO debutants into
// last 16"; ESPN: "the biggest upset by FIFA rankings in European
// Championship history".
//
// Checked against Wikipedia "UEFA Euro 2024 Group F" (line-up box quoted),
// ESPN (gameId 690607) and UEFA.com's match report: all agree on both
// starting XIs, shirt numbers, the used substitutes and the goals.
// - 2' Kvaratskhelia: "drills in from Mikautadze pass" (UEFA).
// - 57' Mikautadze: penalty, after António Silva fouled Lochoshvili (UEFA).
// Uncertain:
// - Mikautadze's assist: UEFA only.
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.
// - ESPN names the stadium "VELTINS-Arena"; Wikipedia "Arena AufSchalke".
// - Georgia's colours are new to the game (white/red).

import type { Match } from "../types";

export const gelsenkirchen2024Group: Match = {
  id: "2024-06-26-euro-group-geo-por",
  competitionId: "euro",
  competition: "UEFA European Championship — Group stage",
  date: "2024-06-26",
  venue: "Arena AufSchalke, Gelsenkirchen",
  // ESPN: "the biggest upset by FIFA rankings in European Championship
  // history". In our own words; approved by the user.
  hint: "The biggest upset in Euros history, going by the FIFA rankings.",
  // difficulty-rater proposed 2/2/2 (medium); the user chose hard, so fame 3
  // (a group game) and score 3 (2–0 isn't famous). Approved 2026-12-26 (hard).
  difficultyRating: { fame: 3, score: 3, scorers: 2 },
  homeTeam: {
    id: "geo",
    name: "Georgia",
    colors: { primary: "#ffffff", secondary: "#e8112d" },
    players: [
      { id: "mamardashvili", name: "Giorgi Mamardashvili", number: 25 },
      { id: "gvelesiani", name: "Giorgi Gvelesiani", number: 15 },
      { id: "kashia", name: "Guram Kashia", number: 4 },
      { id: "lochoshvili", name: "Luka Lochoshvili", number: 14 },
      { id: "kakabadze", name: "Otar Kakabadze", number: 2 },
      { id: "dvali", name: "Lasha Dvali", number: 3 },
      { id: "chakvetadze", name: "Giorgi Chakvetadze", number: 10 },
      { id: "kochorashvili", name: "Giorgi Kochorashvili", number: 6 },
      { id: "kiteishvili", name: "Otar Kiteishvili", number: 17 },
      { id: "mikautadze", name: "Georges Mikautadze", number: 22 },
      { id: "kvaratskhelia", name: "Khvicha Kvaratskhelia", number: 7 },
      { id: "tsitaishvili", name: "Giorgi Tsitaishvili", number: 21, sub: true },
      { id: "kvirkvelia", name: "Solomon Kvirkvelia", number: 5, sub: true },
      { id: "mekvabishvili", name: "Anzor Mekvabishvili", number: 20, sub: true },
      { id: "davitashvili", name: "Zuriko Davitashvili", number: 9, sub: true },
      { id: "loria", name: "Giorgi Loria", number: 1, sub: true },
      { id: "zivzivadze", name: "Budu Zivzivadze", number: 8, sub: true },
      { id: "kvilitaia", name: "Giorgi Kvilitaia", number: 11, sub: true },
      { id: "kvekveskiri", name: "Nika Kvekveskiri", number: 16, sub: true },
      { id: "lobjanidze", name: "Saba Lobjanidze", number: 23, sub: true },
      { id: "sigua", name: "Gabriel Sigua", number: 26, sub: true },
      { id: "tabidze", name: "Jemal Tabidze", number: 24, sub: true },
      { id: "gocholeishvili", name: "Giorgi Gocholeishvili", number: 13, sub: true },
      { id: "altunashvili", name: "Sandro Altunashvili", number: 18, sub: true },
      { id: "shengelia", name: "Levan Shengelia", number: 19, sub: true },
      { id: "gugeshashvili", name: "Luka Gugeshashvili", number: 12, sub: true },
    ],
  },
  awayTeam: {
    id: "por",
    name: "Portugal",
    colors: { primary: "#da291c", secondary: "#046a38" },
    players: [
      { id: "costa", name: "Diogo Costa", number: 22 },
      { id: "antonio-silva", name: "António Silva", number: 24 },
      { id: "danilo", name: "Danilo Pereira", number: 13 },
      { id: "inacio", name: "Gonçalo Inácio", number: 14 },
      { id: "j-neves", name: "João Neves", number: 15 },
      { id: "palhinha", name: "João Palhinha", number: 6 },
      { id: "dalot", name: "Diogo Dalot", number: 5 },
      { id: "conceicao", name: "Francisco Conceição", number: 26 },
      { id: "neto", name: "Pedro Neto", number: 25 },
      { id: "ronaldo", name: "Cristiano Ronaldo", number: 7 },
      { id: "felix", name: "João Félix", number: 11 },
      { id: "r-neves", name: "Rúben Neves", number: 18, sub: true },
      { id: "ramos", name: "Gonçalo Ramos", number: 9, sub: true },
      { id: "semedo", name: "Nélson Semedo", number: 2, sub: true },
      { id: "jota", name: "Diogo Jota", number: 21, sub: true },
      { id: "nunes", name: "Matheus Nunes", number: 16, sub: true },
      { id: "dias", name: "Rúben Dias", number: 4, sub: true },
      { id: "vitinha", name: "Vitinha", number: 23, sub: true },
      { id: "b-fernandes", name: "Bruno Fernandes", number: 8, sub: true },
      { id: "mendes", name: "Nuno Mendes", number: 19, sub: true },
      { id: "cancelo", name: "João Cancelo", number: 20, sub: true },
      { id: "sa", name: "José Sá", number: 12, sub: true },
      { id: "pepe", name: "Pepe", number: 3, sub: true },
      { id: "b-silva", name: "Bernardo Silva", number: 10, sub: true },
      { id: "patricio", name: "Rui Patrício", number: 1, sub: true },
    ],
  },
  finalScore: { home: 2, away: 0 },
  events: [
    // Mikautadze's pass (UEFA).
    { type: "goal", team: "home", minute: 2, extra: 0, scorer: "kvaratskhelia", assist: "mikautadze", ownGoal: false },
    // Penalty after António Silva fouled Lochoshvili (UEFA).
    { type: "goal", team: "home", minute: 57, extra: 0, scorer: "mikautadze", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
