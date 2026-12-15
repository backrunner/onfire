# OnFire Project Status

Updated: 2026-12-16

## Dependency maintenance — 2026-12-16

- Updated Next.js to 16.5.1, OpenNext to 1.21.0, Better Auth and its plugins
  to 1.7.30, Tiptap to 3.35.2, Monaco to 0.58.0 and Vitest to 5.1.2.
  Pinned pnpm 12.29.0 in both workspaces and CI. Wrangler 4.172.1 preserves
  Node 22.17 support. Wrangler 4.173 requires Node 22.19 or later.
  Retained TypeScript 6.0.3 because SvelteKit 3.5.3 excludes TypeScript 7.0.
- Updated svedocs and its CLI together to 0.5.0. Removed stale release-age
  exclusions and redundant overrides. Scoped fixes cover Monaco's DOMPurify,
  node-minify's Terser and the site's two fflate consumers. Both full and
  production audits are clean in both workspaces. Regenerated Worker types
  and both license inventories. The earlier Next.js build advisory is resolved.
- Kept Monaco's browser-only import out of the server bundle. With the same
  upgraded dependencies, Wrangler dry-run gzip size dropped from 5397.54 to
  3982.42 KiB. This measures the local bundle, not live request latency.
- Local Node 22.17.0 checks passed for frozen installs, generated bindings,
  TypeScript, 945 tests, both Worker builds, Drizzle metadata, 37 migrations
  on fresh local D1, deployment dry-runs and startup profiling. Local Worker
  checks covered login/logout, Passkey listing, OAuth discovery, 118 WebMCP
  tools with a ticket priority round trip, desktop/mobile rich-text editing,
  HTML template editing, preview, formatting and minification. The customer
  host and /support rendered the missing-credentials state and denied ToB APIs.
- Site checks passed for Svelte, strict bilingual content, the static build,
  Chromium and WebKit search and language switching, and machine-readable
  outputs. No remote deployment, D1 mutation or live provider calls.

## Dashboard WebMCP compatibility — 2026-12-16

- Prefer the draft `window.toolManager` registration API with agent-facing
  descriptions, schemas and annotations. Keep both ModelContext registration
  variants. Register permitted tools together and signal readiness during lazy
  loading. Handle call cancellation, page restoration and late identity results.
- Verified the local Worker against an isolated, seeded D1 database. Native
  WebMCP in Chromium 149, 153 and 160 returned all 118 SuperAdmin tools on the
  first nonempty discovery. Ticket list, priority change, readback and restore
  passed. Agent preview exposed seven read tools and the write API returned
  403. Simulated page transitions restored tools and expired sessions cleared
  them. The draft ToolManager path used a test double. With WebMCP disabled,
  the Dashboard loaded without registering tools.
- Frozen install, binding checks, TypeScript, 945 tests and Worker builds passed
  locally. Next.js 16.4.3 issued a security advisory during the build. Production
  dependency audit findings remain open. No dependency upgrade, migration or
  deployment is part of this change.

## Production release — 2026-11-10

- Sign and push `007a71d` for effective intake filtering and HTML fallback,
  `8c9e165` for compact responsive form rows, and `73247f4` for the scoped
  build-dependency fixes. GitHub CI run `42680047843` passes both secret and
  quality jobs for release source `73247f4`, including all 940 tests,
  production audit and Worker build.
- Deploy the application Worker version
  `025cca46-f396-4014-bdda-e6c2510d098e` at 100% traffic. All 18 production
  bindings, including existing secrets and runtime configuration, match the
  pre-release settings. No remote migrations are pending or applied; the
  unchanged email agent and documentation site are not redeployed.
- Live verification passes eight HTTP probes for portal/health availability,
  authentication and surface isolation, and exact SHA-256 comparison of four
  affected scripts and five stylesheets. Tenant AI admission filtering remains
  configured with thresholds 0.5/0.9 and a 10-second timeout; ticket count and
  latest number both remain 15. Evidence: `.cache/onfire-release-20261110`.
- These probes confirm the published assets and public runtime behavior, not
  authenticated production UI interaction or live classifier accuracy. The
  earlier component browser checks cover the form interactions and layouts;
  release verification does not send customer mail or invoke live inference.

## Production release preparation — 2026-11-10

- Review and sign separate intake-filter and form-editor commits. Production
  variables/bindings and build-time domains match the ignored operator config;
  remote D1 has no pending migrations. The unchanged email agent is not part
  of this application-only release.
- Release audit discovers GHSA-3g3m-2fjr-6pw4 and GHSA-g3hv-75wg-m249 in
  OpenNext's build-time dependency tree. Scope overrides to OpenNext and
  node-minify's glob 14.0.2 plus glob's minimatch 11.0.1. Frozen install,
  regenerated bindings, TypeScript, 940 tests, fresh local migrations, Drizzle
  metadata, production-configured OpenNext build and deployment dry-run pass.
  Production audit is clean; dependency-license inventory has 805 entries and
  no missing metadata. No framework or application runtime dependency changes.
- Existing UI checks cover 12 en/zh, light/dark and desktop/tablet/mobile
  combinations. Release evidence: `.cache/onfire-release-20261110`.
  Remote CI and deployment outcomes are recorded separately after verification.

## Intake filtering audit and form editor — 2026-11-10

- Production inspection found configured AI decision routes but no global/tenant
  admission-filter configuration. Product email AI filters were also disabled.
  Post-creation prescreening therefore classified non-support content only after
  ticket creation; that task is not an admission gate.
- Enabled AI admission filtering for the existing tenant using its existing
  inherited spam route, suspect/spam thresholds 0.5/0.9 and a bounded 10-second
  timeout. Conditional configuration write and readback confirm the setting;
  existing tickets and model routes are unchanged. No new provider, secret,
  migration, notification or historical-ticket mutation was introduced.
- Settings now expose the saved effective filter, including tenant inheritance,
  and explicitly distinguish a configured model from enabled admission. The
  API projects only provider/inheritance, never inherited secrets. Regression
  coverage includes absent configuration, model-only setup, inheritance and
  explicit tenant disable.
- HTML-only inbound mail uses the shared text renderer, removing style/script
  bodies and preserving paragraph separation before filtering and ticket writes.
- The form editor responds to its own container width. Names, keys, help text,
  type badges and actions have separate space; full labels wrap, selection works
  by keyboard, boundary reorder buttons stay aligned, and the nonfunctional drag
  handle is removed. A density follow-up puts type badges beside field keys and
  actions on the right, reducing ordinary field rows from 106px to 66px while
  retaining wrapping for long content and the full 32px action targets.
  The assistant sits below the editor instead of squeezing
  four columns into the modal. Field palette descriptions wrap as needed.
- Frozen install, generated bindings, TypeScript, 103 files / 940 tests and
  application Worker build plus email-agent dry-run pass. Browser verification
  covers en/zh, light/dark and 390/900/1440px (12 combinations, two screens
  each), field selection/reordering/deletion/save and configured-but-disabled
  filtering. Screenshots are inspected. These use actual components and synthetic
  data, not production form writes or live model inference. Evidence is under
  `.cache/onfire-intake-form-qa`.
- Initial validation applied only the tenant configuration live. Source/UI
  release evidence is recorded separately; these checks do not establish live
  classifier replay or authenticated production UI behavior.

## Production release — 2026-10-25

- Commit and push `6a2351a` for filtered-input review/restoration, `238b9c6`
  for OpenRouter catalogs/search, `05771d3` for compatible security updates,
  and `e29f7b5` for matching bilingual handbook changes. GitHub CI run
  `40176329739` passes both secret and quality jobs for release source `e29f7b5`,
  including all 939 tests, frozen install, generated bindings, TypeScript,
  production audit and Worker build.
- Back up production D1 privately and preserve a Time Travel bookmark under
  `.cache/onfire-release-20261025`. Replaying migration 0036 on the export
  preserves all rows in all 66 original tables. Apply it remotely before the
  Worker; all 23 new columns are present, no migrations remain and the remote
  foreign-key check returns no violations.
- Deploy main Worker `0d55d2a3-21c0-4582-8344-189d7928f9a7` and email agent
  `f7c97d6e-462a-441e-9580-8c0d9ca58111` at 100% traffic. Existing secrets,
  bindings, sender/product maps, sender restrictions and five-minute cron match
  the pre-release settings. Both mail queues retain exactly one consumer.
- Publish Cloudflare Pages deployment `30889145-fbd3-4eb6-a863-e1b0698350fb`
  at `https://onfire.pwp.sh`. npm's official registry and the supported upgrade
  command confirm svedocs and svedocs-cli 0.3.0 remain latest stable; retain
  matching exact pins. Site checks pass for 34 pages / 166 search records.
- Live checks pass 10 HTTP probes, SHA-256 comparison of five affected scripts,
  40 bilingual desktop/mobile and light/dark page cases, eight interaction
  combinations, all 34 routes, Markdown twins and SEO/agent/license artifacts.
  The authenticated production UI reads real OpenRouter embedding/rerank
  catalogs and independently searches Qwen/Voyage models. Verification drafts
  are discarded without saving AI settings. The filtered-input review loads
  its current empty state successfully. Live screenshots were inspected.
- Production health is 200, cross-surface requests remain 404 and public admin
  access keeps its expected Cloudflare Access 302. Python's default HTTP client
  is blocked at the edge; Node/browser probes verify the application responses.
  No paid inference, customer restoration, live mail/notification send or remote
  Vectorize mutation is performed by release verification.

## Production release preparation — 2026-10-25

- The operator authorized committing, pushing and deploying the pending intake,
  model-selection and dependency work. npm's official registry and the supported
  upgrade command both confirm svedocs and svedocs-cli 0.3.0 are still the latest
  published stable versions; the site retains exact matching pins.
- Production main/email bindings, address/product maps, domains and secret names
  match the ignored deployment configurations. Only migration 0036 is pending.
  A private D1 export is saved under `.cache/onfire-release-20261025`; replaying
  0036 preserves all rows in all 66 original tables, with successful integrity
  and foreign-key checks.
- Node 22 frozen install, bindings, TypeScript, all 939 tests, production audit,
  production-configured OpenNext build, both production dry-runs and startup
  checks pass. Site frozen install, type/content checks, static build and license
  inventory pass. Deployment and remote CI results are recorded separately after
  the published revision is verified.

## Compatible dependency and security update — 2026-10-25

- Upgrade Next.js 16.4.0 → 16.4.3, React/React DOM 19.3.0 → 19.3.1,
  Better Auth and both plugins 1.7.7 → 1.7.12, OpenNext 1.20.10 → 1.20.13,
  Wrangler 4.149.0 → 4.152.0, aligned Tiptap 3.32.0, Radix 1.8.1,
  postal-mime 4.1.4 and compatible assistant/MCP/Zod/tooling releases.
  Site updates SvelteKit to 3.1.0, Vite to 8.3.5 and compatible icons/checker.
  TypeScript remains 6.0.3. Keep Hono 4.13.13 rather than bypass pnpm's
  release-age protection for the newly published 4.13.14.
- Refresh compatible transitive resolutions and existing scoped security
  overrides; pin only Miniflare's Undici to patched 7.30.1. Full and production
  audits now report zero known vulnerabilities in both workspaces, down from
  19 application findings. No advisory is suppressed. OpenNext contains the
  `preview-props.json` fix upstream, so remove the obsolete local pnpm patch.
- All application CI quality commands pass with Node 22.23.4 and pnpm 12.3.4:
  frozen install, generated bindings, TypeScript, 103 files / 939 tests,
  production audit and Worker build. Gitleaks 8.30.1 scans all 170 commits with
  no findings; a snapshot of all current non-ignored source files also passes.
  Drizzle metadata, all 37 migrations on fresh isolated local D1,
  both Worker dry-runs and startup profiling pass. A transient first local-D1
  transport failure resolves on retry; the final complete check sequence passes.
- Actual local workerd HTTP passes 12 checks for login, session isolation,
  authenticated Dashboard/SSR, Passkey listing, OAuth grants/discovery and logout
  using isolated synthetic credentials. Model search, rich-text editing and the
  static site pass 50 Chromium/WebKit cases across languages, themes and screen
  sizes. Browser screenshots were inspected. No live AI/mail/Vectorize calls.
- Site frozen install, Svelte checks, strict bilingual content validation and
  static build pass. Regenerated license inventories cover 812 application and
  264 site entries on darwin-arm64, with no unknown license metadata.
  Evidence is under `.cache/onfire-deps-20261025` and `.cache/onfire-models-qa`.
  These are local checks of the pending worktree, not a remote GitHub Actions
  run. No commit, push, remote migration or deployment was performed.

## OpenRouter embedding/rerank discovery and model search — 2026-10-25

- Discovery combines the text catalog, `/embeddings/models`, and
  `/models?output_modalities=rerank`; OpenRouter is now a rerank route provider
  with its `/rerank` protocol, shared validation, scoped routing and usage.
  Redirects and empty rerank responses fail; search units are not counted as tokens.
- Embedding dimension discovery handles arrays and comma-formatted sizes, plus
  documented Qwen3, Voyage and Google families when descriptions are truncated.
  Public live discovery returns 467 text, 35 embedding and 10 rerank models;
  19 embeddings have catalog/documented 1024-dimension compatibility. Other embeddings
  remain visible but disabled with a localized compatibility explanation.
