// 2022 FIFA World Cup, Group E: Germany 1–2 Japan. Sports Illustrated:
// "Japan Comes From Behind to Stun Germany"; TNT Sports: a "seismic shock".
//
// Checked against Wikipedia "2022 FIFA World Cup Group E" (line-ups quoted),
// ESPN (gameId 633797) and TNT Sports (mtc1287419): all agree on both starting
// XIs and shirt numbers; ESPN and TNT agree on the full benches.
// - 33' Gündoğan: penalty after Gonda fouled Raum (Wikipedia, ESPN, TNT).
// - 75' Dōan: rebound after Neuer's save (Wikipedia); ESPN lists no assist.
// - 83' Asano: ESPN commentary "Assisted by Ko Itakura".
// Uncertain:
// - Itakura's assist: ESPN only among pages read; JFA and Fox Sports credit
//   him in search results (not read). JFA calls it a free kick, others a long
//   ball; it wasn't a shot at goal, so the goal has no kind.
// - ESPN and TNT give initials, so the unused substitutes' full names are the
//   players' usual names (Japanese names romanised as in Wikipedia).
// - Japan's colours are not used elsewhere in the game: blue and white.
// - Tomiyasu came on at 46' (Wikipedia), 45' (ESPN) or 47' (TNT).

import type { Match } from "../types";

export const alRayyan2022: Match = {
  id: "2022-11-23-wc-group-ger-jpn",
  competitionId: "wc",
  competition: "FIFA World Cup — Group stage",
  date: "2022-11-23",
  venue: "Khalifa International Stadium, Al Rayyan",
  // SI: "Japan Comes From Behind to Stun Germany"; TNT Sports: a "seismic
  // shock". Approved by the user.
  hint: "Japan come from behind to shock Germany.",
  // difficulty-rater, approved by the user 2026-12-24 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 3 },
  homeTeam: {
    id: "ger",
    name: "Germany",
    colors: { primary: "#ffffff", secondary: "#000000" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "sule", name: "Niklas Süle", number: 15 },
      { id: "rudiger", name: "Antonio Rüdiger", number: 2 },
      { id: "schlotterbeck", name: "Nico Schlotterbeck", number: 23 },
      { id: "raum", name: "David Raum", number: 3 },
      { id: "kimmich", name: "Joshua Kimmich", number: 6 },
      { id: "gundogan", name: "İlkay Gündoğan", number: 21 },
      { id: "gnabry", name: "Serge Gnabry", number: 10 },
      { id: "muller", name: "Thomas Müller", number: 13 },
      { id: "musiala", name: "Jamal Musiala", number: 14 },
      { id: "havertz", name: "Kai Havertz", number: 7 },
      { id: "goretzka", name: "Leon Goretzka", number: 8, sub: true },
      { id: "fullkrug", name: "Niclas Füllkrug", number: 9, sub: true },
      { id: "gotze", name: "Mario Götze", number: 11, sub: true },
      { id: "hofmann", name: "Jonas Hofmann", number: 18, sub: true },
      { id: "moukoko", name: "Youssoufa Moukoko", number: 26, sub: true },
      { id: "ginter", name: "Matthias Ginter", number: 4, sub: true },
      { id: "kehrer", name: "Thilo Kehrer", number: 5, sub: true },
      { id: "trapp", name: "Kevin Trapp", number: 12, sub: true },
      { id: "klostermann", name: "Lukas Klostermann", number: 16, sub: true },
      { id: "brandt", name: "Julian Brandt", number: 17, sub: true },
      { id: "sane", name: "Leroy Sané", number: 19, sub: true },
      { id: "gunter", name: "Christian Günter", number: 20, sub: true },
      { id: "ter-stegen", name: "Marc-André ter Stegen", number: 22, sub: true },
      { id: "adeyemi", name: "Karim Adeyemi", number: 24, sub: true },
      { id: "bella-kotchap", name: "Armel Bella-Kotchap", number: 25, sub: true },
    ],
  },
  awayTeam: {
    id: "jpn",
    name: "Japan",
    colors: { primary: "#1b3c8c", secondary: "#ffffff" },
    players: [
      { id: "gonda", name: "Shūichi Gonda", number: 12 },
      { id: "sakai", name: "Hiroki Sakai", number: 19 },
      { id: "itakura", name: "Kō Itakura", number: 4 },
      { id: "yoshida", name: "Maya Yoshida", number: 22 },
      { id: "nagatomo", name: "Yūto Nagatomo", number: 5 },
      { id: "endo", name: "Wataru Endo", number: 6 },
      { id: "tanaka", name: "Ao Tanaka", number: 17 },
      { id: "j-ito", name: "Junya Itō", number: 14 },
      { id: "kamada", name: "Daichi Kamada", number: 15 },
      { id: "kubo", name: "Takefusa Kubo", number: 11 },
      { id: "maeda", name: "Daizen Maeda", number: 25 },
      { id: "doan", name: "Ritsu Dōan", number: 8, sub: true },
      { id: "mitoma", name: "Kaoru Mitoma", number: 9, sub: true },
      { id: "minamino", name: "Takumi Minamino", number: 10, sub: true },
      { id: "tomiyasu", name: "Takehiro Tomiyasu", number: 16, sub: true },
      { id: "asano", name: "Takuma Asano", number: 18, sub: true },
      { id: "kawashima", name: "Eiji Kawashima", number: 1, sub: true },
      { id: "yamane", name: "Miki Yamane", number: 2, sub: true },
      { id: "taniguchi", name: "Shogo Taniguchi", number: 3, sub: true },
      { id: "shibasaki", name: "Gaku Shibasaki", number: 7, sub: true },
      { id: "morita", name: "Hidemasa Morita", number: 13, sub: true },
      { id: "machino", name: "Shuto Machino", number: 20, sub: true },
      { id: "ueda", name: "Ayase Ueda", number: 21, sub: true },
      { id: "schmidt", name: "Daniel Schmidt", number: 23, sub: true },
      { id: "soma", name: "Yuki Soma", number: 24, sub: true },
      { id: "h-ito", name: "Hiroki Ito", number: 26, sub: true },
    ],
  },
  finalScore: { home: 1, away: 2 },
  events: [
    // Penalty, after Gonda fouled Raum.
    { type: "goal", team: "home", minute: 33, extra: 0, scorer: "gundogan", assist: null, ownGoal: false, kind: "penalty" },
    // Rebound after Neuer's save.
    { type: "goal", team: "away", minute: 75, extra: 0, scorer: "doan", assist: null, ownGoal: false },
    { type: "goal", team: "away", minute: 83, extra: 0, scorer: "asano", assist: "itakura", ownGoal: false },
  ],
};
