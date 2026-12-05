// UEFA Euro 2024, semi-final: Spain 2–1 France. Lamine Yamal, 16, became
// the youngest goalscorer at a EURO (Wikipedia, UEFA.com).
//
// Checked against Wikipedia "UEFA Euro 2024 knockout stage" (the match box),
// ESPN (gameId 703943: line-ups with numbers, both benches, commentary),
// UEFA.com's report and the RFEF's report: all agree on both starting XIs
// and the substitutes who came on.
// - Kolo Muani: a header from Mbappé's cross (UEFA, RFEF, The Analyst).
// - Yamal: a curling shot from outside the box (UEFA, RFEF); no assist.
// - Olmo: a shot deflected off Koundé (UEFA, The Analyst).
// No extra time (ESPN "Match ends, Spain 2, France 1").
// Spain's second goal is Olmo's, 25' (Wikipedia, ESPN, UEFA, The Analyst;
// Transfermarkt, checked by the user); the RFEF's report calls it a Koundé
// own goal at 28'.
// Uncertain:
// - Unused substitutes (7 Spain, 10 France): ESPN only. First names are the
//   players' usual names.

import type { Match } from "../types";

export const munich2024: Match = {
  id: "2024-07-09-euro-sf-esp-fra",
  pool: "daily",
  competitionId: "euro",
  competition: "UEFA European Championship — Semi-final",
  date: "2024-07-09",
  venue: "Allianz Arena, Munich",
  // Yamal was 16 (Wikipedia, UEFA); UEFA calls the goal "a glorious curling
  // finish". Approved by the user.
  hint: "A 16-year-old's wonder goal in a EURO semi-final.",
  // difficulty-rater, approved by the user 2026-12-05 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "esp",
    name: "Spain",
    colors: { primary: "#c60b1e", secondary: "#1d2c5e" },
    players: [
      { id: "unai-simon", name: "Unai Simón", number: 23 },
      { id: "navas", name: "Jesús Navas", number: 22 },
      { id: "nacho", name: "Nacho", number: 4 },
      { id: "laporte", name: "Aymeric Laporte", number: 14 },
      { id: "cucurella", name: "Marc Cucurella", number: 24 },
      { id: "rodri", name: "Rodri", number: 16 },
      { id: "fabian", name: "Fabián Ruiz", number: 8 },
      { id: "yamal", name: "Lamine Yamal", number: 19 },
      { id: "olmo", name: "Dani Olmo", number: 10 },
      { id: "n-williams", name: "Nico Williams", number: 17 },
      { id: "morata", name: "Álvaro Morata", number: 7 },
      { id: "vivian", name: "Dani Vivian", number: 5, sub: true },
      { id: "oyarzabal", name: "Mikel Oyarzabal", number: 21, sub: true },
      { id: "merino", name: "Mikel Merino", number: 6, sub: true },
      { id: "zubimendi", name: "Martín Zubimendi", number: 18, sub: true },
      { id: "ferran", name: "Ferran Torres", number: 11, sub: true },
      { id: "grimaldo", name: "Alejandro Grimaldo", number: 12, sub: true },
      { id: "remiro", name: "Álex Remiro", number: 13, sub: true },
      { id: "joselu", name: "Joselu", number: 9, sub: true },
      { id: "fermin", name: "Fermín López", number: 25, sub: true },
      { id: "ayoze", name: "Ayoze Pérez", number: 26, sub: true },
      { id: "baena", name: "Álex Baena", number: 15, sub: true },
      { id: "raya", name: "David Raya", number: 1, sub: true },
    ],
  },
  awayTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "maignan", name: "Mike Maignan", number: 16 },
      { id: "kounde", name: "Jules Koundé", number: 5 },
      { id: "upamecano", name: "Dayot Upamecano", number: 4 },
      { id: "saliba", name: "William Saliba", number: 17 },
      { id: "t-hernandez", name: "Théo Hernandez", number: 22 },
      { id: "kante", name: "N'Golo Kanté", number: 13 },
      { id: "tchouameni", name: "Aurélien Tchouaméni", number: 8 },
      { id: "rabiot", name: "Adrien Rabiot", number: 14 },
      { id: "dembele", name: "Ousmane Dembélé", number: 11 },
      { id: "kolo-muani", name: "Randal Kolo Muani", number: 12 },
      { id: "mbappe", name: "Kylian Mbappé", number: 10 },
      { id: "camavinga", name: "Eduardo Camavinga", number: 6, sub: true },
      { id: "griezmann", name: "Antoine Griezmann", number: 7, sub: true },
      { id: "barcola", name: "Bradley Barcola", number: 25, sub: true },
      { id: "giroud", name: "Olivier Giroud", number: 9, sub: true },
      { id: "thuram", name: "Marcus Thuram", number: 15, sub: true },
      { id: "mendy", name: "Ferland Mendy", number: 3, sub: true },
      { id: "pavard", name: "Benjamin Pavard", number: 2, sub: true },
      { id: "coman", name: "Kingsley Coman", number: 20, sub: true },
      { id: "fofana", name: "Youssouf Fofana", number: 19, sub: true },
      { id: "konate", name: "Ibrahima Konaté", number: 24, sub: true },
      { id: "samba", name: "Brice Samba", number: 1, sub: true },
      { id: "areola", name: "Alphonse Areola", number: 23, sub: true },
      { id: "zaire-emery", name: "Warren Zaïre-Emery", number: 18, sub: true },
      { id: "clauss", name: "Jonathan Clauss", number: 21, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  events: [
    // A header from Mbappé's cross (UEFA, RFEF, The Analyst).
    { type: "goal", team: "away", minute: 9, extra: 0, scorer: "kolo-muani", assist: "mbappe", ownGoal: false },
    // A curling shot from outside the box (UEFA, RFEF).
    { type: "goal", team: "home", minute: 21, extra: 0, scorer: "yamal", assist: null, ownGoal: false },
    // Deflected off Koundé (UEFA, The Analyst); the RFEF calls it an own goal.
    { type: "goal", team: "home", minute: 25, extra: 0, scorer: "olmo", assist: null, ownGoal: false },
  ],
};
