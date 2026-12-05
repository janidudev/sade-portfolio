# Words by Sade · private design preview

This workspace follows the preview scope in [SRS.md](SRS.md). The homepage implements the nine-section design in [Redesign.md](Redesign.md). It includes the visual journal, a local-only enquiry demo and links to the existing poetry library and reading sample. The brand and tagline are proposed. The bracketed reading text is a typesetting fixture and carries no author attribution. The writing-card still life was generated for the preview. It depicts a blank notebook and an olive branch on linen and stone in late-afternoon window light.

## Run locally

Use Node.js 22.18 or newer and pnpm 12.21.0. On Windows PowerShell, use `pnpm.cmd` if script execution is restricted.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. A loopback development session can run without credentials.

## Preview release

Set `PREVIEW_USERNAME` and `PREVIEW_PASSWORD` in the preview environment. Use this environment only over HTTPS when deployed. A production build served with `pnpm start` requires both credentials even on loopback. Keep credentials out of the repository and share them privately. Preview responses include noindex directives, and the robots file asks crawlers to stay out. The landing-page enquiry form validates sample data in the browser and has no submission endpoint. The standalone contact preview has disabled fields.

Use a separate preview project and deployment configuration for client review. `NEXT_PUBLIC_SITE_URL` is reserved for the approved production canonical URL. To roll back a preview deployment, redeploy its last verified revision with the same preview settings and rerun the access checks.

## Content

Place trusted repository files under `content/poems` or `content/reflections` and follow the frontmatter schema in [SRS.md](SRS.md). The build validates both collections. Give each entry a stable slug. The preview library shows only entries with both `status: published` and `preview: true`. Leave drafts at the default status until approved. Empty lines divide stanzas, and indentation and line breaks within each stanza are preserved. Preview verse is rendered as text.

Under the SRS, production search, sharing, reflection detail pages, live enquiries and public SEO are part of the phase after approval and deposit.

## Verify

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install
pnpm test:e2e
```

The browser suite starts the production build with fixture credentials. It checks the access gate, indexing directives, reading layout, anchor navigation, the gallery and enquiry interactions, ten viewport widths and automated accessibility. See the [asset manifest](ASSET-MANIFEST.md) for media sources and WebP sizes.
