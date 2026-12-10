// 1994 FIFA World Cup qualification, UEFA Group 6: France 2–3 Israel,
// 13 October 1993, Parc des Princes, Paris.
//
// Sources:
// - FFF match sheet (search snippet only; fff.fr refuses fetches), RSSSF,
//   English and French Wikipedia, equipe-france.fr: date, venue, XIs,
//   scorers, minutes.
// - footballia.eu and the soccernostalgia blog: both XIs with shirt numbers,
//   substitutions; France's unused substitutes (no numbers).
// - ONE, Ynet, Haaretz, Levinsky-Wingate (l-w.ac.il), in Hebrew, and
//   soccerway/flashscore: how each goal came about.
// - Benches with numbers: Transfermarkt, checked by the user (Israel: 12
//   Berkovic, 13 Elimelech, 14 Schwartz, 15 Shelach, 16 Rafi Cohen; France:
//   12 Lizarazu, 13 Ferri, 14 Martins, 15 Djorkaeff, 16 Martini).
//
// Assists (match reports only; no statistics site lists them):
// - Ronen Harazi: Atar laid it back after Rosenthal's cross (soccerway, ONE, Ynet).
// - Sauzée: Ginola (soccerway, ONE, fflose).
// - Atar: Rosenthal's cross (soccerway, ONE, Ynet, Haaretz).
// - Berkovic: the rebound after Lama saved Ronen Harazi's shot (ONE,
//   soccerway, Ynet), so null.
//
// Uncertain:
// - Sauzée's minute: 29 (RSSSF, French Wikipedia, l-w, ONE) or 32 (English
//   Wikipedia, soccernostalgia). 29 used.
// - Ginola's minute: 39 (RSSSF, French Wikipedia, Ynet,
//   national-football-teams), 40 (ONE, l-w, soccerway) or 43 (English
//   Wikipedia, soccernostalgia). 39 used.
// - Atar's goal: 90+3 (FFF, l-w, ONE, Haaretz "בדקה ה-93"); Wikipedia and
//   RSSSF write 90. 90+3 used.
// - Berkovic's minute: 83; national-football-teams has 84.
// - Shirt numbers 5 (Alon Harazi) and 7 (Levy): footballia only.
// - The unused Israeli substitutes and all bench numbers: Transfermarkt only.
// - Spellings: "Boni Ginzburg" (also "Ginsburg"); Hebrew names transliterated.

import type { Match } from "../../types";

export const paris1993Isr: Match = {
  id: "1993-10-13-wcq-group-fra-isr",
  pool: "daily",
  competitionId: "wcq",
  competition: "FIFA World Cup qualification — UEFA Group 6",
  date: "1993-10-13",
  venue: "Parc des Princes, Paris",
  // Hint: "מאיר, תירגע" (Ynet and Sport5 headlines about the match); "like David
  // against Goliath" (Sharf, N12/mako). Approved by the user.
  hint: "'Meir, calm down!': David against Goliath at the Parc des Princes.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 1, score: 1, scorers: 2 },
  homeTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "lama", name: "Bernard Lama", number: 1 },
      { id: "desailly", name: "Marcel Desailly", number: 2 },
      { id: "petit", name: "Emmanuel Petit", number: 3 },
      { id: "roche", name: "Alain Roche", number: 4 },
      { id: "blanc", name: "Laurent Blanc", number: 5 },
      { id: "le-guen", name: "Paul Le Guen", number: 6 },
      { id: "deschamps", name: "Didier Deschamps", number: 7 },
      { id: "sauzee", name: "Franck Sauzée", number: 8 },
      { id: "papin", name: "Jean-Pierre Papin", number: 9 },
      { id: "ginola", name: "David Ginola", number: 10 },
      { id: "cantona", name: "Eric Cantona", number: 11 },
      { id: "lizarazu", name: "Bixente Lizarazu", number: 12, sub: true },
      { id: "ferri", name: "Jean-Michel Ferri", number: 13, sub: true },
      { id: "martins", name: "Corentin Martins", number: 14, sub: true },
      { id: "djorkaeff", name: "Youri Djorkaeff", number: 15, sub: true },
      { id: "martini", name: "Bruno Martini", number: 16, sub: true },
    ],
  },
  awayTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "ginzburg", name: "Boni Ginzburg", number: 1 },
      { id: "halfon", name: "Felix Halfon", number: 2 },
      { id: "glam", name: "Moshe Glam", number: 3 },
      { id: "hazan", name: "Alon Hazan", number: 4 },
      { id: "a-harazi", name: "Alon Harazi", number: 5 },
      { id: "klinger", name: "Nir Klinger", number: 6 },
      { id: "levy", name: "Roni Levy", number: 7 },
      { id: "nimni", name: "Avi Nimni", number: 8 },
      { id: "r-harazi", name: "Ronen Harazi", number: 9 },
      { id: "atar", name: "Reuven Atar", number: 10 },
      { id: "rosenthal", name: "Roni Rosenthal", number: 11 },
      { id: "berkovic", name: "Eyal Berkovic", number: 12, sub: true },
      { id: "elimelech", name: "Stav Elimelech", number: 13, sub: true },
      { id: "schwartz", name: "Yaakov Schwartz", number: 14, sub: true },
      { id: "shelach", name: "Amir Shelach", number: 15, sub: true },
      { id: "r-cohen", name: "Rafi Cohen", number: 16, sub: true },
    ],
  },
  finalScore: { home: 2, away: 3 },
  events: [
    // Rosenthal's cross, Atar laid it back, Ronen Harazi scored.
    { type: "goal", team: "away", minute: 21, extra: 0, scorer: "r-harazi", assist: "atar", ownGoal: false },
    // Ginola set up Sauzée.
    { type: "goal", team: "home", minute: 29, extra: 0, scorer: "sauzee", assist: "ginola", ownGoal: false },
    // Ginola's shot from outside the box.
    { type: "goal", team: "home", minute: 39, extra: 0, scorer: "ginola", assist: null, ownGoal: false },
    // Lama saved Ronen Harazi's shot, Berkovic scored the rebound.
    { type: "goal", team: "away", minute: 83, extra: 0, scorer: "berkovic", assist: null, ownGoal: false },
    // Rosenthal's cross, Atar scored.
    { type: "goal", team: "away", minute: 90, extra: 3, scorer: "atar", assist: "rosenthal", ownGoal: false },
  ],
};
