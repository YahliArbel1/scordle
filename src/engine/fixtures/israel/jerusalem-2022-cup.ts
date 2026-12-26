// 2022 Israel State Cup final: Hapoel Be'er Sheva 2–2 Maccabi Haifa, after
// extra time; Be'er Sheva won 3–1 on penalties.
//
// Sources: English Wikipedia ("2022 Israel State Cup final"), Hebrew
// Wikipedia and Sport5's play-by-play. Line-ups, benches, goals and the
// shootout takers agree.
// - 27' Safouri, assist Ansah (Hebrew Wikipedia, Sport5).
// - 55' Atzili, penalty.
// - 70' Hatuel, assist Asprilla from a set piece.
// - 87' Miguel Vítor own goal.
// Uncertain:
// - Shootout order: no source says who kicked first. A shootout stops once
//   it is decided, so Tchibota's kick (the last) means Haifa kicked first.
// - Asprilla hit the crossbar (Hebrew Wikipedia; counted as missed).
//   Haziza, Donyoh and Tchibota: saved by Glazer (Haaretz, cited by English
//   Wikipedia: "גלזר עצר בפנדלים את חזיזה, דוניו וצ'יבוטה"); Sport5 says
//   Tchibota missed, and Wikipedia doesn't tell saves from misses. The
//   user chose saved for Tchibota.
// Hint (approved by the user): Glazer's saves, from the Haaretz quote above.
// - Shirt numbers: Sport5 differs for several players; we follow both
//   Wikipedias.

import type { Match } from "../../types";

export const jerusalem2022Cup: Match = {
  id: "2022-05-24-state-cup-final-hbs-hai",
  competitionId: "state-cup",
  competition: "Israel State Cup — Final",
  date: "2022-05-24",
  venue: "Teddy Stadium, Jerusalem",
  hint: "Omri Glazer's big night in the cup final at Teddy.",
  difficultyRating: { fame: 2, score: 3, scorers: 2 },
  extraTime: true,
  homeTeam: {
    id: "hbs",
    name: "Hapoel Be'er Sheva",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "glazer", name: "Omri Glazer", number: 55 },
      { id: "dadia", name: "Or Dadia", number: 30 },
      { id: "abu-abaid", name: "Eyad Abu Abaid", number: 5 },
      { id: "tibi", name: "Eitan Tibi", number: 18 },
      { id: "vitor", name: "Miguel Vítor", number: 4 },
      { id: "lopes", name: "Hélder Lopes", number: 22 },
      { id: "bareiro", name: "Mariano Bareiro", number: 35 },
      { id: "keltjens", name: "David Keltjens", number: 3 },
      { id: "micha", name: "Dor Micha", number: 10 },
      { id: "safouri", name: "Ramzi Safouri", number: 7 },
      { id: "ansah", name: "Eugene Ansah", number: 31 },
      { id: "asprilla", name: "Danilo Asprilla", number: 70, sub: true },
      { id: "hatuel", name: "Rotem Hatuel", number: 77, sub: true },
      { id: "yosefi", name: "Tomer Yosefi", number: 15, sub: true },
      { id: "marmentini", name: "Gustavo Marmentini", number: 16, sub: true },
      { id: "harush", name: "Ariel Harush", number: 1, sub: true },
      { id: "abd-elhamed", name: "Hatem Abd Elhamed", number: 44, sub: true },
      { id: "shechter", name: "Itay Shechter", number: 9, sub: true },
      { id: "yehezkel", name: "Sagiv Yehezkel", number: 11, sub: true },
      { id: "rukavytsya", name: "Nikita Rukavytsya", number: 13, sub: true },
    ],
  },
  awayTeam: {
    id: "hai",
    name: "Maccabi Haifa",
    colors: { primary: "#00703c", secondary: "#ffffff" },
    players: [
      { id: "fucs", name: "Roee Fucs", number: 77 },
      { id: "rodriguez", name: "José Rodríguez", number: 14 },
      { id: "planic", name: "Bogdan Planić", number: 5 },
      { id: "goldberg", name: "Sean Goldberg", number: 3 },
      { id: "menahem", name: "Sun Menahem", number: 12 },
      { id: "jaber", name: "Mahmoud Jaber", number: 26 },
      { id: "mohamed", name: "Ali Mohamed", number: 4 },
      { id: "chery", name: "Tjaronn Chery", number: 10 },
      { id: "haziza", name: "Dolev Haziza", number: 8 },
      { id: "atzili", name: "Omer Atzili", number: 7 },
      { id: "donyoh", name: "Godsway Donyoh", number: 11 },
      { id: "alphonse", name: "Mickaël Alphonse", number: 23, sub: true },
      { id: "lavi", name: "Neta Lavi", number: 6, sub: true },
      { id: "tchibota", name: "Mavis Tchibota", number: 13, sub: true },
      { id: "abu-fani", name: "Mohammad Abu Fani", number: 16, sub: true },
      { id: "gershon", name: "Rami Gershon", number: 55, sub: true },
      { id: "israeli", name: "Itamar Israeli", number: 52, sub: true },
      { id: "arad", name: "Ofri Arad", number: 15, sub: true },
      { id: "dahan", name: "Uri Dahan", number: 24, sub: true },
      { id: "levi", name: "Maor Levi", number: 33, sub: true },
    ],
  },
  finalScore: { home: 2, away: 2 },
  // Shootout: Sport5's play-by-play and both Wikipedias (see above for the order).
  penalties: {
    home: 3,
    away: 1,
    kicks: [
      { team: "away", taker: "haziza", result: "saved" },
      { team: "home", taker: "asprilla", result: "missed" },
      { team: "away", taker: "abu-fani", result: "scored" },
      { team: "home", taker: "yosefi", result: "scored" },
      { team: "away", taker: "donyoh", result: "saved" },
      { team: "home", taker: "abu-abaid", result: "scored" },
      { team: "away", taker: "tchibota", result: "saved" },
      { team: "home", taker: "lopes", result: "scored" },
    ],
  },
  events: [
    // Ansah's assist (Hebrew Wikipedia, Sport5).
    { type: "goal", team: "home", minute: 27, extra: 0, scorer: "safouri", assist: "ansah", ownGoal: false },
    // Penalty.
    { type: "goal", team: "away", minute: 55, extra: 0, scorer: "atzili", assist: null, ownGoal: false, kind: "penalty" },
    // From Asprilla's set piece.
    { type: "goal", team: "home", minute: 70, extra: 0, scorer: "hatuel", assist: "asprilla", ownGoal: false },
    // Miguel Vítor's own goal.
    { type: "goal", team: "away", minute: 87, extra: 0, scorer: "vitor", assist: null, ownGoal: true },
  ],
};
