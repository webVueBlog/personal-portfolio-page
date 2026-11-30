# Content model

The page is only as good as the facts in it. Build a content object first, then design. Keep the object in the conversation or a scratch note; do not ship a JSON file the page has to fetch (that breaks `file://`).

## Fields

### Identity — required

| Field | Example | Notes |
|---|---|---|
| `name` | 林壑 | The display name. Keep the legal name if it differs. |
| `name_en` | LIN HE | Optional; used as a small mono mark, not a second headline. |
| `discipline` | 建筑师 / 空间改造 | Two or three nouns, not a sentence. |
| `city` | 杭州 | City, not full address. |
| `thesis` | 在限制中，造出余量。 | One sentence, 6–18 characters in Chinese or 4–10 words in English. A point of view, not a slogan. |
| `lede` | 我做建筑、室内与旧改…… | 40–90 Chinese characters / 25–50 English words. Concrete. |
| `availability` | 可承接 2026 年项目 | Optional; only if true. |
| `email` | hello@example.com | Required for the contact CTA. |
| `phone` / `socials` | — | Optional. Link only platforms that exist. |

### Projects — 3–6

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Real project name. |
| `year` | yes | Completion or current phase. |
| `type` | yes | 文化 / 住宅 / 旧改 / 公共 — one or two words. |
| `place` | yes | City + district or site. |
| `role` | yes | 主创 / 改造设计 / 方案 / 施工图 — be precise. |
| `scale` | no | Area, units, or budget only if shareable. |
| `constraint` | yes | The one condition that shaped the project: a 12-metre-wide site, a protected tree, a 4.2-metre height limit. |
| `move` | yes | What was done about it, in one or two sentences. |
| `outcome` | yes | What changed after completion. A fact, a use, a number, or an observable behaviour. |
| `image` | no | Local path under `assets/`. If absent, use a diagram plate. |
| `image_alt` | with image | Describe the drawing or photograph, not the project. |
| `featured` | no | Detail 2–4 of the projects; the rest live in the index only. |

### Impact — 2–4

| Field | Notes |
|---|---|
| `value` | A real number, or a short qualitative phrase. |
| `unit` | 个 / m² / 年 / 倍 — omit for qualitative. |
| `label` | What the number counts. |
| `note` | One sentence of context. Optional but preferred. |

Rules:

- Every number must be traceable to the user or their materials.
- Do not convert "a lot of visitors" into "10,000 visitors".
- If there are no numbers, use qualitative outcomes as the metrics ("3 个旧改社区仍在运营", "首层全天向街道开放"). Keep the same visual weight.
- State the cutoff: "数据截至 2026 年 11 月".

### Approach — 2–3

| Field | Notes |
|---|---|
| `title` | 4–10 characters / 2–5 words. A principle, not a benefit. |
| `body` | 30–60 Chinese characters / 20–40 English words. Explain how it changes decisions. |

Only include this section if the person actually works this way. Three generic principles are worse than none.

### About — required, can be short

| Field | Notes |
|---|---|
| `bio` | 60–140 Chinese characters / 40–80 English words. Training, practice, current focus. No third-person marketing. |
| `cv` | 3–6 rows: years, role, organisation, city. |
| `recognition` | 0–5 rows: year, item, issuer. Do not invent awards. |
| `portrait` | Optional. If absent, use a monogram plate, never a generated face. |

### Contact — required

- One primary action: email. Make the address itself the link text.
- Location and local time.
- 1–3 social links max. Remove dead platforms.

## A content object

Keep this in the working notes, not in the page. Every field maps to a visible element.

```json
{
  "identity": {
    "name": "林壑",
    "name_en": "LIN HE",
    "discipline": "建筑 / 室内 / 旧改",
    "city": "杭州",
    "thesis": "在限制中，造出余量。",
    "lede": "我做建筑、室内与旧改，常驻杭州。项目大多不大，但都从场地上的一件具体事情开始。",
    "availability": "可承接 2026 年项目",
    "email": "hello@linhe.studio"
  },
  "projects": [
    {
      "title": "溪口茶室",
      "year": "2025",
      "type": "文化 · 新建",
      "place": "浙江 · 溪口",
      "role": "主创建筑师",
      "scale": "480 m²",
      "constraint": "12 米宽的狭长基地，北侧一排老樟树",
      "move": "建筑压到 4.2 米高，屋顶做成看溪的平台",
      "outcome": "村里人把椅子搬到檐下，空间延伸到街上",
      "image": "assets/xikou-01.jpg",
      "image_alt": "混凝土檐下的长凳与溪面",
      "featured": true
    }
  ],
  "impact": [
    { "value": "12", "unit": "个", "label": "建成项目", "note": "2016—2026，其中 7 个为旧改" }
  ],
  "approach": [
    { "title": "先读场地，再画图。", "body": "前两周只做一件事：把场地的限制写成清单。" }
  ],
  "about": {
    "bio": "独立建筑师，2016 年毕业于中国美术学院建筑系，2020 年在杭州成立工作室。",
    "cv": [
      { "years": "2020—", "role": "主持建筑师", "org": "林壑工作室", "city": "杭州" }
    ],
    "recognition": [
      { "year": "2025", "item": "江南建筑奖 · 小型公共建筑", "issuer": "溪口茶室" }
    ]
  }
}
```

