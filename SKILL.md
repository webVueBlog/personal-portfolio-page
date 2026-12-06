---
name: personal-portfolio-page
description: Build a distinctive, production-quality single-page portfolio for an architect, designer, photographer, engineer, product manager, researcher, finance professional, or any person with projects to present. Use whenever the user asks for a personal website, portfolio, 作品集, 个人主页, studio/about page, or wants to turn a CV, project list, or case studies into a web page — even when they never say "portfolio" and only name a profession.
---

# Personal Portfolio Page

Build one self-contained HTML page that presents a person and their work with the taste of a printed monograph and the mechanics of a good website. The page must open from `file://`, work on a phone, and be specific enough that it could not belong to anyone else.

## What good looks like

- **One job.** Within two seconds the visitor should know who this is, what they make, and how to start a conversation. Everything else supports that.
- **Work first.** The first viewport carries the person's name, a point of view, and one strong visual anchor — not a wall of biography. Projects are the argument; the about section is the footnote.
- **Specific.** Real project names, places, years, roles, and constraints. No "passionate about creating meaningful spaces".
- **Restrained.** One accent color, one display/body pairing plus a mono for annotations, one signature structural device. Spend the boldness in one place and keep the rest quiet.
- **Built, not pasted.** Responsive type, visible focus, alt text, reduced-motion support, no dead links, no console errors.

## Hard rules

1. **One HTML file (plus an optional `assets/` folder).** Inline the CSS and JS, no build step, no external fonts, scripts, stylesheets, or remote images. It must render offline from `file://`. Put local images in `assets/` beside the HTML.
2. **No invented facts.** Metrics, awards, clients, dates, and roles come from the user or their materials. If a fact is missing, omit it or leave a clearly marked placeholder and list it at delivery. Never fabricate to fill a layout.
3. **No sample content ships.** The template's demo architect, projects, and numbers are scaffolding. Search for and remove every `SAMPLE` marker and every demo name before delivery.
4. **No fake photographs.** Use the user's images. Without images, keep the template's diagram plates (architectural drawings) or typographic plates — never hotlink stock photos or draw a fake portrait.
5. **Accessible by default.** `lang`, `<title>`, landmarks, skip link, one `<h1>`, visible `:focus-visible`, 4.5:1 body contrast, meaningful `alt`, `prefers-reduced-motion`, no `user-scalable=no`, no keyboard traps.
6. **Distinct per person.** Change at least three of: palette, type pairing, hero composition, section order, plate treatment. The template is a quality floor, not a look to clone.
7. **No AI copy.** Ban: passionate, innovative, seamless, elevate, unleash, next-gen, journey, "where vision meets", "crafting experiences", "致力于打造", "赋能", "匠心", "空间叙事". Write plain, specific sentences.

## Workflow

### 1. Read the brief, ask at most once

Extract from anything the user supplied (CV, project list, existing site, chat):

- name / studio mark, discipline, city, availability
- a one-sentence point of view (or enough material to write one)
- 3–6 projects: title, year, type, place, role, one concrete constraint or outcome
- 2–4 impact facts, or qualitative outcomes if there are no numbers
- 2–3 working principles (only if real)
- bio, CV timeline, recognition
- contact: email, phone/socials, location

If a **required** field is missing, ask up to three questions in one round. If the user says "just make it", proceed with marked placeholders for missing facts and list them at delivery instead of blocking. Never ask for information the materials already contain.

### 2. Choose a direction

Read [references/design-directions.md](references/design-directions.md) and pick one:

- **Drawing Set** — architecture, landscape, industrial design. Warm concrete, drafting-blue annotations, serif display, diagram plates. Template: `assets/portfolio-template.html`. Default when the person has drawings but few photos.
- **Gallery** — photography, art, fashion, film. Image-led, near-black, grotesque type, full-bleed plates. Template: `assets/portfolio-gallery.html`.
- **Editorial** — interiors, design strategy, writing, curation. Warm paper, serif display, rules, side notes. Template: `assets/portfolio-editorial.html`.

For engineering, product, research, and finance roles, choose by the evidence: **Drawing Set** for systems, architecture, and technical artifacts; **Editorial** for decisions, memos, research, and case notes; **Gallery** only when the work is genuinely image-led. The content decides, not the job title.

State the choice in one line before building: who it is for, the page's single job, the direction. If the brief strongly suggests another direction, design it — the presets are a floor, not a cage.

### 3. Read the content and copy guides