- Shared model pickers search IDs and display names independently of the saved
  model, with arrow/Enter/Escape selection, focus return, refresh, custom IDs,
  wrapped long labels and bounded scrolling. English/Chinese and light/dark
  desktop/mobile flows pass 23 Chromium/WebKit fixture cases; screenshots were
  inspected under `.cache/onfire-models-qa`.
- Frozen install, generated bindings, TypeScript, 103 files / 939 tests, the
  application Worker build and email-agent dry-run pass,
  including persisted OpenRouter rerank route execution with mocked inference.
  Public catalog requests use no production credential or paid inference.
  The dependency audit reports 19 existing production advisories, including
  Next.js 16.4.0; security upgrades are separate from this change. No dependency,
  schema, remote setting, commit or deployment change is included.

## Compact filtered-input rows and image review — 2026-10-16

- List rows use two text lines, inline state, customer/product hierarchy without
  repeated labels, short received times and a concise reason. Full timestamps,
  input kind and provider evidence remain in review. Restored rows have one
  labeled `Ticket #123` button; their subject still opens the audit dialog.
- Review combines identity into its header, bounds content without forcing a
  tall empty reader and collapses model/score evidence by default. Sanitized image
  references are projected separately from body HTML into 64px thumbnails and a
  lightbox with keyboard navigation, focus return, Escape and load-failure state.
  Remote images remain placeholders until explicitly opened and send no referrer.
  Stored originals, release transactions and credential routing are unchanged.
- No additional migration or dependency is required. Frozen install, generated
  bindings check, TypeScript, 103 files / 928 tests, Worker build and email-agent
  dry-run pass. Local Chromium fixtures pass 32 cases at 1440x900 and 390x844 in
  English/Chinese and light/dark: restoration, loading/empty/error/preview states,
  original-language preservation, 64px thumbnails, lightbox navigation and failure,
  Escape/focus return, ticket links and explicit remote loading without referrers.
  Screenshots were inspected in `.cache/onfire-filtered-inputs-qa`.
  No commit, deployment, remote migration or live provider call was made.

## Filter review layout and shared AI credentials — 2026-10-16

- Filtered-input rows separate subject/preview, customer/product, source/time,
  and a concise filter explanation; narrow screens use stacked rows. Numeric
  probabilities move out of the list into labeled values in review.
- Review uses a bounded content reader alongside the decision/restoration area.
  Formatted content, plain text and submitted fields switch in place. Long
  provider explanations expand on demand, and restore errors stay with the
  persistent actions. Original content and the existing restoration checks remain.
- Selecting AI filtering embeds the existing spam-task credential/model editor.
  It uses saved AI credentials, including Jev, with the same scope inheritance,
  model compatibility, fallback ordering and API authorization. Saving a route
  refreshes readiness without resetting the unsaved filter selection. Preview
  disables writes. Thresholds and timeout are in advanced settings.
- No schema, provider protocol, production credential or remote configuration
  change is required for this revision. Verification uses synthetic local UI/API
  fixtures and the existing provider integration tests, not live Jev inference.
- Frozen install, binding generation check, TypeScript, 102 files / 925 tests,
  application Worker build and email-agent dry-run pass. Chromium passes 42
  cases across English/Chinese, light/dark, 1440x900 and 390x844: review and
  restoration, content/field switching, bounded long content, visible errors,
  language switching, saved Jev credential selection, model compatibility,
  tenant inheritance/override, preview and credential loading/empty/error states.
  Screenshots and harnesses are under `.cache/onfire-filtered-inputs-qa`.
  No commit, remote migration, deployment or live provider request was made.


## Filtered input review and restoration — 2026-10-15

- System and tenant spam settings now include a paginated last-30-days table
  combining existing email quarantine with newly retained web/API rejections
  and verification outages. Rows show product/customer, source, content preview,
  reason, time and review state. Detail views show full plain/rich content and
  submitted fields; sanitized remote images become explicit links during review.
- Built-in filter reasons and provider labels follow the selected UI language;
  customer originals and custom provider explanations remain unchanged. Visual
  fixtures now use separate English and Chinese samples instead of concatenated
  translations. Switching languages verifies both localized explanations and
  preservation of original content.
- `spam.config` and live product/tenant scope guard list/detail/restoration;
  preview cannot mutate. Account keys and WebMCP expose separate list, detail
  and restore operations; remote OAuth grants are unchanged.
- Restoration requires a note, preserves original web type/form/metadata, and
  validates live customer ownership, type/form availability, routing and required
  translation. New mail requires a product ticket type; replies return to their
  original open ticket. Normal assignment, numeric ticket references, SLA and
  notification behavior are retained. Audit records link actor/time/reason/result.
- Web restoration commits its audit with the ticket/reply and uses deterministic
  output IDs to prevent duplicate effects. Customer and email replies use the
  shared guarded transition to reject a ticket closed during translation. Failed
  restores remain reviewable. A previously matched email cannot silently become
  a new ticket when its original sender/thread is no longer valid.
- Additive migration `0036_filtered_inputs.sql` is generated and applied locally.
  Apply it before releasing the Worker. Earlier discarded web/API submissions
  cannot be backfilled; the 30-day table window does not delete stored records.
- Frozen install, generated bindings, TypeScript, all 102 files / 925 tests,
  application Worker build and email-agent dry-run pass. Drizzle metadata and all
  37 migrations against a fresh local D1 pass; production dependency audit reports
  no known vulnerabilities. Main Worker dry-run and local startup profiling pass.
- Chromium checks cover 24 cases: en/zh, light/dark, 1440x900 and 390x844, new web
  intake/mail/reply restoration, notes/type validation, result links/status
  filtering, loading/empty/error states, no available types, preview and language
  switching with foreign-language originals. Inspected
  screenshots show no page overflow and persistent dialog actions. UI API data
  and classifier decisions are synthetic fixtures, not production accuracy evidence.
- Actual workerd HTTP passes 13 checks using isolated migrated D1 and temporary
  scoped keys: merged list/detail, denied restore grant, concurrent new-ticket and
  reply restoration, email release/retry, pending/restored queries and bad source.
  D1 confirms exactly 3 tickets (including the original), 1 reply, 3 audit events,
  no orphan references, and no outbound mail/notification logs. This found and
  corrected a D1-specific `db.run(sql)` batch incompatibility missed by the SQLite
  test adapter; final writes use prepared `insert().select()` builders.
- Evidence and local harnesses: `.cache/onfire-filtered-inputs-qa`. No commit,
  remote migration, production deployment, paid AI call or external notification
  was performed. Temporary local servers and generated startup profile are removed.

## Production release — 2026-10-14

- All pending changes are committed and pushed to `main`: `16a63ef` adds
  genuine-support admission and scoped decision providers; `598b7be` refreshes
  the bilingual handbook, upgrades svedocs to 0.3.0, and refines the full site UI.
- A private production D1 export and Time Travel bookmark are preserved under
  `.cache/onfire-release-20261014`. Replaying `0034_decision_spam.sql` and
  `0035_genuine_support_label.sql` on the export preserves every original column
  and row in all 65 tables; integrity and foreign-key checks pass. Both migrations
  are now applied remotely, all four new columns/defaults are verified, and no
  migrations or foreign-key violations remain.
- Production-configured source `598b7be` is deployed at 100% as main Worker
  `a6307f6a-585f-400c-b24e-f32fba32306a` and email agent
  `1516865f-daa2-4db8-9546-a9d3521e2d13`. Domains remain `onfire.alkinum.com`
  and `support.alkinum.io`; current bindings, secret names, mail address/product
  mapping, and five-minute cron match the pre-release configuration.
- Cloudflare Pages deployment `22eba54c` publishes the verified static site at
  `https://onfire.pwp.sh`. Live browser checks cover en/zh, light/dark and
  1440/390px (40 page cases, eight interaction combinations). All 34 live routes,
  Markdown twins, canonical/language alternates, search, mobile navigation,
  llms/sitemap/robots/license artifacts pass; screenshots show the new design.
- Fresh frozen installs, generated bindings, TypeScript, 102 files / 914 tests,
  Drizzle metadata, all 36 fresh-local migrations, production OpenNext build,
  both deployment dry-runs, staged/history secret scans and startup profiling
  pass. Actual local workerd HTTP verifies six portal/health/boundary cases.
  Startup active CPU is 19.6ms locally; the generated CPU profile was removed.
  GitHub CI run `38526793259` passes the full secret and quality jobs for
  `598b7be`, including audit and Worker build.
- Ten live HTTP probes verify public/direct/proxied pages and health, denied
  cross-surface APIs, unauthenticated 401 and the expected admin Access 302.
  Eight affected production JavaScript assets match the build by SHA-256.
  Application dependency audit has zero findings. The static site's existing
  upstream build dependencies still have unpatched braces (high) and
  sprintf-js (moderate) findings, recorded in its README; those build packages
  do not execute in the deployed static site.
- Evidence is in `.cache/onfire-release-20261014`. This release verification
  performs no customer/staff mail send, paid AI inference or authenticated
  production ticket mutation; it does not establish live classifier accuracy
  or mailbox delivery. Disabled integrations keep their configured state.

## Documentation visual refinement — 2026-10-14

- `apps/site` now uses an opaque edge-to-edge header and a shared 1280px
  container. Continuous article surfaces replace the outer reading card;
  larger body/navigation text, wider content, aligned full-width tables and
  quieter code blocks improve desktop and mobile reading. Zinc neutrals and
  restrained orange accents preserve the existing brand in both themes.
- The bilingual homepage replaces decorative logo art, repeated slogans,
  feature cards, and provider strips with concrete product copy, quickstart /
  deployment / integration links, the existing interactive sample workspace,
  a plain guide directory and a compact repository command. Page titles and
  Markdown twins describe the actual product. Sample references use #numbers;
  routing metadata and footer legal links no longer use dot-delimited chains.
- Localized top navigation normalizes trailing slashes before active-state
  matching. Search exposes loading, empty and failed-index states with reload
  recovery; keyboard selection scrolls into view and declares the active option
  to assistive technology. Existing locale anchors, code copy, sidebar reveal,
  navigation history, search scope and no-JS content remain connected.
- Frozen site install, Svelte/TypeScript checks, strict content validation
  (34 pages / 164 records, zero errors/warnings), and static build pass. Root
  generated bindings, TypeScript, all 102 test files / 914 tests, application
  Worker build and email-agent dry-run also pass. No dependency or schema change.
- Chromium covers 136 page cases, eight interaction combinations and 231
  internal links across en/zh, light/dark and 1440/390px. Extended checks cover
  320–1920px alignment/reflow, three preview modes, copy denial, keyboard/focus,
  empty/loading/error search and recovery, locale navigation, reduced motion,
  no-JS/canonical/alternates, 404, and mobile WebKit. Final table/layout checks
  cover all 32 documents in Chromium and WebKit at 320/390/1024/1440px (256
  cases). Rendered screenshots were inspected. Evidence is in
  `.cache/onfire-site-design`; search failures are local network fault injection.
- Existing application/documentation work is preserved. No commit, push,
  production deployment, database operation, or external notification occurred.

## Documentation source refresh and svedocs 0.3.0 — 2026-10-14

- The independent `apps/site` workspace upgrades framework and CLI together
  from 0.2.3 to the current published 0.3.0, verified against npm and the upstream
  release. SvelteKit 3 now needs no `$app/environment` alias. Remove the obsolete
  Sharp override; keep KaTeX 0.19.0 across math plugins and patched Satori
  fflate 0.7.5. The site lockfile remains separate from the application.
- English/Chinese handbooks now have 16 pages each, plus two landing pages.
  They cover current tickets, scopes/security, AI/knowledge, genuine-support
  filtering and HTTP specs, forms/languages, notifications/email, customer
  identity/proxy, account API keys, MCP/WebMCP, deployment and recovery.
  `apps/site/DOCUMENTATION_AUDIT.md` maps chapters to checked source contracts.
- Correct stale scope/failure statements in requirements and the nonexistent
  generic inbound webhook alias in AGENTS. Document actual API paths, stored
  document extraction limits, separate credential authority, uncertain mail
  recovery and pending decision-filter migrations without claiming deployment.
- Expanded navigation now reveals the active chapter inside the desktop sidebar
  or opened mobile menu, including footer navigation and browser history.
- Frozen install, Svelte/TypeScript checks and strict bilingual content checks
  pass with zero errors/warnings; static build passes. Content check reports
  34 pages / 164 search records. Site-specific license inventory records 264
  packages on darwin-arm64 with no unknown license metadata.
- Local Chromium verifies 136 page cases, eight interaction cases and 231
  internal links across en/zh, light/dark and 1440/390px. Search, copy, TOC,
  paired spec anchors/query, language/theme changes, next/previous/history,
  mobile menu and active selection, no exceptions/overflow, Markdown twins,
  llms/sitemap/robots/license output, 404 and no-JS reading pass. Evidence is
  in `.cache/onfire-docs-refresh`. A final-build pass checks all 34 routes,
  canonical origins/paths and both language alternates after copy polishing.
- Production dependency audit still reports two unpatched upstream build
  dependencies: braces (high), sprintf-js (moderate). The static site does not
  execute those dependencies in a deployed server. No commit, push or Pages
  deployment was performed for this refresh.

## Genuine support admission and decision filtering — 2026-10-14

