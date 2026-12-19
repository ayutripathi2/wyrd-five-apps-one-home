# Part 2 — Five apps, one home

One app holding **Projects, Clients, Finance, Hiring and Sales**, built with plain
HTML/CSS/JS (no framework, no build step). Open `index.html` through any static
server, e.g. `python3 -m http.server 8000`.

## The idea in one line

A studio doesn't have five problems, it has one question asked five ways:
**who is waiting on whom?** Every screen sorts and colours by that first —
🔴 red = waiting on us, 🟡 amber = waiting on the client — and dates second.
Colour is never the only signal; every tag also says it in words.

## What's here

- **Home — "What needs you today."** One attention list pulled from all five
  areas, split into *Waiting on us* (do first) and *Waiting on them* (nudge,
  don't chase), plus a card per area with its "waiting on us" count.
- **The five areas.** Projects (tabs: All / Waiting on us / Waiting on client /
  Blocked), Clients (the last thing each client said, on the card), Finance
  (overdue → approvals → paid), Hiring and Sales (waiting-on-us first).
- **Before the client call.** One client (Bloom Skincare) pulled from all five
  areas for a call in 10 minutes, with a live countdown. The last thing the
  client said is the biggest text on the screen, at the top — no scrolling.
  Below it, two columns: *Waiting on us — bring these answers* vs
  *Waiting on Bloom — ask, don't chase*, and the three yeses to leave with.
- **Design system** (`design-system.html`). Colours, type scale, 4-point
  spacing scale, and 8 core components: button, input, status tag, card, tabs,
  table row, alert, empty state. Home and the client-call screen are built
  only from these.
- **Persona switcher ("Viewing as").** Producer sees all five areas; **Editor
  sees only Projects + Clients**; Ops sees Finance + Hiring. Hidden areas
  disappear from the nav, the Home list and the area cards — the data isn't
  deleted, the view is just honest about someone's actual job.
- **Navigation you can't get lost in.** Persistent rail with active state and
  per-area "waiting on us" counts, breadcrumbs, keyboard shortcuts (0–5, `/`
  to search), search that filters the current page, light/dark themes
  (remembered), and a phone layout where the rail becomes a top bar.

## Design decisions

- **Warm paper + ink + one loud orange**, Fraunces for display and client
  quotes, Inter for UI, JetBrains Mono for labels/tags. A studio tool should
  feel like a studio, not a bank — but hierarchy still does the work.
- **A client's own words outrank our summary.** Quotes are set large in
  Fraunces italic wherever a client last spoke.
- **Sample data is invented but connected.** The Bloom invoice, the colourist
  approval, the festive retainer and the grade feedback are the same story
  told across Finance, Hiring, Sales and Projects — because in a real studio
  they would be. That's the argument for one home, demonstrated in the data.

## AI tools note

Built with Muse (AI) assistance: I directed the design — the
"who is waiting on whom" rule, the persona views, and the client-call layout —
and reviewed/tested the result. The AI wrote most of the code from that
direction.
