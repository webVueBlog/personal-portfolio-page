# QA checklist

Run this after the page is written, fix what fails, and re-run. Do not describe the page as finished unless the render was actually opened and looked at.

## 1. Content audit (before visual)

Search the file for sample tokens:

```bash
grep -nE "SAMPLE|林壑|LIN HE|溪口茶室|山脊图书馆|棉纺厂|巷宅|example\.com|lorem|Lorem|placeholder text|示例" index.html
```

- Every hit must be replaced, or be a deliberate `<!-- SAMPLE -->` comment removed before delivery.
- One number format everywhere (`2020—2026`, not `2020-2026` in one place and `2020 – 2026` in another).
- Every metric is traceable to the user.
- No award, client, or publication is invented.
- Email/social links actually work; no `href="#"` placeholders left.
- `alt` text describes the image, not the project.

## 2. Structural and accessibility checks

- `lang` matches the content (`zh-CN`, `en`, …).
- `<title>` is `Name — Discipline`; meta description is one sentence.
- One `<h1>`, headings descend without skipping.
- `<header>`, `<nav>`, `<main>`, `<footer>` landmarks present.
- Skip link is the first focusable element and becomes visible on focus.
- Every interactive element is reachable by Tab and has a visible `:focus-visible` ring at ≥ 3:1 against its surroundings.
- Every `<img>` has `alt` (or `alt=""` if decorative); every SVG plate has `role="img"` and a `<title>`, or is `aria-hidden="true"` when its caption already describes it.
- No `user-scalable=no`; no `transition: all`.
- `prefers-reduced-motion: reduce` disables reveals, smooth scroll, and hover transforms.
- Contrast: body text ≥ 4.5:1; large text ≥ 3:1; accent on paper ≥ 4.5:1 when used for text; accent fill with white text ≥ 4.5:1.
- Touch targets ≥ 24×24 px, ideally 44×44.
- No keyboard trap; nav works with Enter; mobile has no hover-only content.

## 3. Responsive checks

Open at 1440, 768, and 390 px. At each width:

- no horizontal scroll (`document.documentElement.scrollWidth <= clientWidth`)
- no text or controls within 16 px (mobile) / 24 px (desktop) of the edge
- no overlap, clipping, or unintended line breaks in names/titles
- nav stays usable; anchor links land below the sticky header (`scroll-margin-top`)
- plates keep aspect ratio; no squashed SVG or stretched image
- body copy stays 45–75 characters per line on desktop
- primary blocks share one left edge per section
- the order still makes sense on mobile (identity → work → contact)

Gutter probe at 390 px and at desktop width:

```js
(() => {
  const vw = document.documentElement.clientWidth;
  const gutter = vw < 768 ? 16 : 24;
  const hits = [...document.querySelectorAll("h1,h2,h3,p,li,a,button,input,label,img,svg")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && !el.closest("[data-full-bleed]");
    })
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.right > 0 && r.left < vw)
    .filter(({ r }) => r.left < gutter - 0.5 || r.right > vw - gutter + 0.5)
    .map(({ el, r }) => `${el.tagName.toLowerCase()} "${(el.textContent || "").trim().slice(0, 20)}" L${Math.round(r.left)} R${Math.round(vw - r.right)}`);
  return { vw, gutter, count: hits.length, hits: hits.slice(0, 20) };
})()
```

Fix every hit. Mark intentional edge-to-edge media with `data-full-bleed`; its inner text must still obey the gutter.

## 4. First look

View the full-page desktop render once, then write three lines:

1. What it communicates in one sentence.
2. The first three things the eye lands on, in order.
3. A one-word verdict.

If the first three are not name → thesis → work, the hierarchy is wrong. If any section's purpose is not clear in two seconds, it is decoration.

## 5. Visual checklist

- **Type:** display and body pair as intended; no more than 3 sizes above the fold; all-caps labels have positive tracking; display has negative tracking; no synthetic italics on Chinese; no text under 11 px except fine print at 10 px.
- **Grid:** section heads align; metadata columns share baselines; index rows use tabular numerals; no orphan single characters in Chinese headings.
- **Color:** one accent, ≤ 2 visible uses per viewport; no pure black/white; no decorative gradients; inverse band text has ≥ 4.5:1 contrast.
- **Plates:** consistent corner marks and captions; diagram line weights consistent; no stretched illustration; captions outside the image.
- **Spacing:** ≥ 96 px between sections desktop, ≥ 64 px mobile; more space above a heading than below; no card-in-card.
- **Motion:** reveals are subtle (12–20 px, 500–700 ms), never block reading; no parallax; hover does not shift layout.
- **Footer:** oversized wordmark does not cause overflow; copyright year correct.

## 6. Technical checks

- Open the file directly from `file://`; no network requests, no console errors.
- `node scripts/check-portfolio.mjs index.html` exits 0 (without `--allow-sample`).
- `npm test` passes: checker self-test and every bundled page.
- No console errors; include an inline favicon so browsers do not request a missing `/favicon.ico`.
- Gallery only: every `.plate__slot` is replaced by a real image (with `alt`) or intentionally kept as a typographic title card; no broken `img`.
- Anchor IDs all exist; `#works`, `#impact`, `#about`, `#contact` land on the right section.
- No external resource loads (`src`, `srcset`, stylesheet/icon links, CSS `url()`). Normal outbound `<a href="https://...">` links are allowed.
- If images are used, they load from `assets/` with relative paths, have `width`/`height`, and use lazy loading or explicit high priority. Prefer AVIF/WebP with a JPEG fallback; keep each file under ~300 KB.
- Print styles are not required, but the page should not explode if printed (optional quick check).

## 7. Rate, fix, re-check

Score 0–10 for hierarchy, typography, color, layout, states, responsiveness, and AI tells. Anything under 8 gets a concrete note on what a 10 looks like for this brief, then a fix. Re-run the same checks after fixing; revert a change that makes a measured result worse.

## 8. Delivery self-check

- The file exists at the delivered path.
- The current render and the 390 px render were both actually viewed.
- Every placeholder is listed in the reply, or gone.
- The reply links the file once, states the direction, and says what still needs the user's real content.
