// 2024–25 Israeli Premier League, last round: Maccabi Tel Aviv 5–0 Beitar
// Jerusalem. Maccabi won its 26th Israeli title that day, two points ahead
// of Hapoel Be'er Sheva.
//
// Line-ups, shirt numbers, goals and assists: Maccabi Tel Aviv's match page.
// English Wikipedia ("2024–25 Israeli Premier League") confirms the date,
// the venue and the score.
// Uncertain:
// - Line-ups, shirt numbers and assists come from one source only
//   (Maccabi's site); other sources could not be read.

import type { Match } from "../../types";

export const telAviv2025Bei: Match = {
  id: "2025-05-24-ligat-haal-r36-mta-bei",
  competitionId: "ligat-haal",
  competition: "Israeli Premier League — Round 36",
  date: "2025-05-24",
  venue: "Bloomfield Stadium, Tel Aviv",
  hint: "Maccabi clinch the title on the final day of the season.",
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "mta",
    name: "Maccabi Tel Aviv",
    colors: { primary: "#ffd400", secondary: "#003399" },
    players: [
      { id: "sluga", name: "Simon Sluga", number: 23 },
      { id: "asante", name: "Tyrese Asante", number: 6 },
      { id: "revivo", name: "Roy Revivo", number: 3 },
      { id: "stojic", name: "Nemanja Stojić", number: 18 },
      { id: "lemkin", name: "Stav Lemkin", number: 4 },
      { id: "van-overeem", name: "Joris van Overeem", number: 14 },
      { id: "dor-peretz", name: "Dor Peretz", number: 42 },
      { id: "kanichowsky", name: "Gabi Kanichowsky", number: 16 },
      { id: "zahavi", name: "Eran Zahavi", number: 7 },
      { id: "davida", name: "Osher Davida", number: 77 },
      { id: "patati", name: "Weslley Patati", number: 17 },
      { id: "jehezkel", name: "Sagiv Jehezkel", number: 11, sub: true },
      { id: "nachmias", name: "Idan Nachmias", number: 5, sub: true },
      { id: "shahar", name: "Ido Shahar", number: 36, sub: true },
      { id: "madmon", name: "Elad Madmon", number: 19, sub: true },
      { id: "turgeman", name: "Dor Turgeman", number: 9, sub: true },
      { id: "mishpati", name: "Roi Mishpati", number: 90, sub: true },
      { id: "shlomo", name: "Raz Shlomo", number: 13, sub: true },
      { id: "davidzada", name: "Ofir Davidzada", number: 27, sub: true },
      { id: "addo", name: "Henry Addo", number: 20, sub: true },
    ],
  },
  awayTeam: {
    id: "bei",
    name: "Beitar Jerusalem",
    colors: { primary: "#ffd200", secondary: "#000000" },
    players: [
      { id: "m-silva", name: "Miguel Silva", number: 55 },
      { id: "gil-cohen", name: "Gil Cohen", number: 5 },
      { id: "deri", name: "Liel Deri", number: 44 },
      { id: "morozov", name: "Grigori Morozov", number: 18 },
      { id: "yona", name: "Adi Yona", number: 10 },
      { id: "y-levi", name: "Yarin Levi", number: 8 },
      { id: "marcelin", name: "Jean Marcelin", number: 4 },
      { id: "micha", name: "Dor Micha", number: 15 },
      { id: "atzili", name: "Omer Atzili", number: 77 },
      { id: "muzie", name: "Timothy Muzie", number: 11 },
      { id: "george", name: "Mayron George", number: 23 },
      { id: "zasno", name: "Zohar Zasno", number: 2, sub: true },
      { id: "dahan", name: "Uri Dahan", number: 20, sub: true },
      { id: "kangani", name: "Ayi Silva Kangani", number: 26, sub: true },
      { id: "mizrahi", name: "Li On Mizrahi", number: 19, sub: true },
      { id: "shua", name: "Yarden Shua", number: 7, sub: true },
      { id: "carmi", name: "Raz Carmi", number: 1, sub: true },
      { id: "soro", name: "Ismaila Soro", number: 6, sub: true },
      { id: "dabush", name: "Nehorai Dabush", number: 12, sub: true },
      { id: "twumasi", name: "Patrick Twumasi", number: 27, sub: true },
    ],
  },
  finalScore: { home: 5, away: 0 },
  events: [
    // Kanichowsky's assist (Maccabi's site).
    { type: "goal", team: "home", minute: 8, extra: 0, scorer: "dor-peretz", assist: "kanichowsky", ownGoal: false },
    // Revivo's assist (Maccabi's site).
    { type: "goal", team: "home", minute: 18, extra: 0, scorer: "zahavi", assist: "revivo", ownGoal: false },
    // Marcelin's own goal (Maccabi's site).
    { type: "goal", team: "home", minute: 56, extra: 0, scorer: "marcelin", assist: null, ownGoal: true },
    // Patati's assist (Maccabi's site).
    { type: "goal", team: "home", minute: 61, extra: 0, scorer: "zahavi", assist: "patati", ownGoal: false },
    // Patati's assist (Maccabi's site).
    { type: "goal", team: "home", minute: 79, extra: 0, scorer: "turgeman", assist: "patati", ownGoal: false },
  ],
};
