// UEFA Cup 2001–02, second round, first leg: Hapoel Tel Aviv 2–0 Chelsea,
// 18 October 2001, Bloomfield Stadium, Tel Aviv.
//
// Sources:
// - UEFA match data (match.uefa.com, match 68550): starting XI and full bench
//   with shirt numbers for both teams, venue, date, goals with minutes
//   (Gershon 87' penalty, Cleşcenco 90+4), Melchiot's red card (53').
// - Hapoel fans' wiki (wiki.red-fans.com, in Hebrew): both XIs and both
//   benches (same players as UEFA, no numbers), substitutions, how each goal
//   came about.
// - English Wikipedia "2001–02 Hapoel Tel Aviv F.C. season": date, venue,
//   scorers (Gershon 87' pen., Cleşcenco 94'), Hapoel squad numbers (all
//   Hapoel numbers match UEFA).
// - English Wikipedia "2001–02 Chelsea F.C. season": Chelsea squad numbers
//   (match UEFA for every player listed there); goals at 87' (pen.) and 90+4.
// - Walla (Hebrew) match report: both starting XIs (same players as UEFA),
//   how each goal came about.
// - DFB data centre: date, Bloomfield, 2–0 (0–0 at half time).
// - Ynet (Hebrew) match report: penalty after Terry's handball, Abukasis's
//   lofted ball headed in by Kleshchenko in stoppage time.
// - RTÉ, Dawn and a match report on friardale.co.uk: Terry's handball,
//   Gershon's penalty, Cleşcenco's header (friardale: Abukasis's cross).
//
// Assists:
// - Cleşcenco: Abukasis's ball in (Ynet, red-fans wiki, friardale, Walla).
// - Gershon: penalty, so null.
//
// Uncertain:
// - Penalty minute: 87 (UEFA, Wikipedia) used. Also given as 86 (Dawn),
//   88 (Ynet; Walla and friardale: two minutes from the end) and 89 (RTÉ,
//   red-fans wiki).
// - Who won the penalty: Terry handled a cross from Bakhar (RTÉ, friardale,
//   red-fans wiki), or the ball after Ben Luz's run on the right (Ynet, Walla).
// - Second goal: 90+4 (UEFA, Wikipedia; 94 in the red-fans wiki) used. RTÉ,
//   friardale and Walla say three minutes into stoppage time.
//   The user confirmed 87 and 90+4.
// - Shirt numbers of Rhys Evans (35), Rati Aleksidze (27), Pat Baldwin (34)
//   and Danny Slatter (37): only UEFA (not in Wikipedia's Chelsea squad list).
// - Name spellings: "Ilan Bakhar" per Wikipedia (UEFA and RTÉ write
//   "Bachar"); "Yossi Abukasis" per Wikipedia (UEFA "Josef"); "Asi Domb",
//   "Ben Luz", "Avi Knafo" per Wikipedia (UEFA "Asaf", "Benzion", "Albert");
//   "Joe Keenan" per Wikipedia (UEFA "Jo").

import type { Match } from "../../types";

export const telAviv2001Che: Match = {
  id: "2001-10-18-uefa-cup-r2-hta-che",
  pool: "daily",
  competitionId: "uefa-cup",
  competition: "UEFA Cup — Second round, first leg",
  date: "2001-10-18",
  venue: "Bloomfield Stadium, Tel Aviv",
  // Hint: six Chelsea players, Desailly among them, refused to travel over security
  // concerns (match reports; Israel Hayom). Approved by the user.
  hint: "The night several Chelsea stars stayed home.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 3, score: 2, scorers: 2 },
  homeTeam: {
    id: "hta",
    name: "Hapoel Tel Aviv",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "elimelech", name: "Shavit Elimelech", number: 1 },
      { id: "gershon", name: "Shimon Gershon", number: 5 },
      { id: "halmai", name: "Gábor Halmai", number: 6 },
      { id: "osterc", name: "Milan Osterc", number: 7 },
      { id: "abukasis", name: "Yossi Abukasis", number: 8 },
      { id: "onischenko", name: "Denys Onischenko", number: 12 },
      { id: "clescenco", name: "Serghei Cleşcenco", number: 15 },
      { id: "pisont", name: "István Pisont", number: 19 },
      { id: "antebi", name: "Yigal Antebi", number: 20 },
      { id: "bakhar", name: "Ilan Bakhar", number: 21 },
      { id: "domb", name: "Asi Domb", number: 32 },
      { id: "hillel", name: "Yaakov Hillel", number: 3, sub: true },
      { id: "knafo", name: "Avi Knafo", number: 16, sub: true },
      { id: "luz", name: "Ben Luz", number: 17, sub: true },
      { id: "afek", name: "Omri Afek", number: 18, sub: true },
      { id: "rahamin", name: "Nir Rahamin", number: 22, sub: true },
      { id: "hadad", name: "Beni Hadad", number: 23, sub: true },
      { id: "saban", name: "Klemi Saban", number: 27, sub: true },
    ],
  },
  awayTeam: {
    id: "che",
    name: "Chelsea",
    colors: { primary: "#034694", secondary: "#ffffff" },
    players: [
      { id: "bosnich", name: "Mark Bosnich", number: 31 },
      { id: "babayaro", name: "Celestine Babayaro", number: 3 },
      { id: "lampard", name: "Frank Lampard", number: 8 },
      { id: "hasselbaink", name: "Jimmy Floyd Hasselbaink", number: 9 },
      { id: "jokanovic", name: "Slaviša Jokanović", number: 10 },
      { id: "zenden", name: "Boudewijn Zenden", number: 11 },
      { id: "stanic", name: "Mario Stanić", number: 12 },
      { id: "melchiot", name: "Mario Melchiot", number: 15 },
      { id: "zola", name: "Gianfranco Zola", number: 25 },
      { id: "terry", name: "John Terry", number: 26 },
      { id: "kitamirike", name: "Joel Kitamirike", number: 33 },
      { id: "dalla-bona", name: "Samuele Dalla Bona", number: 24, sub: true },
      { id: "aleksidze", name: "Rati Aleksidze", number: 27, sub: true },
      { id: "forssell", name: "Mikael Forssell", number: 32, sub: true },
      { id: "baldwin", name: "Pat Baldwin", number: 34, sub: true },
      { id: "evans", name: "Rhys Evans", number: 35, sub: true },
      { id: "keenan", name: "Joe Keenan", number: 36, sub: true },
      { id: "slatter", name: "Danny Slatter", number: 37, sub: true },
    ],
  },
  finalScore: { home: 2, away: 0 },
  events: [
    // Penalty, after Terry handled the ball in the area.
    { type: "goal", team: "home", minute: 87, extra: 0, scorer: "gershon", assist: null, ownGoal: false, kind: "penalty" },
    // Abukasis's ball into the box, Cleşcenco headed in.
    { type: "goal", team: "home", minute: 90, extra: 4, scorer: "clescenco", assist: "abukasis", ownGoal: false },
  ],
};
