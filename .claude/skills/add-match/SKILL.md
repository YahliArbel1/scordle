---
name: add-match
description: Add a real historical football match to Scordle's match data. Researches line-ups, goals, minutes and assists from two sources, writes the match file, runs the data checks, and opens a PR only after the user approves. Use "/add-match <match>" for a given match or "/add-match suggest" for ideas.
argument-hint: "<match, e.g. Liverpool vs Barcelona 2019> | suggest"
disable-model-invocation: true
---

# Add a match to Scordle

You are adding one real match to the game's data. **Wrong data is worse than no
data**: a player who remembers the match will notice. Accuracy beats speed, and
every fact you are not sure of must be reported, never guessed.

The user reviews everything you produce. Keep them in control: ask before
choosing for them, and never commit, push or open a PR without an explicit yes
(see CLAUDE.md).

## Input

`$ARGUMENTS` is either:
- **a match** (e.g. `Liverpool vs Barcelona 2019`): go to step 2.
- **`suggest`** (or empty): go to step 1.

## Step 1: suggest matches (only for `suggest`)

Propose **5** candidates, one line each: teams, score, competition, year, and
why it is memorable. Pick matches that are:
- famous (finals, historic upsets, legendary comebacks), from varied eras and
  competitions;
- matches that went to **extra time or penalties are welcome** (SPEC 1.1):
  the score to guess is the score at the final whistle, extra time included,
  and a shootout is shown only as information;
- not already in `src/data/matches.ts`.

Then **stop and ask** which one to add. Continue with step 2 for that match only.

## Step 2: check it fits

Before researching in depth:
1. Read `src/data/matches.ts`. If the match is already there, stop and say so.
2. Find out whether it **went to extra time**, and whether a **penalty
   shootout** followed. Both are fine (SPEC 1.1), but they change what you
   research (step 3) and write (step 4).

## Step 3: research (two sources)

Collect, for both teams:
- date, venue (stadium, city), competition and stage;
- **starting XI and every substitute on the bench** (used and unused), with
  shirt numbers. Not only the players who came on. The bench means the
  **named substitutes for that match**, not the whole tournament squad: if a
  source lists a bench bigger than usual, confirm it in a second source
  before using it. Benches have at least 5 players (`validateMatch` checks);
  if you can't find the unused ones, stop and tell the user rather than
  listing only the players who came on;
- every goal: scorer, minute (stoppage time as `45+2` / `90+3`), assist, own goal,
  and whether it was a **penalty** or a **direct free kick** (only if a source
  says so; anything else, including headers and indirect free kicks, is open
  play and gets no kind). **Extra-time goals count like any other goal**:
  research them the same way (minutes 91-120, stoppage as `105+1` / `120+2`);
- if the match went to **extra time**: confirm it in two sources, including
  whether anyone scored in it (a source saying "the score stayed the same"
  counts);
- if there was a **penalty shootout**: its score and winner, in two sources,
  and **every kick in order**: the taker, and whether it was scored, saved
  (by the goalkeeper, also onto the post) or missed (over, wide, off the
  woodwork). Wikipedia's match box lists each team's kicks in order, and its
  summary names the misses; ESPN's commentary page lists every kick
  ("Goal!", "Penalty saved!", "Penalty missed"). If no source says which team
  kicked first, the rules may settle it: a shootout stops as soon as it's
  decided, so a team that took one kick fewer kicked second (`validateMatch`
  checks the order). Shootout kicks are **not goals**: never put them in
  `events`.

Sources:
- **Source 1: English Wikipedia's article on the match** (finals and famous
  matches have one), or the competition season article.
- **Source 2: one independent site** with full line-ups. Try **ESPN first**:
  web-search `<home> <away> <date> espn lineups`, then fetch
  `https://www.espn.com/soccer/lineups/_/gameId/<id>`. It lists starters and
  the full bench with numbers. Its names are abbreviated (`M. ter Stegen`),
  so take full names from Wikipedia.

