// UEFA Euro 2024 quarter-final: Spain 2–1 Germany, after extra time.
// Reuters (ESPN): "Spain strike late to eliminate hosts Germany in ET";
// Wikipedia: it was Toni Kroos's "last professional football match".
//
// Checked against Wikipedia "UEFA Euro 2024 knockout stage" (line-up box
// quoted) and ESPN (gameId 703939, line-ups and report): both agree on both
// starting XIs, shirt numbers, the used substitutes, extra time (no
// shootout) and the goals.
// - 51' Olmo: a first-time shot (ESPN).
// - Carvajal was sent off (second yellow, 120+6', Wikipedia).
// Uncertain:
// - Yamal's assist for Olmo (51'): given by the user; Wikipedia and ESPN
//   name no assist.
// - Kimmich's header for Wirtz (89') and Olmo's cross for Merino (119'):
//   ESPN's report only (Sky Sports' report is gone, HTTP 404).
// - Unused substitutes: ESPN only, with initials; full names are the
//   players' usual names.

import type { Match } from "../types";

export const stuttgart2024: Match = {
  id: "2024-07-05-euro-qf-esp-ger",
  competitionId: "euro",
  competition: "UEFA European Championship — Quarter-final",
  date: "2024-07-05",
  venue: "MHPArena, Stuttgart",
  // Wikipedia: Kroos's "last professional football match". Approved by the
  // user.
  hint: "Toni Kroos's last professional match.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "simon", name: "Unai Simón", number: 23 },
      { id: "carvajal", name: "Dani Carvajal", number: 2 },
      { id: "le-normand", name: "Robin Le Normand", number: 3 },
      { id: "laporte", name: "Aymeric Laporte", number: 14 },
      { id: "cucurella", name: "Marc Cucurella", number: 24 },
      { id: "rodri", name: "Rodri", number: 16 },
      { id: "ruiz", name: "Fabián Ruiz", number: 8 },
      { id: "yamal", name: "Lamine Yamal", number: 19 },
      { id: "pedri", name: "Pedri", number: 20 },
      { id: "n-williams", name: "Nico Williams", number: 17 },
      { id: "morata", name: "Álvaro Morata", number: 7 },
      { id: "olmo", name: "Dani Olmo", number: 10, sub: true },
      { id: "nacho", name: "Nacho", number: 4, sub: true },
      { id: "f-torres", name: "Ferran Torres", number: 11, sub: true },
      { id: "merino", name: "Mikel Merino", number: 6, sub: true },
      { id: "oyarzabal", name: "Mikel Oyarzabal", number: 21, sub: true },
      { id: "joselu", name: "Joselu", number: 9, sub: true },
      { id: "raya", name: "David Raya", number: 1, sub: true },
      { id: "vivian", name: "Dani Vivian", number: 5, sub: true },
      { id: "grimaldo", name: "Álex Grimaldo", number: 12, sub: true },
      { id: "remiro", name: "Álex Remiro", number: 13, sub: true },
      { id: "baena", name: "Álex Baena", number: 15, sub: true },
      { id: "zubimendi", name: "Martín Zubimendi", number: 18, sub: true },
      { id: "navas", name: "Jesús Navas", number: 22, sub: true },
      { id: "fermin", name: "Fermín López", number: 25, sub: true },
      { id: "ayoze", name: "Ayoze Pérez", number: 26, sub: true },
    ],
  },
  awayTeam: {
    id: "ger",
    name: "Germany",
    colors: { primary: "#ffffff", secondary: "#000000" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "kimmich", name: "Joshua Kimmich", number: 6 },
      { id: "rudiger", name: "Antonio Rüdiger", number: 2 },
      { id: "tah", name: "Jonathan Tah", number: 4 },
      { id: "raum", name: "David Raum", number: 3 },
      { id: "can", name: "Emre Can", number: 25 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "musiala", name: "Jamal Musiala", number: 10 },
      { id: "gundogan", name: "İlkay Gündoğan", number: 21 },
      { id: "sane", name: "Leroy Sané", number: 19 },
      { id: "havertz", name: "Kai Havertz", number: 7 },
      { id: "andrich", name: "Robert Andrich", number: 23, sub: true },
      { id: "wirtz", name: "Florian Wirtz", number: 17, sub: true },
      { id: "mittelstadt", name: "Maximilian Mittelstädt", number: 18, sub: true },
      { id: "fullkrug", name: "Niclas Füllkrug", number: 9, sub: true },
      { id: "muller", name: "Thomas Müller", number: 13, sub: true },
      { id: "anton", name: "Waldemar Anton", number: 16, sub: true },
      { id: "gross", name: "Pascal Groß", number: 5, sub: true },
      { id: "fuhrich", name: "Chris Führich", number: 11, sub: true },
      { id: "baumann", name: "Oliver Baumann", number: 12, sub: true },
      { id: "beier", name: "Maximilian Beier", number: 14, sub: true },
      { id: "schlotterbeck", name: "Nico Schlotterbeck", number: 15, sub: true },
      { id: "henrichs", name: "Benjamin Henrichs", number: 20, sub: true },
      { id: "ter-stegen", name: "Marc-André ter Stegen", number: 22, sub: true },
      { id: "koch", name: "Robin Koch", number: 24, sub: true },
      { id: "undav", name: "Deniz Undav", number: 26, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  extraTime: true,
  events: [
    // Yamal's assist (the user).
    { type: "goal", team: "home", minute: 51, extra: 0, scorer: "olmo", assist: "yamal", ownGoal: false },
    // From Kimmich's header (ESPN).
    { type: "goal", team: "away", minute: 89, extra: 0, scorer: "wirtz", assist: "kimmich", ownGoal: false },
    // Header from Olmo's cross (ESPN).
    { type: "goal", team: "home", minute: 119, extra: 0, scorer: "merino", assist: "olmo", ownGoal: false },
  ],
};
