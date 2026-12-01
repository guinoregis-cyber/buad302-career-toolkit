# BUAD 302 Career Toolkit

A public website for USC BUAD 302 (Communication Strategy in Business) students. It turns what they did in class into what to do in recruiting. Live at https://guinoregis-cyber.github.io/buad302-career-toolkit/

The owner is a beginner. Explain what you changed in plain language, one step at a time. Ask before any change not listed in the backlog.

## The one rule: no fluff

A student should know what to do within 30 seconds, on a phone. Every sentence is an instruction or an example. If a sentence explains, motivates or hedges, cut it.

- Second person, imperative: "Send it within a day."
- No "it's important to", no theory, no reteaching the class.
- Advice any career site gives ("have a clear photo") does not belong unless it is tied to a specific action.
- Message templates sound like a student wrote them: short, plain, no em dashes, no "I would be grateful".
- Never invent facts, deadlines, stories, course requirements or quotes from the professor or guest speakers.

## Playbook format (strict)

Maximum 450 words of body text, excluding the tool. In this order:

1. **From class** (1 or 2 sentences): the class experience this builds on, and the skill it gave. Visible, not collapsed. Put it in the `fromClass` frontmatter field, not as a `## From class` heading in the body. The layout shows it above At a glance.
2. **At a glance**: 3 or 4 steps (the `quickSteps` field).
3. **The tool**: message builder or equivalent, right after.
4. **If this happened, do this**: up to 8 one-line rules. "They offered to help → name one small thing and ask this week."
5. **Weak vs. strong**: one illustrative example.
6. **Don't**: up to 4 items.
7. **Checklist**: up to 4 items.

No long "steps" section repeating At a glance. No A/B/C frameworks. At most one collapsed section.

## From class to recruiting (the map)

Students recognize activities, not terminology. Refer to activities in general terms so the text still fits future semesters.

| In class you did | Skill | Use it for |
|---|---|---|
| Internship-fit pitch (individual presentation) and elevator pitch | Say who you are, what you want and why you fit, in under a minute | Introductions at events, first line of outreach, "tell me about yourself" |
| Impromptu presentations on a random topic | Pick an answer, give reasons, land it, with no prep | Interview questions you did not expect, Q&A |
| Group presentations and Q&A | Structure a message, handle questions | Interviews, employer presentations |
| Networking session (ELC) | Start a conversation with someone you do not know | Career fairs, info sessions, then following up |
| Team exercise with assigned roles and hierarchy (ELC) | Communication changes with role and power | Writing differently to a recruiter, a senior leader and a peer; teamwork stories for behavioral interviews |
| Guest speakers | People who offer to help are warm contacts | Following up with them the same week |
| Resume and cover letter workshop | A solid base resume | Tailoring it to one posting |
| Mock interviews | Answering under pressure | Preparing stories for real interviews |

Do not name guest speakers or give details about them on the site.

## Navigation (long-term)

The site has three ways in. Build each one only when its pages exist.

1. **Recruiting situations** (Home): "I'm about to…" and "I just…". Each situation links to one playbook. Stages stay as labels on playbook pages.
2. **Industry pathways**: the "By industry" page (backlog 4), built at `src/pages/by-industry.astro` with its rows in `src/lib/industries.ts`. Linked once from Home, between "I just…" and the class map.
3. **BUAD 302 connections** (Home): the From class to recruiting map.

Situations and map rows live in `src/lib/labels.ts` and name a playbook by file name. Home links an entry only when that playbook exists, so new playbooks appear automatically. Use these file names for planned playbooks: `before-a-career-fair`, `tailor-your-resume`, `interview-answers`, `after-an-interview`.

## Zero maintenance (hard constraints)

Nobody will maintain this site after launch.

- Static only. No accounts, backend, database, analytics, APIs, CDNs or external fonts.
- No dates, deadlines, salaries, current listings, screenshots, or click paths for other websites.
- At most 3 external links, to institutional homepages, each with a search term as fallback.
- Interactive pieces run in the browser and must degrade to readable text without JavaScript.
- GitHub Pages serves the `docs/` folder on `main`. After any change run `npm run build` and commit `docs/`, or the live site will not update.

## How the code is organized

- `src/content/playbooks/*.mdx`: one file per playbook. Fields are validated in `src/content.config.ts`.
- `src/lib/templates.ts`: message builders, defined as data (fields, wording, warnings).
- `src/components/`: `MessageBuilder.astro`, `Checklist.astro`. A builder shows a word count only when its template sets `showCount`.
- `src/pages/index.astro`: Home. `src/pages/playbooks/[id].astro`: playbook layout.
- `src/site.config.ts`: site name, tagline, disclaimer.
- `src/styles/global.css`: all styles. Colors, type sizes, spacing and widths are named settings at the top (`:root`).
- `src/lib/icons.ts`: the small inline icons (Home situations, From class).
- `src/lib/playbook-sections.mjs`: build-time helper that wraps each playbook `##` section and splits "situation → action" rules for styling. It never changes wording. Keep the four body headings as they are (`If this happened, do this`, `Weak vs. strong`, `Don't`, and the tool heading) and the `**Weak:**` / `**Strong:**` labels.
- `design/handoff.md`: the design brief for Task 5. Not part of the built site.

## Status

- Done: backlog items 1 to 4. Seven playbooks (`after-a-recruiting-event`, `cold-outreach`, `linkedin`, `before-a-career-fair`, `tailor-your-resume`, `interview-answers`, `after-an-interview`), each with its own builder in `src/lib/templates.ts`. Home with situations, the industry link and the class map. The By industry page.
- Item 5: redesign implemented (design on the Claude Design canvas, page "Final design"); pull request open for review. Then 6 (final checks).
- Open items for item 6: the By industry rows are qualified but not checked against a source; add the USC Career Center homepage as a verified external link (at most 3 site-wide); write the About page.

## Backlog (in order)

1. Rewrite the 3 existing playbooks to the format above, one at a time.
2. Rebuild Home: "I'm about to…" and "I just…" situations, plus the From class to recruiting map. Remove the stage cards and any "being written" text.
3. New playbooks: Before a career fair or networking event; Tailor your resume to a posting; Interview answers ("tell me about yourself" and behavioral stories); After an interview.
4. One "By industry" page with a single table: role types, interview format, how to check current timelines. No dates.
5. Visual redesign, design first. (a) Approve the design handoff brief (`design/handoff.md`). (b) In Claude Design, explore three directions for Home (desktop and phone) and pick one. (c) Approve a design system and the playbook page with its builder (desktop and phone). (d) Implement in Astro as CSS settings and justified markup changes, with no new dependencies and no content changes, then apply it to By industry and 404. Includes the open items listed in Status. Light mode only. Design prototypes are a reference, never copied into the site. One pull request.
6. Final checks: every stage has content, no broken links, 375px phone test, no-JavaScript test, About page, ZIP copy of `docs/`.