- The independent `spam` task now judges both spam/promotion and genuine support
  intent. Jev batches two Noul judgments; Decision HTTP requires both finite
  probabilities; contextual Hugging Face classifiers require distinct explicit
  spam and genuine-support labels. Generic SMS spam/ham models are no longer
  suggested because ham does not establish a genuine ticket.
- Non-ticket score is max(spam probability, one minus support probability).
  Neither high administrator thresholds nor a low spam probability can admit
  a message judged non-support. Spam and suspect results both block admission.
  Provider failures/disabled or exhausted AI routes fail closed while the spam
  filter is enabled. Disabled spam configuration still skips the gate.
- The configured gate applies before customer ticket/reply insertion through
  web/API and email. Email rejection and verification outages enter quarantine
  for manual release; web/API reject with localized HTTP 400 or retryable 503.
  Rejected replies do not reopen tickets, append history or emit notifications.
  Staff replies/internal notes remain outside the customer intake gate.
- Reply judgments include the product-owned ticket subject and latest public
  reply, excluding internal notes. Prompt policy preserves genuine complaints,
  questions, feedback and contextual confirmation/thanks while excluding
  promotion, sales/partnership outreach, meaningless and unrelated text.
- Scoped encrypted credentials, ordered fallback, cooldown and request/model
  usage are retained. Migration `0034_decision_spam.sql` adds spam mapping and
  thresholds; `0035_genuine_support_label.sql` adds explicit support mapping.
  No new binding or dependency is required.
- Credential prediction settings and custom/AI spam settings link directly to
  localized OnFire specifications at `onfire.pwp.sh/docs/.../guides/spam-filter`.
  `apps/site` contains bilingual policy, Decision HTTP and custom verdict API
  specifications, examples, field tables, limits and failure behavior. Index
  and AI guides link to the page. The new documentation has not been published.
- Generated bindings, TypeScript, all 102 files / 914 tests, application and
  email-agent builds/dry-runs, Drizzle metadata, all 36 migrations on a fresh
  local D1, startup profiling and production audit pass. Site Svelte check,
  static build and strict content checks pass (18 pages, no errors/warnings).
- Local browser QA covers the actual spam, routing and credential components
  at 1440/390px in en/zh and light/dark, plus loading/empty/error/missing-route
  states (32 cases). Eight local documentation cases cover localized links, anchors,
  Markdown twins and narrow layouts (40 browser cases total). Evidence: `.cache/onfire-decision-spam-qa`.
  Provider responses and UI API data are fixtures, not accuracy or production
  evidence. No live inference, customer email, commit or deployment was performed.

## Ticket sorting and optional closure notification — 2026-10-13

- The ticket list header offers priority first (the existing default), most/
  least recently updated, and newest/oldest created. Sorting is applied in the
  scoped database query before pagination with numeric ticket-number tie
  breakers. The URL retains the selection across reloads; a sort change resets
  pagination and bulk selection while preserving filters and the open ticket.
  Creation-based ordering displays creation timestamps in the rows.
- Single and bulk closure dialogs default to notifying the customer each time
  they open. Switching notification off labels the confirmation as silent
  closure. REST/account-key discovery, WebMCP and OAuth MCP expose the same
  `notifyCustomer` boolean, defaulting to true for existing callers.
- Silent closure skips only the customer email. Staff notification policies and
  history still run, and the choice is stored in the closure snapshot. Manual
  closures share the existing guarded transaction helper so a stale concurrent
  request cannot append history or dispatch another notification. Automatic
  closure retains its existing notification behavior.
- Closed-ticket composers no longer repeat the internal-note label in the
  footer; the editor placeholder, amber treatment and Add Note action remain.
  No migration, binding or dependency change is required.
- Frozen install, generated binding check, TypeScript, all 100 test files /
  862 tests, OpenNext Worker build and email-agent dry-run pass. New migrated
  SQLite tests cover sorting across pages, deterministic ties, scope, invalid
  input, default/silent closure, bulk partial failures, MCP parity, retained
  staff dispatch and rejected stale closure snapshots.
- Local Playwright covers 14 cases: the actual workspace components at
  1440x900 and 390x844 in en/zh and light/dark, plus bilingual empty/error/loading
  states. Sort URL/reload/reset, single/bulk notification payloads, restored
  defaults and the closed composer pass; screenshots show no page overflow or
  clipped menus. Browser API data and delivery transports are fixtures.
  Evidence: `.cache/onfire-ticket-controls-qa`. No real customer email or
  production ticket mutation was used for validation.
- Release review also passes Drizzle metadata checks, all migrations against
  a fresh local D1, production dependency audit, production-configured OpenNext
  build, main/email-agent deployment dry-runs and local Worker startup profiling.
  The production database has no pending migrations; runtime variable values
  match the deployed version. Release evidence: `.cache/onfire-release-20261013`.

## Metadata information hierarchy — 2026-10-12

- Ticket lists/details, search results, activity history and management summaries
  use aligned label/value groups and responsive spacing instead of middot text
  chains. The shared `MetadataList`/`MetadataItem` renders semantic definition
  lists; numeric references stay prominent and timestamps remain secondary.
- Activity entries separate the action, actor, details and timestamp without
  truncating the entire audit record. Long reply sender names wrap independently
  of the timestamp. Language, default-language, level and version are small
  semantic badges; search filters keep an explicit field label while changing
  the selection. AI summaries, login branding and team headings use hierarchy.
- The durable design rule lives in `.agents/DESIGN.md` and `AGENTS.md`.
  `.agents/DEVELOPMENT.md` now includes the implementation rules, and
  `.agents/GUARD.md` defines the review acceptance checks. The OnFire development
  skill and its design reference link this guard for future UI work.
  This presentation change requires no database migration or binding change.
- Frozen install, generated binding check, TypeScript, all 99 files / 847 tests,
  main Worker build and email-agent dry-run pass. Local browser checks use actual
  React components with synthetic read-only API data: search, history, customer
  list and detail pass 32 combinations of en/zh, light/dark and 1440/390px.
  Long identity/product/team values wrap without page overflow; eight mobile
  empty/error cases preserve retry controls and layout. Fixtures, screenshots
  and results live in `.cache/onfire-design-qa`.


## Numeric ticket numbers — 2026-10-12

- User-facing tickets now use immutable positive numeric numbers (`#123`) in
  ToB/ToC lists and details, Dashboard, search suggestions, submission success,
  bulk failure feedback, notifications, AI ticket context and email templates.
  Search and MCP lists accept both `123` and `#123` within the existing scope.
  Internal UUIDs, routes and relationship keys remain compatible.
- Migration `0033_ticket_numbers.sql` backfills existing tickets by creation
  time and UUID, then allocates numbers atomically on every D1 ticket insert.
  A persistent high-water mark prevents reuse after deletion; allocation and
  ticket insertion roll back together. Insert/update guards prevent authored
  numbers and renumbering. Drizzle metadata includes the new column, index and
  sequence table; preserve the migration's allocation triggers in future ticket
  table rebuilds. Creation rereads the row after the trigger and returns
  `ticketNumber` alongside `ticketId`; ticket reads include `number`.
- Email `{{ticket_id}}` now renders the number. Inbound subjects support numeric
  and legacy UUID markers while enforcing product/current customer email checks.
  RFC thread headers retain precedence. Four customer mail template types are
  verified through the local durable outbox. No external message was sent.
- Real local HTTP creation exposed an existing undefined optional-metadata
  validation error. Omitted metadata now validates normally, with a regression
  test verifying the positive allocated response number.
- Frozen install, generated bindings, TypeScript, 99 files / 847 tests, main
  Worker build, email-agent dry-run, Drizzle metadata, all 34 migrations in a
  fresh isolated local D1, main deploy dry-run, startup profiling (~31.5 ms
  active local CPU), and production dependency audit (zero advisories) pass.
  The generated startup profile was removed. Tests cover historical backfill,
  links, concurrency, deletion/non-reuse, immutability, transaction rollback,
  numeric/legacy mail and scoped search.
- Real local workerd HTTP requests verify allocated creation responses and
  concurrent distinct numbers. Chromium covers ToB and ToC in eight combinations
  of en/zh, light/dark and 1440/390px: numeric references, real scoped suggestions,
  hydrated editors, no visible UUID, no page exceptions and no horizontal
  overflow. Harness/results/screenshots are in `.cache/onfire-ticket-number-qa`.
  Customer multilingual read fixtures use synthetic local data only.
- Release review corrected stale-read customer identity updates and added two
  deterministic regressions. All 99 files / 847 tests, TypeScript, production
  build, both production dry-runs and production audit pass. A private remote
  D1 export and Time Travel bookmark were saved. Applying pending 0032 and 0033
  to the export preserves every original column in tickets, replies, customers
  and notification policies; four existing tickets receive unique numbers 1–4.
  Remote migrations 0032 and 0033 now pass: four positive unique numbers,
  high-water mark 4, three allocation/guard triggers, no orphan replies and
  no foreign-key violations. Remote D1 rejects multiline trigger parsing;
  single-line trigger definitions and a conditional RAISE avoid that parser
  path while preserving the allocation semantics. Exhausted/missing counters
  reject and roll back inserts. Deployment verification is saved privately in
  `.cache/onfire-release-20261012`; no live mail is sent by this release check.


## Iconwiz support identity and Maileroo delivery — 2026-10-12

- Stable product-scoped external IDs own customer history across verified email
  changes. An email-only inbound customer can acquire an external ID once;
  conflicts fail closed. Email-only and external-ID-only updates preserve fields
  changed by concurrent requests; deterministic stale-read regressions cover
  identity, email and level preservation. Linked ticket access and notification/reply recipients
  use the current customer record rather than stale ticket contact fields.
- Maileroo v2 rejects the reserved custom Message-ID header and rewrites the
  SMTP identifier. Its provider filters that header, retains OnFire's thread
  ancestor in bounded References, and requires a valid 24-hex acceptance ID.
  This preserves reply correlation for first portal notifications even when
  a mail client changes the subject or removes the ticket marker.
- Maileroo webhook subjects and mailbox display names decode RFC 2047 words
  with postal-mime. One-shot validation, product/customer ownership checks and
  mail authentication settings remain enforced.
- Authorized production Worker: `a15bbe52-a9b0-4d8b-af9a-478c153dbcd8`, built
  with the existing ignored production configuration. No remote migration or
  historical mailbox import. Iconwiz Maileroo inbound/outbound are enabled;
  support routing uses the ToC callback and stops catch-all forwarding.
- Real owned Outlook mailbox checks confirmed delivered test/confirmation
  mail, inbound ticket creation, staff reply delivery and a changed-subject
  email reply in the same ticket. Real macOS Desktop handoff claims that same
  email customer with `iconwiz:<account ID>`; its technical v1 form reaches the
  admin ticket with platform/version/reproduction fields and delivered mail.
- A portal-first ticket passed the final
  live References regression: Maileroo Delivered at 02:22:39, actual Outlook
  Inbox receipt, and a changed-subject reply without the ticket marker or quoted
  body in the same admin/customer ticket at 02:29:29.
- Generated types, TypeScript, Worker build and all 98 files / 840 tests pass,
  including a Maileroo payload → persisted outbound identifier → changed-subject
  inbound reply regression. Account email-change/conflict checks use isolated
  fixtures; the production account email was not changed.

## Dashboard alignment and page loading — 2026-10-11

- Recent-ticket title, subject column, header action and timestamps share the
  same left/right content edges; the date column has sufficient width.
- Authenticated SSR seeds current identity in a private, scope-keyed SWR cache.
  Dashboard, ticket workspace and customer directory render initial scoped
  data on the server through shared API services. Business data retains SWR
  revalidation; metadata is preloaded and deduplicated for one minute.
- Ticket summaries exclude large detail fields without changing the default
  REST list contract. D1 placeholder expressions have unique aliases so batch
  mapping preserves timestamps and SLA data. Detail, closed dialogs, logout
  authentication and WebMCP runtime load only when needed or supported.
- Navigation prefetch follows pointer/keyboard intent. SSR passes the selected
  language dictionary; another language loads on selection. Shared language
  constants make cookies usable in Server Components, and timestamps hydrate
  consistently across time zones before displaying browser-local time.
- Added a pinned pnpm patch for OpenNext 1.20.10 to inline Next 16.4's new
  `preview-props.json`, fixing a runtime 500 missed by build/dry-run checks.
  See `docs/PERFORMANCE.md` for verification and measurement boundaries.
- Clean scoped candidate: 98 files / 832 tests and TypeScript pass; the working
  tree production build passes. Production-browser checks pass for admin and customer portal,
  including preview isolation, WebMCP and logout. Initial admin JS is 244–265 KB,
  down 63–65% from the same dependency baseline; 25-row ticket payload is 5.8 KB
  versus 117 KB. Fresh local migrations, dry-run/startup and production audit
  (zero advisories) pass. No production deployment or data mutation.

## Dependency refresh with TypeScript 6 — 2026-10-11

- Updated all direct application and independent site dependencies to the latest
  stable releases available today, preserving TypeScript 6.0.3 and its 6.x range
  in both projects. `pnpm outdated` lists only the intentionally retained
  TypeScript version. Next.js is 16.4.0, OpenNext 1.20.10, Better Auth and plugins
  1.7.7, React 19.3.0, Tiptap 3.31.4, Wrangler 4.149.0 and Vitest 5.0.3.
  Development uses Node 22.17+, 24, or 26+; pnpm remains 12.3.4.
