// 2022–23 UEFA Champions League, second qualifying round, second leg:
// Olympiacos 0–4 Maccabi Haifa (Haifa won 5–1 on aggregate; first leg 1–1 in
// Haifa). Sport1 (Maariv) ranks Haifa's wins over Olympiacos among the
// biggest Israeli results in Europe.
//
// Wikipedia ("2022–23 UEFA Champions League qualifying") has the scorers but
// no line-ups, so the line-ups are checked against ESPN (gameId 648816,
// line-ups and commentary) and TNT Sports (live-lineup page): both agree on
// both starting XIs, shirt numbers, the benches and the substitutes used.
// - 61' and 65' Pierrot: headers, from Haziza and Cornud (ESPN commentary).
// - 87' Abu Fani: no assist (the user; Wikipedia gives 87'; ESPN gives 86'
//   and Rukavytsya's pass).
// Uncertain:
// - Minutes: ESPN and Wikipedia give 5', 61', 65'; TNT gives each one
//   minute later.
// - 5' Chery: no source names an assist.
// - Pierrot's assists: ESPN only.
// - Names: ESPN and TNT spell some Haifa players differently (Roei Mishpati
//   / Mashpati, Ori / U. Dahan, Inon / Y. Eliyahu, Maor Levi / Levy).
// - Olympiacos's colours: chosen by us (new team).

import type { Match } from "../../types";

export const piraeus2022Hai: Match = {
  id: "2022-07-27-ucl-q2-oly-hai",
  competitionId: "ucl",
  competition: "UEFA Champions League — Second qualifying round, second leg",
  date: "2022-07-27",
  venue: "Karaiskakis Stadium, Piraeus",
  // Haifa went on to the group stage (haifa-2022-juv and others). Approved by
  // the user.
  hint: "Haifa's big win in Piraeus on the way to the Champions League.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 1, scorers: 2 },
  homeTeam: {
    id: "oly",
    name: "Olympiacos",
    colors: { primary: "#e2001a", secondary: "#ffffff" },
    players: [
      { id: "vaclik", name: "Tomáš Vaclík", number: 1 },
      { id: "vrsaljko", name: "Šime Vrsaljko", number: 2 },
      { id: "manolas", name: "Kostas Manolas", number: 44 },
      { id: "cisse", name: "Pape Abou Cissé", number: 66 },
      { id: "reabciuk", name: "Oleg Reabciuk", number: 45 },
      { id: "camara", name: "Mady Camara", number: 4 },
      { id: "bouchalakis", name: "Andreas Bouchalakis", number: 5 },
      { id: "kane", name: "Mamadou Kané", number: 36 },
      { id: "zinckernagel", name: "Philip Zinckernagel", number: 10 },
      { id: "masouras", name: "Georgios Masouras", number: 19 },
      { id: "tiquinho", name: "Tiquinho Soares", number: 29 },
      { id: "carvalho", name: "João Carvalho", number: 20, sub: true },
      { id: "el-arabi", name: "Youssef El Arabi", number: 11, sub: true },
      { id: "kunde", name: "Pierre Kunde", number: 8, sub: true },
      { id: "valbuena", name: "Mathieu Valbuena", number: 28, sub: true },
      { id: "m-vila", name: "Yann M'Vila", number: 6, sub: true },
      { id: "papadoudis", name: "Athanasios Papadoudis", number: 99, sub: true },
      { id: "papastathopoulos", name: "Sokratis Papastathopoulos", number: 15, sub: true },
      { id: "a-camara", name: "Aguibou Camara", number: 22, sub: true },
      { id: "randelovic", name: "Lazar Ranđelović", number: 97, sub: true },
      { id: "pipa", name: "Pipa", number: 26, sub: true },
      { id: "kitsos", name: "Fotios Kitsos", number: 75, sub: true },
      { id: "tzolakis", name: "Konstantinos Tzolakis", number: 88, sub: true },
    ],
  },
  awayTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "j-cohen", name: "Josh Cohen", number: 44 },
      { id: "sundgren", name: "Daniel Sundgren", number: 2 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "planic", name: "Bogdan Planić", number: 5 },
      { id: "cornud", name: "Pierre Cornud", number: 27 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "lavi", name: "Neta Lavi", number: 6 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "haziza", name: "Dolev Haziza", number: 8 },
      { id: "pierrot", name: "Frantzdy Pierrot", number: 9 },
      { id: "david", name: "Dean David", number: 21 },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "menachem", name: "Sun Menachem", number: 12, sub: true },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16, sub: true },
      { id: "atzili", name: "Omer Atzili", number: 7, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
      { id: "mishpati", name: "Roei Mishpati", number: 90, sub: true },
      { id: "eliyahu", name: "Inon Eliyahu", number: 36, sub: true },
      { id: "tchibota", name: "Mavis Tchibota", number: 11, sub: true },
      { id: "fuchs", name: "Roei Fuchs", number: 77, sub: true },
      { id: "dahan", name: "Ori Dahan", number: 24, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
    ],
  },
  finalScore: { home: 0, away: 4 },
  events: [
    { type: "goal", team: "away", minute: 5, extra: 0, scorer: "chery", assist: null, ownGoal: false },
    // Header from Haziza's pass (ESPN).
    { type: "goal", team: "away", minute: 61, extra: 0, scorer: "pierrot", assist: "haziza", ownGoal: false },
    // Header from Cornud's pass (ESPN).
    { type: "goal", team: "away", minute: 65, extra: 0, scorer: "pierrot", assist: "cornud", ownGoal: false },
    { type: "goal", team: "away", minute: 87, extra: 0, scorer: "abu-fani", assist: null, ownGoal: false },
  ],
};
