import { amsterdam2019 } from "../engine/fixtures/amsterdam-2019";
import { barcelona1999 } from "../engine/fixtures/barcelona-1999";
import { barcelona2017 } from "../engine/fixtures/barcelona-2017";
import { beloHorizonte2014 } from "../engine/fixtures/belo-horizonte-2014";
import { berlin2006 } from "../engine/fixtures/berlin-2006";
import { berlin2024 } from "../engine/fixtures/berlin-2024";
import { istanbul2005 } from "../engine/fixtures/istanbul-2005";
import { johannesburg2010Final } from "../engine/fixtures/johannesburg-2010-final";
import { johannesburg2010Qf } from "../engine/fixtures/johannesburg-2010-qf";
import { kazan2018 } from "../engine/fixtures/kazan-2018";
import { kyiv2018 } from "../engine/fixtures/kyiv-2018";
import { lisbon2004 } from "../engine/fixtures/lisbon-2004";
import { lisbon2014 } from "../engine/fixtures/lisbon-2014";
import { lisbon2020 } from "../engine/fixtures/lisbon-2020";
import { liverpool2019 } from "../engine/fixtures/liverpool-2019";
import { lusail2022Final } from "../engine/fixtures/lusail-2022-final";
import { lusail2022Group } from "../engine/fixtures/lusail-2022-group";
import { lusail2022Sf } from "../engine/fixtures/lusail-2022-sf";
import { manchester2012 } from "../engine/fixtures/manchester-2012";
import { mexicoCity1986 } from "../engine/fixtures/mexico-city-1986";
import { munich2012 } from "../engine/fixtures/munich-2012";
import { saintDenis2016 } from "../engine/fixtures/saint-denis-2016";
import { salvador2014 } from "../engine/fixtures/salvador-2014";
import type { Match } from "../engine/types";

/**
 * Every match in the game. Each match's `pool` ("daily" or "quick") decides
 * which mode it appears in, so a match is never in both.
 *
 * The Daily Game goes through the daily matches in this order, one per day
 * (src/engine/daily.ts). Add new daily matches ONLY AT THE END: inserting one
 * earlier would change which match every later day gets.
 *
 * Days already played must never move (matches.test.ts pins them). Days still
 * to come may be reordered, as long as the change is live before that day.
 */
export const matches: Match[] = [
  // Played: #1 27 Nov to #9 5 Dec 2026.
  istanbul2005,
  barcelona1999,
  beloHorizonte2014,
  barcelona2017,
  liverpool2019,
  mexicoCity1986,
  lusail2022Group,
  manchester2012,
  lisbon2004,
  // To come: #10 6 Dec to #23 19 Dec 2026. From #14, matches with and
  // without extra time take turns (the user's choice, 5 Dec 2026).
  kazan2018,
  lusail2022Sf,
  lusail2022Final,
  lisbon2014,
  amsterdam2019,
  berlin2006,
  salvador2014,
  munich2012,
  berlin2024,
  johannesburg2010Qf,
  lisbon2020,
  saintDenis2016,
  kyiv2018,
  johannesburg2010Final,
];