- Migrated the site to svedocs 0.2.3 / SvelteKit 3.0.1: configuration moves into
  Vite, local imports use `#lib`, and language/error state uses `$app/state`.
  A documented `$app/environment` → `$app/env` compatibility alias supports the
  current svedocs release. Language switching preserves translated anchors and
  queries after client navigation. Refreshed security overrides and removed
  obsolete release-age exclusions and Tiptap/nanoid pins.
- Main production audit: zero advisories. Full main audit: one development
  `braces` high advisory. Site audit: `braces` high and `sprintf-js` moderate in
  Node build dependencies, with no published patched releases. Updated KaTeX to
  0.18.2 and verified inline/display math rendering. This supersedes the earlier
  37-advisory dependency blocker. No audit findings were suppressed.
- Frozen installs, generated bindings, TypeScript, 98 files / 827 tests, both
  Worker builds, dry-run/startup profiling, Drizzle metadata and all 33 fresh
  local D1 migrations pass. Site type/content checks and static build pass.
  Browser fixtures pass 34 notification cases, 23 site cases, and 4 rich-text
  cases (61 total), covering desktop/mobile, en/zh, light/dark, Chromium/WebKit,
  language anchors/queries/navigation, search, 404, rich text and inline images.
- Regenerated the complete installed dependency-license inventory: 813 package
  entries on darwin-arm64, with no missing license metadata. Reviewed and tested
  the dependency commit independently of unrelated customer/email work in the
  shared worktree. Startup profiles were removed. No deployment, remote D1
  migration, live email, notification or paid AI request was performed.

## Tenant, current-team, and product notification inheritance — 2026-10-11

- Notification rules and mandatory-channel requirements now have tenant, team,
  or product owners. Delivery resolves tenant defaults → the ticket’s current
  team → product overrides. Unrelated associated teams never merge. Each scope
  can add, replace, disable, or reset an inherited policy. Disabled overrides
  mask ancestors; deleting an override restores inheritance.
- Added tenant notification tabs, team notification pages and a product team
  context selector. Rows identify inherited/local/overridden policies. TeamAdmin
  has an own-team notification entry and cannot configure tenant/product rules;
  ProductAdmin can configure assigned products and product-owned teams.
  Preview controls and API writes remain read-only.
- Personal endpoints and event-product email transport stay unchanged. Live
  audiences enforce tenant/product membership. Team-wide policies target only
  their team. Compliance and delivery share requirement targeting and inheritance.
  Atomic inserts/deletes and unique indexes reject duplicate overrides and
  concurrent parent deletion. Parent policies and owning teams/tenants cannot
  be deleted while dependent policies remain. Disabled copies may retain a
  known inherited or inactive target so lower scopes can mask a policy; enabling
  or changing a target revalidates its live audience.
  Product editor copies of team-wide policies retain the original team audience
  unless the user explicitly selects all product agents.
- Added separate tenant/team account-key and WebMCP operations. Existing product
  grants remain product-only; tenant/team keys require account resource mode.
  Migration `0032_notification_policy_inheritance.sql` preserves existing product
  policy IDs, settings and timestamps, with new nullable owner/lineage fields.
- Frozen install, generated bindings, TypeScript, all 98 files / 827 tests,
  OpenNext build and both Worker dry-runs pass. Drizzle metadata validates and
  all 33 migrations apply to a fresh local D1 directory. Non-empty legacy-policy
  migration, actual delivery through mocked providers, missing-channel logs,
  scope isolation and concurrent deletion are covered by integration tests.
- Chromium checks cover all three scopes at 1440x900 and 390x844, en/zh and
  light/dark, plus override/disable/reset, current-team switching, compliance,
  empty/error states and preview. Team-wide toggle/edit copies retain their
  team targets. WebKit mobile checks also pass: 34 browser
  cases total, using actual components with API fixtures. Screenshots and harness
  are in `.cache/onfire-notification-qa`. Startup profiling passes locally and
  its generated profile was removed. No live notification or remote mutation
  was performed; this change is not deployed and remote D1 still needs 0032.
- Production dependency audit is blocked by 37 pre-existing vulnerabilities
  (2 critical, 13 high, 16 moderate, 6 low). Package manifest and lockfile are
  unchanged by this task. This is not a clean CI security-audit result.

## Management selection-list overflow — 2026-10-11

- Reproduced the team editor's associated-product list overflowing its 176px
  container: six products expanded the viewport to 228px and covered the footer.
  The shared ScrollArea now uses a bounded flex column with a shrinkable viewport
  and clips overflow, fixing the same max-height usage in user-product and
  agent-team selectors. Short lists still fit their content; fixed-height lists
  retain their dimensions.
- Frozen install, generated bindings, TypeScript, all 97 files / 808 tests,
  OpenNext build and email-agent dry-run pass. Playwright checks in Chromium and
  WebKit cover the actual team editor at 1440x900 and 390x844, English/Chinese,
  light/dark, 30-product scrolling, last-item selection and save payloads, with
  no footer overlap, horizontal overflow or page exceptions. API reads/writes
  use local fixtures; no production mutation, migration or deployment.
  Screenshots and the reproducible local harness are in `.cache/onfire-scroll-qa`.

## Emberday support and Cloudflare email configuration — 2026-09-23

- Added the independent Emberday product, four published website support forms
  (problem, feature, question, privacy), and Emberday Support product team. The
  signed-in administrator is the team's active support agent. All four public
  types and the system Unclassified email fallback route to this team.
- Product default language remains English; the custom Emberday website provides
  English/Chinese intake and submits required `preferred_language` (`en`/`zh`).
  Optional metadata limits are app_version 40, os_version 80 and device_model 120.
  Email intake does not require website form metadata and retains Unclassified.
- Disabled all six AI routes at product scope without inheritance. Email AI
  filtering is disabled; the existing global external spam filter is disabled.
  Added email alerts for new tickets, customer replies and escalation to product
  agents using their existing personal email endpoint. No messages were sent.
- Created an independent expiring website product key (expires 2027-09-22), stored
  only in the Emberday website's ignored `.dev.vars` with mode 0600. No account or
  other-product key is embedded in the website.
- Enabled Cloudflare Email Sending and subdomain Email Routing for
  `emberday.alkinum.com`. The exact `support@emberday.alkinum.com` recipient rule
  targets `onfire-email-agent`. OnFire inbound/outbound provider, sender and
  Reply-To use that address. Authoritative MX/SPF/DKIM/DMARC and routing settings
  were verified; apex `alkinum.com` still uses `mail.alkinum.com`.
- Extended both ignored production email address lists, the main product map,
  and the email agent sender allowlist while retaining WiFiBuddy. Persisted
  matching build-time production domains and disabled debug/port routing in
  `.env.production.local`. Main Worker `b6aaa754-dec4-4a7f-ae82-d77952a98c09` and
  agent `5d08d909-6819-4533-b38f-41b348e0ca4e` are deployed. Source HEAD is
  `80b656c` (application code identical to `a0157f0`). No application source or
  database migration changed. Existing secrets and queue consumers are retained.
- Frozen install, generated types, TypeScript, 97 files / 808 tests, production
  OpenNext build and both Worker dry-runs pass. Remote migration listing has no
  pending migration. Post-deploy APIs confirm exact address/product mapping,
  allowlists, MailAgentGateway binding and one correct consumer per mail queue.
  Portal/direct/proxied health, denied cross-surface routes and authenticated
  product settings were checked separately. Real inbound/outbound mailbox
  delivery and customer ticket creation were intentionally not exercised, since
  those actions can send external notifications. DNS/configuration readiness
  does not establish inbox delivery or real reply threading.

## AI routing and usage production release — 2026-09-21

- Submitted and pushed three functional commits to `main`: `b766da9` for
  scoped account API keys and expiry controls, `d2f691c` for Workers-compatible
  model catalog refresh, and `a0157f0` for compact AI routes and usage grouped
  by credential/provider/model. The previous unpushed Jev commits are now on
  the remote branch too.
- Backed up production D1 privately before applying `0031_ai_usage_models.sql`.
  Time Travel bookmark:
  `00004fff-00000000-000050ed-e33c776bae30e0d0a49ae7f760e88b88`.
  The exported database had no AI usage rows; replaying the migration preserves
  its totals. Production has both new columns, no pending migrations, no
  temporary backfill tables and no foreign-key violations.
- Built source `a0157f0` with the ignored production configuration, matching
  real domains and production Turnstile site key, with debug/port routing
  disabled. Deployed Worker `01cf0d15-6da1-43a5-ac87-465d2c69bb9c` at 100%
  traffic on `onfire.alkinum.com` and `support.alkinum.io`; startup took 45 ms.
  Previous Worker: `246484d1-fb74-45da-b2f8-f1aeb58687e9`. Existing application
  secrets, cron, queues and mail bindings are preserved. The unchanged email
  agent passed its production-configured dry-run and was not redeployed.
- Release checks pass: frozen install, generated bindings, TypeScript,
  97 Vitest files / 808 tests, seven Python client tests, Drizzle metadata,
  fresh local migrations, production build/dry-run/startup profile, production
  dependency audit and redacted Gitleaks scan of all 156 Git commits.
- Post-deployment portal and direct/proxied health return 200; cross-surface
  ToB and proxied admin return 404; unauthenticated customer tickets return
  401. Admin retains the expected Cloudflare Access 302. All five feature
  JavaScript chunks match the verified build by SHA-256, including the actual
  routing and usage components. Local bilingual desktop/mobile visual and
  interaction checks are recorded below. This release did not exercise
  authenticated production mutations or billable model inference.

## Compact AI routes and model-level token usage — 2026-09-21

- Each credential/model assignment occupies one 49px row with ordering,
  enable/disable and delete controls. Shared column labels replace repeated
  labels and nested cards; provider/health explanations use accessible hints.
  Small screens scroll the row region without overflowing the page. Loading
  skeletons follow the compact layout.
- Usage defaults to credential/provider/model totals across the current 30-day
  range, with credential/model filters, input/output/total tokens and request
  counts. Daily task details remain available. Credential names are projected
  without secrets; deleted credentials retain their ID and usage history.
- Migration `0031_ai_usage_models.sql` adds model/provider daily dimensions,
  backfills from retained events and preserves any unidentifiable remainder as
  historical unknown-model usage. It preserves totals and does not recreate
  scope buckets already removed by retention. New calls increment the same
  recovered buckets, including escaped/custom model names. Apply the migration
  before deploying the matching Worker.
- Verification: frozen install, generated bindings, TypeScript, all 97 Vitest
  files / 808 tests, both Worker builds, Drizzle metadata, all 32 migrations on
  fresh local D1, deploy dry-run, startup profiling and production dependency
  audit pass. An additional four-test rerun covers final migration indexing,
  model attribution, deleted credentials, secret projection and scope isolation.
- Playwright checks at 1440x900 and 390x844 cover English/Chinese and light/dark,
  row alignment, routing actions, credential/model filtering, daily details,
  totals, long names, horizontal scrolling, and empty/error states. Screenshots
  were inspected; there is no page overflow or page exception. Usage reads use
  the actual local Worker and seeded D1; model catalogs and routing writes use
  browser fixtures, with no real AI calls. Evidence is in
  `/tmp/onfire-ai-usage-qa`. No remote migration, deployment or commit performed.

## Model catalog refresh and current suggestions — 2026-09-21

- Reproduced the reported TypeSafe and OpenRouter refresh failures through the
  authenticated production API. OpenRouter exposed the shared cause: Workers
  rejects `redirect: "error"` before issuing the fetch; TypeSafe hid it behind
  its generic catalog error. Both saved credentials successfully read their
  official catalogs from Node, so the failure was not a stale key or endpoint.
- Catalog fetches now use `manual` and reject all non-2xx responses, preserving
  the no-redirect credential boundary. TypeSafe screening had the same runtime
  incompatibility and is corrected too. TypeSafe discovery retries one bounded
  transient failure; safe bilingual errors distinguish HTTP status, connection,
  timeout and invalid/empty responses without exposing upstream bodies.
- Updated language suggestions for OpenAI, OpenRouter, Anthropic, Google, xAI
  and DeepSeek from their current official catalogs/docs. Jev aliases and the
  pinned 1.13.0 suggestion remain current. Existing saved routes retain their
  model IDs. Sources and behavior are documented in `docs/AI_MODELS.md`.
- Verification: frozen install, generated bindings, TypeScript, 95 Vitest files
  / 804 tests, and an isolated rerun of 80 affected tests pass. Real workerd
  reproduces the old redirect failure, loads TypeSafe/OpenRouter fixture
  catalogs after the fix, and rejects redirected catalogs and TypeSafe screening
  with a single outbound request. Direct workerd Internet egress in this local
  harness fails with an internal runtime error; live provider catalog reads
  were verified separately through Node. No model inference was invoked.
- No production configuration/credential changes, migration, commit or
  deployment was performed for this fix. Both Worker builds pass in an isolated
  snapshot; all code and tests for this fix match the working tree byte for
  byte. The isolated build avoids another in-progress workspace build and
  includes successful Next.js TypeScript validation and email-agent dry-run.

## Account API keys production release — 2026-09-21

- With explicit deployment authorization, applied migration
  `0030_account_api_keys.sql` to production D1 and deployed Worker
  `246484d1-fb74-45da-b2f8-f1aeb58687e9` at 100% traffic on
  `onfire.alkinum.com` and `support.alkinum.io`. Version tag:
  `api-keys-20260921`; source snapshot SHA-256 starts `db42e161210d`.
  The previous version is `2032a255-d84e-48f9-9a94-3a2190d0f008`.
