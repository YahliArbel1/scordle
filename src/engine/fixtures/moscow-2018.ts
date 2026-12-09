// 2018 FIFA World Cup, final: France 4–2 Croatia. Mandžukić scored the first
// own goal in a World Cup final; Mbappé became the second teenager after Pelé
// to score in one.
//
// Checked against Wikipedia "2018 FIFA World Cup final", ESPN (gameId 498139,
// line-ups and the AP report) and TNT Sports (Eurosport) line-up page: all
// three agree on both starting XIs, shirt numbers, the substitutions and the
// goals (minutes, Mandžukić's own goal, Griezmann's penalty).
// The full benches (12 France, 11 Croatia) are listed by ESPN and TNT Sports
// and agree; Wikipedia lists only the players who came on.
// ESPN names no assists, so set-ups were also checked against FIFA (Inside
// FIFA "Formidable France secure second title"), Scroll.in's live blog and
// theScore:
// - Griezmann's free kick for the own goal: Wikipedia, ESPN, FIFA.
// - Griezmann set up Pogba: Wikipedia ("sent the ball back to Pogba"), FIFA
//   ("Griezmann teed up Pogba"), Scroll.in. Pogba's first shot was blocked
//   (Wikipedia, FIFA, ESPN "with his second attempt").
// - Hernández's pass for Mbappé: Scroll.in and theScore. Wikipedia, ESPN and
//   FIFA name no passer.
// - Vida set up Perišić: Scroll.in ("Vida sets up Perisic") and Transfermarkt
//   (checked by the user).
// Uncertain:
// - Perišić's assist: Wikipedia says Modrić's free kick was headed back across
//   goal by Vrsaljko; theScore describes Perišić winning a loose ball himself.
// - Mbappé's minute: 65' (Wikipedia, ESPN, TNT) vs 64' (Scroll.in) and 63'
//   (theScore).
// - Unused substitutes: ESPN and TNT give surnames only, so first names are
//   the players' usual names.
// - Pjaca on at 81' (Wikipedia, ESPN) or 82' (TNT).
// - Attendance 78,011 (ESPN, Wikipedia match details) or 78,012 (Wikipedia
//   infobox); not shown in the game.

import type { Match } from "../types";

export const moscow2018: Match = {
  id: "2018-07-15-wc-final-fra-cro",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Final",
  date: "2018-07-15",
  venue: "Luzhniki Stadium, Moscow",
  // Wikipedia, ESPN/AP: the second teenager after Pelé to score in a World
  // Cup final. Approved by the user.
  hint: "In Russia, a teenage Mbappé joins Pelé as a World Cup final scorer.",
  // difficulty-rater, approved by the user 2026-12-09 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 1 },
  homeTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "lloris", name: "Hugo Lloris", number: 1 },
      { id: "pavard", name: "Benjamin Pavard", number: 2 },
      { id: "varane", name: "Raphaël Varane", number: 4 },
      { id: "umtiti", name: "Samuel Umtiti", number: 5 },
      { id: "hernandez", name: "Lucas Hernandez", number: 21 },
      { id: "pogba", name: "Paul Pogba", number: 6 },
      { id: "kante", name: "N'Golo Kanté", number: 13 },
      { id: "mbappe", name: "Kylian Mbappé", number: 10 },
      { id: "griezmann", name: "Antoine Griezmann", number: 7 },
      { id: "matuidi", name: "Blaise Matuidi", number: 14 },
      { id: "giroud", name: "Olivier Giroud", number: 9 },
      { id: "nzonzi", name: "Steven Nzonzi", number: 15, sub: true },
      { id: "tolisso", name: "Corentin Tolisso", number: 12, sub: true },
      { id: "fekir", name: "Nabil Fekir", number: 18, sub: true },
      { id: "kimpembe", name: "Presnel Kimpembe", number: 3, sub: true },
      { id: "lemar", name: "Thomas Lemar", number: 8, sub: true },
      { id: "dembele", name: "Ousmane Dembélé", number: 11, sub: true },
      { id: "mandanda", name: "Steve Mandanda", number: 16, sub: true },
      { id: "rami", name: "Adil Rami", number: 17, sub: true },
      { id: "sidibe", name: "Djibril Sidibé", number: 19, sub: true },
      { id: "thauvin", name: "Florian Thauvin", number: 20, sub: true },
      { id: "mendy", name: "Benjamin Mendy", number: 22, sub: true },
      { id: "areola", name: "Alphonse Areola", number: 23, sub: true },
    ],
  },
  awayTeam: {
    id: "cro",
    name: "Croatia",
    colors: { primary: "#ff0000", secondary: "#ffffff" },
    players: [
      { id: "subasic", name: "Danijel Subašić", number: 23 },
      { id: "vrsaljko", name: "Šime Vrsaljko", number: 2 },
      { id: "lovren", name: "Dejan Lovren", number: 6 },
      { id: "vida", name: "Domagoj Vida", number: 21 },
      { id: "strinic", name: "Ivan Strinić", number: 3 },
      { id: "rakitic", name: "Ivan Rakitić", number: 7 },
      { id: "brozovic", name: "Marcelo Brozović", number: 11 },
      { id: "rebic", name: "Ante Rebić", number: 18 },
      { id: "modric", name: "Luka Modrić", number: 10 },
      { id: "perisic", name: "Ivan Perišić", number: 4 },
      { id: "mandzukic", name: "Mario Mandžukić", number: 17 },
      { id: "kramaric", name: "Andrej Kramarić", number: 9, sub: true },
      { id: "pjaca", name: "Marko Pjaca", number: 20, sub: true },
      { id: "livakovic", name: "Dominik Livaković", number: 1, sub: true },
      { id: "corluka", name: "Vedran Ćorluka", number: 5, sub: true },
      { id: "kovacic", name: "Mateo Kovačić", number: 8, sub: true },
      { id: "l-kalinic", name: "Lovre Kalinić", number: 12, sub: true },
      { id: "jedvaj", name: "Tin Jedvaj", number: 13, sub: true },
      { id: "bradaric", name: "Filip Bradarić", number: 14, sub: true },
      { id: "caleta-car", name: "Duje Ćaleta-Car", number: 15, sub: true },
      { id: "badelj", name: "Milan Badelj", number: 19, sub: true },
      { id: "pivaric", name: "Josip Pivarić", number: 22, sub: true },
    ],
  },
  finalScore: { home: 4, away: 2 },
  events: [
    // Own goal: Mandžukić headed Griezmann's free kick past Subašić.
    { type: "goal", team: "home", minute: 18, extra: 0, scorer: "mandzukic", assist: null, ownGoal: true },
    // A low shot into the corner after Modrić's free kick.
    { type: "goal", team: "away", minute: 28, extra: 0, scorer: "perisic", assist: "vida", ownGoal: false },
    // Penalty, after a VAR review for Perišić's handball.
    { type: "goal", team: "home", minute: 38, extra: 0, scorer: "griezmann", assist: null, ownGoal: false, kind: "penalty" },
    // Set up by Griezmann; Pogba scored after his first shot was blocked.
    { type: "goal", team: "home", minute: 59, extra: 0, scorer: "pogba", assist: "griezmann", ownGoal: false },
    // Hernández's pass, a low shot from 25 yards.
    { type: "goal", team: "home", minute: 65, extra: 0, scorer: "mbappe", assist: "hernandez", ownGoal: false },
    // Lloris tried to dribble the ball out of his goal; Mandžukić poked it in.
    { type: "goal", team: "away", minute: 69, extra: 0, scorer: "mandzukic", assist: null, ownGoal: false },
  ],
};
