# Words by Sade — Software Requirements Specification

**Version:** 1.0 | **Date:** 5 December 2026 | **Status:** Proposed, pending client approval  
**Prepared by:** JaniduDev Studio | **Package:** Poetry Portfolio (£199 one-time development)

## 1. Project definition and scope

### 1.1 Purpose
Create a premium, reading-first author portfolio for Folasade Fasoyiro, proposed under the identity “Words by Sade.” The website shall provide a permanent, shareable home for her approved writing and a simple way for visitors to make collaboration enquiries. The public Instagram handle supplied for reference is `written_from_theheart_sade`. Her employment, professional credentials and publication history are unverified; do not invent them.

### 1.2 Users and outcomes
- Reader: discover, browse, search, read and share poetry on any device.
- Potential collaborator: learn about the author and submit an enquiry.
- Author: approve content and design; request content changes from the developer under a separately agreed arrangement.
- Developer: maintain a lightweight, version-controlled site without a database or custom admin system.

### 1.3 Scope and commercial boundaries
| Deliverable | Included in proposed £199 package |
|---|---|
| Public pages | Home, About, Poetry, Reflections, Contact |
| Dynamic pages | Individual poem and reflection detail templates |
| Initial content | Up to 10 approved poems; author-supplied homepage/about copy and up to 2 reflections (proposed limit, confirm before agreement) |
| Functionality | Poetry search/filter, sharing, enquiry form, responsive design, basic SEO, deployment |
| Utility pages | Privacy notice, custom 404; not counted among the five main pages |
| Excluded | Custom CMS/admin, database, user accounts, ecommerce, newsletter, automated Instagram importing, ongoing maintenance, domain/hosting/provider fees |

Payment proposal: £99.50 before full implementation; £99.50 before production launch. Confirm scope and external fees with the client before invoicing. No paid services or domain registration without approval.

### 1.4 Delivery phases
**Preview:** polished homepage, sample poetry index, one sample reading page and responsive navigation; use clearly marked fictional placeholders or licensed assets. Enquiry form is demonstrative only and must not collect or send data. Protect preview with access control where available and noindex; do not present it as a commissioned/live official website. Share the preview link directly via Instagram.

**Production:** after agreement and deposit, implement all requirements, replace placeholders with approved content, configure and test live enquiries, complete QA and obtain written approval before public launch.

## 2. Information architecture and user journeys

| Route | Purpose |
|---|---|
| `/` | Home, introduction, featured poems, collaboration CTA |
| `/about` | Approved biography and author imagery |
| `/poetry` | Searchable, filterable poetry library |
| `/poetry/[slug]` | Individual poem reading page |
| `/reflections` | Editorial index of approved longer-form writing |
| `/reflections/[slug]` | Individual reflection reading page |
| `/contact` | Collaboration and general enquiry form |
| `/privacy` | Actual data handling and privacy information |
| `/api/enquiries` | Server-only enquiry submission endpoint (POST) |

Global navigation: Home, About, Poetry, Reflections, Contact. Footer: author name, approved Instagram link, privacy notice and copyright. Hide empty optional sections rather than showing invented material. Provide a custom 404 for unknown routes and unpublished content.

Primary journey: Home → Poetry → filter/search → poem → copy/share link or next poem. Secondary journey: Home/About → Contact → enter details → submit → confirmation or retry. Mobile navigation must allow these journeys without horizontal scrolling or hover-only interactions.

## 3. Functional requirements

| ID | Requirement and acceptance condition |
|---|---|
| FR-01 | Home shall display approved identity, short introduction, CTA to poetry, up to three featured poems, about teaser and collaboration CTA. Each CTA routes correctly. |
| FR-02 | About shall display only approved biography, portrait and writing philosophy; unavailable content is omitted or marked in preview. |
| FR-03 | Poetry library shall display all published poems, with title, optional excerpt/date and category. Sort by date descending with deterministic fallback. |
| FR-04 | Search shall match titles, excerpts, categories and poem text case-insensitively; category filters combine with search. Include clear/reset and an accessible no-results state. |
| FR-05 | Poem detail shall render exact approved wording, stanza spacing and line breaks, with title, optional date, author attribution, back-to-library and adjacent published poem links when available. |
| FR-06 | Share shall invoke native share when available; otherwise copy canonical URL and announce success or provide selectable URL on failure. No social SDK required. |
| FR-07 | Reflections index and detail shall render approved articles with title, excerpt, optional image and date. Hide empty promotional sections; show a clear empty state on the index. |
| FR-08 | Contact shall include name, email, subject and message; show validation, sending, success and retryable failure states. Never claim success before provider acceptance. |
| FR-09 | Server shall validate enquiries, reject abusive submissions and send a single email per accepted request to a configured author-approved address. Do not expose API keys or recipient configuration in browser code. |
| FR-10 | Navigation and footer shall remain consistent across pages; mobile menu supports keyboard, Escape, focus return and close on navigation. |
| FR-11 | Published content shall be accessible by stable unique slug; draft content shall be excluded from production routes, search, sitemap and metadata. |
| FR-12 | Developer shall be able to add/edit/remove poems and reflections via trusted repository content files and redeploy without changing page templates. |

