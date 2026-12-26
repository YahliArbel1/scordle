import type { Colors } from "../engine/types";

export interface Competition {
  id: string;
  name: string;
  colors: Colors;
}

/** Competitions that matches can point to with `competitionId`. */
export const competitions: Record<string, Competition> = {
  ucl: {
    id: "ucl",
    name: "UEFA Champions League",
    colors: { primary: "#0b1f5c", secondary: "#ffffff" },
  },
  euro: {
    id: "euro",
    name: "UEFA European Championship",
    colors: { primary: "#143cdb", secondary: "#ffffff" },
  },
  wc: {
    id: "wc",
    name: "FIFA World Cup",
    colors: { primary: "#326295", secondary: "#ffffff" },
  },
  pl: {
    id: "pl",
    name: "Premier League",
    colors: { primary: "#3d195b", secondary: "#ffffff" },
  },
  // Approximate brand colors for the LaLiga Santander era, not taken from an
  // official brand guide.
  laliga: {
    id: "laliga",
    name: "La Liga",
    colors: { primary: "#ee2523", secondary: "#ffffff" },
  },
  copa: {
    id: "copa",
    name: "Copa América",
    // Navy and yellow from the Copa América 2021 logo (whatthelogo.com).
    colors: { primary: "#003282", secondary: "#fdce3d" },
  },
  // Israel mode. uefa-cup, uel, unl and wcq: approximate colors picked to suit each
  // competition's look, not taken from an official brand guide.
  // The UEFA Cup was renamed the Europa League in 2009: each match shows the
  // name of its own time.
  "uefa-cup": {
    id: "uefa-cup",
    name: "UEFA Cup",
    colors: { primary: "#ff6900", secondary: "#ffffff" },
  },
  uel: {
    id: "uel",
    name: "UEFA Europa League",
    colors: { primary: "#ff6900", secondary: "#ffffff" },
  },
  unl: {
    id: "unl",
    name: "UEFA Nations League",
    colors: { primary: "#4b2e83", secondary: "#ffffff" },
  },
  wcq: {
    id: "wcq",
    name: "FIFA World Cup qualification",
    colors: { primary: "#326295", secondary: "#ffffff" },
  },
  // euroq and state-cup: approximate colors, not from an official brand guide.
  euroq: {
    id: "euroq",
    name: "UEFA European Championship qualifying",
    colors: { primary: "#143cdb", secondary: "#ffffff" },
  },
  "state-cup": {
    id: "state-cup",
    name: "Israel State Cup",
    colors: { primary: "#0038b8", secondary: "#ffffff" },
  },
  "ligat-haal": {
    id: "ligat-haal",
    name: "Israeli Premier League",
    // Red and yellow sampled from the league's logo ("Ligat Winner", Hebrew
    // Wikipedia's Logo_winner_ligat.png).
    colors: { primary: "#e81820", secondary: "#f8e800" },
  },
};
