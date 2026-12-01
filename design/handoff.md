# BUAD 302 Career Toolkit: Design Handoff (Task 5)

Source of truth: repository `guinoregis-cyber/buad302-career-toolkit`, `main` at commit `5c1e3a4` (after PR #11). Everything below was read from the code, not from memory.

Use this brief as-is. If something is not in this brief, do not add it. Ask instead.

**Goal of Task 5.** A substantial improvement in visual quality: a premium, modern, professional career-development product with exceptional usability. Not a light polish of the current CSS. Light mode only.

**Prototype vs. production.** Designs made from this brief are prototypes: a visual reference and a source of exact values (colors, sizes, spacing). They are never copied into the website. The production site is rebuilt from them by hand in the existing Astro code (section 12).

---

## 1. Product

**What it is.** A free, static website for USC students who took BUAD 302 (Communication Strategy in Business). It turns what they practiced in class into what to do in recruiting: messages to send, intros to prepare, answers to build.

**Who uses it.** Undergraduate business students, mostly sophomores and juniors, mostly on a phone, often minutes before an event or right after one. They know the class activities ("the elevator pitch", "the networking session"), not communication theory.

**The one rule.** A student should know what to do within 30 seconds, on a phone. Every sentence is an instruction or an example.

**Desired experience.** It should feel like a calm, credible career tool, closer to a well-made product (Linear, Notion help pages, Stripe docs) than a university department page or a blog. Practical, confident, quiet. The interactive builders are the core of the product and should look like it.

**It must not look official.** The site footer says: "Student-created resource. Not an official USC or Marshall publication." So:
- no USC or Marshall logos, seals, Trojan imagery or wordmarks;
- do not build the palette around cardinal-and-gold as a pair. One restrained red accent is fine (the current accent is `#990000`), but the overall look must not read as an official USC page.

---

## 2. Architecture and navigation (keep as is)

Static site built with Astro, deployed on GitHub Pages from the `docs/` folder. No backend, no accounts, no analytics.

Three ways in:
1. **Recruiting situations** (Home): "I'm about to…" and "I just…". Each situation links to one playbook.
2. **Industry pathways**: the "By industry" page, linked once from Home.
3. **From class to recruiting map** (Home): class activities mapped to skills and playbooks.

### Page inventory

| Page type | URL | Count | In the first design round? |
|---|---|---|---|
| Home | `/` | 1 | **Yes** |
| Playbook | `/playbooks/<id>/` | 7 (same layout) | **Yes** |
| By industry | `/by-industry/` | 1 | Later (apply the approved system) |
| 404 | `/404.html` | 1 | Later |
| About | not built yet (backlog 6) | 0 | Later |

### Site-wide shell (every page)

- **Header:** site name "BUAD 302 Career Toolkit" as a link to Home. Nothing else today. The redesign adds navigation (see fix 5).
- **Footer:** two lines: the disclaimer above and "Created Fall 2026."

---

## 3. Home page: exact content

In this order:

1. **Hero.** H1: "Turn what you learned in BUAD 302 into your next opportunity." Sub-line: "Pick what you're about to do, or what just happened."
2. **"I'm about to…"** (5 situation links). Each shows the situation as the main label, then the playbook title and "3 min" underneath:
   - Go to a career fair or networking event → Before a Career Fair or Networking Event
   - Message someone I haven't met → Reach Out to Someone New
   - Research a career, company or person → Use LinkedIn to Research and Connect
   - Apply to a posting → Tailor Your Resume to a Posting
   - Have an interview → Interview Answers
3. **"I just…"** (2 situation links):
   - Met someone at a career fair, info session or class event → After a Recruiting Event
   - Had an interview → After an Interview
4. **Industry link** (one line): "**Recruiting for a specific field?** See what's different by industry." → By industry page.
5. **"From class to recruiting."** Intro: "Find something you did in BUAD 302. Use the skill here." 8 rows, each with Activity (title), Skill, Use it for, and one playbook link:

| Activity | Skill | Use it for | Link |
|---|---|---|---|
| Internship-fit pitch and elevator pitch | Say who you are, what you want and why you fit, in under a minute | Introductions at events, the first line of outreach, "tell me about yourself" | Before a Career Fair… |
| Impromptu presentations on a random topic | Pick an answer, give reasons, land it, with no prep | Interview questions you did not expect, Q&A | Interview Answers |
| Group presentations and Q&A | Structure a message, handle questions | Interviews, employer presentations | Interview Answers |
| Networking session | Start a conversation with someone you do not know | Career fairs, info sessions, then following up | Before a Career Fair… |
| Team exercise with assigned roles | Communication changes with role and power | Writing differently to a recruiter, a senior leader and a peer; teamwork stories for behavioral interviews | Reach Out to Someone New |
| Guest speakers | People who offer to help are warm contacts | Following up with them the same week | After a Recruiting Event |
| Resume and cover letter workshop | A solid base resume | Tailoring it to one posting | Tailor Your Resume… |
| Mock interviews | Answering under pressure | Preparing stories for real interviews | Interview Answers |

Rules: the situations come first and must be visible on the first phone screen. Situation and map rows are generated from data, so the design must handle any number of items (the lists can grow), and labels from one to three lines long.

---

## 4. Playbook page: exact structure

All 7 playbooks share one layout, in this fixed order. Use **Reach Out to Someone New** (`cold-outreach`) as the design example: it has the most complex builder.

1. **Header**
   - Eyebrow: stage labels, e.g. "NETWORK" or "EXPLORE · DISCOVER · NETWORK". Possible stages: Explore, Discover, Network, Apply, Interview, Follow up.
   - H1 title, e.g. "Reach Out to Someone New".
   - Summary (one sentence, larger), e.g. "Write a first message that gives a stranger a real reason to reply."
   - When to use (one sentence), e.g. "Use this to contact an alum, professional or recruiter you haven't met."
   - Meta line: "3 min read · Applies BUAD 302 skills".
2. **From class** (1 or 2 sentences, always visible, never collapsed). Example: "Your elevator pitch becomes your first two lines: who you are and why this person. The team exercise with assigned roles applies too: write differently to a recruiter, a senior leader and a peer." This is the bridge from class to recruiting and is a signature element of the product. It should look distinct, not like another body section.
3. **At a glance**: a numbered list of 4 steps, each with a bold label and a one-line detail, then a button that jumps to the tool ("Write your message ↓").
4. **The tool**: a section heading (varies: "Write your message", "Build your intro", "Match your experience", "Turn research into a reason", "Build your answer", "Write your follow-up"), one instruction line, then the **message builder** (section 5).
5. **If this happened, do this**: up to 8 one-line rules shaped "situation → action". Some contain inline links to other playbooks. Example: "You've already met them → use After a Recruiting Event instead."
6. **Weak vs. strong**: label "Illustrative example.", then a **Weak** quote and a **Strong** quote (each 1 to 4 sentences).
7. **Don't**: up to 4 bullets.
8. **Checklist** (interactive, section 6.2): up to 4 items.
9. **Next**: "NEXT" eyebrow, the next playbook's title as a link, and its summary. Not every playbook has one.

Body text is at most 450 words per playbook (currently 241 to 301). Long lines of prose must stay readable: aim for 60 to 75 characters per line.

**First phone screen (375 x 812) must show:** title, summary, and the start of At a glance. Today it does. Keep it that way.

---

## 5. The seven builders

One shared component renders all seven from data. Same building blocks everywhere, so design **one** builder component with these states, not seven designs.

### 5.1 Building blocks the design must cover

**Inputs (left column on desktop, stacked on phone):**
- Text input with label, optional hint line under the label, placeholder starting "e.g., …".
- Select (dropdown).
- Radio group (only one today: "Sending by: Email / LinkedIn message").
- Tags after some labels: "(required)" or "(optional)". Most fields have no tag.
- **Dynamic fields**: some fields appear, disappear or change label when a select changes (e.g. choosing "Suggested by a mutual contact" shows "Who suggested you contact them"). The layout must not jump awkwardly.

**Output (right column on desktop, below on phone):**
- Label "Preview".
- Read-only text area showing the composed message. It updates on every keystroke. Unfilled parts show as `[their first name]`.
- Warnings box (tips, never errors, never blocking): 0, 1, 2 or occasionally 3 short sentences.
- Copy button. Label varies: "Copy message", "Copy note", "Copy intro", "Copy plan", "Copy answer". After clicking: "Copied" for 2.5 seconds, or "Press Ctrl+C / Cmd+C to copy" if the browser blocks copying.
- Word count, e.g. "38 words" (see fix 3).
- Privacy line: "Nothing you type is sent or stored. It disappears when you leave the page."
- No-JavaScript note: "The live preview needs JavaScript. Use the template above and fill in the brackets yourself."

### 5.2 Builder inventory

| Playbook | Builder | Fields | Output | Copy label |
|---|---|---|---|---|
| After a Recruiting Event | followup | 8 (first name, where you met, specific thing they said (required), why it mattered (optional), next step (select, 6 options), dynamic "Details", your name, sending-by radio) | Email/LinkedIn message, ~10 lines | Copy message |
| Reach Out to Someone New | outreach | 9 (sending by, first name, who you are contacting (select, 4), dynamic details, one line about you, why this person (required), what you're asking (select, 3), dynamic details, your name) | Email/LinkedIn message, ~10 lines | Copy message |
| Use LinkedIn to Research and Connect | research | 3 (role, what you noticed (required), what you want to understand (required)) | Research note + one sentence to paste into Reach Out, ~9 lines | Copy note |
| Before a Career Fair | intro | 5 (your name, who you are, what you're looking for, one thing you did (required), your question (required)) | A spoken intro, **1 paragraph** | Copy intro |
| Tailor Your Resume | tailor | 7 (role, then 3 pairs: requirement + your proof; first pair has hints) | A tailoring plan, 7 to 15 lines | Copy plan |
| Interview Answers | story | 6 (question (optional), situation, what you did (required), why (optional), result (required), what you learned (optional)) | A spoken answer, **1 paragraph** | Copy answer |
| After an Interview | interview | 6 (your situation (select, 5), first name, role, dynamic details, dynamic extra, your name) | Email, ~10 lines | Copy message |

Example output at page load (outreach):
```
Subject: Question about your path

Hi [their first name],

I'm [your name], [one line about you]. I'm reaching out because [why this person, specifically].

Would you be open to a 15-minute call? No problem if now isn't a good time.

Best,
[your name]
```
Warnings at page load:
- "Add why you're contacting this person specifically. This is what earns a reply."
- "Fill in the [brackets] before sending."

### 5.3 Builder states to design

1. Empty (page load): placeholders in output, 2 warnings.
2. Partly filled: some brackets left, 1 warning.
3. Complete: no warnings, warnings box hidden.
4. Short output (intro/story: one paragraph) vs long output (tailor: up to ~15 lines).
5. Copy button: default, focused, "Copied".
6. A dynamic field appearing.
7. No JavaScript: the form and the default preview show, no Copy button, the no-JS note shows.

---

## 6. Other components

### 6.1 Inventory

| Component | Where | Notes |
|---|---|---|
| Site header | All pages | Brand link; nav added in redesign |
| Site footer | All pages | Disclaimer + "Created Fall 2026." |
| Hero | Home, By industry | H1 + one line |
| Situation link card | Home | Label (accent, arrow), playbook title + minutes |
| Section title + intro line | Home | |
| Industry callout | Home | One sentence, one link |
| Class-map card | Home | Activity, Skill, Use it for, link |
| Playbook header | Playbook | Eyebrow, H1, summary, when-to-use, meta |
| From class block | Playbook | Signature element |
| At a glance box | Playbook | Numbered steps + jump button |
| Message builder | Playbook | Section 5 |
| Rules list ("→") | Playbook | Inline links possible |
| Weak vs. strong | Playbook | Two quotes, clearly contrasted |
| Don't list | Playbook | Up to 4 bullets |
| Checklist | Playbook | See 6.2 |
| Next playbook link | Playbook | Optional |
| Industry table | By industry | Real table on desktop, stacked cards under 52rem |
| Collapsible section (`<details>`) | Styled, currently unused | At most one per playbook allowed |
| Primary button, secondary button, text link, focus ring | Everywhere | |

### 6.2 Checklist

Heading "Checklist", progress line "0 of 4 done", up to 4 checkbox items, a note "Progress is saved only in this browser on this device. Clearing your browser data resets it.", and a secondary "Reset checklist" button. Without JavaScript: plain checkboxes, no progress, no note, no button.

---

## 7. UX and UI problems to fix (requirements)

These 15 are problems to solve, not a complete list. If the design process finds further improvements, propose them with a one-line reason each. They are adopted only once approved.

### The five known items
1. **Preview box too tall.** It is fixed at 16 lines. The intro and story outputs are one paragraph, so most of the box is empty. Required: the preview fits its content (about 4 lines minimum, about 24 maximum, then scrolls).
2. **Warnings run together.** Two tips print as one paragraph. Required: one item per tip, visually separate, with an icon or marker so meaning does not rely on color alone.
3. **Word count everywhere.** Required: show it only on the three builders with a length tip: outreach (tip over 150 words), intro (tip over 55 words, about 20 seconds spoken) and story (tip over 250 words).
4. **By industry "Start with" column.** On desktop, "Before a Career Fair or Networking Event" wraps to 3 or 4 lines. Required: give that column enough width for 2 lines at most.
5. **No way back to Home** except the site name. Required: header navigation on every page with at least Home and By industry. It must fit one line at 375px.

### Found while preparing this brief
6. **Header and footer don't line up with the content on playbook pages.** On desktop the playbook content widens to fit the builder (960px) but the header and footer stay at 704px, so the site name sits about 130px to the right of the page title (visible in `current-playbook-desktop.png`). Home and By industry each patch this separately with their own widths. Required: one consistent page grid for all pages.
7. **Placeholders are cut off** in the builder on desktop (e.g. "e.g., a sophomore at USC studying business administ…"). Required: inputs wide enough, or shorter placeholders shown as hints.
8. **"(required)" / "(optional)" tags are inconsistent**: most fields have neither. The design should show which fields matter without a tag on every field (e.g. mark only required ones).
9. **"From class" looks like an ordinary section** (same H2 style as "Don't"). It is the product's signature idea and should be visually distinct.
10. **"3 min" on every situation card adds nothing** (all seven playbooks say 3 min) and wraps onto its own line on phones. Decide: keep it small, or drop it from Home.
11. **Home is very long on phones** (about 3,150px). The class map is 8 full cards, and 3 rows link to the same playbook. Required: a more compact map on phones (e.g. denser rows, 2-column at tablet).
12. **Weak vs. strong has no visual contrast.** Both are plain paragraphs. Required: the difference is visible at a glance, not by color alone.
13. **The rules list is dense.** 8 lines with an inline "→". Required: easy to scan, situation and action visually separated.
14. **No "Skip to content" link** for keyboard users. Required: add one.
15. **Content bug, not design:** `Use LinkedIn to Research and Connect` names a next playbook (`find-opportunities`) that doesn't exist, so it shows no Next link. `After an Interview` has no Next on purpose. I will raise this separately; the design should handle "no Next" cleanly.

---

## 8. Responsive requirements

- Design at **375px** (phone) and **1280px** (desktop). Check **768px** (tablet) for layout breaks.
- No horizontal scrolling at any width from 320px.
- Phone: one column. Builder: inputs first, then preview. Copy button reachable without hunting.
- Desktop playbook: the builder may use two columns (inputs | preview); the reading text stays at a comfortable line length.
- Touch targets at least 44 x 44px.
- Industry table: real table on desktop, stacked cards on phone (already built; restyle only).

---

## 9. Accessibility (WCAG 2.1 AA)

- Text contrast at least 4.5:1 (3:1 for large text and UI borders), including muted text, placeholders and the warning box.
- Visible focus ring on every interactive element.
- Meaning never by color alone (warnings, weak vs. strong, required fields).
- One H1 per page, headings in order.
- Every input has a visible label; hints are linked to their input.
- Live updates (warnings, word count, checklist progress) are announced politely; keep this.
- Respect "reduce motion": no animation is needed, and none may be required to use the site.
- Skip link (item 14).

---

## 10. Technical constraints (hard)

- **Static only.** No accounts, backend, database, analytics, APIs, CDNs.
- **System fonts only.** No Google Fonts or any web-font file. Use the system stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`), optionally a system serif or mono for contrast. Design with that in mind: hierarchy must come from size, weight, spacing and color, not from a special font.
- **No images that need updating**: no screenshots, stock photos of students, logos or illustrations of other websites. Small inline SVG icons are allowed (they are part of the code). No icon fonts or icon CDNs.
- **Works without JavaScript**: all content readable; builder shows the default preview; checklist is plain checkboxes.
- **No new dependencies**: no Tailwind, no React, no UI kit. Output is plain CSS.
- **Content is fixed.** Do not rewrite copy, add sections, add features, add dates, numbers, testimonials, stats, employer names or quotes. Placeholder copy in mockups must come from this brief.
- **Light mode only.** Dark mode is out of scope for Task 5.
- **No unnecessary features, animation or visual clutter.** Hover and focus states are expected; decorative motion is not.
- Maximum 3 external links site-wide (none are designed yet).

---

## 11. Design system to produce

Deliver these as named tokens so they transfer 1:1 into CSS variables.

- **Color:** background, surface, surface-raised, ink (text), ink-muted, border, accent, accent-hover, accent-contrast (text on accent), focus, warning-bg, warning-ink, success (for "Copied" and checklist progress). State the contrast ratio for each text pair.
- **Type scale** (system font): display (Home H1), H1, H2, H3, body, body-small, label, eyebrow, mono (optional, for the preview). Sizes for phone and desktop, line heights, weights.
- **Spacing:** a 4px-based scale (4, 8, 12, 16, 24, 32, 48, 64).
- **Radius, border width, shadow** (at most 2 elevation levels).
- **Layout:** page max width, reading width, builder width, gutters at 375 / 768 / 1280.
- **Components with states:** button (primary, secondary; default, hover, focus, disabled), text link, input, select, radio, checkbox, card / situation link, tag, warning item, callout (From class), numbered steps, nav link (current page state).

---

## 12. How the design comes back into Astro (no rebuild)

Nothing is rebuilt. The approved design becomes:

1. **Tokens** → CSS variables at the top of `src/styles/global.css` (replacing the current 9).
2. **Component styles** → rules in the same file, using the class names that already exist (`.situations`, `.class-map`, `.glance`, `.builder`, `.checklist`, `.industry-table`, etc.). New class names only where a new element is added.
3. **Markup changes where the design needs them.** Expected:
   - `src/layouts/Base.astro`: header nav, skip link, shared page grid.
   - `src/components/MessageBuilder.astro` and `Checklist.astro`: warnings as a list, preview height, word count only where enabled, restyled states.
   - `src/lib/templates.ts`: one new on/off setting per builder for the word count.
   - `src/pages/index.astro`, `src/pages/playbooks/[id].astro`, `src/pages/by-industry.astro`, `src/pages/404.astro`: wrappers and classes the design needs.
   - Small new components (for example a shared header) if they remove repetition.
   - Optional inline SVG icons.
   Small structural changes are fine when the design justifies them. Each one is listed in the pull request with its reason.
4. **Preserved:** all educational content (the 7 playbook `.mdx` files), every navigation destination, builder wording and logic, `labels.ts`, `industries.ts`, `site.config.ts`, the static build, and everything that works without JavaScript today. If a design idea needs a content change, it is proposed separately, not slipped in.
5. Build with `npm run build`, commit `docs/`. One pull request.

Anything in the design that can't be done under section 10 gets the closest allowed version, listed in the PR.

---

## Attachments

Current-site screenshots (2x), for reference only. Do not reproduce them. They are not stored in the repository; regenerate them from the built site when needed.
- current-home-mobile.png, current-home-desktop.png
- current-playbook-mobile.png, current-playbook-desktop.png (outreach builder)
- current-playbook-intro-mobile.png, current-playbook-intro-desktop.png (one-paragraph builder: shows the tall preview problem)
- current-industry-mobile.png, current-industry-desktop.png