- Built with the ignored production configuration, matching real domains,
  production Turnstile site key, and disabled debug/port routing. Existing
  application secrets, cron, queues and mail bindings are preserved. The email
  agent has no change and was not redeployed. This release was not committed.
- Production D1 export was saved privately before migration; its Time Travel
  bookmark is `00004f7f-00000000-000050ed-53b723cdb8edf6016f050abe9a0cd4b8`.
  The account-key table and product-key expiry column are present, no migrations
  remain pending, and `PRAGMA foreign_key_check` returns no violations.
- Release checks pass: frozen install, generated bindings, TypeScript, 95 test
  files / 784 tests, seven Python client tests, Drizzle metadata, production
  dependency audit, production Worker build, deploy dry-run and startup profile.
  Deployment startup is 33 ms. Earlier isolated local migration, actual Worker
  API/skill and desktop/mobile UI validation remains recorded below.
- Post-deployment portal and direct/proxied health return 200; cross-surface ToB
  and proxied admin return 404; unauthenticated customer ticket reads return 401.
  All four account-key feature JavaScript chunks match the verified build by
  SHA-256. Admin requests retain the expected Cloudflare Access 302 challenge.
  Authenticated production API mutations were not exercised, and no production
  account key was created. Machine clients still need an authorized Access
  service-token policy when accessing the protected ToB hostname.

## Account API keys and portable automation skill — 2026-09-20

- Audit confirmed that existing product keys only issue ToC customer JWTs and
  previously had no expiry. They are not account-management credentials.
- Added owner-session-managed `ofk_` account keys with 128 individually grantable
  REST operations. Grants intersect current RBAC, live tenant/product/team scope
  and optional selected products on every request; unknown operations and
  static/dynamic route aliases fail closed. Existing APIs retain their lifecycle,
  translation, assignment, SLA and notification behavior.
- Public replies/internal notes and initial assignment/reassignment have separate
  branch checks. Both single and bulk status-based reopening require the reopen
  grant; bulk assignment requires reassignment authority for assigned rows.
  Product-restricted customer/team lookups now filter through visible
  product associations. Session-only key management rejects preview and bearer
  credentials and validates canonical Origin on writes.
- Keys have required expiry within 365 days, hashed 256-bit secrets, one-time
  plaintext reveal, last-used metadata and irreversible revocation. Expiry cannot
  be extended by editing the same credential. Explicit Authorization never falls
  back to cookies. Authenticated discovery returns current capabilities and JSON
  input schemas. Atomic D1 rate limits fail closed and return Retry-After; key
  responses are non-cacheable. Account deletion removes owned keys.
- Security follow-up adds compare-and-set protection for concurrent account-key
  grant edits and product-key expiry/rotation/revocation changes. Authorization
  rechecks the verified key configuration before entering a handler. Assignment,
  status and public-reply writes claim current ticket state in a D1 transaction;
  stale requests cannot bypass reassignment/reopen grants or reopen closed tickets
  through replies, and leave no partial history, replies or mail intents.
  Revocation blocks new authorization decisions, not already-running operations.
- Migration `0030_account_api_keys.sql` adds the account-key table and nullable
  product-key expiry. New product keys default to 90 days (maximum 365); rotation
  preserves expiry and revoked keys cannot be restored. Legacy null-expiry keys
  remain valid until an administrator constrains or revokes them; existing customer
  JWTs retain their own 24-hour expiry.
- Added bilingual account key creation/edit/revocation controls and product-key
  expiry controls. The portable `.agents/skills/onfire-api` skill includes live
  operation discovery, workflow references and a dependency-free Python client
  with redirect rejection, stdout secret redaction, multipart uploads and private
  output files. Also installed it in the local Codex skills directory. See
  `docs/API_KEYS.md` for coverage, edge Access setup and rollout requirements.
- Validation: frozen install, Worker binding check, TypeScript, 95 Vitest files /
  784 tests, seven Python HTTP-fixture client tests, skill validation, both Worker
  builds, Drizzle metadata, all 31 migrations in isolated local D1, deploy dry-run,
  startup profiling (~21 ms active local CPU), and production dependency audit
  pass. Initial local migration transport interrupted at `0018`; retry applied
  the remaining migrations successfully. No production dependency advisories.
- Actual local Worker/Playwright smoke verifies account-key creation, validation,
  editing and revocation, permitted read/write 200, unauthorized operation 403,
  out-of-scope record 404 and revoked-key 401. The Python skill client also passes
  live local discovery, product-limited reads, denied operations and revocation.
  Account UI screenshots were inspected at 1440x900 and 390x844 in English/Chinese
  and light/dark (eight combinations), with no page exceptions or horizontal
  overflow. Product-key expiry/create dialogs pass at both viewport widths.
- Final security follow-up re-applied all 31 migrations to a fresh isolated local
  D1 and exercised real workerd HTTP discovery, assignment, public reply, close,
  rejected closed-ticket reply, reopening, bulk assignment/status, product scope,
  separate bulk reassignment grants, product-key creation/rotation/expiry/revocation,
  and account-key revocation. The installed Python skill also completed a live
  product-limited read; its dry-run/error output now redacts Bark device keys and
  echoed input credentials. Fixtures have no outbound provider; no email was sent.
- Initial implementation validation created no production API key, applied no
  remote migration, deployed nothing and committed nothing. The subsequently
  authorized production release is recorded above.

## TypeSafe Jev screening — 2026-09-19

- Installed the requested `typesafe-ai` project skill using the skills CLI and
  recorded it in `skills-lock.json`; AGENTS.md points to its live-doc workflow.
- Added TypeSafe credentials, native `/v1/systemone` screening, live model
  discovery and pinned Jev versions. Decision capabilities are restricted to
  prescreening in route writes, credential changes, runtime resolution and UI.
- Jev batches independent spam/support probabilities, category/sentiment/urgency,
  fixed support tags and product ticket-type choices. No-match and low-confidence
  types retain the unclassified fallback; speculative support insights are
  ignored on non-support/spam branches. Generated summaries and issue prose are
  intentionally unavailable from Jev. Setup and current API references are in
  `docs/TYPESAFE.md`.
- Structured response validation runs inside existing credential failover.
  Scoped inheritance, mixed Jev/language-model fallback, cooldowns, token usage,
  independent rejection thresholds and recoverable quarantine are preserved.
  Raw answers and resolved model versions remain in internal screening audit.
- Review fixes allow metadata-only credential edits (including disabling a key)
  during provider outages and suppress raw TypeSafe model-catalog errors that
  could echo request credentials. Six real-handler SQLite tests verify sealed
  keys, hidden read payloads, rotation with pinned versions, failure atomicity,
  incompatible task/provider edits and tenant/product authorization.
- No SQL migration, binding or runtime dependency change is required. Existing
  TEXT columns accept the new provider/capability values without a storage change.
  No live TypeSafe inference or production credential change was performed.
- Validation: frozen install, generated Worker type check, TypeScript, all
  94 test files / 747 tests, production-configured application build, email-agent
  dry-run, Drizzle metadata and production dependency audit (zero findings) pass.
  All 30 migrations apply to fresh local D1 with no foreign-key violations;
  remote D1 has no pending migrations. Production deploy dry-run passes; local
  Worker startup profiles at 23.8 ms active CPU. The staged-content secret scan
  passes with no findings.
  Provider tests use fixtures, not a real TypeSafe key. Browser QA could not run:
  the browser connector rejects this session's API-key authentication and native
  Edge returns `cgWindowNotFound`. Desktop/mobile/light/dark interaction and real
  English/Chinese model accuracy remain unverified.
- Production release: commit `d19eb1b` is deployed as Worker
  `2032a255-d84e-48f9-9a94-3a2190d0f008` at 100% traffic on
  `support.alkinum.io` and `onfire.alkinum.com`, using the ignored production
  configuration and production-configured build. Deployment startup took 33 ms;
  no remote migration or email-agent deployment was needed. The previous Worker
  version is `8c888312-969e-4519-87e4-44611e3f2ad8`.
  Post-deployment probes confirm direct/proxied portal and health 200,
  cross-surface ToB and proxied admin 404, unauthenticated customer tickets 401,
  and the expected admin Cloudflare Access 302. All four JavaScript chunks
  containing TypeSafe UI/configuration match the production build by SHA-256.
  Authenticated production dashboard rendering and real TypeSafe inference
  remain unverified as noted above.

## Open-source preparation — 2026-09-09

- Added English/Chinese README, a repository-native SVG banner, Apache-2.0
  LICENSE/NOTICE, contribution and security policies, and public deployment docs.
- Public Wrangler configs and routing fallbacks use example domains/resource IDs.
  Original operator configs are preserved only in ignored local files. The
  historical deployment entries below describe earlier releases; they are not
  deploy instructions for the new public templates.
- Repaired local environment examples and documented the current email-agent
  source/bindings and migrations `0028`/`0029`, which were already uncommitted
  when the documentation review began. No email behavior was changed by this
  preparation, and no remote migration or deployment was performed.
- Added third-party attribution and a reproducible full installed dependency
  inventory. Native libvips (LGPL), Lightning CSS (MPL), caniuse-lite (CC-BY),
  and Lucide/Feather notices require retention when applicable to distributions.
- CI now uses read-only repository permissions, scans full Git history with
  Gitleaks, and audits production dependencies. Final evidence and remaining
  maintainer publication steps are in `docs/OPEN_SOURCE_READINESS.md`.

## Documentation website theme — 2026-09-09

- `apps/site` owns its svedocs navigation, sidebar, reading layout, footer,
  search presentation, and responsive light/dark styles. It imports only
  `svedocs/theme/base.css` and retains the framework's behavior controllers.
- The site uses the shared continuous-flame SVG mark, warm zinc and terracotta tokens,
  self-hosted Geist fonts, and interactive sample ticket/portal/routing views.
  Font and icon licenses ship with the static build.
- `https://onfire.pwp.sh` is the canonical origin. `apps/site/wrangler.jsonc`
  deploys only the `onfire` Pages project; application Workers are separate.
- The article grid and navbar share one responsive container width. Equal
  desktop side columns center the article and align the menu/TOC outer edges
  with the navbar. Browser measurements at 320–1920px, light/dark screenshots,
  Svelte checks, and the static build pass after the alignment fix.
- Final site verification: `apps/site` install with the frozen lockfile, Svelte
  check (0 errors/warnings), 16-page content check (0 errors/warnings), static
  build, production audit (no known vulnerabilities), and Playwright interaction
  checks all pass. The interaction matrix covers desktop/dark/mobile layouts,
  search, language and anchor preservation, theme state, copy controls, TOC,
  menus, and 320/768px overflow checks.

## CI recovery — 2026-09-09

- GitHub CI failures were in the production dependency audit and the historical
  secret scan. Type generation, TypeScript, and all 705 tests already passed.
- Updated Next.js to 16.3.4 with OpenNext 1.20.6 and Wrangler 4.125.0, kept the
  Tiptap packages aligned at 3.30.5, and updated Vitest to 4.1.11. Overrides use
  patched Hono 4.13.7, Sharp 0.35.4, and scoped js-yaml 4.3.2. Regenerated Worker
  runtime types, Next environment declarations, and the dependency-license
  inventory. Both production and full dependency audits now report zero findings.
- The Gitleaks finding is ordinary home-option prose in a generated svedocs
  reference introduced by `f1523a3` and deleted by `4858a61`. `.gitleaksignore`
  names only that commit/file/rule/line fingerprint. CI explicitly loads it,
  retains the full-history scan and redaction, and prints finding diagnostics.
  Local Gitleaks 8.30.1 scanned 150 commits with no remaining findings.
- Frozen install, generated-type check, TypeScript, 92 test files / 705 tests,
  both Worker builds, Drizzle metadata, 30 fresh local D1 migrations with no
  foreign-key violations, deployment dry-run, and startup profiling pass.
  Browser checks against the built local Worker cover the shared rich-text
  editor, bold formatting, current logo, hydration, and overflow at 1440/390px
  in light/dark themes using customer API fixtures; no reply was submitted.

## Current State

- Brand refresh (2026-09-09): the flat orange/white continuous-flame mark in
  `docs/assets/onfire-mark.svg` is the shared source for application/site favicons,
  the README banner, and the inline React `OnFireLogo`. Run
  `node scripts/sync-brand.mjs` to synchronize generated assets. Login, install,
  sidebar, OAuth consent, and customer portal headers now use the same mark as
  the site navigation, footer, landing, and sample workspace.
  The current revision uses a single rounded flame silhouette in response to
  the requested removal of the diagonal cut.
  Brand synchronization, type generation, TypeScript, 92 test files / 705 tests,
  both Worker builds, and site checks/build pass. Browser screenshots cover
  site/docs and local login/install/customer portal fixtures at desktop/mobile
  widths in light/dark themes. The static site is deployed at
  `https://onfire.pwp.sh` (Pages deployment `9427967f`); the application release
  below also publishes the new assets.

