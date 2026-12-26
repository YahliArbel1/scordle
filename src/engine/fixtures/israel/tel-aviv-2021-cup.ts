// 2021 Israel State Cup final: Maccabi Tel Aviv 2–1 Hapoel Tel Aviv, after
// extra time. Sport1: "אחד הגמרים הגדולים בתולדות הכדורגל הישראלי" (one of
// the great finals in Israeli football history). Hapoel's equaliser by Shay
// Eizen at 116' was disallowed after a VAR review (Sport1, Sport5, Mako).
//
// Checked against English Wikipedia ("2021 Israel State Cup final"), Hebrew
// Wikipedia ("גמר גביע המדינה בכדורגל 2021"), Sport1, Sport5's play-by-play,
// Mako and Maccabi Tel Aviv's match page: they agree on both starting XIs,
// the benches, the goals and extra time (1–1 after 90 minutes).
// - 73' Yonatan Cohen: Dan Glazer's long ball (Sport1, Hebrew Wikipedia,
//   Sport5).
// - 96' Hernández: from Dan Biton's free kick, headed down by Baltaxa
//   (Sport1, Sport5, Hebrew Wikipedia).
// Uncertain:
// - 31' Altman: Ben Bitton's cross headed down by Shlomi Azulay (Sport1,
//   Sport5); Wikipedia and Mako name no assist.
// - Shirt numbers: Sport5 gives six players different numbers; Wikipedia
//   (both languages) and Maccabi Tel Aviv's site agree, so we follow them.
// - Venue: moved from Sammy Ofer Stadium to Bloomfield (Hebrew Wikipedia).

import type { Match } from "../../types";

export const telAviv2021Cup: Match = {
  id: "2021-06-02-state-cup-final-mta-hta",
  competitionId: "state-cup",
  competition: "Israel State Cup — Final",
  date: "2021-06-02",
  venue: "Bloomfield Stadium, Tel Aviv",
  // Eizen's 116' equaliser disallowed by VAR (Sport1, Sport5, Mako). Approved
  // by the user.
  hint: "A Tel Aviv derby final, decided by a VAR call at the very end.",
  // difficulty-rater, approved by the user 2026-12-26 (medium).
  difficultyRating: { fame: 2, score: 3, scorers: 2 },
  extraTime: true,
  homeTeam: {
    id: "mta",
    name: "Maccabi Tel Aviv",
    colors: { primary: "#ffd400", secondary: "#003399" },
    players: [
      { id: "tenenbaum", name: "Daniel Tenenbaum", number: 19 },
      { id: "geraldes", name: "André Geraldes", number: 28 },
      { id: "baltaxa", name: "Matan Baltaxa", number: 3 },
      { id: "hernandez", name: "Luis Hernández", number: 44 },
      { id: "saborit", name: "Enric Saborit", number: 4 },
      { id: "glazer", name: "Dan Glazer", number: 6 },
      { id: "yeini", name: "Sheran Yeini", number: 21 },
      { id: "dor-peretz", name: "Dor Peretz", number: 42 },
      { id: "guerrero", name: "Eduardo Guerrero", number: 39 },
      { id: "shechter", name: "Itay Shechter", number: 10 },
      { id: "ben-haim", name: "Tal Ben Haim", number: 11 },
      { id: "dan-biton", name: "Dan Biton", number: 17, sub: true },
      { id: "hozez", name: "Matan Hozez", number: 7, sub: true },
      { id: "y-cohen", name: "Yonatan Cohen", number: 24, sub: true },
      { id: "daniel-peretz", name: "Daniel Peretz", number: 1, sub: true },
      { id: "tibi", name: "Eitan Tibi", number: 18, sub: true },
      { id: "davidzada", name: "Ofir Davidzada", number: 27, sub: true },
      { id: "piven", name: "Shahar Piven", number: 31, sub: true },
      { id: "karzev", name: "Eden Karzev", number: 47, sub: true },
      { id: "blackman", name: "Nick Blackman", number: 9, sub: true },
    ],
  },
  awayTeam: {
    id: "hta",
    name: "Hapoel Tel Aviv",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "setkus", name: "Ernestas Šetkus", number: 1 },
      { id: "ben-bitton", name: "Ben Bitton", number: 2 },
      { id: "gotlieb", name: "Adi Gotlieb", number: 6 },
      { id: "abu-abaid", name: "Eyad Abu Abaid", number: 5 },
      { id: "gruper", name: "Denny Gruper", number: 14 },
      { id: "einbinder", name: "Dan Einbinder", number: 11 },
      { id: "elias", name: "Shay Elias", number: 9 },
      { id: "davida", name: "Osher Davida", number: 8 },
      { id: "altman", name: "Omri Altman", number: 7 },
      { id: "l-cohen", name: "Lidor Cohen", number: 19 },
      { id: "azulay", name: "Shlomi Azulay", number: 18 },
      { id: "leidner", name: "Doron Leidner", number: 16, sub: true },
      { id: "shlomo", name: "Raz Shlomo", number: 23, sub: true },
      { id: "boateng", name: "Emmanuel Boateng", number: 26, sub: true },
      { id: "eizen", name: "Shay Eizen", number: 29, sub: true },
      { id: "itzhak", name: "Gil Itzhak", number: 10, sub: true },
      { id: "stein", name: "Raz Stein", number: 17, sub: true },
      { id: "becker", name: "Igal Becker", number: 13, sub: true },
      { id: "xulu", name: "Siyanda Xulu", number: 55, sub: true },
      { id: "ofek-bitton", name: "Ofek Bitton", number: 99, sub: true },
    ],
  },
  finalScore: { home: 2, away: 1 },
  events: [
    // Ben Bitton's cross, headed down by Azulay (Sport1, Sport5).
    { type: "goal", team: "away", minute: 31, extra: 0, scorer: "altman", assist: "azulay", ownGoal: false },
    // Glazer's long ball (Sport1, Hebrew Wikipedia, Sport5).
    { type: "goal", team: "home", minute: 73, extra: 0, scorer: "y-cohen", assist: "glazer", ownGoal: false },
    // Dan Biton's free kick, headed down by Baltaxa (Sport1, Sport5, Hebrew Wikipedia).
    { type: "goal", team: "home", minute: 96, extra: 0, scorer: "hernandez", assist: "baltaxa", ownGoal: false },
  ],
};
