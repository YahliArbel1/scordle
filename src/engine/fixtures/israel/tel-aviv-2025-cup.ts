// 2025 Israel State Cup final: Beitar Jerusalem 0–2 Hapoel Be'er Sheva, at
// Bloomfield. Hebrew Wikipedia: play was stopped in the first half by a
// red-alert siren ("אזעקת צבע אדום ... על רקע ירי טילים מתימן"); BabaGol:
// "Siren-Stopped Final". Walla: Yair Horn, back from Hamas captivity, lifted
// the cup with Miguel Vítor.
//
// Line-ups and shirt numbers: Hebrew Wikipedia and Walla agree; Sport5's
// play-by-play and Ynet agree on the names (Sport5's numbers look like a
// later season's, so not used). Goals: Hebrew Wikipedia, Walla, ONE,
// Sport5, Kan, Haaretz and Ynet.
// - 24' Biton, penalty after VAR, for Adi Yona's handball.
// - 88' Zahi Ahmad (substitute).
// Hint (approved by the user): the siren, from Hebrew Wikipedia and BabaGol.
// Uncertain:
// - 88' assist: Eliel Peretz (Ynet: "פרץ המחליף מסר לאחמד"; confirmed by the
//   user). Hebrew Wikipedia and ONE describe a solo goal.
// - Shirt numbers of the unused Carmi, Deri, Zasno, Soro and Farhoud:
//   Hebrew Wikipedia only.
// - English names: from BabaGol, the Jerusalem Post, Ynetnews and Maccabi
//   Tel Aviv's site where they had them; others written from the Hebrew.
// - Colours: both Beitar and Be'er Sheva use the colours from our other
//   files.

import type { Match } from "../../types";

export const telAviv2025Cup: Match = {
  id: "2025-05-29-state-cup-final-bei-hbs",
  competitionId: "state-cup",
  competition: "Israel State Cup — Final",
  date: "2025-05-29",
  venue: "Bloomfield Stadium, Tel Aviv",
  hint: "The cup final stopped by a missile siren.",
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "bei",
    name: "Beitar Jerusalem",
    colors: { primary: "#ffd200", secondary: "#000000" },
    players: [
      { id: "m-silva", name: "Miguel Silva", number: 55 },
      { id: "morozov", name: "Grigori Morozov", number: 18 },
      { id: "dahan", name: "Uri Dahan", number: 20 },
      { id: "marcelin", name: "Jean Marcelin", number: 4 },
      { id: "gil-cohen", name: "Gil Cohen", number: 5 },
      { id: "yona", name: "Adi Yona", number: 10 },
      { id: "y-levi", name: "Yarin Levi", number: 8 },
      { id: "micha", name: "Dor Micha", number: 15 },
      { id: "muzie", name: "Timothy Muzie", number: 11 },
      { id: "shua", name: "Yarden Shua", number: 7 },
      { id: "george", name: "Mayron George", number: 23 },
      { id: "kangani", name: "Ayi Silva Kangani", number: 26, sub: true },
      { id: "atzili", name: "Omer Atzili", number: 77, sub: true },
      { id: "twumasi", name: "Patrick Twumasi", number: 27, sub: true },
      { id: "mizrahi", name: "Li On Mizrahi", number: 19, sub: true },
      { id: "jenu", name: "Jacob Jenu", number: 14, sub: true },
      { id: "carmi", name: "Raz Carmi", number: 1, sub: true },
      { id: "deri", name: "Liel Deri", number: 44, sub: true },
      { id: "zasno", name: "Zohar Zasno", number: 2, sub: true },
      { id: "soro", name: "Ismaila Soro", number: 6, sub: true },
    ],
  },
  awayTeam: {
    id: "hbs",
    name: "Hapoel Be'er Sheva",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "marciano", name: "Ofir Marciano", number: 1 },
      { id: "g-mizrahi", name: "Guy Mizrahi", number: 2 },
      { id: "vitor", name: "Miguel Vítor", number: 4 },
      { id: "baltaxa", name: "Matan Baltaxa", number: 3 },
      { id: "lopes", name: "Hélder Lopes", number: 22 },
      { id: "ventura", name: "Lucas Ventura", number: 25 },
      { id: "medeiros", name: "Iuri Medeiros", number: 45 },
      { id: "kangwa", name: "Kings Kangwa", number: 20 },
      { id: "biton", name: "Dan Biton", number: 10 },
      { id: "ganah", name: "Amir Ganah", number: 11 },
      { id: "turgeman", name: "Alon Turgeman", number: 17 },
      { id: "blorian", name: "Or Blorian", number: 5, sub: true },
      { id: "e-peretz", name: "Eliel Peretz", number: 26, sub: true },
      { id: "ahmad", name: "Zahi Ahmad", number: 9, sub: true },
      { id: "gordana", name: "Roy Gordana", number: 8, sub: true },
      { id: "garita", name: "Paul Garita", number: 14, sub: true },
      { id: "eliasi", name: "Niv Eliasi", number: 55, sub: true },
      { id: "tibi", name: "Eitan Tibi", number: 18, sub: true },
      { id: "elias", name: "Shay Elias", number: 19, sub: true },
      { id: "farhoud", name: "Samir Farhoud", number: 70, sub: true },
    ],
  },
  finalScore: { home: 0, away: 2 },
  events: [
    // Penalty after VAR, for Adi Yona's handball (Hebrew Wikipedia, Walla, Ynet).
    { type: "goal", team: "away", minute: 24, extra: 0, scorer: "biton", assist: null, ownGoal: false, kind: "penalty" },
    // Eliel Peretz's pass, Ahmad beat his marker (Ynet; the user).
    { type: "goal", team: "away", minute: 88, extra: 0, scorer: "ahmad", assist: "e-peretz", ownGoal: false },
  ],
};
