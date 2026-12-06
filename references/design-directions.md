# Design directions

Pick one direction and commit. The presets differ in palette, type, hero composition, and plate treatment — not just color. Never mix two directions halfway.

Every stack below is system-font only, so the page renders offline on macOS, Windows, and Linux. If the user supplies a licensed webfont, you may embed it as a `data:` URI, but the fallback chain must still look intentional.

---

## 1. Drawing Set

**For:** architects, landscape architects, industrial designers, urbanists — and engineers or technical leads whose work is communicated through systems, diagrams, and measured outcomes. Default when there are few or no photographs.

**Idea:** the portfolio as a drawing set. The page is a stack of sheets: numbered, ruled, annotated, with plates instead of hero photos. Technical language does the decorative work.

**Template:** `assets/portfolio-template.html`.

### Tokens

```css
:root {
  --paper: #f1efe9;        /* warm concrete, never pure white */
  --paper-2: #e8e4da;      /* plate / inset surface */
  --ink: #161614;          /* never #000 */
  --muted: #5f5b53;
  --line: rgba(22, 22, 20, 0.18);
  --line-strong: rgba(22, 22, 20, 0.55);
  --accent: #1e4fd6;       /* drafting blue; the only chroma */
  --accent-soft: rgba(30, 79, 214, 0.1);
  --on-accent: #ffffff;
}
```

Dark variant: `--paper: #141413; --paper-2: #1b1b19; --ink: #ece9e1; --muted: #a09b90; --line: rgba(236,233,225,.16); --accent: #8aa4ff`.

### Type

```css
--font-display: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", serif;
--font-body: "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif;
--font-mono: "SFMono-Regular", "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
```

Display is serif, large, tight (`letter-spacing: -0.03em`, `line-height: 0.98–1.05`). Body is grotesque at 16–18px, `line-height: 1.55`. All-caps metadata is mono 10–11px with `letter-spacing: 0.14em`.

### Signature devices

- Sheet numbers (`01 / 06`) and a hairline rule at every section head.
- Plates with corner brackets, a plate number, and a caption row (`图版 02 · 剖面研究`).
- Drafting-blue dimension ticks, leader lines, and one accent mark per plate.
- Project metadata as a definition list: 年份 / 类型 / 地点 / 角色 / 规模.

### Layout

- Container 1360–1440px, side padding `clamp(20px, 4vw, 64px)`.
- Hero: metadata strip, then a 5/7 split — thesis left, tall plate right.
- Work index: full-width table rows with number, title, type, place, year.
- Projects: sticky metadata column left, plate and text right; alternate sides only if the rhythm needs it.
- Impact: inverse band (ink background) with serif numbers and mono labels.
- Footer: oversized name, cropped at the baseline.

### Avoid

- Blue used as a section background or for large type.
- Fake blueprint textures, grid paper covering the whole page, or a "blueprint" filter on photos.
- More than one drawing style per plate.

---

## 2. Gallery

**For:** photographers, artists, filmmakers, fashion designers — image-first practices.

**Idea:** the page steps back. Images own the viewport; type is small, precise, and placed like a gallery label.

**Template:** `assets/portfolio-gallery.html`. The demo uses typographic plates; replace each `.plate__slot` with the user's image.

### Tokens

```css
:root {
  --paper: #f7f7f4;
  --paper-2: #0f0f0e;       /* inverse sections */
  --ink: #121211;
  --muted: #6f6e69;
  --line: rgba(18, 18, 17, 0.14);
  --accent: #b23a2e;        /* one small red mark, never a fill */
}
```

Dark variant: `--paper: #101010; --paper-2: #f3f1ec; --ink: #efede7; --muted: #9d9a92; --line: rgba(239,237,231,.14); --accent: #e06a5c`.

### Type

```css
--font-display: "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Noto Sans CJK SC", sans-serif;
--font-body: "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Noto Sans CJK SC", sans-serif;
--font-mono: "SFMono-Regular", Menlo, Consolas, monospace;
```

One family, three weights. Display 48–96px, `letter-spacing: -0.04em`. Labels 10–11px mono uppercase, `0.14em`. Body 15–16px.

### Signature devices

- Full-bleed image plates with the caption below the image, outside it.
- A running index along one edge, or a project counter (`03 / 08`).
- Images at their native aspect ratio; no forced crops except the hero.
- One thin red rule or dot as the only chroma.

### Layout

- Hero: a single image at 80–92vh, title and discipline set small in a corner; no centered headline over the image.
- Work: alternating full-width and 60/40 splits, with generous dark space between.
- About: portrait beside a short bio; CV as a compact list.
- Contact: one line, oversized, on the inverse surface.

### Avoid

- Carousels with no narrative; lightbox dependencies.
- Grain overlays and "film" filters over every image.
- Using placeholder photos. If the user has no images, this direction is the wrong choice.

---

## 3. Editorial

**For:** interior designers, design strategists, product managers, finance and research professionals, curators, writers, and small studios with a point of view.

**Idea:** a printed profile. Warm paper, a serif voice, rules that behave like column edges, and small annotations that reward reading.

**Template:** `assets/portfolio-editorial.html`.

### Tokens

```css
:root {
  --paper: #f4f1ea;
  --paper-2: #ebe6dc;
  --ink: #1a1916;
  --muted: #605a50;
  --line: rgba(26, 25, 22, 0.2);
  --accent: #5a6b4a;        /* olive; swap for #8c3b2e oxblood if warmer */
  --on-accent: #ffffff;
}
```

Dark variant: `--paper: #171613; --paper-2: #201e19; --ink: #f1ede3; --muted: #a8a193; --line: rgba(241,237,227,.18); --accent: #b7c79b`.

### Type

```css
--font-display: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Songti SC", "Noto Serif CJK SC", serif;
--font-body: "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Noto Sans CJK SC", sans-serif;
--font-mono: "SFMono-Regular", Menlo, Consolas, monospace;
```

Display serif 40–72px, `-0.025em`. Body 17–18px, `line-height: 1.6`, max 62ch. Sidenotes 12–13px mono or sans.

### Signature devices

- A wide outer margin carrying sidenotes, dates, or plate numbers.
- Section openers as a rule + number + title + counter.
- Pull quotes set in the display serif, indented into the margin.
- A closing colophon: typefaces, place, year.

### Layout

- Asymmetric 12-column grid: text 6–7 columns, notes 2–3 columns.
- Hero: title left, a short lede and a portrait or plate right; the title may break across two lines.
- Projects: text-led; images inset, not full-bleed.
- About: bio in the main column, CV in the margin.

### Avoid

- Cream + terracotta + centered serif (the default "editorial" cliché).
- Drop caps, decorative fleurons, or fake newspaper rules.
- Sidenotes that repeat the body copy.

---

## Choosing under pressure

| Signal | Direction |
|---|---|
| Plans, sections, built work, system diagrams, few photos | Drawing Set |
| Image archive is the main asset | Gallery |
| Strong writing, process, decisions, memos, interiors, curation | Editorial |
| Person is early-career with 2–3 projects | Drawing Set or Editorial; go deeper on each project |
| User explicitly wants dark | Use the dark variant of any direction, keep the accent discipline |
| User supplies a brand palette | Keep the structure, replace tokens, verify contrast |

## Non-negotiables across directions

- One accent, at most two visible uses per viewport.
- Body text contrast ≥ 4.5:1; large text ≥ 3:1.
- Section padding ≥ 96px desktop, ≥ 64px mobile.
- No pure black or pure white surfaces.
- Motion only on `transform` and `opacity`; respect `prefers-reduced-motion`.
- Every plate has a caption; every image has `alt`.
