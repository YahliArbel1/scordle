// 2018 FIFA World Cup qualification, UEFA Group G: Israel 0–1 North Macedonia
// (then called "Macedonia" / "FYR Macedonia"), 2 September 2017,
// Sammy Ofer Stadium, Haifa. The match in which Eran Zahavi threw off the
// captain's armband after the home crowd booed him (Sport1, Jewish News).
//
// Sources:
// - English Wikipedia "2018 FIFA World Cup qualification – UEFA Group G":
//   date, score, scorer and minute, venue, attendance 11,350.
// - ESPN line-ups page (gameId 431715): starting XI and full bench with
//   numbers (12 substitutes each), substitutions, goal minute.
// - ESPN commentary page (gameId 431715): the goal and its assist, Israel's
//   and Macedonia's late substitutions.
// - Eurosport.de live-lineup page (mtc802195): XI and full bench with numbers,
//   same players and numbers as ESPN; substitutions.
// - Sport1 (Maariv) match report, in Hebrew: line-ups, the goal ("כדור עומק
//   הגיע לפאנדב הוותיק"), substitutions, and the armband incident ("ערן זהבי
//   זרק בעצבים את סרט הקפטן").
// - Walla Sport preview, in Hebrew: expected line-ups.
// - Jewish News: venue, the goal minute, the armband incident and Zahavi's
//   suspension for the Italy match.
// - Sporting Life and Sports Mole: score and goal minute.
// - macedonianfootball.com squad announcement: Macedonian full names.
// - national-football-teams.com, used only to check the assist and minutes.
//
// Assist:
// - Pandev: Elmas's through ball (ESPN commentary, national-football-teams).
//   Sport1 describes a through ball to Pandev without naming the passer.
//
// Uncertain:
// - Goal minute: 73 (Wikipedia, ESPN, Sport1, Jewish News, Sporting Life,
//   national-football-teams) or 74 (Eurosport, Sports Mole). 73 used,
//   as on Transfermarkt, which also credits Elmas (checked by the user).
// - Full names written from surnames/initials in ESPN and Eurosport:
//   "Boris Klaiman" (B. Kleyman / B. Klaiman; Jewish News squad report names
//   "Boris Klaiman"), "Mite Cikarski" (M. Cikarski; first name from his
//   Wikipedia/ESPN player pages, not from the squad announcement).
// - Name spellings: ESPN writes "Davidadze" and "Ben Bitton"; Eurosport
//   writes Davidzada and B. Bitton (used). "Hatem Abd Elhamed" follows
//   Eurosport ("H. Abd Elhamed"); ESPN writes "H. Elhamed". Macedonian names
//   follow the usual English spellings; the squad announcement writes
//   "Stole Dimitrevski", "Enis Bardi", "Elif Elmas", "Kristijan Toshevski",
//   "Ljupcho Doriev", "Ivan Trichkovski"; ESPN writes "Eljif Elmas".
// - Team name: "North Macedonia" (today's name, used by ESPN and Eurosport);
//   in 2017 Wikipedia and UEFA call the team "Macedonia" / "FYR Macedonia".

import type { Match } from "../../types";