Read [references/content-model.md](references/content-model.md) for the field schema and section order variants, and [references/copy-guide.md](references/copy-guide.md) before writing any text.

### 4. Build from the template

Copy the template that matches the direction — `assets/portfolio-template.html` (Drawing Set), `assets/portfolio-gallery.html` (Gallery), or `assets/portfolio-editorial.html` (Editorial) — to the workspace as `<作品集>/<slug>/index.html` (or the path the user names). Keep the HTML self-contained; images are the only files that may sit beside it. Then:

1. Replace the `<title>`, meta description, `lang`, and all demo content.
2. Adjust the `:root` tokens — palette, type stacks, spacing, accent — to the chosen direction. The template exposes every tunable as a custom property.
3. Recompose the hero if the direction calls for it. Keep the section rhythm (identity → index → work → impact → approach → about → contact) unless a different order serves the person better.
4. Keep the signature devices that fit: sheet numbers, plate captions, technical annotations. Remove the ones that do not.
5. If images are supplied, place them in `assets/`, reference them relatively, set `width`/`height`, `alt`, `decoding="async"`, and `loading="lazy"` (except the hero). Compress to AVIF or WebP with a JPEG fallback, and keep each file under ~300 KB. If not, keep the inline SVG plates and make sure each one is described in its `<figcaption>`.
6. Delete the `<!-- SAMPLE: ... -->` block and every sample token listed by the checker.

### 5. QA, then deliver

Read [references/qa-checklist.md](references/qa-checklist.md). Run the checker bundled with this skill (resolve the script relative to this skill's directory):

```bash
node "<skill-dir>/scripts/check-portfolio.mjs" "<output>/index.html"
```

Fix every error and review each warning. Generated pages must pass without `--allow-sample`; that flag exists only for the bundled templates and the showcase, which intentionally keep demo names. The checker itself can be tested with `node scripts/self-test.mjs` (clean page should pass, bad page should fail). Then open the real page in a browser at 1440, 768, and 390 px: check the first viewport, horizontal overflow, nav anchors, keyboard focus, and reduced motion. Take a screenshot — full page if the browser supports it, otherwise section by section — and look at it before saying it is done. If a browser tool is unavailable, say the visual check was not run.

Deliver with:

- a Markdown link to the file
- one line on the direction and who it is for
- a short list of what is placeholder and needs the user's real facts
- how to preview: open the file in a browser, or `python3 -m http.server` in the folder if local images need a server (they should not)

## Section logic

| Section | Job | Omit when |
|---|---|---|
| Hero | Name, discipline, thesis, one anchor | Never |
| Index | Scannable list of works with year/type/place | Fewer than 3 projects |
| Work | 2–4 detailed projects: context → move → result | No project detail available |
| Impact | 2–4 real numbers or qualitative outcomes | No facts to report |
| Approach | 2–3 principles with a sentence each | The person has no stated method |
| About | Bio, CV timeline, recognition | Never (keep it short if thin) |
| Contact | One primary action, location, local time | Never |

## Content rules that change the design

- **Fewer, deeper projects beat six thin ones.** Three projects with a real constraint and outcome read as a practice; six one-line entries read as a template.
- **No numbers? Use outcomes.** "The ground floor stays open to the street after hours" is stronger than an invented percentage.
- **Chinese content is not translated English.** Use Chinese punctuation, 1.75–1.9 line-height for body, no letterspaced Chinese display type, and keep Latin metadata in mono for contrast. Use `lang="zh-CN"` and per-span `lang="en"` where needed.
- **Long names and long project titles must wrap.** Test with a 24-character name and a two-line project title before delivery.
- **Dates stay consistent.** Pick one format (2020—2026) and use it everywhere.

## Files in this skill

- `assets/portfolio-template.html` — Drawing Set template with demo content and inline SVG plates
- `assets/portfolio-gallery.html` — Gallery template; typographic image slots to replace with the user's photography
- `assets/portfolio-editorial.html` — Editorial template with sidenotes and inset diagrams
- `references/design-directions.md` — three directions with tokens, type stacks, and layout signatures
- `references/content-model.md` — fields, JSON example, section order variants, CJK notes
- `references/copy-guide.md` — voice, formulas, weak-to-strong examples, microcopy
- `references/qa-checklist.md` — visual, technical, content, and viewport checks
- `scripts/check-portfolio.mjs` — static checker for external assets, sample content, a11y basics, anchors
- `scripts/self-test.mjs` — verifies the checker accepts a clean page and rejects a bad one
