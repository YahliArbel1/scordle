// 2022 FIFA World Cup final: Argentina 3–3 France after extra time; Argentina
// won 4–2 on penalties. Mbappé scored a hat-trick, Messi twice.
//
// Checked against Wikipedia "2022 FIFA World Cup final" (the Details box and
// the match summary) and ESPN (gameId 633850, line-ups, scorers and the
// report): both agree on both starting XIs, shirt numbers, the used
// substitutes and the goal minutes.
// Extra time and the shootout: Wikipedia ("aet", "penaltyscore=4–2") and ESPN
// ("FT-Pens", "Argentina win 4-2 on penalties").
// Wikipedia lists only the substitutes who came on, so the unused ones were
// checked against ESPN and TNT Sports (line-up page): both list the same 9
// for Argentina, with the same numbers. Both give initials, so first names
// are the players' usual names (TNT "P. Gómez", ESPN "A. Gómez": Alejandro
// "Papu" Gómez).
// Set-ups also checked against SI's report and the Irish Times live blog:
// - Messi's penalty at 23': Wikipedia, ESPN, SI (the foul came at 21-22').
// - Messi's extra-time goal: a follow-up after Lloris saved Lautaro
//   Martínez's shot (Wikipedia, SI, Irish Times; ESPN "a parry from Lloris").
//   No source credits an assist, so none is given.
// Uncertain:
// - France's unused substitutes: ESPN lists 6; TNT also lists Lucas
//   Hernandez (21). ESPN's list is used.
// - Thuram's pass for Mbappé's second: Wikipedia ("a lofted pass from Marcus
//   Thuram") and SI ("Mbappé and Marcus Thuram combined for a one-two"); the
//   Irish Times live blog says the one-two was with Kolo Muani; ESPN names no
//   passer. Thuram, by the majority.

import type { Match } from "../types";