export const haifa2017Mkd: Match = {
  id: "2017-09-02-wcq-group-isr-mkd",
  pool: "daily",
  competitionId: "wcq",
  competition: "FIFA World Cup qualification — UEFA Group G",
  date: "2017-09-02",
  venue: "Sammy Ofer Stadium, Haifa",
  // Hint: Sport1, Walla, Jewish News, Israel Hayom. Approved by the user.
  hint: "Zahavi throws off the captain's armband.",
  // difficulty-rater, approved by the user 2026-12-10.
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "isr",
    name: "Israel",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
    players: [
      { id: "glazer", name: "Omri Glazer", number: 23 },
      { id: "b-bitton", name: "Ben Bitton", number: 2 },
      { id: "ben-haim", name: "Tal Ben Haim", number: 3 },
      { id: "tzedek", name: "Shir Tzedek", number: 17 },
      { id: "davidzada", name: "Ofir Davidzada", number: 20 },
      { id: "cohen", name: "Almog Cohen", number: 8 },
      { id: "ohana", name: "Michael Ohana", number: 14 },
      { id: "kabha", name: "Marwan Kabha", number: 22 },
      { id: "melikson", name: "Maor Melikson", number: 5 },
      { id: "zahavi", name: "Eran Zahavi", number: 7 },
      { id: "ben-haim-ii", name: "Tal Ben Haim II", number: 12 },
      { id: "harush", name: "Ariel Harush", number: 1, sub: true },
      { id: "abd-elhamed", name: "Hatem Abd Elhamed", number: 4, sub: true },
      { id: "natcho", name: "Bibras Natcho", number: 6, sub: true },
      { id: "refaelov", name: "Lior Refaelov", number: 9, sub: true },
      { id: "hemed", name: "Tomer Hemed", number: 10, sub: true },
      { id: "shechter", name: "Itay Shechter", number: 11, sub: true },
      { id: "tawatha", name: "Taleb Tawatha", number: 13, sub: true },
      { id: "benayoun", name: "Yossi Benayoun", number: 15, sub: true },
      { id: "keltjens", name: "David Keltjens", number: 16, sub: true },
      { id: "klaiman", name: "Boris Klaiman", number: 18, sub: true },
      { id: "einbinder", name: "Dan Einbinder", number: 19, sub: true },
      { id: "solomon", name: "Manor Solomon", number: 21, sub: true },
    ],
  },
  awayTeam: {
    id: "mkd",
    name: "North Macedonia",
    colors: { primary: "#d20000", secondary: "#ffe600" },
    players: [
      { id: "dimitrievski", name: "Stole Dimitrievski", number: 1 },
      { id: "ristevski", name: "Kire Ristevski", number: 4 },
      { id: "musliu", name: "Visar Musliu", number: 6 },
      { id: "ristovski", name: "Stefan Ristovski", number: 13 },
      { id: "velkovski", name: "Darko Velkovski", number: 14 },
      { id: "alioski", name: "Ezgjan Alioski", number: 8 },
      { id: "pandev", name: "Goran Pandev", number: 10 },
      { id: "bardhi", name: "Enis Bardhi", number: 11 },
      { id: "nikolov", name: "Boban Nikolov", number: 16 },
      { id: "spirovski", name: "Stefan Spirovski", number: 20 },
      { id: "nestorovski", name: "Ilija Nestorovski", number: 23 },
      { id: "toshevski", name: "Kristijan Toshevski", number: 2, sub: true },
      { id: "doriev", name: "Ljupcho Doriev", number: 3, sub: true },
      { id: "zajkov", name: "Gjoko Zajkov", number: 5, sub: true },
      { id: "trichkovski", name: "Ivan Trichkovski", number: 7, sub: true },
      { id: "trajkovski", name: "Aleksandar Trajkovski", number: 9, sub: true },
      { id: "mitov-nilsson", name: "David Mitov Nilsson", number: 12, sub: true },
      { id: "cikarski", name: "Mite Cikarski", number: 15, sub: true },
      { id: "gjorgjev", name: "Nikola Gjorgjev", number: 17, sub: true },
      { id: "babunski", name: "David Babunski", number: 18, sub: true },
      { id: "radeski", name: "Marjan Radeski", number: 19, sub: true },
      { id: "elmas", name: "Eljif Elmas", number: 21, sub: true },
      { id: "iliev", name: "Dejan Iliev", number: 22, sub: true },
    ],
  },
  finalScore: { home: 0, away: 1 },
  events: [
    // Elmas's through ball, Pandev's left-footed shot from the centre of the box.
    { type: "goal", team: "away", minute: 73, extra: 0, scorer: "pandev", assist: "elmas", ownGoal: false },
  ],
};