Rules for using the object:

- If a required key is missing, ask once; if the user declines, drop the corresponding section instead of inventing.
- Keep the order of `projects` as the order on the page; the first project gets the strongest plate.
- `featured: false` projects can stay in the index list with one line and no detail article — make that row non-linked, not an anchor to nowhere. Link only projects that have a detail section.
- Never put the JSON in the HTML and fetch it — inline the values.

## Section order variants

**Index-led (default).** Hero → Index → 2–4 Work → Impact → Approach → About → Contact. Best for 4+ projects and a clear body of work.

**Image-led.** Hero → 3–5 full-bleed Work → Index → About → Contact. Best for photographers and visual portfolios. Drop Impact/Approach if there are no facts.

**Story-led.** Hero → About (short) → Work → Impact → Approach → Contact. Best for consultants, curators, and writers whose point of view is the product. Keep the about section under 200 words so work still arrives early.

**Single-project.** Hero → one long project (context, drawings, result) → About → Contact. Best for early-career people with one strong project. Do not pad with invented work.

## Thin content strategy

When the user has little material:

1. Go deeper on what exists: one project with constraint, move, outcome, and two drawings beats five titles.
2. Use the index as an archive of early/experimental work with one-line descriptions.
3. Replace metrics with observable outcomes.
4. Keep the bio factual and short; do not inflate.
5. Leave the Approach section out rather than writing generic principles.

## Image handling

- Copy user images into `assets/` beside the HTML. Never reference a path outside the folder or an `http(s)` URL.
- Prefer WebP/JPEG at ≤ 500 KB each, long edge ≤ 2000 px. If the user cannot provide compressed files, note it at delivery.
- Hero image: `loading="eager"`, `fetchpriority="high"`, explicit `width`/`height`.
- Everything below the fold: `loading="lazy"`, `decoding="async"`.
- `alt` describes what is visible: "混凝土檐下的长凳与溪面" not "项目图片".
- If a project has no image, keep a diagram plate and caption it as a drawing (`图版 03 · 平面研究`). Never imply a drawing is a photograph.

## CJK typography notes

- Set `lang="zh-CN"` (or `zh-TW`, `ja`) on `<html>`; mark English phrases with `lang="en"`.
- Body line-height 1.75–1.9; Latin body can stay at 1.55–1.65.
- Do not letterspace Chinese display type. Positive tracking belongs to small Latin/mono labels only.
- Avoid synthetic italics on Chinese. Use weight, size, or color for emphasis instead.
- Use Chinese punctuation: ，。、；：「」—— and full-width parentheses in Chinese text.
- Mixed strings: keep a space between Chinese and Latin/numerals when it reads better (`2025 年`, `480 m²`), and use `font-variant-numeric: tabular-nums` in tables.
- Test the longest project title at 390 px; Chinese titles can break anywhere, so control `line-break: strict` and `word-break: normal`.

## English content notes

- Use sentence case for headings; uppercase only for short mono labels with `letter-spacing: 0.12–0.16em`.
- Curly quotes and apostrophes; en dashes for ranges (`2020–2026`), em dashes sparingly.
- Spell out numbers at the start of a sentence; use tabular numerals in the index.
- Keep project descriptions in the past tense for completed work, present for ongoing.

## Sample content is a warning sign

The template ships with a fictional architect and projects so the layout can be judged. Before delivery, search the file for:

`SAMPLE`, `林壑`, `LIN HE`, `溪口茶室`, `山脊图书馆`, `棉纺厂`, `巷宅`, `example.com`

Every hit must be replaced or removed. The checker script flags these tokens.
