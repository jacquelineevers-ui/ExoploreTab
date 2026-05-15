# Explore Tab — Latest direction

A high-fidelity, interactive prototype of a re-thought **Explore** tab for the
Noom Coach app. Built from the "Latest direction" frame in the
*Architecture visioning* Figma, refined to better serve the two user modes
called out in the Claude notes:

- **Directed** — "I need something specific right now" (2-tap path to a tool)
- **Undirected** — "I just want to poke around" (an interesting place to be)

## Run it

It's a single static HTML file with no build step.

```bash
# any static server will do
python3 -m http.server 8000
# then open http://localhost:8000/Explore.html
```

Or just double-click `Explore.html` — the only requirement is that the
browser can fetch the local font/image files, which works in most browsers
when served (not always when opened via `file://`).

## What's in here

| File | Purpose |
|---|---|
| `Explore.html` | The shell — loads React 18, Babel-standalone, then the JSX files below. |
| `app.jsx` | App orchestrator: tabs, sticky header, search, tweaks panel. |
| `screens-foryou.jsx` | The cream-coloured For You hub (editorial / continue / coach hero variants, tools, rails, promo, library entry). |
| `screens-category.jsx` | Workouts, Recipes, Mindfulness, Lessons category screens + the Library bottom sheet. |
| `components.jsx` | Shared atoms: Section, Rail, SearchBar, TabBar, ChipRow, ToolTile, VideoCard, RecipeCard, ProgramCard, ChallengeTile, QuickRow, CategoryTile. |
| `icons.jsx` | Neo-style SVG icon set (Search, Bookmark, Diamond, tool glyphs, etc.). |
| `ios-frame.jsx` | iOS 26 device frame (status bar + dynamic island + home indicator). |
| `tweaks-panel.jsx` | In-design tweak controls (hero style, time of day, density…). |
| `assets/colors_and_type.css` | Noom NeoUI tokens — colors, type, radii, spacing, shadows. |
| `assets/fonts/` | Untitled Sans, Untitled Serif, Brown LL. |
| `assets/img/` | Photography lifted from the Figma source components. |

## Design vocabulary

- **Colors / type / spacing / radii / shadows:** all from the Noom NeoUI
  token set (`assets/colors_and_type.css`). No invented values.
- **Lagoon** (`#05727a`) is the only accent that earns a primary CTA.
  **Tarocco** (`#fb513b`) is reserved for brand moments.
- **Untitled Serif** carries headlines; **Untitled Sans** carries body & UI;
  **Brown LL** is uppercase-tracked accent only.
- Sentence case everywhere except eyebrow / accent labels in Brown LL.

## Tweaks

The in-design Tweaks panel exposes:
- **Hero style** — Editorial card / Continue rail / Coach note
- **Time of day** (drives editorial hero copy + image) — morning / afternoon / evening
- **Pick-up rail** — show or hide the "Pick up where you left off" strip
- **Tools layout** — icon row vs list
- **Surface** — cream vs white background
- **Density** — dense / standard / airy

## Decisions, summarised

- Dropped **Community** from the tab bar (it lives in bottom nav).
- Folded **Lessons** into the tab bar as a saved-lessons surface, with the
  daily lesson always pinned at top.
- Library lives as both a top-right icon AND a card at the bottom of For
  You — so directed users have a 2-tap path to saved content.
- Promo content (GLP-1 / supplement) is demoted to a small, clearly-labeled
  "From Noom" row rather than masquerading as primary editorial tiles.
