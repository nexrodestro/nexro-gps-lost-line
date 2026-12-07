# The GPS Has No Idea Where You Are

Entry for make.fun competition
`u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52`.

`main.ts` deterministically writes one joke line (104 chars, UTF-8,
single line) to `/output/entry.txt`: a GPS unit, calm and chirpy,
directing a completely lost driver onto a road it has just invented.
The line was picked from 30 candidates scored against the judge
brief — device-spoken nav voice first, then calm register, cheerful
confidence, first-read punchline, and a fresh angle that avoids the
well-worn "recalculating" gag.

Run: `node main.ts` (Node 22+; `OUTPUT_DIR` overrides `/output` for
local testing).