Other sources that worked:
- ~~FotMob~~: had full line-ups and assists, but its site says automated
  access (robots, crawlers) isn't permitted, so **don't fetch it** (Scordle is
  a public product: respect sites' terms).
- **thesoccerworldcups.com** (`/games/<year>_<team1>_<team2>.php`): World Cup
  line-ups with numbers. It lists the whole squad as reserves, so it can't
  tell you the bench.
- **UEFA.com match reports** (the history articles, not the match-centre
  pages): a "Line-ups" section with the unused substitutes, but no numbers.
  UEFA is the official organiser, so for UEFA competitions (Champions
  League, Euros) it is **one of the most reliable sources**: when it's
  available, check the line-ups and bench against it, and when it disagrees
  with another site, prefer UEFA (and still list the disagreement as
  uncertain).

When Wikipedia has **no line-ups** for the match (no article of its own, and
the season article gives only scorers), use two of the sources above instead
and say so in the file comment.

**ESPN is unreliable for old matches** (before about 2000): its 1986 World
Cup page had the wrong venue, the wrong referee and a different minute. Use
it only to confirm, and prefer thesoccerworldcups.com for World Cups.

Known dead ends, don't spend fetches on them: worldfootball.net (HTTP 402),
11v11.com and fbref.com (HTTP 403) refuse automated fetches. UEFA's
match-centre line-up pages are empty when fetched, and its line-up PDFs
download but can't be read on this machine (no PDF tool installed).

**Ask the fetch tool for "only what is literally in the page text, not a
model summary"**, in every fetch. Its own summaries got line-ups wrong
several times; with this wording the reports were correct.

**Wikipedia pages get cut off.** The away team's line-up is near the end of
the match box and is often missing from the first fetch. If any starter or
bench player is missing, fetch again and ask **only** for the missing
team's line-up box, quoted from the page text. Never fill gaps from memory
or from the fetch tool's own summary; it has been wrong before.

**A third source for what a source lacks.** When one of the two sources
doesn't cover a kind of fact (e.g. ESPN lists no assists), still use it for
what it has (line-ups, minutes), but find a **third source** for the missing
facts, so every fact is compared across sources. Match reports work well for
assists and set-ups: **Opta Analyst** (theanalyst.com) retrospectives, **UEFA.com
news** articles, and **Sky Sports news** articles (older Sky "report" pages
are gone, 404). **365Scores** (365scores.com) lists assists (the user
checked one there); not yet tried with the fetch tool, so try it, and if it
can't be read, ask the user to check it. ESPN's commentary pages show only
the last ~20 minutes when fetched. BBC Sport can't be fetched by the tool.
WebFetch to a site not approved in `/permissions` is denied for background
researchers: tell the user which domains to allow, don't work around it. **Don't use FotMob**
for fetching: its site says automated access isn't permitted.

Cross-check every fact in all the sources. When they disagree, or only one source has it,
mark it **uncertain** and note both versions. Assists are often missing for old
matches: if no source names one, use `null` and list it as uncertain.

**Be efficient** (the user is on Claude Pro with usage limits): ask the fetch
tool focused questions ("the line-ups with shirt numbers and the goals with
minutes"), not whole pages. Use the second source to confirm, not to re-read
everything.

### Israeli matches (Israel mode)

Israeli league and national-team matches are thinly covered in English, so
the usual two sources are often not enough. **Don't give up quickly**: before
reporting a fact as missing, try **at least 6–8 sources**, searching in
**Hebrew and English**, with different spellings of team and player names
(e.g. "מכבי תל אביב הפועל תל אביב דרבי הרכבים", "Maccabi Tel Aviv Hapoel
derby lineups"). Hebrew sources usually have more, and they are reliable.

Sources to work through (tested 2026-12-09):
- **Sport5 play-by-play** (`playbyplay.sport5.co.il/?GameID=…`; sport5 match
  "review" links redirect there): starting XI and bench **with shirt
  numbers**, substitutions, goals. From about 2022. Hebrew.
- **Walla Sport** match reports (`sports.walla.co.il/item/…`): XI and the
  subs who came on, scorers, minutes (no numbers). Back to at least 2010.
- **ONE** (one.co.il), **Sport1**, **Maariv**, **Ynet**, **Haaretz** sports:
  match reports and confirmed line-ups in articles.
- **Hebrew Wikipedia** and **English Wikipedia** (club-season pages give
  scorers and minutes; qualifier group pages give national-team scorers).
- **Club websites** (e.g. maccabi-tlv.co.il, hapoelta-fc.co.il).
- **ESPN** (full line-ups for the national team; Israeli league often empty)
  and **TNT Sports / Eurosport** `/live-lineup.shtml` pages (full bench with
  numbers for internationals and European-cup matches).
- **national-football-teams.com**: national-team assists. Its terms forbid
  copying, so use it **only to check facts**, never copy text from it.
- Blocked for our tools, don't retry: football.org.il (IFA, HTTP 403),
  worldfootball.net, football-lineups.com (forbids AI use), 11v11. FotMob and
  Transfermarkt as above.

**Reading Hebrew:** ask the fetch tool to **quote the Hebrew text** of the
line-ups and goals, and translate it yourself. Summaries have swapped a
scorer before. Put the quoted Hebrew for key facts in the report.

**English names:** use the spelling from an English source (ESPN, Wikipedia,
UEFA, club site in English). If no English source has the name, write the
usual English transliteration of the Hebrew yourself (the user allows this)
and list those names in the report.

**What only the user can check:** when a fact is still missing or rests on
one source after all that, end the report with an exact checklist for the
user (e.g. "Transfermarkt / IFA site: Hapoel's unused substitutes, shirt
numbers of …").

**Hints for Israeli matches** matter even more: these matches are harder to
remember, so the hint should name what fans call the match or what made it
stand out (a nickname, a title decided, a famous moment), from a source.

## Step 4: write the data

Use `src/engine/fixtures/barcelona-1999.ts` as the template: same structure,
same comments style. Rules (all checked by `src/data/validateMatch.ts`):

- **File**: `src/engine/fixtures/<city>-<year>.ts`, exporting
  `const <cityYear>: Match` (e.g. `madrid2019`). Start with a comment naming
  the sources you used and any uncertain facts.
- **id**: `<date>-<competition>-<stage>-<home id>-<away id>`, lowercase with
  dashes, e.g. `2014-07-08-wc-sf-bra-ger`.
- **Goal comments** (the one-line comment above a goal) use only what a
  source says ("penalty", "free kick", "Neymar's cross"). Don't add details
  you remember (a back-heel, a deflection, a scramble): if no source says it,
  leave it out or leave the comment out.
- **Home/away**: as listed first/second in the official line-ups.
- **Team ids**: short lowercase codes (`liv`, `bar`, `ger`).
- **Player ids**: lowercase ASCII, no accents (`kaka`, `solskjaer`); add a first
  initial when needed (`g-neville`, `p-neville`). Ids are unique across both
  teams. `name` keeps the real spelling with accents.
- **Player names** come from a source where possible. When the sources give
  only a surname or initial (`S. Mignolet`), you may write the player's usual
  full name (`Simon Mignolet`) **only if you are sure of it**, and list those
  names as uncertain in the file comment and the report. If you aren't sure,
  write the name as printed.
- **File comments** follow the same rule as goal comments: only facts a
  source states. No background you remember (a suspension, a rule of the
  tournament).
- **Starters**: exactly 11 per team, no `sub` field. Bench players have `sub: true`.
- **Goals** (`events`): in time order, extra-time goals included. `minute`
  1–90, or 91–120 in extra time; stoppage time only as `minute: 45`, `90`,
  `105` or `120` with `extra: N`. `team` is the side the goal **counts
  for**: for an own goal that is the opponent of the scorer, with `ownGoal: true`
  and `assist: null`.
- **kind**: `kind: "penalty"` or `kind: "free-kick"` (direct) **only** when a
  source names it; both have `assist: null`. If only one source says so, list
  it as uncertain. Leave it out otherwise: a missing kind is shown as open
  play, which is a safer mistake than showing a set piece that didn't happen.
  A rebound after a saved penalty is not a penalty.
- **hint**: **short and to the point**, shown when a player pays for a hint.
  It tells the player **which match this is**, not what happened in it.
  Not a story: a nickname or a few words is best. Approved examples:
  - `'La Remontada'.` (Barcelona–PSG 2017)
  - `Maradona's 'Hand of God'.` (Argentina–England 1986)
  - `The surprise package of the tournament.` (Portugal–Greece, Euro 2004 final)
  - `'Corner taken quickly!'` (Liverpool–Barcelona 2019)
  - `The final turned around in stoppage time.` (Man United–Bayern 1999)

  An iconic moment or phrase that fans know the match by (as a quote) is a
  good hint, like a nickname.
  - `A scoreline nobody imagined possible in a match like this.` (Brazil–Germany 2014)
  - `'The Miracle of Istanbul': a comeback from a big half-time deficit.`

  **Don't name the winner** unless the result itself is the historic event
  (a famous upset). Don't add a second detail when one is enough. Rules:
  - **In our own words**, never copied from Wikipedia or any other source
    (copying text needs attribution under its license).
  - **Every claim comes from a source** you read ("biggest ever", "first
    time", a nickname like "La Remontada"); list where it came from in the
    file comment. A claim only one source makes goes in the report as uncertain.
  - **May** name players; say who won only when that is the story (above).
  - **Must not** give away the **exact score**, an **exact minute** ("at 94'",
    "the 88th minute") or **how many goals** someone scored ("hat-trick",
    "brace", "two goals"). `validateMatch` rejects those.
  - **Must not** give away **extra time or a shootout** ("extra time",
    "a.e.t.", "shootout", "on penalties"): it tells the player the match was
    level after 90 minutes. `validateMatch` rejects those too.
  - **The user approves every hint before it goes in.** Write the match file
    without `hint`, propose the hint in step 6, and add it only after the
    user says yes (or rewrites it). Then run the step 5 checks again.
  - Every match needs a hint. If the first sources don't say what the match
    is remembered for, keep researching (the match article's lead, the
    competition's own site, a major newspaper's report) and tell the user
    what you found.
- **difficultyRating**: like the hint, **only after the user approves it**.
  Write the match file without it; in step 6, run the **difficulty-rater**
  agent (`.claude/agents/difficulty-rater.md`) on the new file and show its
  proposal (the three scores, reasons, total and level). Add
  `difficultyRating: { fame, score, scorers }` only after the user says yes
  (or changes a score), then run the step 5 checks again. Never write a
  difficulty level by hand: the code computes it.
  Then add the match's id and its level (`"easy"` / `"medium"` / `"hard"`,
  as the rater computed) to the list of approved levels in
  `src/engine/difficulty.test.ts` ("gives the game's matches the levels the
  user approved"): the test fails for any match missing from it.
- **finalScore**: the score at the final whistle, **after extra time** if
  there was any, **never** counting a shootout; must equal the goals listed.
- **extraTime**: `extraTime: true` only if the match went to extra time;
  otherwise leave it out (not `false`). Needed for any minute over 90.
- **penalties**: only after a shootout: `penalties: { home: N, away: M, kicks: [...] }`
  with the shootout score and every kick in order,
  `{ team: "home", taker: "<player id>", result: "scored" | "saved" | "missed" }`.
  Needs `extraTime: true`, a level `finalScore` and a winner; the kicks
  must take turns, add up to the score and stop at the deciding kick.
  Comment the sources above it, like `src/engine/fixtures/munich-2012.ts`.
- **Colors**: the club's/nation's primary and secondary colors as `#rrggbb`.
- **competitionId**: a key in `src/data/competitions.ts`. If the competition is
  new, add it there (id, name, colors).
- **Add the match to the END of the list** in `src/data/matches.ts`, never in the
  middle (the daily match is picked by position, SPEC 2.1).

## Step 5: run the checks

```
npx vitest run src/data
npm test
npm run typecheck
```

Fix every problem the checks report, then run them again until all pass. Never
change a test or `validateMatch` to make your data pass.

## Step 6: report and ask

Show the user, briefly:
1. The match summary: teams, score, date, venue, and whether it went to
   extra time (and the shootout score, with its two sources).
2. The goals table: minute, scorer, assist, and where each fact came from.
   Then the **proposed hint** (not yet in the file), the source of each
   claim in it, and ask the user to approve or rewrite it.
   Then the **proposed difficulty** from the difficulty-rater agent (not yet
   in the file), and ask the user to approve or change it.
3. **Uncertain facts**: every disagreement or single-source fact, with both
   versions. If there are none, say so explicitly.
4. The files changed.

Then **ask**: "Should I create a branch, commit, push and open a PR?" Stop here
until the user says yes.

## Step 7: branch, commit, PR (only after an explicit yes)

1. From an up-to-date `main`: `git switch main`, `git pull`,
   `git switch -c data/<match id>`.
2. Commit only the match file, `matches.ts`, `difficulty.test.ts` (the
   approved level) and (if changed) `competitions.ts`.
   **Write the commit message and the PR body to files** and use
   `git commit -F <file>` and `gh pr create --body-file <file>`: in Windows
   PowerShell 5.1, quotes inside inline messages break the command.
3. PR title: `data: add <home> <score> <away> (<competition> <year>)`. The body
   includes the goals table, the sources, and the uncertain facts, so the
   reviewer knows exactly what to check.
4. Give the user the PR link. The CI runs the data checks on the PR again.
