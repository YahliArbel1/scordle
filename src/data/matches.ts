import { amsterdam2019 } from "../engine/fixtures/amsterdam-2019";
import { barcelona1999 } from "../engine/fixtures/barcelona-1999";
import { barcelona2017 } from "../engine/fixtures/barcelona-2017";
import { beloHorizonte2014 } from "../engine/fixtures/belo-horizonte-2014";
import { berlin2006 } from "../engine/fixtures/berlin-2006";
import { berlin2024 } from "../engine/fixtures/berlin-2024";
import { doha2022 } from "../engine/fixtures/doha-2022";
import { istanbul2005 } from "../engine/fixtures/istanbul-2005";
import { johannesburg2010Final } from "../engine/fixtures/johannesburg-2010-final";
import { johannesburg2010Qf } from "../engine/fixtures/johannesburg-2010-qf";
import { kazan2018 } from "../engine/fixtures/kazan-2018";
import { kyiv2018 } from "../engine/fixtures/kyiv-2018";
import { lisbon2004 } from "../engine/fixtures/lisbon-2004";
import { lisbon2014 } from "../engine/fixtures/lisbon-2014";
import { lisbon2020 } from "../engine/fixtures/lisbon-2020";
import { liverpool2019 } from "../engine/fixtures/liverpool-2019";
import { liverpool2023 } from "../engine/fixtures/liverpool-2023";
import { london2021 } from "../engine/fixtures/london-2021";
import { london2024 } from "../engine/fixtures/london-2024";
import { london2025 } from "../engine/fixtures/london-2025";
import { lusail2022Final } from "../engine/fixtures/lusail-2022-final";
import { lusail2022Group } from "../engine/fixtures/lusail-2022-group";
import { lusail2022Sf } from "../engine/fixtures/lusail-2022-sf";
import { madrid2017 } from "../engine/fixtures/madrid-2017";
import { madrid2022 } from "../engine/fixtures/madrid-2022";
import { manchester2012 } from "../engine/fixtures/manchester-2012";
import { mexicoCity1986 } from "../engine/fixtures/mexico-city-1986";
import { moscow2018 } from "../engine/fixtures/moscow-2018";
import { munich2012 } from "../engine/fixtures/munich-2012";
import { munich2024 } from "../engine/fixtures/munich-2024";
import { munich2025 } from "../engine/fixtures/munich-2025";
import { rio2014 } from "../engine/fixtures/rio-2014";
import { rio2021 } from "../engine/fixtures/rio-2021";
import { saintDenis2016 } from "../engine/fixtures/saint-denis-2016";
import { salvador2014 } from "../engine/fixtures/salvador-2014";
import { kyiv2012 } from "../engine/fixtures/kyiv-2012";
import { alRayyan2022 } from "../engine/fixtures/al-rayyan-2022";
import { eastRutherford2026 } from "../engine/fixtures/east-rutherford-2026";
import { mexicoCity2026 } from "../engine/fixtures/mexico-city-2026";
import { atlanta2026 } from "../engine/fixtures/atlanta-2026";
import { eastRutherford2026Group } from "../engine/fixtures/east-rutherford-2026-group";
import { seattle2026 } from "../engine/fixtures/seattle-2026";
import { foxborough2026 } from "../engine/fixtures/foxborough-2026";
import { alKhor2022 } from "../engine/fixtures/al-khor-2022";
import { lusail2022R16 } from "../engine/fixtures/lusail-2022-r16";
import { gelsenkirchen2024 } from "../engine/fixtures/gelsenkirchen-2024";
import { london2021EngDen } from "../engine/fixtures/london-2021-eng-den";
import { london2021ItaEsp } from "../engine/fixtures/london-2021-ita-esp";
import { london2021EngGer } from "../engine/fixtures/london-2021-eng-ger";
import { dortmund2024 } from "../engine/fixtures/dortmund-2024";
import { stuttgart2024 } from "../engine/fixtures/stuttgart-2024";
import { gelsenkirchen2024Group } from "../engine/fixtures/gelsenkirchen-2024-group";
import { kazan2018Group } from "../engine/fixtures/kazan-2018-group";
import { lusail2022Qf } from "../engine/fixtures/lusail-2022-qf";
import { alRayyan2022Qf } from "../engine/fixtures/al-rayyan-2022-qf";
import { alRayyan2022R16 } from "../engine/fixtures/al-rayyan-2022-r16";
import { bucharest2021 } from "../engine/fixtures/bucharest-2021";
import { rome2018 } from "../engine/fixtures/rome-2018";
import { madrid2022R16 } from "../engine/fixtures/madrid-2022-r16";
import { istanbul2023 } from "../engine/fixtures/istanbul-2023";
import { madrid2024 } from "../engine/fixtures/madrid-2024";
import { milan2025 } from "../engine/fixtures/milan-2025";
import { dublin2024 } from "../engine/fixtures/dublin-2024";
import { atlanta2026Sf } from "../engine/fixtures/atlanta-2026-sf";
import type { Match } from "../engine/types";

/**
 * The Daily Game's matches (the Israel mode has its own list, israelMatches.ts).
 *
 * The Daily Game goes through these matches in this order, one per day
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
  // To come: #10 6 Dec to #28 24 Dec 2026, in the order the user chose
  // (5 Dec 2026). #10-#16 are final; five more matches (Italy-England,
  // Real Madrid-Dortmund, Morocco-Portugal, PSG-Inter, Argentina-Brazil)
  // will go in between from #17.
  lusail2022Final,
  london2025,
  berlin2024,
  rio2014,
  amsterdam2019,
  berlin2006,
  kyiv2018,
  kazan2018,
  lisbon2020,
  saintDenis2016,
  munich2012,
  johannesburg2010Final,
  salvador2014,
  liverpool2023,
  munich2024,
  madrid2022,
  lisbon2014,
  lusail2022Sf,
  johannesburg2010Qf,
  // #29 25 Dec to #34 30 Dec 2026, added at the end (the user's choice, 9 Dec 2026).
  london2021,
  london2024,
  doha2022,
  munich2025,
  rio2021,
  moscow2018,
  // #35 31 Dec 2026, added at the end.
  madrid2017,
  // #36 1 Jan 2027 to #64 29 Jan 2027: reordered (the user's choice, 26 Dec 2026)
  // so competitions and eras alternate; the 2026 World Cup final comes last.
  kyiv2012, // #36
  alRayyan2022,
  rome2018,
  eastRutherford2026Group,
  bucharest2021,
  alRayyan2022R16,
  madrid2022R16,
  dortmund2024,
  atlanta2026,
  alKhor2022,
  istanbul2023, // #46
  gelsenkirchen2024,
  lusail2022Qf,
  gelsenkirchen2024Group,
  seattle2026,
  dublin2024,
  london2021EngDen,
  alRayyan2022Qf,
  stuttgart2024,
  mexicoCity2026,
  madrid2024, // #56
  london2021ItaEsp,
  lusail2022R16,
  london2021EngGer,
  foxborough2026,
  milan2025,
  atlanta2026Sf,
  kazan2018Group,
  eastRutherford2026,
];
