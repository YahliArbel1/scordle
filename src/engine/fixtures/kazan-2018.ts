// 2018 FIFA World Cup, round of 16: France 4–3 Argentina. Pavard's goal was
// voted the best of the tournament; Mbappé scored twice.
//
// Checked against Wikipedia "2018 FIFA World Cup knockout stage" (no article
// of its own) and ESPN (gameId 498154, line-ups and the AP report): both agree
// on both starting XIs, shirt numbers, the used substitutes and the goals.
// Uncertain:
// - Unused substitutes (9 each): ESPN only; Wikipedia lists only the players
//   who came on. ESPN gives initials, so first names are the players' usual
//   names.
// ESPN names no assists, so set-ups were also checked against Sky Sports
// ("France 4-3 Argentina: Kylian Mbappe trumps Lionel Messi..."):
// - Hernández's cross for Pavard: Wikipedia and Sky.
// - Giroud's pass for Mbappé's second: AP and Sky.
// - Mbappé's first: a loose ball (Wikipedia); Sky says he pounced on a ball
//   Hernández fired in that squeezed through Armani's grasp. No assist given.
// - Di María's goal: "a square pass" (Sky) after a throw-in (AP); no source
//   names the passer, so no assist.
// - Mercado's goal: Messi's shot, diverted in by Mercado (Wikipedia: after
//   Banega's free kick was headed out to Messi; AP: "Messi set up" the goal).
// - Agüero's goal: Messi's cross (Wikipedia, AP, ESPN commentary "Assisted by
//   Lionel Messi"); Wikipedia says from the right, AP "to the left".
// - Venue: "Kazan Arena" (Wikipedia) vs "Ak Bars Arena" (ESPN).
// - Rojo off at 46' (Wikipedia) or 45' (ESPN).

import type { Match } from "../types";

export const kazan2018: Match = {
  id: "2018-06-30-wc-r16-fra-arg",
  pool: "daily",
  competitionId: "wc",
  competition: "FIFA World Cup — Round of 16",
  date: "2018-06-30",
  venue: "Kazan Arena, Kazan",
  // Wikipedia: "Pavard's goal was later voted the best goal of the
  // tournament." Approved by the user.
  hint: "Pavard's stunner, voted goal of the tournament.",
  // difficulty-rater, approved by the user 2026-12-02 (medium).
  difficultyRating: { fame: 2, score: 2, scorers: 1 },
  homeTeam: {
    id: "fra",
    name: "France",
    colors: { primary: "#002654", secondary: "#ffffff" },
    players: [
      { id: "lloris", name: "Hugo Lloris", number: 1 },
      { id: "pavard", name: "Benjamin Pavard", number: 2 },
      { id: "varane", name: "Raphaël Varane", number: 4 },
      { id: "umtiti", name: "Samuel Umtiti", number: 5 },
      { id: "hernandez", name: "Lucas Hernandez", number: 21 },
      { id: "kante", name: "N'Golo Kanté", number: 13 },
      { id: "pogba", name: "Paul Pogba", number: 6 },
      { id: "mbappe", name: "Kylian Mbappé", number: 10 },
      { id: "griezmann", name: "Antoine Griezmann", number: 7 },
      { id: "matuidi", name: "Blaise Matuidi", number: 14 },
      { id: "giroud", name: "Olivier Giroud", number: 9 },
      { id: "tolisso", name: "Corentin Tolisso", number: 12, sub: true },
      { id: "fekir", name: "Nabil Fekir", number: 18, sub: true },
      { id: "thauvin", name: "Florian Thauvin", number: 20, sub: true },
      { id: "mandanda", name: "Steve Mandanda", number: 16, sub: true },
      { id: "dembele", name: "Ousmane Dembélé", number: 11, sub: true },
      { id: "sidibe", name: "Djibril Sidibé", number: 19, sub: true },
      { id: "nzonzi", name: "Steven N'Zonzi", number: 15, sub: true },
      { id: "kimpembe", name: "Presnel Kimpembe", number: 3, sub: true },
      { id: "areola", name: "Alphonse Areola", number: 23, sub: true },
      { id: "rami", name: "Adil Rami", number: 17, sub: true },
      { id: "mendy", name: "Benjamin Mendy", number: 22, sub: true },
      { id: "lemar", name: "Thomas Lemar", number: 8, sub: true },
    ],
  },
  awayTeam: {
    id: "arg",
    name: "Argentina",
    colors: { primary: "#75aadb", secondary: "#ffffff" },
    players: [
      { id: "armani", name: "Franco Armani", number: 12 },
      { id: "mercado", name: "Gabriel Mercado", number: 2 },
      { id: "otamendi", name: "Nicolás Otamendi", number: 17 },
      { id: "rojo", name: "Marcos Rojo", number: 16 },
      { id: "tagliafico", name: "Nicolás Tagliafico", number: 3 },
      { id: "e-perez", name: "Enzo Pérez", number: 15 },
      { id: "mascherano", name: "Javier Mascherano", number: 14 },
      { id: "banega", name: "Éver Banega", number: 7 },
      { id: "pavon", name: "Cristian Pavón", number: 22 },
      { id: "messi", name: "Lionel Messi", number: 10 },
      { id: "di-maria", name: "Ángel Di María", number: 11 },
      { id: "fazio", name: "Federico Fazio", number: 6, sub: true },
      { id: "aguero", name: "Sergio Agüero", number: 19, sub: true },
      { id: "meza", name: "Maximiliano Meza", number: 13, sub: true },
      { id: "acuna", name: "Marcos Acuña", number: 8, sub: true },
      { id: "caballero", name: "Willy Caballero", number: 23, sub: true },
      { id: "biglia", name: "Lucas Biglia", number: 5, sub: true },
      { id: "lo-celso", name: "Giovani Lo Celso", number: 20, sub: true },
      { id: "guzman", name: "Nahuel Guzmán", number: 1, sub: true },
      { id: "higuain", name: "Gonzalo Higuaín", number: 9, sub: true },
      { id: "salvio", name: "Eduardo Salvio", number: 18, sub: true },
      { id: "dybala", name: "Paulo Dybala", number: 21, sub: true },
      { id: "ansaldi", name: "Cristian Ansaldi", number: 4, sub: true },
    ],
  },
  finalScore: { home: 4, away: 3 },
  events: [
    // Penalty, after Rojo brought Mbappé down.
    { type: "goal", team: "home", minute: 13, extra: 0, scorer: "griezmann", assist: null, ownGoal: false, kind: "penalty" },
    // A left-footed shot from distance, after a throw-in.
    { type: "goal", team: "away", minute: 41, extra: 0, scorer: "di-maria", assist: null, ownGoal: false },
    // Messi's shot, diverted past Lloris by Mercado.
    { type: "goal", team: "away", minute: 48, extra: 0, scorer: "mercado", assist: "messi", ownGoal: false },
    // Hernández's cross from the left, Pavard's half-volley from outside the area.
    { type: "goal", team: "home", minute: 57, extra: 0, scorer: "pavard", assist: "hernandez", ownGoal: false },
    // A low finish from a tight angle, under Armani.
    { type: "goal", team: "home", minute: 64, extra: 0, scorer: "mbappe", assist: null, ownGoal: false },
    // Put through by Giroud's pass.
    { type: "goal", team: "home", minute: 68, extra: 0, scorer: "mbappe", assist: "giroud", ownGoal: false },
    // Agüero's header from Messi's cross.
    { type: "goal", team: "away", minute: 90, extra: 3, scorer: "aguero", assist: "messi", ownGoal: false },
  ],
};