export const lusail2022Final: Match = {
  id: "2022-12-18-wc-final-arg-fra",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Final",
  date: "2022-12-18",
  venue: "Lusail Stadium, Lusail",
  // Messi and Mbappé both started, and it was the final (Wikipedia, ESPN).
  // Approved by the user.
  hint: "Messi against Mbappé for the world title.",
  // difficulty-rater, approved by the user 2026-12-05 (easy).
  difficultyRating: { fame: 1, score: 1, scorers: 1 },
  homeTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "e-martinez", name: "Emiliano Martínez", number: 23 },
      { id: "molina", name: "Nahuel Molina", number: 26 },
      { id: "romero", name: "Cristian Romero", number: 13 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 19 },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3 },
      { id: "e-fernandez", name: "Enzo Fernández", number: 24 },
      { id: "mac-allister", name: "Alexis Mac Allister", number: 20 },
      { id: "de-paul", name: "Rodrigo De Paul", number: 7 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "alvarez", name: "Julián Álvarez", number: 9 },
      { id: "di-maria", name: "Ángel Di María", number: 11 },
      { id: "acuna", name: "Marcos Acuña", number: 8, sub: true },
      { id: "montiel", name: "Gonzalo Montiel", number: 4, sub: true },
      { id: "paredes", name: "Leandro Paredes", number: 5, sub: true },
      { id: "lautaro", name: "Lautaro Martínez", number: 22, sub: true },
      { id: "pezzella", name: "Germán Pezzella", number: 6, sub: true },
      { id: "dybala", name: "Paulo Dybala", number: 21, sub: true },
      { id: "g-rodriguez", name: "Guido Rodríguez", number: 18, sub: true },
      { id: "rulli", name: "Gerónimo Rulli", number: 12, sub: true },
      { id: "foyth", name: "Juan Foyth", number: 2, sub: true },
      { id: "l-martinez", name: "Lisandro Martínez", number: 25, sub: true },
      { id: "a-gomez", name: "Alejandro Gómez", number: 17, sub: true },
      { id: "palacios", name: "Exequiel Palacios", number: 14, sub: true },
      { id: "armani", name: "Franco Armani", number: 1, sub: true },
      { id: "correa", name: "Ángel Correa", number: 15, sub: true },
      { id: "almada", name: "Thiago Almada", number: 16, sub: true },
    ],
  },
  awayTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "lloris", name: "Hugo Lloris", number: 1 },
      { id: "kounde", name: "Jules Koundé", number: 5 },
      { id: "varane", name: "Raphaël Varane", number: 4 },
      { id: "upamecano", name: "Dayot Upamecano", number: 18 },
      { id: "t-hernandez", name: "Théo Hernandez", number: 22 },
      { id: "tchouameni", name: "Aurélien Tchouaméni", number: 8 },
      { id: "rabiot", name: "Adrien Rabiot", number: 14 },
      { id: "dembele", name: "Ousmane Dembélé", number: 11 },
      { id: "griezmann", name: "Antoine Griezmann", number: 7 },
      { id: "mbappe", name: "Kylian Mbappé", number: 10 },
      { id: "giroud", name: "Olivier Giroud", number: 9 },
      { id: "kolo-muani", name: "Randal Kolo Muani", number: 12, sub: true },
      { id: "thuram", name: "Marcus Thuram", number: 26, sub: true },
      { id: "coman", name: "Kingsley Coman", number: 20, sub: true },
      { id: "camavinga", name: "Eduardo Camavinga", number: 25, sub: true },
      { id: "fofana", name: "Youssouf Fofana", number: 13, sub: true },
      { id: "konate", name: "Ibrahima Konaté", number: 24, sub: true },
      { id: "disasi", name: "Axel Disasi", number: 3, sub: true },
      { id: "mandanda", name: "Steve Mandanda", number: 16, sub: true },
      { id: "saliba", name: "William Saliba", number: 17, sub: true },
      { id: "guendouzi", name: "Mattéo Guendouzi", number: 6, sub: true },
      { id: "pavard", name: "Benjamin Pavard", number: 2, sub: true },
      { id: "areola", name: "Alphonse Areola", number: 23, sub: true },
      { id: "veretout", name: "Jordan Veretout", number: 15, sub: true },
    ],
  },
  finalScore: { home: 3, away: 3 },
  // Shootout: Wikipedia ("penaltyscore=4–2"; Coman saved, Tchouaméni wide)
  // and ESPN ("Argentina win 4-2 on penalties").
  extraTime: true,
  // Kicks: Wikipedia (Mbappé and Messi first; "Martínez then saved Coman's
  // shot"; Tchouaméni "sent his shot wide") and ESPN's commentary (every kick
  // in order: Coman "saved", Tchouaméni "misses to the left"). France kicked
  // first.
  penalties: {
    home: 4,
    away: 2,
    kicks: [
      { team: "away", taker: "mbappe", result: "scored" },
      { team: "home", taker: "messi", result: "scored" },
      { team: "away", taker: "coman", result: "saved" },
      { team: "home", taker: "dybala", result: "scored" },
      { team: "away", taker: "tchouameni", result: "missed" },
      { team: "home", taker: "paredes", result: "scored" },
      { team: "away", taker: "kolo-muani", result: "scored" },
      { team: "home", taker: "montiel", result: "scored" },
    ],
  },
  events: [
    // Penalty after Dembélé fouled Di María (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 23, extra: 0, scorer: "messi", assist: null, ownGoal: false, kind: "penalty" },
    // Mac Allister's pass (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 36, extra: 0, scorer: "di-maria", assist: "mac-allister", ownGoal: false },
    // Penalty after Otamendi brought down Kolo Muani (Wikipedia, ESPN).
    { type: "goal", team: "away", minute: 80, extra: 0, scorer: "mbappe", assist: null, ownGoal: false, kind: "penalty" },
    // Thuram's lofted pass (Wikipedia, SI; the Irish Times says Kolo Muani).
    { type: "goal", team: "away", minute: 81, extra: 0, scorer: "mbappe", assist: "thuram", ownGoal: false },
    // From close range after Lloris parried a shot (Wikipedia, ESPN).
    { type: "goal", team: "home", minute: 108, extra: 0, scorer: "messi", assist: null, ownGoal: false },
    // Penalty for Montiel's handball (Wikipedia, ESPN).
    { type: "goal", team: "away", minute: 118, extra: 0, scorer: "mbappe", assist: null, ownGoal: false, kind: "penalty" },
  ],
};