- Brand application release (2026-09-09): commit `e38ee15` is deployed through
  Wrangler as Worker `8c888312-969e-4519-87e4-44611e3f2ad8` at 100% traffic on
  `support.alkinum.io` and `onfire.alkinum.com`. OpenNext was rebuilt with the
  ignored production configuration and matching production domain variables;
  the deployment dry-run passed and Worker startup took 45 ms.
  Remote D1 has no pending migrations; this release applied none. The prior
  application version is `aee948c8-91b8-4a40-b716-d6f6fa56760a`.
  Post-deployment probes confirm direct/proxied portal and health 200,
  cross-surface ToB 404, unauthenticated customer tickets 401, and the expected
  admin Cloudflare Access 302. Both customer favicon paths and the documentation
  mark match the canonical SVG byte for byte. All six JavaScript chunks with
  the new inline mark match the production build. Authenticated production
  dashboard rendering was not exercised through Cloudflare Access.

- Subdomain email agent release (2026-09-09): Cloudflare Email Routing is enabled for `wifibuddy.alkinum.com`; apex `alkinum.com` MX remains on Stalwart. `support@wifibuddy.alkinum.com` routes to `onfire-email-agent`, which uses R2 plus inbound/outbound Queues and Cloudflare Email Sending. Main Worker `aee948c8-91b8-4a40-b716-d6f6fa56760a` and agent `b30d1128-0503-4abd-bcd9-4e9964ffab1b` are deployed. Remote migrations `0028` and `0029` are applied. WiFiBuddy product email config uses Cloudflare inbound/outbound with AI filtering disabled. See `.agents/EMAIL_AGENT_INTEGRATION.md`.
- Email agent verification: TypeScript, 92 test files / 705 tests, OpenNext and agent dry-runs pass. Local inbound queue, durable outbox, named RPC receipt replay, and desktop/mobile email settings/logs browser checks pass. Real mailbox delivery remains pending an authorized test recipient.


- Global toasts now clear the app header and optional preview bar with a 16px
  gap plus mobile safe-area insets. Their colors follow the current app theme.
- Email settings reset/save actions now sit after the form in normal document
  flow with a top divider, inline save status, and stacked mobile actions.
  The loading skeleton follows the same layout; saving exposes a live status
  and spinner while both actions remain disabled.
- Production release `f49cfc1` is deployed as Worker
  `3550481c-6c67-44d2-b7e0-5baa6b8e2774` with 100% traffic on both Custom
  Domains. Remote migration `0027` is applied with no pending migrations.
  This release applies no migrations. Post-deployment probes confirm direct
  and proxied health 200, portal 200, cross-surface ToB 404, unauthenticated
  customer reads 401, and admin Cloudflare Access 302. The deployed email
  settings and toast JavaScript/CSS match the verified build byte for byte.
  Vectorize index/bindings and secrets are unchanged. The prior Worker version
  is `b073cea0-9b4e-44fe-85e4-d265a750f8c6` (commit `b53a8e9`).
  GitHub CI run `34243706170` passed bindings, TypeScript, all 689 tests,
  and the Worker build. Final local dry-run and startup profiling also pass.
- Release review (2026-09-08) covers ToB login protection, scoped Stalwart
  intake/telemetry, AI pipeline hardening, and dimension-aware knowledge
  rebuilding. Review fixes pin Stalwart processing to the authenticated product,
  stabilize embedding identity across tied route priorities, preserve verified
  knowledge on transient metadata failure, and ignore empty select events while
  email settings load. TipTap 3.30.4 plus scoped fast-uri 3.1.6 / qs 6.16.0
  overrides resolve the seven production dependency advisories.
- Release validation: 91 test files / 689 tests, generated bindings, TypeScript,
  frozen install, OpenNext Worker build, Drizzle metadata, all 28 migrations on
  fresh local D1 with no foreign-key violations, deployment dry-run, startup
  profiling, production audit (zero known vulnerabilities), and peer dependency
  checks pass. Desktop/mobile light/dark browser checks cover Stalwart URLs,
  clean persisted email settings, knowledge rebuild controls, and the upgraded
  unsent reply editor. Vectorize status is mocked in browser QA; live Stalwart
  and AI-provider end-to-end delivery remain integration setup checks.
- Production preflight found only migration `0027` pending, a 1024-dimension
  cosine index, and zero structured knowledge entries. Previous Worker version
  is `f1c29f51-a798-4cf7-a920-a1d9c361620e` (commit `7e7d93b`).

- Embedding dimensions now follow the bound Vectorize index rather than a
  universal 1024 constant. Provider/endpoint/model/dimension identities isolate
  vector namespaces and same-model fallback keys. Migration `0027` records
  knowledge embedding identity, source version, lease, attempts and errors;
  cron batches rebuild legacy entries and effective route changes. Product
  knowledge settings expose progress/manual rebuild; D1/rerank fallback covers
  pending entries. See `.agents/EMBEDDING_MIGRATION.md` for index replacement and
  rollback. Production index/bindings remain unchanged; remote D1 has the
  additive `0027` migration applied.

- AI pipeline audit fixes malformed prescreening/email output acceptance,
  embedding/rerank protocol failover, missing tenant usage attribution and
  tenant-retention cleanup. Pre-reply excludes internal notes, defaults to the
  customer language, and no longer resets ticket inactivity; screening likewise
  leaves activity timestamps intact. Assistant history/generation recheck the
  session ticket's current scope, reject cross-ticket session reuse, return the
  latest history window, and persist successful chat turns together.
- All rich reply translation now preserves sanitized markup/URLs locally and
  translates only text nodes in bounded batches. Image-only replies do not
  require AI. Repeated rich HTML sanitization no longer double-encodes entities.
  These fixes require no migration or binding changes.
- Earlier performance release `dc315d0` was deployed as Worker `b2548cbf-0ea9-44c1-84b4-55a1d1a97453`
  with 100% traffic on both Custom Domains. Production health returns 200,
  cross-surface ToB requests return 404, unauthenticated customer type reads
  return JSON 401, and the admin hostname retains its Cloudflare Access 302.
  The deployed lazy editor chunk matches the verified local build byte for byte.
  Remote D1 reports no pending migrations; this release applied none.
- CI now pins pnpm 11.25.0, matching the locally verified tool version. The
  previous workflow stopped at setup because neither the action nor the
  package manifest supplied a pnpm version.

- Page loading now has an authenticated route loading boundary. Ticket selection,
  pagination and ticket/search filters update the URL through native history;
  SWR starts the matching read without a server navigation. Filtered URLs remain
  reloadable. ToB/ToC reply editors, the form builder and account security dialog
  load on demand; applying an AI suggestion waits for the editor to be ready.
- Product configuration reads its own product record and product-filtered ticket
  types. Type listing keeps the unfiltered API compatible, intersects its optional
  product filter with live scope, and repairs only missing system fallback types
  instead of checking every product separately. Auth identity/membership,
  Dashboard aggregates and ticket pagination use D1 batches, preserving live
  authorization and current SLA semantics without adding an HTTP data cache.
- Production entry JavaScript for tickets dropped from 610,961 to 484,541
  gzip bytes (about 21%); the account entry saves about 17 KB gzip. These
  are local build comparisons, not measured production response-time gains.
  No migration, binding or dependency change is required.

- Authenticated Dashboard pages register up to 118 native WebMCP tools, filtered by
  effective role and preview state. The catalogue covers ticket workflows,
  products, ticket types, immutable form versions, internal states, tenant
  presets, staff/customers, email, notification policy, scoped AI credentials
  and task routes, and product knowledge. Every call verifies the live browser
  identity and reuses the scoped ToB API; writes refresh Dashboard SWR data.
- WebMCP prefers `window.toolManager` registration and supports earlier
  `document.modelContext` and `navigator.modelContext` implementations.
  Cleanup uses abort signals or explicit unregistration. Expiry, identity changes and page departure invalidate old
  callbacks. Unsupported browsers retain normal Dashboard behavior. The
  catalogue loads on demand, input schemas are cached, concurrent identity
  checks are coalesced, and mutations refresh only affected SWR resources.
  Identity polling pauses while the page is hidden. No schema, binding or
  remote OAuth permission change is required. Browser setup and examples are
  documented in `.agents/WEBMCP_INTEGRATION.md`.

- Multilingual forms are hardened end to end: companion maps reject empty and default-language keys, the ToC form fallback strips translation maps, translation AI is only required when expanding a product beyond one language, and removing a language cleans orphaned companions on types and template versions in the same batch. `?lang=` and the language cookie normalize to lowercase base tags.
- AI text translation is batched (20 items / 8k chars per call) with placeholder protection in every prompt; translate-content maps provider failures to 502 and rejects default-language targets. ToB search, suggestions, ticket lists, and MCP queries all cover translated content, and internal notes no longer borrow the ticket's customer language.
- The form builder assistant revises the latest unapplied draft on follow-up messages, merges surviving i18n companions on apply, disables apply in translation mode, retries once after truncation, and locks the editor while translate-all runs. Admin content is left-aligned, and legacy template/category-route dead code (UI, API shells, locales, exports, types) is removed.

- OnFire now has a stateless Streamable HTTP MCP endpoint at `/mcp` on the ToB
  origin. OAuth 2.1 authorization code with PKCE S256, dynamic public-client
  registration, refresh rotation, revocation, and RFC 8414/9728 discovery are
  implemented without client secrets.
- MCP consent is a separate OnFire delegation layer: users choose ten atomic
  ticket/product-setting permissions and either all live accessible resources
  or selected tenant/product resources. Runtime authority intersects that grant
  with current RBAC and current role scope on every request.
- Thirteen tools are exposed dynamically: ticket list/detail/agent lookup,
  reply, workflow status, priority, assignment, reassignment, escalation,
  closure, and product settings list/read/update. Mutations reuse existing
  state-machine, SLA, allocation, event, and scope behavior.
- The ToB authorization page is bilingual, responsive, light/dark compatible,
  and consistent with the existing zinc UI. It shows the validated callback
  hostname and warns when authorization returns to a local loopback listener.
  The account page lists effective connected-application access and immediately
  revokes grants, tokens, and protocol consent.
- The OAuth public surface is restricted to authorize, token, registration, and
  revocation. It enforces exact methods/media types, bounded bodies and DCR
  metadata, a canonical `/mcp` resource, strict S256 challenges, and D1-backed
  rate limits. Redirect URIs are restricted to HTTPS or exact HTTP loopback
  hosts (`localhost`, `127.0.0.1`, `[::1]`), and persisted clients are
  revalidated before authorization, token, revocation, consent, or MCP use.
  Reauthorization invalidates old token families before replacing a grant so
  earlier tokens cannot inherit broader authority. Interactive
  authorization always revisits the fine-grained consent page, including when
  protocol consent already exists; `prompt=none` remains non-interactive.
- Authorization codes and access/refresh families are bound to the exact MCP
  grant version approved by the user. Unbound and stale families fail closed;
  reauthorization and account revocation remove their bindings in the same D1
  batch. Browser logout intentionally leaves OAuth delegation valid for
  `offline_access`, while live user/RBAC/resource scope is still recomputed.
- OAuth login now returns password, Passkey, and completed TOTP/recovery-code
  flows to the provider-signed authorization request instead of dropping the
  connection at the admin dashboard. Explicit DCR resources are canonicalized
  to the sole `/mcp` resource. MCP requests validate a present `Origin` against
  the canonical ToB origin before D1 access, then use a strict pre-authentication
  IP bucket and post-authentication grant bucket and require JSON media type.
- Sensitive public OAuth, MCP, consent-context, and connected-application
  responses force `Cache-Control: no-store` and `Pragma: no-cache` on success
  and failure paths.
- MCP protected-resource metadata and `WWW-Authenticate` advertise only
  `onfire:mcp`; `offline_access` remains an optional authorization-server scope.
  CIMD is not enabled because Workers `fetch` cannot pin the validated DNS
  result to the connection, leaving DNS-rebinding SSRF risk; DCR remains the
  supported specification fallback.
- MCP atomic permissions are now enforced both when tools are registered and at
  the start of every ticket/settings operation before database access. Agent
  reassignment checks the current `agent_teams` membership and current team
  policy instead of relying on a request-start scope snapshot.
- OAuth bearer scope parsing now rejects malformed, unknown, or repeated scopes.
  The consent API independently validates the signed query's canonical resource,
  callback, parameter cardinality, code/query response, scopes, and PKCE S256.
  Login completion accepts only same-origin OnFire continuation URLs.
- Canonical MCP/OAuth URLs are restricted to credential-free HTTP(S)
  configuration. MCP and discovery return a no-store 503 before D1/provider use
  when configuration or provider metadata is invalid; authorization-server
  endpoint URLs are always derived locally. Encoded OAuth catch-all paths and
  encoded/normalized cross-surface paths fail closed.

