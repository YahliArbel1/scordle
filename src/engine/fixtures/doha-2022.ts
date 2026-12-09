// 2022 FIFA World Cup, quarter-final: Morocco 1–0 Portugal. En-Nesyri's
// header made Morocco the first African and first Arab country to reach the
// World Cup semi-finals.
//
// Checked against Wikipedia "2022 FIFA World Cup knockout stage" (no article
// of its own) and ESPN (gameId 633845, line-ups): both agree on the venue,
// the stadium, both starting XIs, shirt numbers, the used substitutes and the
// goal minute.
// The assist comes from a third source: Wikipedia ("from a Yahia Attiyat
// Allah cross") and Sports Illustrated ("Attiyat Allah once again sent in a
// dangerous cross as En-Nesyri rose above ... Diogo Costa"). The starting XIs
// and the substitutions also match L'Avenir and The Independent (via Yahoo).
// Uncertain:
// - Unused substitutes (8 Morocco, 8 Portugal): ESPN only; Wikipedia,
//   L'Avenir, Yahoo and the Irish Times list only the players who came on or
//   the starters. ESPN gives surnames, so first names are the players' usual
//   names.
// - Venue city: Doha (Wikipedia) or Ar-Rayyan (ESPN); both name Al Thumama
//   Stadium. Doha, as in Wikipedia.

import type { Match } from "../types";

export const doha2022: Match = {
  id: "2022-12-10-wc-qf-mar-por",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Quarter-final",
  date: "2022-12-10",
  venue: "Al Thumama Stadium, Doha",
  // Wikipedia: "the first African ... country to reach the World Cup
  // semi-finals"; Sports Illustrated"s headline. Approved by the user.
  hint: "The first African side to reach a World Cup semi-final.",
  // difficulty-rater, approved by the user 2026-12-09 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 3 },
  homeTeam: {
    id: "mar",
    name: "Morocco",
    colors: { primary: "#c1272d", secondary: "#006233" },
    players: [
      { id: "bounou", name: "Yassine Bounou", number: 1 },
      { id: "hakimi", name: "Achraf Hakimi", number: 2 },
      { id: "el-yamiq", name: "Jawad El Yamiq", number: 18 },
      { id: "saiss", name: "Romain Saïss", number: 6 },
      { id: "attiyat-allah", name: "Yahia Attiyat Allah", number: 25 },
      { id: "amrabat", name: "Sofyan Amrabat", number: 4 },
      { id: "ounahi", name: "Azzedine Ounahi", number: 8 },
      { id: "amallah", name: "Selim Amallah", number: 15 },
      { id: "ziyech", name: "Hakim Ziyech", number: 7 },
      { id: "en-nesyri", name: "Youssef En-Nesyri", number: 19 },
      { id: "boufal", name: "Sofiane Boufal", number: 17 },
      { id: "dari", name: "Achraf Dari", number: 20, sub: true },
      { id: "cheddira", name: "Walid Cheddira", number: 21, sub: true },
      { id: "benoun", name: "Badr Benoun", number: 24, sub: true },
      { id: "aboukhlal", name: "Zakaria Aboukhlal", number: 14, sub: true },
      { id: "jabrane", name: "Yahya Jabrane", number: 26, sub: true },
      { id: "chair", name: "Ilias Chair", number: 13, sub: true },
      { id: "el-kajoui", name: "Munir El Kajoui", number: 12, sub: true },
      { id: "el-khannouss", name: "Bilal El Khannouss", number: 23, sub: true },
      { id: "zaroury", name: "Anass Zaroury", number: 10, sub: true },
      { id: "ezzalzouli", name: "Abdessamad Ezzalzouli", number: 16, sub: true },
      { id: "tagnaouti", name: "Ahmed Reda Tagnaouti", number: 22, sub: true },
      { id: "sabiri", name: "Abdelhamid Sabiri", number: 11, sub: true },
      { id: "hamdallah", name: "Abderrazak Hamdallah", number: 9, sub: true },
    ],
  },
  awayTeam: {
    id: "por",
    name: "Portugal",
    colors: { primary: "#da291c", secondary: "#046a38" },
    players: [
      { id: "d-costa", name: "Diogo Costa", number: 22 },
      { id: "dalot", name: "Diogo Dalot", number: 2 },
      { id: "pepe", name: "Pepe", number: 3 },
      { id: "r-dias", name: "Rúben Dias", number: 4 },
      { id: "guerreiro", name: "Raphaël Guerreiro", number: 5 },
      { id: "r-neves", name: "Rúben Neves", number: 18 },
      { id: "bernardo-silva", name: "Bernardo Silva", number: 10 },
      { id: "otavio", name: "Otávio", number: 25 },
      { id: "b-fernandes", name: "Bruno Fernandes", number: 8 },
      { id: "g-ramos", name: "Gonçalo Ramos", number: 26 },
      { id: "felix", name: "João Félix", number: 11 },
      { id: "cancelo", name: "João Cancelo", number: 20, sub: true },
      { id: "ronaldo", name: "Cristiano Ronaldo", number: 7, sub: true },
      { id: "leao", name: "Rafael Leão", number: 15, sub: true },
      { id: "vitinha", name: "Vitinha", number: 16, sub: true },
      { id: "horta", name: "Ricardo Horta", number: 21, sub: true },
      { id: "patricio", name: "Rui Patrício", number: 1, sub: true },
      { id: "antonio-silva", name: "António Silva", number: 24, sub: true },
      { id: "m-nunes", name: "Matheus Nunes", number: 23, sub: true },
      { id: "j-sa", name: "José Sá", number: 12, sub: true },
      { id: "w-carvalho", name: "William Carvalho", number: 14, sub: true },
      { id: "andre-silva", name: "André Silva", number: 9, sub: true },
      { id: "palhinha", name: "João Palhinha", number: 6, sub: true },
      { id: "joao-mario", name: "João Mário", number: 17, sub: true },
    ],
  },
  finalScore: { home: 1, away: 0 },
  events: [
    // Header from Attiyat Allah's cross, past the advancing Diogo Costa.
    { type: "goal", team: "home", minute: 42, extra: 0, scorer: "en-nesyri", assist: "attiyat-allah", ownGoal: false },
  ],
};
