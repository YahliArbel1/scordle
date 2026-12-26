// UEFA Champions League 2016–17, play-off round, second leg: Hapoel Be'er
// Sheva 2–0 Celtic. Celtic went through 5–4 on aggregate (English
// Wikipedia, UEFA.com, TNT Sports, Sky Sports). UEFA.com: "Having gone 2-0 up
// with over 40 minutes left, Beer-Sheva could not make their pressure count";
// Maariv Sport1: "הפועל באר שבע השיגה את הניצחון הכי עצוב בתולדותיה".
//
// Line-ups and shirt numbers: ESPN (gameId 462999), TNT Sports (starters and
// used subs), Sportsmole (names) and English Wikipedia season pages agree.
// Goals: English Wikipedia, ESPN, Sportsmole and Maariv Sport1 (TNT gives
// each minute one later).
// - 21' Sahar, header from Radi's corner (Sky Sports, ESPN, Sportsmole).
// - 48' Hoban, into an empty net after Gordon dropped the ball (ESPN,
//   Sportsmole, Maariv Sport1). No assist.
// Hint (approved by the user): from Maariv Sport1's "the saddest win".
// Uncertain:
// - 21': Maariv Sport1 says Hoban crossed from the right, not Radi;
//   Transfermarkt (the user) gives no assist. Sky Sports, ESPN, FourFourTwo
//   and Sportsmole say Radi's corner went straight to Sahar, so Radi.
// - Shirt numbers: Shabtay (21) from ESPN only; Maranhão (22) from ESPN and
//   TNT, not in Wikipedia.
// - Celtic's colours: approximate.

import type { Match } from "../../types";

export const beerSheva2016Cel: Match = {
  id: "2016-08-23-ucl-playoff-hbs-cel",
  competitionId: "ucl",
  competition: "UEFA Champions League — Play-off round, second leg",
  date: "2016-08-23",
  venue: "Turner Stadium, Be'er Sheva",
  hint: "The saddest win in Be'er Sheva's history.",
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "hbs",
    name: "Hapoel Be'er Sheva",
    colors: { primary: "#e30613", secondary: "#ffffff" },
    players: [
      { id: "goresh", name: "Dudu Goresh", number: 1 },
      { id: "b-bitton", name: "Ben Bitton", number: 2 },
      { id: "vitor", name: "Miguel Vítor", number: 4 },
      { id: "tzedek", name: "Shir Tzedek", number: 5 },
      { id: "davidzada", name: "Ofir Davidzada", number: 13 },
      { id: "ogu", name: "John Ogu", number: 30 },
      { id: "hoban", name: "Ovidiu Hoban", number: 12 },
      { id: "radi", name: "Maharan Radi", number: 7 },
      { id: "maranhao", name: "Lúcio Maranhão", number: 22 },
      { id: "nwakaeme", name: "Anthony Nwakaeme", number: 9 },
      { id: "melikson", name: "Maor Melikson", number: 24 },
      { id: "sahar", name: "Ben Sahar", number: 14, sub: true },
      { id: "buzaglo", name: "Maor Buzaglo", number: 11, sub: true },
      { id: "shabtay", name: "Yuval Shabtay", number: 21, sub: true },
      { id: "haimov", name: "Guy Haimov", number: 55, sub: true },
      { id: "taha", name: "Loai Taha", number: 20, sub: true },
      { id: "broun", name: "Vladimir Broun", number: 15, sub: true },
      { id: "ohayon", name: "Matan Ohayon", number: 17, sub: true },
    ],
  },
  awayTeam: {
    id: "cel",
    name: "Celtic",
    colors: { primary: "#018749", secondary: "#ffffff" },
    players: [
      { id: "gordon", name: "Craig Gordon", number: 1 },
      { id: "janko", name: "Saidy Janko", number: 22 },
      { id: "lustig", name: "Mikael Lustig", number: 23 },
      { id: "toure", name: "Kolo Touré", number: 2 },
      { id: "tierney", name: "Kieran Tierney", number: 63 },
      { id: "s-brown", name: "Scott Brown", number: 8 },
      { id: "n-bitton", name: "Nir Bitton", number: 6 },
      { id: "mcgregor", name: "Callum McGregor", number: 42 },
      { id: "forrest", name: "James Forrest", number: 49 },
      { id: "griffiths", name: "Leigh Griffiths", number: 9 },
      { id: "sinclair", name: "Scott Sinclair", number: 11 },
      { id: "rogic", name: "Tom Rogic", number: 18, sub: true },
      { id: "dembele", name: "Moussa Dembélé", number: 10, sub: true },
      { id: "sviatchenko", name: "Erik Sviatchenko", number: 28, sub: true },
      { id: "de-vries", name: "Dorus de Vries", number: 24, sub: true },
      { id: "izaguirre", name: "Emilio Izaguirre", number: 3, sub: true },
      { id: "armstrong", name: "Stuart Armstrong", number: 14, sub: true },
      { id: "roberts", name: "Patrick Roberts", number: 27, sub: true },
    ],
  },
  finalScore: { home: 2, away: 0 },
  events: [
    // Header from Radi's corner (Sky Sports, ESPN, Sportsmole).
    { type: "goal", team: "home", minute: 21, extra: 0, scorer: "sahar", assist: "radi", ownGoal: false },
    // Into an empty net after Gordon dropped the ball (ESPN, Sportsmole).
    { type: "goal", team: "home", minute: 48, extra: 0, scorer: "hoban", assist: null, ownGoal: false },
  ],
};
