// 2023 Israel State Cup final: Beitar Jerusalem 3–0 Maccabi Netanya.
// Remembered for the pitch invasion by fans: the trophy ceremony was
// cancelled and the cup was lifted the next day.
//
// Sources: English Wikipedia ("2023 Israel State Cup final"), Hebrew
// Wikipedia and Sport5's play-by-play. Line-ups, benches and goals agree.
// - 37' Nicolaescu, assist Morozov.
// - 76' Friday, assist Shua.
// - 90+5' Shua, penalty.
// Uncertain:
// - Shirt numbers: Morozov (18) and Avishay Cohen (2) differ between
//   sources; we follow the majority (Hebrew Wikipedia, Sport5).
// - Colours: both teams play in yellow and black; Netanya is shown the
//   other way round so the two teams look different (our choice).

import type { Match } from "../../types";

export const haifa2023Cup: Match = {
  id: "2023-05-23-state-cup-final-bei-net",
  competitionId: "state-cup",
  competition: "Israel State Cup — Final",
  date: "2023-05-23",
  venue: "Sammy Ofer Stadium, Haifa",
  hint: "The cup final remembered for fans storming the pitch.",
  difficultyRating: { fame: 2, score: 2, scorers: 3 },
  homeTeam: {
    id: "bei",
    name: "Beitar Jerusalem",
    colors: { primary: "#ffd200", secondary: "#000000" },
    players: [
      { id: "m-silva", name: "Miguel Silva", number: 55 },
      { id: "morozov", name: "Grigori Morozov", number: 18 },
      { id: "av-cohen", name: "Avishay Cohen", number: 2 },
      { id: "dahan", name: "Uri Dahan", number: 20 },
      { id: "dgani", name: "Orel Dgani", number: 4 },
      { id: "thomas", name: "Trazié Thomas", number: 80 },
      { id: "kriaf", name: "Ofir Kriaf", number: 24 },
      { id: "azaria", name: "Dan Azaria", number: 8 },
      { id: "shua", name: "Yarden Shua", number: 7 },
      { id: "nicolaescu", name: "Ion Nicolaescu", number: 98 },
      { id: "asprilla", name: "Danilo Asprilla", number: 70 },
      { id: "yona", name: "Adi Yona", number: 21, sub: true },
      { id: "friday", name: "Fred Friday", number: 9, sub: true },
      { id: "mizrahi", name: "Li On Mizrahi", number: 27, sub: true },
      { id: "borodin", name: "Sergei Borodin", number: 44, sub: true },
      { id: "bar-cohen", name: "Bar Cohen", number: 10, sub: true },
      { id: "daloya", name: "Netanel Daloya", number: 1, sub: true },
      { id: "or-zahavi", name: "Or Zahavi", number: 5, sub: true },
      { id: "amit-cohen", name: "Amit Cohen", number: 28, sub: true },
      { id: "dabush", name: "Nehoray Dabush", number: 12, sub: true },
    ],
  },
  awayTeam: {
    id: "net",
    name: "Maccabi Netanya",
    colors: { primary: "#000000", secondary: "#ffd200" },
    players: [
      { id: "nitzan", name: "Itamar Nitzan", number: 1 },
      { id: "vaier", name: "Ido Vaier", number: 2 },
      { id: "shlomo", name: "Raz Shlomo", number: 4 },
      { id: "galabov", name: "Plamen Galabov", number: 25 },
      { id: "ouammou", name: "Nassim Ouammou", number: 42 },
      { id: "avraham", name: "Aviv Avraham", number: 15 },
      { id: "enow", name: "Boris Enow", number: 8 },
      { id: "e-azulay", name: "Eitan Azulay", number: 99 },
      { id: "bilu", name: "Oz Bilu", number: 9 },
      { id: "twumasi", name: "Patrick Twumasi", number: 17 },
      { id: "bilenkyi", name: "Stanislav Bilenkyi", number: 22 },
      { id: "konstantini", name: "Shay Konstantini", number: 7, sub: true },
      { id: "sadeh", name: "Yuval Sadeh", number: 12, sub: true },
      { id: "gandelman", name: "Omri Gandelman", number: 6, sub: true },
      { id: "zlatanovic", name: "Igor Zlatanović", number: 11, sub: true },
      { id: "rotman", name: "Liran Rotman", number: 54, sub: true },
      { id: "karmi", name: "Raz Karmi", number: 13, sub: true },
      { id: "k-jaber", name: "Karem Jaber", number: 26, sub: true },
      { id: "balay", name: "Naftali Balay", number: 16, sub: true },
      { id: "o-eliyahu", name: "Omer Eliyahu", number: 36, sub: true },
    ],
  },
  finalScore: { home: 3, away: 0 },
  events: [
    // Morozov's assist.
    { type: "goal", team: "home", minute: 37, extra: 0, scorer: "nicolaescu", assist: "morozov", ownGoal: false },
    // Shua's assist.
    { type: "goal", team: "home", minute: 76, extra: 0, scorer: "friday", assist: "shua", ownGoal: false },
    // Penalty.
    { type: "goal", team: "home", minute: 90, extra: 5, scorer: "shua", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
