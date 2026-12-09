// 2024–25 UEFA Champions League final: Paris Saint-Germain 5–0 Inter Milan.
// UEFA.com: "Paris Saint-Germain are European champions for the first time"
// and "the biggest-ever margin of victory in a European Cup final".
//
// Checked against Wikipedia "2025 UEFA Champions League final" (line-ups with
// numbers, both full benches, goals and set-ups), ESPN (gameId 733620:
// line-ups with numbers, used and unused substitutes, goals; commentary for
// the last two goals' assists) and UEFA.com's report ("Paris win Champions
// League: Désiré Doué double helps secure record-breaking final win against
// Inter": goals, set-ups, starting XIs and substitutions). All three agree on
// both starting XIs and the substitutes who came on; Wikipedia and ESPN agree
// on the unused substitutes and every shirt number.
// - Hakimi: Doué squared it after Vitinha's pass (Wikipedia, UEFA).
// - Doué (first): Dembélé's assist, deflected off Dimarco (Wikipedia, UEFA).
// - Doué (second): Vitinha's through ball (Wikipedia, UEFA).
// - Kvaratskhelia: Dembélé's through ball (Wikipedia, UEFA, ESPN commentary).
// - Mayulu: Barcola (ESPN commentary "Assisted by Bradley Barcola"; UEFA
//   "combined neatly with fellow replacement Bradley Barcola"; Transfermarkt,
//   checked by the user).
// - Mayulu's goal at 86': Wikipedia, ESPN, Transfermarkt (checked by the
//   user); UEFA says 87'.
// No extra time (ESPN "FT").

import type { Match } from "../types";

export const munich2025: Match = {
  id: "2025-05-31-ucl-final-psg-int",
  pool: "daily",
  competitionId: "ucl",
  competition: "UEFA Champions League — Final",
  date: "2025-05-31",
  venue: "Allianz Arena, Munich",
  // UEFA.com: "European champions for the first time"; Wikipedia: "their
  // first European Cup title". Approved by the user.
  hint: "PSG's first European crown.",
  // difficulty-rater, approved by the user 2026-12-09 (medium).
  difficultyRating: { fame: 2, score: 1, scorers: 2 },
  homeTeam: {
    id: "psg",
    name: "Paris Saint-Germain",
    colors: { primary: "#004170", secondary: "#da291c" },
    players: [
      { id: "donnarumma", name: "Gianluigi Donnarumma", number: 1 },
      { id: "hakimi", name: "Achraf Hakimi", number: 2 },
      { id: "marquinhos", name: "Marquinhos", number: 5 },
      { id: "pacho", name: "Willian Pacho", number: 51 },
      { id: "nuno-mendes", name: "Nuno Mendes", number: 25 },
      { id: "joao-neves", name: "João Neves", number: 87 },
      { id: "vitinha", name: "Vitinha", number: 17 },
      { id: "fabian-ruiz", name: "Fabián Ruiz", number: 8 },
      { id: "doue", name: "Désiré Doué", number: 14 },
      { id: "dembele", name: "Ousmane Dembélé", number: 10 },
      { id: "kvaratskhelia", name: "Khvicha Kvaratskhelia", number: 7 },
      { id: "safonov", name: "Matvey Safonov", number: 39, sub: true },
      { id: "tenas", name: "Arnau Tenas", number: 80, sub: true },
      { id: "kimpembe", name: "Presnel Kimpembe", number: 3, sub: true },
      { id: "l-hernandez", name: "Lucas Hernández", number: 21, sub: true },
      { id: "beraldo", name: "Lucas Beraldo", number: 35, sub: true },
      { id: "lee-kang-in", name: "Lee Kang-in", number: 19, sub: true },
      { id: "mayulu", name: "Senny Mayulu", number: 24, sub: true },
      { id: "zaire-emery", name: "Warren Zaïre-Emery", number: 33, sub: true },
      { id: "goncalo-ramos", name: "Gonçalo Ramos", number: 9, sub: true },
      { id: "barcola", name: "Bradley Barcola", number: 29, sub: true },
      { id: "mbaye", name: "Ibrahim Mbaye", number: 49, sub: true },
    ],
  },
  awayTeam: {
    id: "int",
    name: "Inter Milan",
    colors: { primary: "#0068a8", secondary: "#000000" },
    players: [
      { id: "sommer", name: "Yann Sommer", number: 1 },
      { id: "pavard", name: "Benjamin Pavard", number: 28 },
      { id: "acerbi", name: "Francesco Acerbi", number: 15 },
      { id: "bastoni", name: "Alessandro Bastoni", number: 95 },
      { id: "dumfries", name: "Denzel Dumfries", number: 2 },
      { id: "barella", name: "Nicolò Barella", number: 23 },
      { id: "calhanoglu", name: "Hakan Çalhanoğlu", number: 20 },
      { id: "mkhitaryan", name: "Henrikh Mkhitaryan", number: 22 },
      { id: "dimarco", name: "Federico Dimarco", number: 32 },
      { id: "thuram", name: "Marcus Thuram", number: 9 },
      { id: "lautaro", name: "Lautaro Martínez", number: 10 },
      { id: "di-gennaro", name: "Raffaele Di Gennaro", number: 12, sub: true },
      { id: "j-martinez", name: "Josep Martínez", number: 13, sub: true },
      { id: "de-vrij", name: "Stefan de Vrij", number: 6, sub: true },
      { id: "carlos-augusto", name: "Carlos Augusto", number: 30, sub: true },
      { id: "bisseck", name: "Yann Aurel Bisseck", number: 31, sub: true },
      { id: "darmian", name: "Matteo Darmian", number: 36, sub: true },
      { id: "zielinski", name: "Piotr Zieliński", number: 7, sub: true },
      { id: "frattesi", name: "Davide Frattesi", number: 16, sub: true },
      { id: "asllani", name: "Kristjan Asllani", number: 21, sub: true },
      { id: "zalewski", name: "Nicola Zalewski", number: 59, sub: true },
      { id: "arnautovic", name: "Marko Arnautović", number: 8, sub: true },
      { id: "taremi", name: "Mehdi Taremi", number: 99, sub: true },
    ],
  },
  finalScore: { home: 5, away: 0 },
  events: [
    // Doué squared it after Vitinha's pass (Wikipedia, UEFA).
    { type: "goal", team: "home", minute: 12, extra: 0, scorer: "hakimi", assist: "doue", ownGoal: false },
    // Dembélé's assist, deflected off Dimarco (Wikipedia, UEFA).
    { type: "goal", team: "home", minute: 20, extra: 0, scorer: "doue", assist: "dembele", ownGoal: false },
    // Vitinha's through ball (Wikipedia, UEFA).
    { type: "goal", team: "home", minute: 63, extra: 0, scorer: "doue", assist: "vitinha", ownGoal: false },
    // Dembélé's through ball (Wikipedia, UEFA, ESPN).
    { type: "goal", team: "home", minute: 73, extra: 0, scorer: "kvaratskhelia", assist: "dembele", ownGoal: false },
    // Barcola (ESPN; UEFA "combined neatly"). Minute: 86' Wikipedia/ESPN, 87' UEFA.
    { type: "goal", team: "home", minute: 86, extra: 0, scorer: "mayulu", assist: "barcola", ownGoal: false },
  ],
};