### 3.1 Contact form contract
- Name: required, trimmed, 2–100 characters. Email: required, syntactically valid, maximum 254 characters. Subject: required, 2–120 characters. Message: required, 10–3000 characters. No attachments.
- POST JSON with `name`, `email`, `subject`, `message` and a honeypot field. Reject malformed or oversized input. Use server-side schema validation, escape content in email, and prevent email header injection.
- Respond with 200 on provider acceptance, 400 for validation, 429 for throttling and 503 for temporary delivery failure; return safe user-facing messages without internal details.
- Configure a verified sender and recipient; use the visitor email only as Reply-To. Disable duplicate clicks while pending; apply a durable rate limiter and short-lived submission deduplication in production. If these depend on a paid provider, obtain approval or agree on an equivalent abuse-control mechanism before launch.
- Display a short privacy notice link by the form. No marketing opt-in, unnecessary personal fields or automated mailing lists.

## 4. UI/UX specification

### 4.1 Visual design system
| Token | Value / use |
|---|---|
| Background | Ivory `#F7F3EB` |
| Surface / accent | Sand `#D5C4AE`; decorative, not low-contrast text |
| Primary | Burgundy `#702D40` |
| Secondary | Olive `#4B5546` |
| Body text | Ink `#242220` |
| Typography | Cormorant Garamond (display), DM Sans (UI), Lora (poetry); self-host where practical |
| Layout | 1200px max content width; reading column around 65–75 characters; generous whitespace |
| Spacing | 4/8/12/16/24/32/48/64/96px scale; adapt to mobile |

Proposed identity: “Words by Sade”; proposed tagline: “Finding light through words.” Both require approval. Use restrained editorial layouts, asymmetric portrait compositions, fine rules, natural textures and subtle transitions. Do not use generic dashboard cards, heavy gradients, unnecessary carousels or intrusive animation. Use approved/licensed photographs only.

### 4.2 Page compositions
- Home: wordmark/nav → editorial hero with portrait or licensed placeholder → approved signature quote (optional) → featured poems → author teaser → enquiry CTA → footer.
- About: portrait and introductory title → approved biography → optional creative journey/philosophy → poetry CTA.
- Poetry: editorial title → search and category controls → responsive list/grid of poem entries → empty state if no content.
- Reading: back link → title/metadata → poem with intentional line breaks and readable width → share → previous/next links.
- Reflections: editorial index → article cards/list → article reading template with optional photography.
- Contact: concise invitation → accessible form → Instagram link and privacy note.

### 4.3 Responsive and interaction behavior
Mobile-first: test 360, 390, 768, 1024 and 1440px widths plus 320px reflow. Use a single-column reading layout on small screens. Desktop may use an asymmetric two-column hero and three-column featured grid. Poem whitespace must survive wrapping without clipping. Respect reduced-motion settings; no scroll hijacking, autoplay media or mandatory animation. Interactive controls should generally be at least 44px tall/wide; provide visible focus and meaningful labels.

## 5. Technical architecture and content model

### 5.1 Implementation stack
Next.js App Router with TypeScript, Tailwind CSS, repository-controlled MDX content, optional Motion for subtle animation, and a server-side email provider such as Resend. Select compatible stable package versions at implementation time; pin the lockfile. Use static generation for published content and a server route for enquiries. Deploy on a commercial-use-eligible hosting plan (Vercel or agreed equivalent). No custom database or CMS in base scope.

```text
app/
  layout.tsx, page.tsx, not-found.tsx, globals.css
  about/page.tsx
  poetry/page.tsx, poetry/[slug]/page.tsx
  reflections/page.tsx, reflections/[slug]/page.tsx
  contact/page.tsx, privacy/page.tsx
  api/enquiries/route.ts
  sitemap.ts, robots.ts
components/  # header, footer, editorial sections, search, form, share
content/poems/       # approved MDX
content/reflections/ # approved MDX
lib/                # content parsing, validation, mail, abuse protection
public/             # approved licensed assets
tests/             # unit and end-to-end checks
```

