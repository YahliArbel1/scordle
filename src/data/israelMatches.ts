import { backaTopola2026Isr } from "../engine/fixtures/israel/backa-topola-2026-isr";
import { belgrade2022Rsb } from "../engine/fixtures/israel/belgrade-2022-rsb";
import { budapest2024Bel } from "../engine/fixtures/israel/budapest-2024-bel";
import { debrecen2025Nor } from "../engine/fixtures/israel/debrecen-2025-nor";
import { debrecen2026Irl } from "../engine/fixtures/israel/debrecen-2026-irl";
import { haifa2015Che } from "../engine/fixtures/israel/haifa-2015-che";
import { haifa2017Mkd } from "../engine/fixtures/israel/haifa-2017-mkd";
import { haifa2021 } from "../engine/fixtures/israel/haifa-2021";
import { haifa2022Ben } from "../engine/fixtures/israel/haifa-2022-ben";
import { haifa2022Juv } from "../engine/fixtures/israel/haifa-2022-juv";
import { haifa2022Psg } from "../engine/fixtures/israel/haifa-2022-psg";
import { lisbon2022Mhf } from "../engine/fixtures/israel/lisbon-2022-mhf";
import { london2015Mta } from "../engine/fixtures/israel/london-2015-mta";
import { milan2016Hbs } from "../engine/fixtures/israel/milan-2016-hbs";
import { nicosia2002Mun } from "../engine/fixtures/israel/nicosia-2002-mun";
import { oslo2025Isr } from "../engine/fixtures/israel/oslo-2025-isr";
import { paris1993Isr } from "../engine/fixtures/israel/paris-1993-isr";
import { paris2022Mhf } from "../engine/fixtures/israel/paris-2022-mhf";
import { paris2024Isr } from "../engine/fixtures/israel/paris-2024-isr";
import { telAviv2001Che } from "../engine/fixtures/israel/tel-aviv-2001-che";
import { telAviv2026 } from "../engine/fixtures/israel/tel-aviv-2026";
import { turin2022Mhf } from "../engine/fixtures/israel/turin-2022-mhf";
import { piraeus2022Hai } from "../engine/fixtures/israel/piraeus-2022-hai";
import { haifa2019Aut } from "../engine/fixtures/israel/haifa-2019-aut";
import { telAviv2021Cup } from "../engine/fixtures/israel/tel-aviv-2021-cup";
import { jerusalem2022Cup } from "../engine/fixtures/israel/jerusalem-2022-cup";
import { haifa2023Cup } from "../engine/fixtures/israel/haifa-2023-cup";
import { telAviv2025Bei } from "../engine/fixtures/israel/tel-aviv-2025-bei";
import { debrecen2025Ita } from "../engine/fixtures/israel/debrecen-2025-ita";
import { telAviv2010Ben } from "../engine/fixtures/israel/tel-aviv-2010-ben";
import { beerSheva2016Cel } from "../engine/fixtures/israel/beer-sheva-2016-cel";
import { haifa2018Sco } from "../engine/fixtures/israel/haifa-2018-sco";
import { telAviv2025Cup } from "../engine/fixtures/israel/tel-aviv-2025-cup";
import type { Match } from "../engine/types";

/** The first Israel daily game (Israel #1), as a "YYYY-MM-DD" date. */
export const ISRAEL_START = "2026-12-20";

/**
 * The Israel mode's daily matches: big Israeli league, Israeli-club-in-Europe
 * and national-team matches, one per day from ISRAEL_START, in this order
 * (the user's choice, 10 Dec 2026). It works like the Daily Game list
 * (matches.ts): add new matches ONLY AT THE END, and never move a day that
 * was already played.
 */
export const israelMatches: Match[] = [
  telAviv2026, // #1 20 Dec 2026: 'Derby Chico'
  haifa2022Juv,
  haifa2021,
  telAviv2001Che,
  paris1993Isr,
  milan2016Hbs,
  budapest2024Bel,
  haifa2022Psg,
  nicosia2002Mun,
  haifa2017Mkd,
  belgrade2022Rsb,
  london2015Mta,
  paris2024Isr,
  debrecen2025Nor,
  paris2022Mhf,
  lisbon2022Mhf,
  oslo2025Isr,
  turin2022Mhf,
  debrecen2026Irl,
  backaTopola2026Isr, // straight after the first Ireland match: its hint refers to it
  haifa2015Che,
  haifa2022Ben, // #22 10 Jan 2027
  // #23 11 Jan 2027, #24 12 Jan, #25 13 Jan, added at the end.
  piraeus2022Hai,
  haifa2019Aut,
  telAviv2021Cup,
  // #26 14 Jan 2027, #27 15 Jan, #28 16 Jan, added at the end.
  jerusalem2022Cup,
  haifa2023Cup,
  telAviv2025Bei,
  // #29 17 Jan 2027 to #33 21 Jan, added at the end.
  debrecen2025Ita,
  telAviv2010Ben,
  beerSheva2016Cel,
  haifa2018Sco,
  telAviv2025Cup,
];