- Ticket classification is now product-owned and type-first. Products contain a maximum three-level ticket type tree; any configured node can be submitted, and type routes inherit from the nearest ancestor before falling back to the tenant default team.
- Tenant administrators can maintain reusable three-level ticket-type preset trees. Product administrators copy an active preset subtree into a scoped product, after which the product tree is fully independent from the tenant preset.
- Product ticket types can define ToB-only boolean and select internal states. Agents update them inline on ticket details; values are audited in ticket history, while archived definitions retain historical values in read-only form.
- Each ticket type owns one immediately active, immutable form-version series. Saving creates `N+1`, prior versions remain submit-capable until explicitly invalidated, rollback copies old content into a new version, and archive/restore never removes history.
- Tickets pin the selected type, exact form version, and submission-time type path. ToB details render historical custom fields with the pinned schema, while ToC exposes an expandable type tree and hides template selection.
- Every product has a protected hidden `unclassified` type for AI failure. Legacy template/category rows remain read-only and are backfilled into archived historical form versions.
- Products now define a default authored-content language and optional English/Chinese supported set. Multi-language enablement requires an effective Translation AI route, and the default language locks once authored ticket types exist.
- ToB ticket type and immutable form editors provide language tabs, manual translation editing, and AI-assisted batch translation. Product-agnostic presets store English plus Chinese text and rebase into the destination product language when copied.
- ToC exposes a product-scoped language switcher, reloads projected type/form/ticket data while retaining compatible drafts, and hides the switcher for single-language products. Customer APIs return one language projection without translation dictionaries or alternate originals.
- Valid Web and inbound-email tickets translate after all filtering/form/routing checks and before insertion. Authorial ticket text remains in base columns with cached per-language subject/content projections and a customer-language preference.
- Public Web/email customer replies translate to the product default; public ToB and MCP replies translate to the customer language. These paths fail before insertion when a required translation is unavailable, internal notes skip translation, and outbound email reuses the stored projection. ToB shows projected customer content with auditable original disclosure.
- Oversized ticket bodies and replies are translated in bounded ordered chunks with one source-language detection. Long rich text translates text nodes in batches and locally preserves sanitized tags, links, and images; any failed chunk aborts the pre-insert translation.
- Inbound email now applies local deterministic spam checks, an optional tenant-over-global external classifier, and one AI prescreening call for support judgment, type selection, and insights. Filtered messages enter an audited quarantine that administrators can release. The classifier can use Postmark SpamCheck, Akismet, OOPSpam, Stop Forum Spam, or a custom `onfire-spam-v1` HTTPS endpoint.
- Product email settings, templates, and logs live on the product configuration page. The former first-level Email sidebar item is gone; `/admin/email` redirects to the product list or a product email tab.
- Product notification rules, requirements, and compliance live on the same product page. The former first-level Notifications sidebar item is gone; `/admin/notifications` redirects to the product notifications tab.
- Teams now have system, tenant, and product scope. SuperAdmin manages system staff from system administration. TenantAdmin is sent to their tenant page (products, users, teams, agents, presets, spam) and never sees the global tenant list. ProductAdmin sees only assigned products, with product-scope teams/agents and no tenant tabs. TeamAdmin and Agent have no management entry. Product staff edits change only product-team memberships.
- SuperAdmin and TenantAdmin can start a read-only preview identity of a lower-role user. `/me` and all ToB APIs overlay that user's live role and scope; mutations return 403 except start/stop preview. The sidebar brand area shows an amber preview indicator with an exit action.
- Local debugging uses `pnpm db:reset` to wipe local D1, apply migrations, and seed a demo tenant/product, ticket types/forms, and `admin@local.onfire` / `admin`. `pnpm db:seed:tickets` inserts more sample tickets. These scripts never touch remote D1.
- AI-dependent features cannot be turned on without a matching enabled credential route. Email AI filtering requires prescreening credentials, knowledge writes require embedding credentials, and an AI task itself cannot be enabled without at least one assigned credential.
- AI credentials and routes can be defined at system, tenant, and product scope. A child scope can inherit the parent route or pick parent credentials. Every model call writes a usage event and updates daily token rollups for system, tenant, and product dimensions. Retention defaults to permanent and can be set in days.
- Inbound replies resolve RFC `In-Reply-To` and `References` values against both sent outbound mail and processed inbound mail, prefer verified thread headers over stale subject markers, and append only after product and customer-email validation.