### 5.2 Content schema
| Field | Rules |
|---|---|
| slug | Required unique lowercase URL-safe string; stable after publication |
| title | Required nonempty string |
| excerpt | Optional short approved text |
| publishedAt | Optional valid ISO date; never invent dates |
| category | Optional approved category; e.g. Life, Hope, Faith (illustrative) |
| featured | Boolean, default false |
| status | draft or published; default draft |
| coverImage / alt | Optional approved image path; meaningful alt required for informative image |
| body | Required approved MDX; poetry line breaks preserved using a dedicated poem/stanza renderer |

Use shared schema for poems and reflections; allow reflection category to be optional. Build must fail on duplicate slugs, invalid metadata or missing required assets. Never evaluate untrusted remote MDX or allow public content submissions. Search index must contain published content only. Use local content files and regenerate at deployment; preserve author ownership and attribution.

### 5.3 Configuration and release
Server secrets: `RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO`, optional rate-limit credentials. Public configuration: `NEXT_PUBLIC_SITE_URL` (approved canonical domain). Commit `.env.example` with names only, never real secrets. Preview and production use separate configuration and deployment access. Run lint, type checking, tests and production build in CI; document setup, content editing, environment variables, rollback and handover. Disable live mail in preview environments.

## 6. Quality, privacy and acceptance

| ID | Target / acceptance test |
|---|---|
| NFR-01 Accessibility | Target WCAG 2.2 AA; test keyboard navigation, focus, labels, headings, contrast, reduced motion and form errors. Automated accessibility scan plus manual checks. |
| NFR-02 Responsiveness | No horizontal overflow or clipped controls at 320–1440px; verify current Chrome, Safari, Firefox and Edge, including Android/iOS where available. |
| NFR-03 Performance | Aim for LCP ≤2.5s, CLS ≤0.1, INP ≤200ms under representative conditions; Lighthouse mobile performance ≥90 on home and poem page as a lab target. Record test conditions; field metrics require real traffic. |
| NFR-04 SEO | Unique page title/description, canonical URLs, Open Graph metadata, valid sitemap, robots, semantic headings; preview noindex and production indexable after approval. |
| NFR-05 Security | HTTPS, server-only secrets, validation, spam controls, restrictive security headers compatible with deployed assets, no unsanitized HTML or untrusted MDX execution. |
| NFR-06 Privacy | Collect only necessary enquiry fields; disclose recipient/provider, purpose and approved retention/contact details. No tracking or nonessential cookies by default. Confirm actual privacy obligations and copy with client before launch. |
| NFR-07 Maintainability | Reproducible install/build, documented content workflow, typed schemas, no hardcoded client email or secrets, deployable previous revision. |

### 6.1 Release acceptance checklist
- AT-01 (FR-01/02/10): all navigation, CTAs, footer and mobile menu work; no broken internal links.
- AT-02 (FR-03/04/11): fixtures verify case-insensitive search, category combination, reset, empty state and draft exclusion.
- AT-03 (FR-05/06): compare poem against approved source; preserve stanza/line breaks; test share/copy and next/previous links.
- AT-04 (FR-07/12): adding a valid content file generates its page; invalid metadata fails build; removed/draft content is not public.
- AT-05 (FR-08/09): valid submission reaches test recipient once; invalid, oversized, spam, rate-limited and provider-failure scenarios produce correct states without leaking data.
- AT-06 (NFR-01–07): responsive, accessibility, performance, SEO and security checks completed; record results and unresolved issues.
- AT-07: preview contains no real form submissions, no unapproved writing/images and no indexing; production contains no placeholder claims or content.
- AT-08: client approves identity, layout, content, contact destination and privacy copy; final payment and launch approval obtained; handover instructions provided.

### 6.2 Implementation order
1. Scaffold app, design tokens, fonts, shared layout and content validation.
2. Build private preview pages and responsive states; obtain design approval.
3. After deposit, implement remaining pages, MDX routes, search, sharing and real enquiry endpoint.
4. Import approved content, configure privacy/security/SEO, run automated and manual acceptance checks.
5. Obtain client sign-off and remaining payment; deploy production, verify form and DNS, deliver repository/content workflow and agreed access.

### 6.3 Decisions requiring confirmation
Client approval is required for the proposed brand name/tagline, categories, biography, photo and writing rights, initial reflection count, preferred contact address, domain, hosting and email service costs, privacy notice/retention and post-launch support terms. No publishing or reuse of her Instagram posts or photos without permission. Do not invent poems, testimonials, professional services or achievements. The proposed £199 scope is not a signed contract.
