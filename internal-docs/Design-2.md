# SecureLayer — Design System & Developer Experience

Version 0.2 | Origin-inspired visual direction | Skill-first MVP; frontend deferred

## 1. Design vision and scope

SecureLayer is an open-source security skill for AI coding assistants. Its future website and dashboard should feel like a premium editorial technology product: cinematic, calm, spacious, precise and quietly confident. The primary visual reference is [Origin](https://useorigin.com/), not its financial product or brand identity.

**Design intent:** borrow the visual vocabulary — near-black surfaces, elegant serif headlines, selective italic emphasis, understated monochrome navigation, atmospheric gradients, translucent glass, layered product previews, rounded cards and restrained motion — while creating original SecureLayer layouts, illustrations, copy and security workflows.

Do not copy Origin's logo, photographs, illustrations, screenshots, wording, financial metrics, HTML/CSS, proprietary assets or page composition pixel-for-pixel. Use the reference for aesthetic direction only. SecureLayer must have an independent identity.

**Scope guard:** v0.1 remains a Markdown skill, references, contract templates and evaluation fixtures. This document is a future UI specification, not permission to start frontend work. PRD.md, Rules.md and Phases.md still govern implementation order. No frontend dependency, dashboard, hosting or design asset pipeline may be added during the skill-first phases. Current Markdown and terminal outputs must remain host-theme compatible.

### Reference observations and confidence

The live homepage was inspected through its indexed page content; visual captures and independent design inventories were used to assess styling. A live browser/CSS and animation inspection was not available. The homepage can change over time, and screenshots may reflect different versions. Font identification below is third-party reported; exact colors, timings and dimensions in this document are SecureLayer implementation choices, not claims of exact Origin CSS.

- [Origin homepage](https://useorigin.com/) — product-led marketing rhythm and action cards.
- [Origin visual identity](https://useorigin.com/resources/blog/new-visual-identity) — brand principles and historical color direction.
- [Refero visual capture](https://styles.refero.design/style/c60f05ff-2420-4a24-92db-80c4b6a74683) — atmospheric dark hero, serif title, frosted header and prompt-like visual.
- [Fudge visual analysis](https://design.withfudge.com/share/useorigin.com-design) — dark surfaces, glass navigation, generous spacing and rounded components.
- [DevDojo design capture](https://devdojo.com/inspiration/useorigin) — reported Lyon Display, Inter and Roboto Mono, dark palette and editorial scale.

Reference review date: 2026-12-09. Do not import these websites' assets into the project.

## 2. Brand identity and core tokens

Working name: **SecureLayer** (pending availability and maintainer approval).

Tagline: **Preserve security guarantees while AI changes your code.**

Visual character: editorial rather than gamer-like; precise rather than intimidating; cinematic rather than noisy. Prefer neutral colors, warm white text, original subtle blue/violet light and security-specific semantic accents. A future original layered contract/shield mark may be designed; no logo generation required now. Never imply certification or guaranteed protection.

### 2.1 Color system

Dark-first marketing site and optional accessible light dashboard theme. Semantic values are deliberately distinct from decorative color. Use CSS custom properties when UI work is approved.

| Token | Dark default | Light alternative | Role |
| --- | --- | --- | --- |
| `--canvas` | `#050505` | `#F7F7F5` | Main page |
| `--canvas-alt` | `#090A0C` | `#EFEFEB` | Alternate section |
| `--surface` | `#101113` | `#FFFFFF` | Cards, inputs |
| `--surface-raised` | `#191B1F` | `#F2F3F4` | Elevated/selected surfaces |
| `--text` | `#FAFAFA` | `#141516` | Primary text |
| `--muted` | `#B2B4BA` | `#50545B` | Secondary text |
| `--subtle` | `#92969F` | `#62666E` | Metadata |
| `--border` | `rgba(255,255,255,.10)` | `rgba(0,0,0,.12)` | Decorative dividers |
| `--control-border` | `#676B73` | `#747982` | Essential control boundary |
| `--primary` | `#FAFAFA` | `#141516` | Main action |
| `--primary-ink` | `#08090B` | `#FFFFFF` | Main action text |
| `--accent` | `#A7BFFF` | `#3458A8` | Links/focus/visual emphasis |
| `--pass` | `#83D6AE` | `#166534` | Executed passing assertion |
| `--fail` | `#FF999B` | `#B91C1C` | Executed failing assertion |
| `--warning` | `#F2CA83` | `#92400E` | Blocked/review required |
| `--neutral` | `#B2B4BA` | `#50545B` | Not run/not applicable |

Do not use red as a decorative page background. Reserve semantic hues for actual states and use a text label/icon too. Never map an unknown result to green. Test WCAG AA contrast on final composited backgrounds, including glass and gradient surfaces. Do not assume every token pairing passes contrast.

### 2.2 Typography — three distinct voices

Third-party captures report Origin using Lyon Display for editorial headlines, Inter/Suisse Intl for body text, and Roboto Mono for technical labels. Lyon Display and Suisse Intl require appropriate licensing; do not scrape, bundle or hotlink them. SecureLayer defaults to the following open-font families, subject to license verification:

| Role | Default | Usage |
| --- | --- | --- |
| Editorial display | Cormorant Garamond, Georgia, serif | Large marketing titles, selective real italic emphasis |
| Product/UI | Inter, system-ui, sans-serif | Navigation body, forms, evidence, dashboard headings |
| Technical | Roboto Mono, ui-monospace, monospace | Commands, contract IDs, paths, compact uppercase labels |

Cormorant Garamond is a visual substitute, not an exact Lyon Display match. If the maintainer later obtains a suitable webfont license, Lyon Display can be explicitly approved as the display family. Self-host only legitimately obtained font files with required notices; use Latin subsets where practical, font-display: swap, no third-party font requests by default. Use real italic files instead of artificial slant. Do not include font files in the skill MVP.

| Type role | Desktop | Mobile | Weight / line-height |
| --- | --- | --- | --- |
| Hero display | 88–104px | 48–62px | 400 / .97–1.08 |
| Section display | 60–76px | 40–48px | 400 / 1.06–1.12 |
| Feature title | 36–48px | 30–36px | 400 / 1.12 |
| Dashboard title | 28–32px | 24–28px | 600 / 1.25 |
| Dashboard card title | 16–20px | 16–18px | 500–600 / 1.35 |
| Lead copy | 18–20px | 16–18px | 400 / 1.55 |
| Body | 15–16px | 15–16px | 400 / 1.55 |
| Mono label | 12px | 11–12px | 500 / 1.45, tracking .08em |
| Code/evidence | 13–14px | 12–13px | 400 / 1.6 |

Example heading: `Build with AI. *Keep control.*` (one meaningful italic phrase, not every line). Marketing display text uses slightly tight tracking (-.025em); UI body uses normal tracking. Limit lead paragraphs to 58–70 characters per line. Use tabular figures for counts and timings. Never use editorial serif for dense logs, tables or long code.

### 2.3 Spacing, layout and shape

- 4px base grid; tokens: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120px.
- Marketing content max width 1280px; desktop gutters 32–48px; mobile 20px; text max 640px.
- Section spacing: 96–120px desktop, 64–80px tablet, 48–64px mobile.
- 12-column desktop grid, 8 on tablet, 4 on mobile; 16–24px card gaps. Never force dense dashboards into marketing spacing.
- Corner radii: 8px compact controls; 12px inputs; 16px inner cards; 24px default feature cards; 32px cinematic panels; 999px pills.
- Avoid rounding everything indiscriminately. Tables use a single enclosing rounded panel and internal hairlines.
- Dashboard: 232–256px desktop sidebar, 64px header, 24–32px content gutters. Evidence drawer 400–480px or full width on mobile. Keep dense tables scrollable with clear headers.

### 2.4 Original atmospheric effects

The desired feeling is depth through light and texture rather than glossy decoration. Build original CSS gradients, geometric contour layers or locally authored SVG; no Origin photography or screenshots. Do not add random cyber locks, hacker stock images, green matrix rain, rainbow borders, or excessive purple neon.

- Hero: full-width dark canvas with large, low-frequency blue/indigo atmospheric blooms, faint texture and a gradient fading to near-black at the bottom. Main headline and CTA above the artwork; text remains on a sufficiently dark surface.
- Glass: on navigation and a few floating product-preview panels, use translucent charcoal, a hairline white border and 16–20px backdrop blur. Supply an opaque fallback; do not blur each dashboard card.
- Product preview: original layered desktop UI panel with a smaller evidence card floating near its edge. Use actual HTML/CSS components, not fake screenshots. Marketing examples must visibly say `Illustrative demo`.
- Bento cards: deep neutral surfaces, subtle top-edge highlight, quiet local gradient, 24–32px radius. Alternate one visually prominent card with two smaller ones; preserve readable content.
- Decorative glows: low opacity, large blur, isolated behind content; no glow on every button. Optional subtle local grain at 2–3% opacity; no external image needed.

Reference CSS sketch (future implementation only):

```css
:root {
  color-scheme: dark;
  --canvas: #050505;
  --surface: #101113;
  --text: #fafafa;
  --muted: #b2b4ba;
  --border: rgb(255 255 255 / .10);
  --accent: #a7bfff;
  --radius-card: 24px;
  --radius-control: 8px;
  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-body: Inter, system-ui, sans-serif;
  --font-mono: "Roboto Mono", ui-monospace, monospace;
  --ease-out: cubic-bezier(.22, 1, .36, 1);
}
.hero-atmosphere {
  background:
    linear-gradient(180deg, rgb(5 5 5 / .12), #050505 98%),
    radial-gradient(ellipse at 22% 16%, #263b63 0%, transparent 52%),
    radial-gradient(ellipse at 80% 20%, #24233e 0%, transparent 48%),
    #050505;
}
.glass-nav {
  background: rgb(15 16 18 / .80);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(18px) saturate(115%);
}
@supports not (backdrop-filter: blur(1px)) {
  .glass-nav { background: #101113; }
}
.feature-card {
  background: linear-gradient(155deg, #191b20, #101113 75%);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .05);
}
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important;
    transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```

The CSS is original proposed implementation guidance, not extracted website source. Use semantic tokens for all interactive controls and test accessibility.

## 3. Developer journey

1. Install the reviewed skill into a trusted project.
2. Invoke `/securelayer plan` with a feature request or `/securelayer review` after editing.
3. Read compact detected context, proposed contracts and security considerations. Approve intended access semantics where needed.
4. Implement requested change using the agent; inspect the relevant diff and tests.
5. Run approved local checks where available; view report with actual evidence, unresolved risks and suggested next step.

Default mode is read-only. Skill invocation must not silently write policy, change code or execute risky tools. Show missing context explicitly and request only necessary clarification.

## 4. Report format (required in v0.1)

The report should remain useful when copied into a pull request or issue. Recommended sections:

```markdown
# SecureLayer — Security Review
Scope: <reviewed revision or working-tree paths>
Mode: review | Host: <observed host/version if known>

## Summary
Review outcome: remediation needed | no findings in reviewed scope | incomplete
Contracts affected: AUTH-001
Verification: 0 passed / 0 failed / 1 not run / 0 blocked

## Context
Framework: Express + TypeScript (manifest evidence)
Changed component: orders service
Trust boundary: tenant-scoped order data
Unknowns: runtime cache namespace configuration

## Findings
### SL-001 — Potential tenant isolation regression
Severity: High | Confidence: suspected
Contract: AUTH-001
Evidence: src/services/orders.ts:42 (illustrative location)
Impact: cached data may be returned to the wrong tenant.
Remediation: scope lookup by authenticated tenant and test isolation.
Verification: NOT RUN — integration fixture unavailable.

## Verification
| Check | State | Evidence |
| --- | --- | --- |
| Cross-tenant access | NOT RUN | No command executed |

## Limitations and next action
Review is static and partial. Run authorized local fixture tests
with separate tenant identities and a successful owner request.
```

The above is illustrative, not a real finding. Actual reports must use observed locations, not placeholders. Never present an invented test count or command outcome.

### State vocabulary

| State | Meaning |
| --- | --- |
| PASS | A relevant check actually executed and its assertion passed |
| FAIL | A relevant check executed and its assertion failed |
| NOT RUN | A check was proposed/identified but not executed |
| BLOCKED | Execution or evaluation could not proceed; specify cause |
| NOT APPLICABLE | Requirement does not apply; specify reason |

Severity describes consequence and prerequisites; confidence describes quality of evidence. Show both. A confirmed static finding can coexist with a test state of NOT RUN. Do not label a clean review as 'secure', and do not use a single percentage as a security guarantee.

## 5. Example compact planning output

```text
SecureLayer / plan
Context       Express + TypeScript, orders endpoint
Requirement   AUTH-001: tenant isolation (approved)
Change        Introduce caching
Risk          Shared cache namespace across tenants
Plan          Preserve tenant-scoped access and cache keys
Verification  Owner allowed; other tenant denied; no exposed data
Status        NOT RUN — planning only
```

If a contract has not been approved, display `PROPOSED — awaiting approval` instead. If evidence is missing, report `unknown` rather than inventing a framework or file path.

## 6. Documentation design

README should lead with one-sentence value proposition, exact supported host/framework, limitations, safe installation instructions and one reproducible demo. Follow with architecture sketch, sample report, evaluation methodology/results (only measured), contribution guidelines and security reporting instructions. Keep instructions for installing the skill separate from developing the project.

Use a small Mermaid diagram only if it explains behavior. Link to upstream standards. Do not display fake stars, benchmark badges, vendor endorsements, or untested compatibility claims.

## 7. Future marketing website — explicitly deferred

The marketing site explains why persistent security context matters. It should communicate through the product itself rather than cybersecurity stock imagery. Build a distinct composition inspired by Origin's editorial rhythm and atmosphere.

### 7.1 Page structure

| Section | Layout and visual treatment | SecureLayer content |
| --- | --- | --- |
| Header | Fixed/floating frosted bar, original wordmark left, compact mono navigation center/right | Product, How it works, Docs, GitHub; working links only |
| Hero | Spacious centered editorial type over atmospheric dark gradient; 2-line headline; white CTA plus quiet secondary link; original desktop preview | “Build with AI. *Keep control.*” / concise explanation of security context and verification |
| Installation strip | Small monospaced command panel and copy control | Actual install steps for the released skill; placeholder clearly labeled until available |
| Problem section | Wide headline, two-column narrative with small contrasting cards | Security decisions lost across sessions; regressions after refactors |
| Feature gallery | Asymmetric bento with original UI mock components | Context discovery, approved contracts, evidence-based review, future regression verification |
| Workflow | Alternating split panels, large editorial statements, subtle arrows | Discover → Plan → Implement → Verify; mark future phases distinctly |
| Evidence showcase | Dark desktop product window, readable code snippets and outcome rows | Example authorization regression with actual or explicitly simulated results |
| Open source | Quiet section with repository link and contributor information | License, supported integrations, roadmap; no invented GitHub statistics |
| FAQ and footer | Narrow accordion, simple grouped links, black footer | Supported scope, privacy, advisory limits, docs, security contact |

Hero desktop: minimum 720px tall on a typical 1440px-wide viewport, but allow height to grow with content; do not clip preview or force fixed height. Keep headline max width around 960px, subtitle 540–600px, CTA group gap 12px. Make the first viewport compelling without requiring video. The preview should show an application security report, not finance-style charts.

Suggested original layout (illustrative):

```text
┌───────────────────────────────────────────────────────┐
│ SecureLayer     PRODUCT   HOW IT WORKS   DOCS  GitHub │
│                                                       │
│                OPEN-SOURCE AI SECURITY                │
│                                                       │
│                   Build with AI.                      │
│                   Keep control.                       │
│          Security context that survives code changes. │
│                [ Install skill ] [ Docs ]              │
│                                                       │
│      ┌────── Security review ───────────────────┐     │
│      │ Context        Contracts       Evidence   │     │
│      │ AUTH-001       Proposed        NOT RUN    │     │
│      │ AUTH-002       Approved        NOT RUN    │     │
│      └──────────────────────────────────────────┘     │
└───────────────────────────────────────────────────────┘
```

Do not publish a nonfunctional fake dashboard as a live product. A demonstration may be interactive only if its simulation status is unambiguous.

### 7.2 Future dashboard information architecture

This is a second, more practical design surface using the same tokens. No oversized serif headlines inside dense operational screens; use small editorial introductions only when useful.

| Screen | Components | Required behavior |
| --- | --- | --- |
| Overview | Project identity, current revision, counts, recent verification, limitations | Counts derived from real report data; no universal security score |
| Contracts | Search/filter, requirement IDs, scope, approval and verification states | Keep approval separate from test result; inspect version and ownership |
| Findings | Severity/confidence, file and line, affected contract, remediation | Display evidence and test state; distinguish static finding from executed failure |
| Run detail | Revision, runtime, checks, stdout summary, failure evidence | Preserve run provenance; show unavailable, blocked and skipped states |
| Review queue | Proposed contract changes, diff, rationale, reviewer decision | Real independent authorization; never simulate a privileged approval |
| Settings | Repository scope, integration permissions, theme | Least privilege; no token/secret shown in plain text |

Overview layout: left sidebar; title/revision bar; four compact state counts; two-column content (recent findings + contract coverage); full-width verification history below. Clicking a finding opens a detail panel with scope, evidence, limitations and next action. A count of zero does not establish absence of vulnerabilities. If no run exists, use an empty state instead of zero-value success metrics.

### 7.3 Components and interaction states

| Component | Visual style | Interaction/accessibility |
| --- | --- | --- |
| Primary CTA | Off-white fill, black text, 8px radius, compact mono/sans label | 44px min height, focus ring, actual destination/action |
| Secondary CTA | Transparent with high-contrast control border | Hover subtle light fill, same keyboard support |
| Navigation | Translucent graphite, 18px blur, compact labels | Active link via text/underline, mobile menu with focus return |
| Feature card | 24px radius, gradient charcoal, fine top highlight | Only hover lift if clickable; keyboard equivalent |
| Status label | Text and small icon, subdued semantic color | PASS/FAIL/NOT RUN/BLOCKED/NOT APPLICABLE; never color alone |
| Evidence code block | Dark inset panel, mono, optional line numbers | Selectable, copy sanitized content, horizontal scroll |
| Table | Hairlines, consistent alignment, compact rows | Accessible header associations, sort controls, mobile scroll |
| Drawer/dialog | Solid dark panel, subtle overlay | Focus trap, Escape close, restore focus; clear title |
| Chart | Thin lines, quiet grid, no 3D, tabular values | Text/table alternative, labeled axes, real or demo data |
| Empty/error/loading | Calm plain text, optional minimal skeleton | Never show success while waiting; clear retry if safe |

## 8. Motion and effects specification (future UI)

Motion should feel deliberate and soft, not like a template full of animations. These are chosen SecureLayer values; the reference site's precise animation timings were not measured.

| Effect | Duration | Behavior |
| --- | --- | --- |
| Button hover/focus | 140–180ms | Slight tonal change, optional arrow translation up to 3px |
| Card interaction | 180–240ms | Translate Y -2 to -4px, subtle border brighten |
| Section entrance | 450–650ms | Opacity 0→1, translate Y 12–20px, once per visit |
| Group stagger | 50–80ms | Small sequences, cap total delay at 250ms |
| Drawer/menu | 220–300ms | Slide/fade, no elastic bounce |
| Hero product reveal | 600–850ms | Small upward entrance; no scroll hijacking |
| Optional ambient glow | 12–20s | Very slow transform/opacity shift; only decorative, stop when hidden |

Default easing `cubic-bezier(.22,1,.36,1)`. Use CSS transitions for basic interaction; a future approved motion library may handle coordinated entrances only if needed. Use transform and opacity rather than animating layout, blur radius or heavy shadows per frame. No mandatory animation on scroll, continuous parallax, autoplay sound, flashing, cursor trails, or blocking loading intros. Content must remain visible when JS fails. Respect `prefers-reduced-motion`; disable decorative loops, translation, smooth scrolling and stagger. Provide pause/stop for any persistent moving content. Avoid animation on critical verification updates; prioritize clear status announcements.

## 9. Future frontend implementation guidance

Only after the maintainer approves a frontend phase, consider Next.js + TypeScript, Tailwind CSS, accessible Radix/shadcn primitives and Lucide icons. These are proposed choices, not current dependencies. Customize primitives to the design tokens instead of shipping default shadcn styling. Use native CSS animations first; add Motion only when justified and approved. Original CSS/SVG visuals preferred over remote assets or heavy 3D frameworks. No separate LLM key required simply to render the UI.

Suggested future structure (do not create now):

```text
web/
  app/
    (marketing)/page.tsx
    (dashboard)/overview/page.tsx
    (dashboard)/contracts/page.tsx
    (dashboard)/findings/page.tsx
    globals.css
  components/
    ui/            # buttons, inputs, dialogs, status labels
    marketing/     # hero, feature bento, workflow, footer
    dashboard/     # tables, contract cards, evidence drawer
  lib/             # validated report types and adapters
  public/          # original assets and licensed fonts only
```

UI consumes validated report/contract data from the existing core; frontend must not be the enforcement boundary. Render source code, logs and Markdown as untrusted data: escape HTML, sanitize any allowed Markdown, avoid arbitrary script execution, enforce server-side authorization, redact credentials, and use explicit approval for privileged actions. Do not send private repository contents to third-party analytics or CDNs by default. No hidden tracking or fake security/certification claims.

## 10. Responsive behavior, accessibility and quality gates

Breakpoints: 640, 768, 1024, 1280px. At 320–390px widths, stack hero CTAs when needed, use one-column cards, reduce display type, collapse sidebar into an accessible menu, and keep code/tables scrollable within their container. Preserve page zoom and readable line lengths. Verify at 360, 390, 768, 1024, 1440 and 1920px.

- WCAG 2.2 AA target: text contrast 4.5:1 (3:1 large text), essential non-text contrast 3:1, visible focus, keyboard navigation and meaningful names. Use 44px interaction targets where practical. Test dark and light variants independently.
- Use a consistent heading hierarchy, skip link, landmarks, alt text for informative original images and decorative SVG hidden from assistive technology. Announce meaningful run state changes without flooding live regions.
- Target LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 at the 75th percentile when field data is available. These are goals, not measured performance. Avoid excessive blur, heavyweight hero video and multiple unnecessary font weights; reserve image/preview space.
- Before frontend acceptance, run keyboard checks, contrast checks, reduced-motion tests, responsive visual screenshots, broken-link checks and report-state tests. Document actual results and gaps.

### Visual acceptance checklist (future phase)

- [ ] Near-black editorial canvas, refined serif headline and selective italic emphasis on marketing pages.
- [ ] Original atmospheric background, restrained glass navigation, rounded product previews, quiet spacing and strong hierarchy.
- [ ] Consistent typography and token-based CSS; legitimate font licenses and notices verified.
- [ ] No Origin assets, logo, finance content, copied source code or misleading brand association.
- [ ] Dashboard remains practical and readable with dense technical evidence and truthful status labels.
- [ ] No fabricated results or metrics; example data visibly identified.
- [ ] Accessible focus, contrast, mobile layouts and reduced motion verified.
- [ ] Frontend introduced only in an explicitly approved later phase.

## 11. Instruction for coding assistants

Treat this document as the visual source of truth for later frontend work. Recreate the **design feeling** using original SecureLayer components and content; do not clone the reference site. If a visual detail is unspecified, choose the simplest quiet editorial treatment consistent with these tokens. If a design choice conflicts with the security or implementation rules, security and phase boundaries win. Do not silently update this design or the approved project scope. Record approved implementation decisions in Memory.md once coding begins.