- Notifications now separate user-owned receiving endpoints from product-owned delivery policy. Product rules select events, recipient scopes, and channel types; mandatory requirements both drive delivery and report missing endpoint compliance.
- Personal endpoints support email, PushDeer, Bark, ntfy, Telegram, Discord, Slack, Microsoft Teams, Feishu, DingTalk, and WeCom through a centralized provider registry. Secrets are sealed and omitted from browser responses.
- Installation and administrator-created users receive an enabled account-email endpoint by default; migration `0015_default_user_email_endpoint.sql` backfills existing users who have no email endpoint without overriding existing endpoint preferences.
- Account security is consolidated behind one modal entry with password changes, Passkey add/rename/delete management, and authenticator TOTP enrollment, recovery-code regeneration, and disable actions. Login supports password, Passkey, TOTP challenges, trusted devices, and recovery-code fallback.
- ToB sign-in now applies D1-backed abuse controls before Better Auth: 30 requests per IP/minute, 100 per IP/15 minutes, and 10 password attempts per normalized account/15 minutes. Password, Passkey, and second-factor request bodies are bounded; malformed or encoded auth paths are rejected; limiter failures fail closed; expired login buckets are purged during the scheduled scan. Authentication responses are forced `no-store`.
- Personal endpoints expose an owner-only test action. Email tests select a visible product and reuse its outbound provider; other channels test their stored provider configuration directly.
- Notification administration now has explicit metadata and endpoint load failures, fixed-action dialogs with inline validation and discard confirmation, compact policy summaries, and searchable/batched compliance details.
- Recipient resolution supports current assignee, ticket team, all product agents, specific teams, and specific agents. Overlapping policies deduplicate endpoints, while missing selected methods create failed delivery logs.
- Cloudflare Email Routing inbound mail is parsed once, normalized, authenticated through the internal task endpoint, deduplicated, threaded, filtered, and persisted.
- Alongside Stalwart MTA Hooks, inbound mail arrives through four other paths: the authenticated generic webhook, Cloudflare Email Routing, Maileroo (authenticated by its one-shot `validation_url` callback pinned to `inbound-api.maileroo.net`), and Resend (Svix-signed `email.received` metadata plus body fetch from the receiving API with the product's sealed `inboundApiKey`).
- Stalwart is supported through a product-scoped DATA-stage MTA Hook (Bearer authentication, raw MIME reconstruction, normal ticket pipeline) and a native Telemetry Webhook endpoint (Base64 HMAC `X-Signature`, acknowledgement of supported telemetry events). Stalwart telemetry does not include full MIME content and is observability-only; MTA Hook DATA is the ingestion path. Setup and limits are documented in `.agents/STALWART_INTEGRATION.md`. The 13 Stalwart adapter tests and all 50 inbound regression tests pass; live Stalwart delivery has not been exercised.
- Outbound email supports Resend, SendGrid, Mailgun, Maileroo, SMTP, and the Cloudflare `SEND_EMAIL` binding with shared logs, text fallbacks, and thread headers.
- Email settings discard restores the persisted product snapshot, including after leaving and re-entering the settings tab; secret drafts clear after a successful save.
- Each product can override four system email templates with custom HTML in a locally bundled Monaco editor. The editor lazy-loads when opened, formats HTML by default, provides format/minify actions and shortcuts, supports cursor-aware quick variables and placeholder highlighting, and has a sandboxed live desktop/mobile preview.
- Customer JWTs expire after 24 hours. Product homepage and optional expired-session deep-link URLs now guide expired ToC sessions back to the product with HTTP(S)-only validation.
- ToC can be mounted under a product origin at `/support` without sharing root `/_next` or API paths. The Worker constrains the prefix to ToC routes, serves prefixed assets through `ASSETS`, and scopes its service worker to `/support/`.
- Product Identity Resolver v1 exchanges a fragment-held opaque credential server-side. Resolver secrets are AES-GCM sealed, outbound calls are SSRF/redirect/timeout/size constrained, and internal JWTs contain only `sub`, `productId`, and `tenantId`.
- Theme SSR is cookie-driven: the server emits the saved `light`/`dark` class and `color-scheme`, while a pre-paint fallback handles first-visit system preference; client toggles persist cookie and localStorage together without theme flash.
- Worker edge routing now rejects `/api/tob/*` on ToC/unknown hosts and `/api/toc/*` on ToB hosts; domain-level Zero Trust policies can therefore be applied without leaving the opposite API surface public.
- Current deployment target is one OpenNext Worker attached to `onfire.alkinum.com` (ToB) and `support.alkinum.io` (ToC) as Custom Domains. Two physically independent Workers are intentionally not enabled yet; they require separate Wrangler environments/build entries and single-owner coordination for cron/email.
- The fallback `workers.dev` hostname is disabled in production; traffic enters through the two configured Custom Domains only.
- Worker version `b2548cbf-0ea9-44c1-84b4-55a1d1a97453` is deployed at 100% traffic with both Custom Domains, the `*/5 * * * *` SLA cron, and all configured D1/R2/Vectorize/Email/service bindings. The public ToC health endpoint returns 200, the ToC-to-ToB cross-surface probe returns 404, unauthenticated ticket-type requests return JSON 401, and Cloudflare Access intercepts unauthenticated ToB probes with its expected 302 login redirect.
- Production `AUTH_SECRET` and `TURNSTILE_SECRET` are set as Worker secrets. The application database is initialized and contains its SuperAdmin account.
- RBAC combines role permissions with tenant, product, and team scope. ProductAdmin scope comes from `user_products`; support-agent membership remains separate.
- Product lifecycle and product settings are separate permissions. ProductAdmin can update scoped SLA, auto-close, and team associations without creating or deleting products.
- Product creation can explicitly use the creator's default tenant without selecting a tenant. The product form validates and normalizes every persisted field again at save time, including return URLs, remote identity settings, SLA values, and auto-close values.
- Tenant/product/team writes reject cross-tenant associations, including SuperAdmin requests, and dependency-protected deletes return HTTP 409.
- Global search provides scoped ticket suggestions. Clicking opens the ticket; Enter opens the full search page.
- AI routes persist server-verified text, embedding, and rerank capabilities plus embedding dimensions. Provider-specific catalogs use OpenRouter's separate text/embedding endpoints, Anthropic headers/cursor pagination, Google key pagination and normalized IDs, and exact model matching; catalog-listed assignments with the wrong capability or non-1024 embeddings are rejected, while unlisted models are accepted via name-based capability classification (custom embeddings stored as 1024 dimensions), so custom gateways and newly released models remain assignable even when the provider catalog is unreachable.
- OpenRouter is supported for language and embedding routes through its OpenAI-compatible API. Cohere and Jina rerank bounded knowledge candidates; missing or failed reranking preserves Vectorize/D1 order, and Cohere search units are not misreported as tokens.
- AI provider credentials are managed in a reusable credential pool. Each AI function has an ordered credential/model route; provider failures automatically fall through to the next available credential and temporarily cool down failed credentials when a fallback exists.
- Embeddings use a fixed 1024-dimension contract and product-scoped Cloudflare Vectorize namespaces. Knowledge mutations synchronize vectors and AI workflows use semantic retrieval with a D1 fallback.
- ToB management lists use compact equal-height panels, stable empty states, explicit empty product selectors, and edit flows for all mutable entities, including API key names.
- The admin sidebar normalizes the management-domain root and trailing slashes so Dashboard is selected immediately on `/`, `/admin`, and `/admin/`, while nested navigation remains boundary-safe.
- Inbound normalization keeps a non-blank HTML body when the plain-text field is blank. Provider adapters fail fast on empty AI completions instead of persisting unusable answers.
- Customer records may be identified by `externalId` without an email; ToB labels, ticket lists, and search use the external identity without rendering or linking `null`.
- SLA deadlines follow ticket state: unassigned tickets do not start reply SLA, assignment/escalation starts or resets it, public agent replies clear it, and dashboards only count deadlines valid for the current state.
- Tickets cannot move to `replied` (single, bulk, or MCP) before a public agent reply exists. Agent and customer replies support sanitized rich text with inline images (TipTap editor, R2-backed attachment uploads verified by magic bytes, public unguessable serving for email clients); inbound mail keeps hosted images and formatting while `cid:` and non-image attachments are filtered out.
- Public ToC mutations use D1 rate limits and Turnstile. When `TURNSTILE_SECRET` is set, a missing `NEXT_PUBLIC_TURNSTILE_SITE_KEY` fails closed rather than silently presenting an unprotected form.

## Database

- `0003_customer_identity_optional.sql`: external-ID-only customer identity.
- `0004_low_orphan.sql`: email and ticket relationship updates.
- `0005_wandering_doctor_spectrum.sql`: ProductAdmin `user_products` scope.
- `0006_lowly_sunset_bain.sql`: OpenAI `api_mode` AI configuration.
- `0007_fair_starbolt.sql`: Product homepage and expired-session return URLs.
- `0008_bright_cobalt_man.sql`: per-product remote identity resolver configuration.
- `0009_freezing_slayback.sql`: normalized category-route subcategories and uniqueness constraint.
- `0010_busy_the_hunter.sql`: reusable AI credential pool, ordered per-task credential routes, and credential cooldown health state.
- `0011_easy_the_leader.sql`: user notification endpoints, product delivery rules and requirements, and recipient-oriented delivery logs.
- `0012_normal_old_lace.sql`: distinguish mandatory requirement deliveries from ordinary rule deliveries in notification logs.
- `0013_big_psynapse.sql`: product ticket-type trees, inherited routes, immutable form versions, historical snapshots, external spam configuration, and recoverable inbound quarantine.
- `0014_thick_edwin_jarvis.sql`: tenant ticket-type preset trees, product ticket-type internal-state definitions, and audited per-ticket internal-state values.
- `0015_default_user_email_endpoint.sql`: enabled account-email notification endpoints for existing users who do not already have one.
- `0016_amused_joseph.sql`: Better Auth Passkey credentials, TOTP secrets and lockout state, plus the authentication-user two-factor flag.
- `0017_careful_devos.sql`: Better Auth 1.7 OAuth resources, client-resource
  associations, public clients, assertion replay protection, access and refresh
  tokens, protocol consent, per-user/client MCP atomic grants, and the required
  authentication-account issuer compatibility/index upgrade.
- `0018_broad_la_nuit.sql`: MCP grant versions and authorization-code/token
  family bindings. Existing unbound `0017` grants fail closed and require a
  fresh authorization after the matching Worker is deployed.
- `0019_bright_vision.sql`: named spam-filter provider on global/tenant
  configs so built-in APIs can be selected alongside a custom HTTPS endpoint.
- `0020_natural_selene.sql`: scoped AI credentials and routes, usage events,
  daily token rollups, and retention settings.
- `0021_cynical_kid_colt.sql`: nullable `teams.tenant_id`, `teams.product_id`,
  `teams.scope` (`system` | `tenant` | `product`, existing rows backfill as
  tenant), and `teams_scope_idx`.
- `0022_talented_virginia_dare.sql`: sanitized `replies.content_html` for rich
  text and the `attachments` table for inline reply images stored in R2.
- `0023_boring_terror.sql`: product default/supported languages, type and preset
  i18n companions, ticket customer language, and reply detected-language plus
  cached rich-text translations.
- `0024_acoustic_mother_askani.sql`: cached ticket subject and content
  translation maps while preserving authorial base text.
- `0025_unknown_toxin.sql`: verified model capability and embedding-dimension
  metadata on AI task routes, with legacy Google and Jina model ID normalization.
- `0026_organic_starbolt.sql`: sealed per-product `email_configs.inbound_api_key`
  for the Resend inbound receiving API.
- `0027_knowledge_embedding_rebuild.sql`: knowledge embedding identity, source
  version, rebuild lease, attempt count, and last error.

A fresh local D1 applied all 28 migrations from `0000` through `0027`, with no
foreign-key violations, and confirmed the Better Auth 1.7 OAuth/resource
tables, `account.issuer`, MCP grant version, authorization binding table,
scoped AI usage tables, product/team scope columns, and rich-text attachment
tables, product/ticket/reply translation columns, and AI route capability metadata.
A separate non-empty legacy fixture also verifies unique migrated type keys,
invalid legacy metadata tolerance, pinned version backfill, and historical path
snapshots. Production D1 has migrations `0000` through `0027` applied;
its remote migration list reports no pending migrations on 2026-09-08.

## Verification

- Toast placement (2026-09-08): Playwright checks pass at 1440x900 and
  390x844 in English/Chinese and light/dark. Success, warning, long error,
  stacked notifications, preview-header clearance, live theme switching, and
  emulated asymmetric safe-area insets are verified. Header actions remain
  clickable during toast animation. Email mutations and preview identity use
  browser fixtures; no production settings were changed.

- Inline email form actions (2026-09-08): frozen install, generated bindings,
  TypeScript, 91 files / 689 tests, and the OpenNext Worker build pass.
  Playwright covers 1440x900 and 390x844, English/Chinese, light/dark, normal
  document flow, no horizontal overflow, reset, save progress/success, and
  retained drafts after a failed save. Email reads/writes use browser fixtures;
  no production settings were changed.

- Embedding migration (2026-09-08): 91 files / 686 tests pass, including
  variable index dimensions, catalog compatibility, same-model credential
  fallback, inherited route rebuilding, leases/concurrent edits, stale-vector
  rejection and manual retry state. Frozen install, Worker type generation,
  TypeScript, OpenNext Worker build, Wrangler deploy dry-run/startup profiling
  (about 30 ms active local startup CPU), Drizzle metadata checks, and all 28 migrations on a fresh local
  D1 pass; `0027` also applied successfully to the existing local database.
  Playwright checks of rebuild progress/action pass at 1440x900 and 390x844 in
  light/dark themes using mocked index status (Vectorize has no local emulator).
  No remote index, provider call, binding change, or migration was performed.
- The embedding-only audit initially reported seven dependency advisories;
  the release review above updates the affected packages and clears the audit.

- ToB login protection: frozen install, generated Worker types, TypeScript, all 90 test files / 675 tests, and the OpenNext Worker build pass. Fourteen new migrated-SQLite route tests cover concurrent attempts, account/IP buckets, forwarding-header spoofing, expiry, storage failure, path/body validation, response preservation, session reads, and cleanup. Playwright checks cover password/TOTP/recovery-code limit feedback and service-unavailable feedback at 1440x900 and 390x844 in English/Chinese and light/dark. A real local Better Auth sign-in returns 200; the eleventh password attempt for one email returns 429 with Retry-After. No migration, binding, or secret change is required; this change has not been deployed.

- AI pipeline audit (2026-09-08): frozen install, generated Worker type check,
  TypeScript, full Vitest suite (90 files / 675 tests), and OpenNext Worker build
  pass. New migrated-SQLite tests exercise invalid-output credential failover,
  screening/prereply persistence, assistant scope/history/failure behavior, and
  tenant usage/retention. Translation/sanitizer tests cover short rich replies,
  preserved links/images, image-only replies, and repeated entity escaping.
  Provider responses are mocked; no live AI-provider or remote Vectorize calls
  and no deployment were performed for this audit.

- Page performance: frozen install, generated Worker type check, TypeScript,
  86 test files / 632 tests and the OpenNext Worker build pass. Thirteen new
  migrated-SQLite integration cases cover five-role Dashboard/pagination scope,
  live role and membership changes, preview writes, optional type filtering,
  existing fallback reuse and legacy fallback repair.
- Local production Worker browser checks confirm zero RSC navigations for
  ticket selection, ticket filtering and search edits; deep-link reloads retain
  filters. Product type requests carry the selected product ID. TipTap is absent
  before a ticket is selected, and the form and security dialogs load correctly.
  Ticket, product and account layouts pass at 1440x900 and 390x844 in light/dark
  modes with no page exceptions or horizontal overflow.
- Final browser checks also pass for customer replies under `/support` at both
  viewport sizes and themes. Holding the TipTap chunk verifies that AI suggestion
  application stays disabled until the editor initializes, then correctly fills
  the reply through its imperative ref. Browser drafts were left unsent.

- Dashboard WebMCP: 16 focused tests cover all 97 route/method mappings,
  advertised schemas, five-role discovery, preview reads, live identity/scope
  invalidation, expiry, path injection, version payloads, async cleanup and
  mutation failure handling. Full suite: 85 files / 619 tests passing.
- Native Chromium WebMCP smoke (real `document.modelContext`, no shim): all 97
  tools discovered; product creation/settings, type creation, immutable form
  save/history/clone/invalidation, team/user/agent administration, and ticket
  priority/internal reply/closure/reopen passed against local D1. Dashboard
  statistics refresh immediately after removing the stale HTTP cache. Preview
  exposes reads only and the actual write API returns 403; session expiry
  removes tools. Temporary fixture records were cleaned up.
- Dashboard Playwright checks passed at 1440x900 and 390x844 in light and dark,
  with no horizontal overflow, page exceptions or WebMCP registration warnings.

- `pnpm lint`: passing.
- Focused MCP/OAuth verification: 20 files and 241 tests passing, including real
  migrated SQLite coverage for authorization-code and token-family binding,
  refresh after browser logout, reauthorization/revocation invalidation,
  provider-code cleanup, managed-user cleanup, OAuth login continuation,
  fail-closed rate limits, canonical DCR resources, HTTPS/loopback callback
  restrictions, persisted-client validation, operation-level atomic permission
  checks, live reassignment membership, signed-consent structure, strict bearer
  scopes, canonical discovery, encoded-path isolation, MCP Origin checks,
  sensitive response no-store policy, and JSON media type.
- Full `pnpm test`: passing, 83 files and 583 tests.
- `pnpm build:worker`: passing with OpenNext Cloudflare 1.20.2, Next 16.2.12, Wrangler 4.120.1, and Wrangler-generated workerd runtime types.
- `pnpm cf-typegen --check`: passing with generated `CloudflareEnv`; `wrangler.types.env` keeps secret typing deterministic without storing values.
- `pnpm exec drizzle-kit check`: passing.
- `pnpm install --frozen-lockfile`: passing on the tracked pnpm lockfile.
- `pnpm audit --prod`: no known vulnerabilities after scoped esbuild/PostCSS/Sharp overrides in `pnpm-workspace.yaml`.
- `wrangler deploy --dry-run`: passing with all D1, R2, Vectorize, Email, service, and asset bindings detected.
- `wrangler check startup`: passing; active CPU was approximately 21.4 ms with
  1.3 ms sampled garbage collection (the generated profile was removed after
  inspection).
- Real local OAuth/MCP smoke: DCR associated the public client with the exact
  `/mcp` resource; PKCE S256 authorization delegated only `tickets:read` to the
  selected Iconwiz product; code exchange returned opaque bearer/rotating
  refresh tokens; `tools/list` exposed only `list_tickets` and `get_ticket`; the
  scoped ticket list returned only Iconwiz; refresh rotation, protocol token
  revocation, and account-side application revocation all produced the expected
  immediate old-token `401` behavior. A second authorization with existing
  protocol consent returned to the fine-grained consent page, while
  `prompt=none` remained non-interactive. All smoke accounts, clients, grants,
  tokens, sessions, authorization codes, and temporary artifacts were removed
  afterwards.
- Wrangler local workerd smoke: admin-domain rewrite returns 200, ToC `/admin` access redirects with 307, and API bypass returns 200.
- Playwright desktop/mobile visual regression: passed in light and dark at
  1440x900 and 390x844 for the bilingual MCP authorization page, full-access
  warning, selected tenant/product controls, Connected applications summary and
  revoke confirmation/empty state, plus the existing tenant preset dialogs,
  responsive internal-state management, live ticket state updates and history
  rendering, product ticket-type trees, parent/child ToC selection, form-version
  history, form editor, type routing, spam settings, notification policy and
  compliance flows, personal endpoint rows, and endpoint testing. No horizontal
  overflow or interactive-element overlap was detected in the new MCP views.
- Multilingual ToB/ToC browser checks: passed at 1440x900 and 390x844 in light
  and dark. Product/type/form translation editing, the customer language
  switcher, translated type/form projections, compatible draft retention, and
  translated ticket list/detail projections render without overflow. Direct
  ToC response inspection confirmed that only the resolved language is exposed,
  with no translation maps, alternate originals, detection metadata, or AI
  fields.
- Skeleton-to-content visual checks: passed at 1440x900 and 390x844 in light
  and dark modes with delayed ToC type/form requests; measured CLS was `0` and
  no horizontal overflow was detected.
- Local Wrangler reverse-proxy smoke: `/support` HTML and prefixed CSS/JS load successfully; ToB paths below `/support` return 404; cross-origin preflight receives no CORS allow headers; the portal has no browser console errors.

## Deployment Prerequisites

- Target Cloudflare account is `Alkinum` (`b6754402d59fc29ee8b62119014fec89`). On 2026-07-13, the APAC `onfire-d1` D1 database (`3f3294ab-8c05-4935-93c0-677ee18641dd`), APAC Standard `onfire-storage` R2 bucket, and 1024-dimension cosine `onfire-knowledge` Vectorize index were created.
- `wrangler.jsonc` contains the production D1 ID. Migrations `0000` through
  `0027` are applied remotely. The 2026-09-08 email/toast release confirmed
  there were no pending migrations and did not apply any remote migration.
- `wrangler deploy --dry-run` resolves all DB, R2, Vectorize, Email, service, and asset bindings against the production configuration.
- Vectorize has no local simulator. Use a selected Cloudflare account and temporary remote binding only when remote development is intended; do not commit an account ID.
- Enable Cloudflare Email Sending for the sender domain and route inbound email to the Worker. The current Wrangler OAuth token includes `email_sending:write` and `email_routing:write`.
- Configure `AUTH_SECRET`. Configure `TURNSTILE_SECRET` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` together; if either is intentionally disabled, leave both unset. Never commit `.dev.vars`.
- Run `pnpm cf-typegen` after any Wrangler binding or variable change and keep the generated `worker-configuration.d.ts` plus `wrangler.types.env` in the checkout.
- `onfire.alkinum.com` and `support.alkinum.io` are attached to the same Worker, the Worker surface guard is verified, and Cloudflare Access is enforced on the ToB hostname.
- Before enabling MCP for standard clients, add narrow Cloudflare Access path
  exceptions for `/.well-known/oauth-*`, `/api/tob/auth/oauth2/register`,
  `/api/tob/auth/oauth2/token`, `/api/tob/auth/oauth2/revoke`, and `/mcp`.
  Keep consent, account management, and the rest of ToB behind Access. The
  current production probe confirms these machine paths still receive Access
  `302` responses until those exceptions are configured. Migrations `0017`
  through `0022` and the matching Worker bundle are deployed; existing OAuth
  connections must authorize again after `0018`.

## Known Follow-up

- PDF/DOC/DOCX uploads are stored in R2, but text extraction and chunk embedding still need a Worker-safe processing pipeline. Knowledge entries are fully embedded now.
- Migrate `middleware.ts` to `proxy.ts` only after OpenNext supports Next 16 Node Proxy. Until then, keep domain routing Web API-only; Node-only proxy features are not required by OnFire.
