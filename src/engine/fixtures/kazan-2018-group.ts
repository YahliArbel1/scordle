// 2018 FIFA World Cup, Group F: South Korea 2–0 Germany. FIFA: "the
// reigning champions and top-ranked team in the world have been
// eliminated"; AP (ESPN): Germany's first first-round exit "since 1938".
//
// Checked against Wikipedia "2018 FIFA World Cup Group F" (line-up box
// quoted) and ESPN (gameId 498161, line-ups and AP report), plus FIFA's
// review: they agree on both starting XIs, shirt numbers, the used
// substitutes and both scorers, both goals in stoppage time.
// - Kim Young-gwon: initially ruled offside, given after a VAR review
//   (Wikipedia, ESPN).
// - 90+6' Son: into an empty net after Ju Se-jong's long ball, with Neuer
//   upfield (Wikipedia, ESPN).
// Uncertain:
// - Kim's goal: 90+2' (Wikipedia) or 90+3' (ESPN, "the third minute of
//   injury time"). No assist on Kim's goal (the user; Wikipedia credited Son's corner).
// - Unused substitutes: ESPN only, abbreviated; full names are the players'
//   usual names.
// - ESPN names the stadium "Ak Bars Arena"; Wikipedia "Kazan Arena".
// - South Korea's colours are new to the game (red/blue).

import type { Match } from "../types";

export const kazan2018Group: Match = {
  id: "2018-06-27-wc-group-kor-ger",
  competitionId: "wc",
  competition: "FIFA World Cup — Group stage",
  date: "2018-06-27",
  venue: "Kazan Arena, Kazan",
  hint: "The defending champions go out in the group stage.",
  difficultyRating: { fame: 2, score: 2, scorers: 2 },
  homeTeam: {
    id: "kor",
    name: "South Korea",
    colors: { primary: "#cd2e3a", secondary: "#0047a0" },
    players: [
      { id: "jo", name: "Jo Hyeon-woo", number: 23 },
      { id: "lee-yong", name: "Lee Yong", number: 2 },
      { id: "yun", name: "Yun Young-sun", number: 5 },
      { id: "kim-yg", name: "Kim Young-gwon", number: 19 },
      { id: "hong", name: "Hong Chul", number: 14 },
      { id: "lee-js", name: "Lee Jae-sung", number: 17 },
      { id: "jung-wy", name: "Jung Woo-young", number: 15 },
      { id: "jang", name: "Jang Hyun-soo", number: 20 },
      { id: "moon", name: "Moon Seon-min", number: 18 },
      { id: "koo", name: "Koo Ja-cheol", number: 13 },
      { id: "son", name: "Son Heung-min", number: 7 },
      { id: "hwang", name: "Hwang Hee-chan", number: 11, sub: true },
      { id: "ju", name: "Ju Se-jong", number: 8, sub: true },
      { id: "go", name: "Go Yo-han", number: 22, sub: true },
      { id: "kim-sw", name: "Kim Shin-wook", number: 9, sub: true },
      { id: "jung-sh", name: "Jung Seung-hyun", number: 3, sub: true },
      { id: "oh", name: "Oh Ban-suk", number: 4, sub: true },
      { id: "kim-sg", name: "Kim Seung-gyu", number: 1, sub: true },
      { id: "kim-jh", name: "Kim Jin-hyeon", number: 21, sub: true },
      { id: "lee-sw", name: "Lee Seung-woo", number: 10, sub: true },
      { id: "kim-mw", name: "Kim Min-woo", number: 12, sub: true },
      { id: "park", name: "Park Joo-ho", number: 6, sub: true },
      { id: "ki", name: "Ki Sung-yueng", number: 16, sub: true },
    ],
  },
  awayTeam: {
    id: "ger",
    name: "Germany",
    colors: { primary: "#ffffff", secondary: "#000000" },
    players: [
      { id: "neuer", name: "Manuel Neuer", number: 1 },
      { id: "kimmich", name: "Joshua Kimmich", number: 18 },
      { id: "hummels", name: "Mats Hummels", number: 5 },
      { id: "sule", name: "Niklas Süle", number: 15 },
      { id: "hector", name: "Jonas Hector", number: 3 },
      { id: "khedira", name: "Sami Khedira", number: 6 },
      { id: "kroos", name: "Toni Kroos", number: 8 },
      { id: "goretzka", name: "Leon Goretzka", number: 14 },
      { id: "ozil", name: "Mesut Özil", number: 10 },
      { id: "reus", name: "Marco Reus", number: 11 },
      { id: "werner", name: "Timo Werner", number: 9 },
      { id: "gomez", name: "Mario Gómez", number: 23, sub: true },
      { id: "muller", name: "Thomas Müller", number: 13, sub: true },
      { id: "brandt", name: "Julian Brandt", number: 20, sub: true },
      { id: "ter-stegen", name: "Marc-André ter Stegen", number: 22, sub: true },
      { id: "plattenhardt", name: "Marvin Plattenhardt", number: 2, sub: true },
      { id: "rudiger", name: "Antonio Rüdiger", number: 16, sub: true },
      { id: "gundogan", name: "İlkay Gündoğan", number: 21, sub: true },
      { id: "ginter", name: "Matthias Ginter", number: 4, sub: true },
      { id: "rudy", name: "Sebastian Rudy", number: 19, sub: true },
      { id: "draxler", name: "Julian Draxler", number: 7, sub: true },
      { id: "trapp", name: "Kevin Trapp", number: 12, sub: true },
    ],
  },
  finalScore: { home: 2, away: 0 },
  events: [
    // Given after VAR.
    { type: "goal", team: "home", minute: 90, extra: 2, scorer: "kim-yg", assist: null, ownGoal: false },
    // Ju Se-jong's long ball, Neuer upfield (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 90, extra: 6, scorer: "son", assist: "ju", ownGoal: false },
  ],
};
