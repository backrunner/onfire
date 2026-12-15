# Current Requirements

## Ticket Numbers

- Allocate immutable, positive numeric ticket numbers atomically in D1 across
  the instance. Numbers start at 1 and are never reused after deletion.
- Backfill old tickets chronologically without changing UUIDs or reply links.
  UUIDs remain internal/API identifiers; reads add `number`, and creation adds
  `ticketNumber` beside the existing `ticketId`.
- Display numbers in ToB/ToC, search suggestions, notifications and email
  templates (`{{ticket_id}}`). Search accepts `123` and `#123` within live scope.
- Keep old UUID email markers and RFC headers working. Numeric markers must
  enforce the same product and current customer email checks as old threads.

## RBAC And Scope

- Keep SuperAdmin > TenantAdmin > ProductAdmin > TeamAdmin > Agent.
- Enforce permission and data scope at every API boundary; UI hiding is never authorization.
- SuperAdmin is global, TenantAdmin tenant-scoped, ProductAdmin limited by `user_products`, TeamAdmin and Agent team-scoped.
- SuperAdmin and TenantAdmin may start a read-only preview of a strictly lower-role user in their scope. The browser session stays the actor; APIs overlay the target's live role and tenant/product/team scope. Mutations stay blocked except starting or leaving preview. MCP tokens never inherit preview. The sidebar shows a persistent preview indicator.
- Teams exist at system, tenant, and product scope. SuperAdmin manages system staff; TenantAdmin manages tenant-scope teams and agents; ProductAdmin manages only product-scope teams and memberships. The configuration landing is role-specific: SuperAdmin sees system administration, TenantAdmin is sent to their tenant page, and ProductAdmin sees only assigned products with no tenant tabs. TeamAdmin and Agent have no management entry.
- Notification policies live on tenant/product configuration tabs and scoped team pages. Only TeamAdmin has a first-level Notifications entry for their own teams.
- Split product lifecycle from product configuration: `product.manage` creates/deletes products, while `product.settings` reads and updates SLA, auto-close, and team associations. ProductAdmin receives only `product.settings` within `user_products` scope.
- Agents may escalate because escalation is required by the lifecycle. They may reassign only within their team when `allowReassign` is enabled.
- System AI credentials/routes are SuperAdmin-only. TenantAdmin may manage tenant AI scope; TenantAdmin and ProductAdmin may manage accessible product AI scope. Knowledge remains subject to ai.knowledge and product visibility.
- AI assistant ticket context must pass `assertTicketVisible` before reaching a model.
- Reject deletion of a tenant, product, or team with dependent records using HTTP 409.
- Validate every submitted tenant/product/team association on create and update. SuperAdmin bypasses visibility scope, never tenant-integrity checks.
- Product creation may omit `tenantId`; the API assigns the creator's tenant as the default. An explicitly submitted tenant remains subject to the same existence, permission, and tenant-integrity validation.

## Dashboard WebMCP

- Register explicit, schema-described browser tools only inside authenticated
  Dashboard pages. Prefer native `window.toolManager` with
  `naturalLanguageProperties` and support earlier `document.modelContext`
  and `navigator.modelContext` registration APIs. Signal readiness during
  asynchronous registration where supported.
- Tool discovery follows the effective user's permissions; preview identities
  expose only reads. Each invocation verifies live identity and then uses the
  normal ToB API with server-side RBAC, target scope and business validation.
- Cover structured ticket, product, type/form version, staff, email,
  notification and AI/knowledge administration. Keep form schemas complete and
  immutable version semantics identical to interactive saves.
- Invalidate stale callbacks on role/scope/identity changes, logout, session
  expiry and page departure. Refresh Dashboard data after writes without
  turning a UI refresh failure into a retryable mutation failure.
- No arbitrary URL/method proxy, cross-origin credential bridge or expanded
  remote OAuth grant. Unsupported browsers continue to work normally.
- Browser setup, tool families, exclusions and examples live in
  `.agents/WEBMCP_INTEGRATION.md`.

## Account Security

- The account page exposes one security-settings entry. Password changes, Passkey management, and authenticator TOTP management live inside that modal instead of separate page forms.
- ToB authentication endpoints use D1-backed fixed-window abuse controls before Better Auth dispatch: per-IP one-minute and 15-minute limits, a normalized per-account password-attempt bucket, bounded request bodies, and fail-closed behavior when the limiter is unavailable. Expired login buckets are purged by the scheduled scan; responses are non-cacheable and do not reveal whether an account exists.
- ToB login supports password and Passkey. Password sign-in for a TOTP-enabled account must complete the Better Auth second-factor challenge before a session is created; recovery codes remain available as the fallback.
- Passkeys use the exact `BETTER_AUTH_URL` hostname as the WebAuthn RP ID and its origin as the allowed origin. Registration requires an authenticated session, and users may list, rename, and delete only their own credentials.
- TOTP enrollment requires the current password and a verified first code. Recovery codes are shown only when generated, trusted-device state lasts 30 days, and disabling or regenerating TOTP credentials requires the current password.

## Account API Keys

- Account API keys must grant explicit operation IDs, enforced on the exact HTTP
  method and resolved route, with default-deny coverage for new/unknown endpoints.
- Effective access intersects the key grant, live account RBAC and resource scope,
  and optional selected products. System/tenant/staff/personal administration
  requires account mode; a product-restricted key cannot widen its resource mode.
- Check public reply versus internal note, initial assignment versus reassignment,
  and status-based reopening at their actual operation branches. Bulk assignment
  requires the separate reassignment grant for already assigned tickets. Compare
  ticket state inside assignment/status/public-reply transactions so concurrent
  changes cannot bypass those branches or leave partial history/replies/mail intents.
- Keys require a future expiry within 365 days; only hashes are persisted. Return
  plaintext once, support immediate irreversible revocation, and prohibit renewal
  of the same credential. Owners can shorten expiry or replace grants in-session.
- Reject stale concurrent grant/expiry edits, and recheck the verified key snapshot
  before entering a handler. Revocation prevents subsequent authorization decisions;
  it cannot cancel an operation already authorized and in progress.
- Key management is owner-session-only with canonical Origin on writes. Preview,
  account keys and other bearer types cannot mint keys or operate account security.
- Explicit Authorization never falls back to cookies. Rate limits fail closed,
  429 includes Retry-After, and all credential responses are non-cacheable.
- Publish authenticated capability discovery for AI clients; preserve host routing,
  normal API lifecycle behavior and safe secret projections. Provide a portable
  onfire-api skill using that discovery contract.
- New product keys default to a 90-day lifetime (maximum 365 days); legacy null
  expiry remains supported. Rotation preserves expiry; revocation is irreversible.
  Expiring a product key prevents issuance but does not revoke existing customer JWTs.

## MCP OAuth Delegation

- Serve MCP only on the ToB surface at the canonical `BETTER_AUTH_URL` `/mcp`
  resource. Publish RFC 9728 protected-resource metadata and RFC 8414
  authorization-server metadata from that same origin. Derive every advertised
  issuer and endpoint locally; malformed canonical configuration or provider
  metadata must fail closed with a non-cacheable 503.
- Use OAuth 2.1 authorization code flow for public clients with mandatory PKCE
  S256, optional refresh tokens through `offline_access`, refresh rotation,
  dynamic client registration, and token revocation. Do not expose OAuth
  userinfo, introspection, privileged client-administration, or internal consent
  endpoints through the public auth catch-all.
- Keep protocol scopes separate from business delegation. `onfire:mcp` permits
  access to the MCP resource; the durable application grant separately records
  atomic OnFire permissions and selected business resources. `offline_access`
  requests refresh-token issuance; it is not a protected-resource scope and
  must not appear in the MCP `WWW-Authenticate` challenge.
- Support `tickets:read`, `tickets:reply`, `tickets:update_status`,
  `tickets:update_priority`, `tickets:assign`, `tickets:reassign`,
  `tickets:escalate`, `tickets:close`, `settings:read`, and `settings:write`.
  Register only tools allowed by the effective atomic permissions, and require
  the matching atomic permission again inside every operation before any
  database read or mutation.
- A user may grant only permissions available to their current role. Every MCP
  request recomputes effective permissions from the stored grant and live RBAC;
  ticket and product access must also pass the normal live tenant, product, and
  team scope checks. Agent reassignment must query the current agent-team
  membership and team policy immediately before use instead of trusting the
  request-start team snapshot.
- Resource mode is either all currently accessible resources or an explicit
  union of selected tenants and products. A selected tenant covers only products
  the user can access in that tenant, including later accessible products; a
  selected product covers only that product. Unknown persisted modes and empty
  selected grants fail closed.
- Reauthorization must invalidate every prior access and refresh token for the
  user/client before replacing its grant in the same D1 batch. Account-side
  revocation must invalidate both token types, delete protocol consent, and mark
  the application grant revoked in one batch.
- Bind authorization codes, access tokens, and refresh-token families to the
  exact application-grant version approved by the user. Unbound or stale
  families fail closed. Browser logout must not revoke a valid delegated token;
  live user existence, RBAC, and business scope are still checked per request.
- Every interactive authorization request must reopen the OnFire consent page,
  even when protocol consent already covers the same scopes and resource, so
  users can replace atomic permissions and resource selections. Preserve
  `prompt=none` as non-interactive and never inject consent into it.
- Require one exact canonical `/mcp` resource indicator on authorization and
  token requests and in explicit DCR resource metadata. Bound DCR metadata,
  callback count, string lengths, request bodies, methods, media types, and
  public request rates before the OAuth plugin persists or processes input.
  Revalidate the provider-signed consent query's response type/mode, scopes,
  resource, callback shape, parameter cardinality, and PKCE S256 structure in
  the OnFire consent API. Access tokens must contain only unique `onfire:mcp`
  and optional `offline_access` scopes.
- Accept OAuth callbacks only over HTTPS or exact HTTP loopback hosts
  `localhost`, `127.0.0.1`, and `[::1]`; reject private-use schemes,
  non-loopback HTTP, credentials, fragments, and noncanonical loopback aliases.
  Revalidate every persisted callback whenever a client is used. Native clients
  may vary the port of an otherwise exact HTTP loopback callback; other
  callbacks require exact registered-string matching.
- Validate the `Origin` header on every `/mcp` method before rate limiting or
  bearer lookup. A missing header remains valid for native clients; a present
  header must equal the canonical ToB origin or receive HTTP 403.
- Evaluate encoded and normalized path variants in the Worker surface guard so
  encoded API, discovery, and MCP paths cannot cross the ToB/ToC boundary.
- Continue using dynamic client registration as the public-client fallback.
  Do not enable Client ID Metadata Documents until the Workers transport can
  pin an approved DNS result for the full fetch and reject redirects; ordinary
  `fetch` leaves a DNS-rebinding SSRF gap.
- The ToB consent page must use existing zinc theme, light/dark and bilingual
  controls, responsive spacing, atomic permission checkboxes, read-only/full
  presets, tenant/product selection, an explicit full-access warning, and the
  validated callback hostname. Loopback callbacks require an additional local
  device warning. The account page must list effective connected-application
  access and support confirmed immediate revocation.
- OAuth authorize/token/register/revoke, `/mcp`, consent-context, and connected-
  application responses must use `Cache-Control: no-store` and
  `Pragma: no-cache` on both success and failure paths.
- When Cloudflare Access protects the ToB hostname, create narrowly scoped path
  exceptions for OAuth discovery, DCR/token/revoke, and `/mcp`; standard clients
  cannot complete machine-to-machine protocol calls through an interactive
  Access challenge. Keep `/admin/*` and the remaining `/api/tob/*` protected.

## Ticket Lifecycle And SLA

- Manual single/bulk and MCP closure default to customer notification. An
  explicit boolean `notifyCustomer: false` suppresses only the customer closure
  email; preserve staff policies, history and the notification choice in audit.
  Reject stale closure snapshots without history or notification side effects.
- New tickets start only the accept SLA. Reply SLA begins when an agent is assigned and resets on reassignment or escalation.
- A public agent reply clears the first-reply deadline. A later customer reply changes the ticket back to processing but must not resurrect a completed first-reply SLA.
- Dashboard, list, search, warning, and breach logic must use the same current-state SLA predicate; stale deadlines are never counted as overdue.
- ToC ticket create, reply, and escalate operations require the configured rate limit and Turnstile verification.

## Ticket Types And Form Versions

- Define ticket types before forms. Types belong to one product and form a tree of at most three levels.
- Any active type with an active current form version is selectable in ToC, including a parent that also has children. ToC never asks the customer to select or understand a template.
- A type owns at most one form series. Every save creates the next immutable version and makes it current immediately; there are no drafts.
- Previously current versions remain valid for already-open forms until an administrator irreversibly invalidates them with an audited reason. The current version cannot be invalidated while the form remains active.
- Tickets pin `ticketTypeId`, optional `templateVersionId`, and the submitted type-path snapshot. Renaming, moving, archiving, or invalidating configuration never changes historical ticket rendering.
- Types and forms use archive/restore instead of physical deletion. A parent with active children cannot be archived.
- Resolve assignment from the selected type to its nearest routed ancestor, then the tenant default team. Every product owns a hidden, non-deletable `unclassified` fallback type.
- Tenant administrators may maintain reusable ticket-type preset trees with the same three-level limit. Product administrators may copy an active preset subtree into an accessible product; copied types have no live preset linkage and evolve independently.
- Internal operational states belong to one exact product ticket type and support boolean or finite-select controls. They are visible only in ToB, never in ToC form selection or submission metadata.
- Internal-state definitions archive instead of deleting. Existing ticket values remain readable after archive, archived definitions cannot be changed on tickets, and every value mutation writes an `internal_state_changed` history record.

## Product Languages And Translation

- A product has one default authored-content language and a supported language
  set that must include it. English and Chinese are currently supported. A
  multi-language product cannot be enabled unless the effective `translation`
  AI task has an enabled credential route.
- Treat product default language as immutable after the first non-system ticket
  type is authored. Base type/form fields are written in that language;
  `*I18n` companions hold translated display strings. Never translate field
  keys, option values, conditions, or customer metadata values.
- Tenant ticket-type presets use English base text plus language companions.
  Copying a preset into a product rebases base and companion fields to the
  destination product's default/supported languages without retaining a live
  preset relationship.
- ToC language resolution is explicit `?lang=` then `onfire-lang` cookie, then
  supported `Accept-Language`, then product default. The portal switcher offers
  only the product's supported languages and is absent for a single-language
  product. Type trees and immutable forms are projected on every language
  change while preserving the selected type and compatible draft values.
- Preserve authorial ticket/reply text in base columns and cache translations
  separately. Translate a valid Web/email ticket only after spam, support,
  identity, form, type, routing, and other business validation succeeds, but
  before any ticket insert. A required translation failure returns/retries as a
  temporary failure and must not create a partially translated ticket.
- Split oversized ticket and reply text at stable text boundaries before model
  calls, detect the source language once, and reuse it for later chunks. For
  oversized rich text, translate text nodes in bounded batches and reconstruct
  them around the sanitized local tags so links and images are not model-owned.
  Every chunk must succeed before a ticket or reply is inserted; usage is
  recorded per underlying model call.
- Public customer, inbound-email, ToB agent, and MCP replies complete their
  required translation before insertion. Internal notes skip translation.
  Rich reply translation must be sanitized before storage. Outbound customer
  email reuses the stored customer-language projection.
- Customer-facing ticket and reply APIs return exactly one resolved projection.
  They must never expose translation dictionaries, language-detection data,
  alternate originals, internal notes, or AI-only fields. ToB may show the
  product-default translation with an explicit original disclosure and may
  disclose an agent reply's customer-facing translation for review.

## ToB Interaction

- Ticket workspace sorting lives in the list header and URL. Support priority
  first (default), updated time in both directions and created time in both
  directions. Sort before pagination with numeric ticket-number tie breakers;
  changing sort resets page and bulk selection while retaining filters.
- Top search is a ticket suggestion combobox. Suggestion click opens the ticket; Enter opens `/admin/search?q=...`.
- Prefetch primary admin routes and suggested tickets. Avoid server navigation for local tab-only state.
- Product selectors render a clear disabled state when no product exists.
- Mutable rows require discoverable edit actions; destructive actions remain separated in the row menu.
- Management form save handlers must rerun their field validators and submit only validator-normalized payloads; button state and native input constraints are not sufficient validation.
- Grid siblings and empty/error/loading states use stable equal heights.
- Discarding unsaved email settings restores the persisted product snapshot; revisiting the settings tab must not report a transient initialization difference as unsaved.
- Keep title-to-content spacing compact in management, email, and AI forms.
- Ticket and customer search match email and `externalId`; external-ID-only customers use a safe label and never render a `mailto:null` action.
- Notification policy dialogs keep save/cancel visible while the form body scrolls, report validation beside the affected field, and confirm before discarding changed drafts.
- Notification compliance stays compact by default: missing recipients are searchable, collapsible, and revealed in bounded batches rather than rendered as one unbounded list.

## Runtime Routing

- One Worker continues to route ToB and ToC through `src/middleware.ts` until OpenNext supports Next 16 Node `proxy.ts`.
- Middleware must remain limited to Web/Edge-compatible APIs. Do not move authentication, database access, filesystem work, or other Node-only logic into this layer.
- Preserve exact host matching, admin-domain rewrites, ToC admin redirects, and API/static bypass behavior with middleware tests.
- Reserve `/support` as the reverse-proxy mount. The upstream proxy preserves the prefix; OnFire maps only ToC pages, `/api/toc`, scoped static assets, the icon, and service worker. Never expose ToB pages or APIs below this prefix.
- Keep reverse-proxied portal traffic same-origin. Do not add wildcard or reflected CORS; direct cross-origin browser APIs remain unsupported.
- Enforce the same surface split at the Worker edge: ToC hosts cannot reach `/api/tob/*`, and ToB hosts cannot reach `/api/toc/*`. Middleware API bypass must not weaken this guard.
- Public configuration uses `admin.example.com` (ToB) and `support.example.com` (ToC) placeholders. Operators must set matching build-time and runtime domains for their own two Custom Domains. Both web surfaces share the application Worker; the separate email agent is transport-only. The main Worker owns cron and inbound queue processing. See `docs/DEPLOYMENT.md`.
- Scope the reverse-proxy service worker to `/support/`; it must never control the product origin root.

## Customer Identity

- Keep API-key JWT issuance for server integrations, and support Product Identity Resolver v1 for browser portal bootstrap.
- Remote credentials are short-lived opaque values delivered in the URL fragment, never user PII or a reusable API key.
- Resolver calls are server-side POST requests authenticated with a sealed product Bearer secret. Require public HTTPS port 443, deny redirects and local/IP endpoints, limit response size and timeout, and validate the response schema.
- Internal customer JWTs contain only `sub`, `productId`, and `tenantId`. `withCustomerAuth` must load the current D1 customer and verify customer/product/tenant consistency before exposing email, external ID, or level.
- A customer email is optional when a non-empty product-scoped `externalId` is available. Every label and notification path must handle that absence explicitly.
- Keep network and credential-specific rate limits separate so a reverse proxy's shared egress IP cannot block all product users.

## AI

- Language providers: OpenAI, OpenRouter, Anthropic, Google, xAI, DeepSeek.
- TypeSafe Jev is a decision provider for prescreening and dedicated spam filtering. Use its native
  System One API for spam/support probabilities, candidate type selection and
  fixed support tags; do not present it as a generative provider. Validate all
  typed answers before credential success and preserve raw judgments/model
  versions for audit. Inbound rejection applies each adverse probability
  independently to the product strictness threshold; uncertain type choices
  retain the unclassified fallback. See `docs/TYPESAFE.md`.
- The independent `spam` task accepts TypeSafe, Hugging Face text classification,
  and `onfire-decision-v1` HTTPS endpoints for open or commercial decision models.
  Reuse encrypted scoped credentials, inheritance, failover and usage accounting.
  HF spam and genuine-support labels must be distinct and explicitly mapped;
  never infer the meaning of LABEL_1 or assume ham means a genuine ticket.
  Tenant/global spam settings select AI and own ordered suspect/spam probability
  thresholds. Enabling AI requires an enabled route for that scope. The gate covers customer
  web/API tickets and replies plus new mail/matched replies before insertion.
  Score both spam and lack of genuine support intent. Spam, suspect and unavailable
  verification block admission: mail enters quarantine, web/API returns 400 or 503.
  Contextual thanks and confirmations remain valid; internal notes never enter
  provider context. Disabled spam settings still skip this gate.
  See `docs/DECISION_SPAM.md`.
- OpenAI persists `responses` or `chat`; default to Responses, retain Chat for compatible gateways.
- Embedding providers: OpenAI, OpenRouter, Qwen/DashScope, Jina AI, Cohere, Google.
- Rerank providers: OpenRouter, Cohere and Jina AI. Every route must use a model matching its text, embedding, or rerank capability; provider-specific catalogs are fetched and exact model capabilities are verified by the server before assignment.
- OpenRouter discovery combines text, embeddings and `models?output_modalities=rerank` catalogs. Model pickers search IDs and display names independently of the selected model; retain manual custom IDs, refresh and keyboard selection. Embedding models with incompatible or unverified index dimensions remain visible with an explanation and cannot be selected from the list.
- Store provider credentials independently from task routing so one encrypted credential can be reused by multiple AI functions.
- Each AI task owns an ordered credential route with a model per route entry. Runtime calls skip disabled or cooling-down credentials and try the next configured entry after a provider failure.
- When a failed credential has another available route entry, place it in a configurable cooldown. Do not cooldown the final credential, and never repeat a successful provider call because health bookkeeping failed.
- Embedding dimensions follow the bound Vectorize index (currently 1024, maximum 1536), discovered via describe. Adapters request and validate that length and finite values; never pad/truncate locally. Models, endpoints, and dimensions define isolated coordinate spaces; fallback credentials must match. Effective route changes automatically queue durable, leased knowledge rebuilding, including inherited routes. Pending entries remain available through scoped D1/rerank fallback. The knowledge tab shows progress and offers manual rebuilding. See `.agents/EMBEDDING_MIGRATION.md`.
- Store and query vectors in product namespaces, with a scoped D1 fallback. Knowledge retrieval reranks a bounded candidate set when a rerank route exists and preserves vector/D1 order when reranking is unavailable or fails.
- Every language provider treats a successful HTTP response with an empty completion as a protocol error; do not store or display an empty model answer as success.
- A feature that depends on an AI task cannot be enabled until that task has at least one enabled credential route. Email AI filtering requires configured prescreening credentials; knowledge mutations require configured embedding credentials. Enabling an AI task itself requires at least one assigned credential.
- AI credentials and task routes exist at system, tenant, and product scope. Tenant and product routes default to the parent scope and can independently override it, including selecting parent-scope credentials. Runtime resolution walks product → tenant → system.
- Every AI call writes a detail usage event and increments daily token rollups for the system, tenant, and product dimensions of that request, regardless of which scope owns the key. Retention is configurable in days and defaults to permanent; expired detail and daily rows are purged by the scheduled scan.
- Task routes use one compact row per credential/model assignment. Usage rollups
  distinguish credential, provider and model, with input/output/total tokens and
  request counts. The usage view supports credential/model filters and daily
  details. Recover historical model attribution from retained events; keep any
  unrecoverable remainder explicitly unknown without altering recorded totals.

## Email

- Per-product inbound, outbound, template, and log settings live on the product configuration page. There is no separate first-level Email menu.
- Configuration and custom templates are per product.
- Missing custom templates use system defaults. Custom templates support email-safe HTML and documented variables.
- Template authoring uses a locally bundled Monaco HTML editor. The editor loads only when a template is opened, starts with formatted HTML, and offers format/minify toolbar actions plus keyboard shortcuts. Quick variables insert at the current selection, template tokens are highlighted, and the editor must not depend on a CDN at runtime.
- User-correctable validation and HTTP 4xx feedback use warning toasts; authorization, network, and server failures use error toasts.
- Preview and delivery share the same renderer; user-controlled variables are escaped.
- Preview uses a sandboxed iframe with no scripts, forms, external requests, or same-origin access.
- Email Routing trusts the SMTP envelope and consumes the raw stream once.
- Normalization trims plain text before choosing it. A blank plain-text MIME part must fall back to the sanitized HTML-derived content instead of creating an empty ticket or reply.
- Cloudflare Email Sending uses `SEND_EMAIL` and sends HTML plus text.
- Outbound replies propagate `In-Reply-To` and `References` through every provider. Maileroo uses the v2 structured email API and stores its returned reference ID.
- Run deterministic local spam checks before external or AI work: duplicates, empty content, upstream spam verdicts, strict SPF/DKIM failures, automated/bounce/list mail, and sender rate limits.
- Support an optional external spam classifier at global or tenant scope. Built-in adapters cover Postmark SpamCheck, Akismet, OOPSpam, and Stop Forum Spam; a custom HTTPS endpoint must speak the onfire-spam-v1 JSON contract shown in the settings UI. Tenant configuration overrides or disables the global default; a configured filter holds suspect and verification failures for manual review rather than admitting mail.
- External spam endpoints are sealed-credential outbound fetch sinks: public HTTPS/443 only, no redirects, bounded timeout/body, and strict response validation.
- New inbound email uses one AI prescreening call for spam/support judgment, type selection, and ticket insights. Invalid or low-confidence type choices fall back to the product's `unclassified` type.
- Spam and non-support results enter a recoverable quarantine with stage, provider, score, reason, and release audit. Releasing a new thread requires an explicit ticket type; replies retain the original ticket type.

## Filtered Input Review

- Spam settings show the last 30 days of blocked web/API tickets and replies,
  verification failures, and recoverable inbound mail in one paginated table.
- List rows distinguish content, customer/product, source/time and a concise
  filter explanation. Review bounds long content in a reader; formatted/plain
  text and submitted fields switch in place. Decision probabilities use labeled
  values inside a collapsed disclosure. Restored results use a labeled ticket
  link button; restoration actions/errors remain visible outside the reader.
  Review images use small thumbnails and a lightbox with previous/next and Escape
  controls. Remote images load only when explicitly opened, without a referrer.
- AI filtering selects existing AI credentials and compatible models through
  the shared spam-task editor. Do not collect another model API key in spam
  settings or maintain a separate credential/route store.
- Read/detail/restore require `spam.config` and live tenant/product scope.
  Preview cannot restore. Raw webhook payloads and credentials are never exposed;
  review renders sanitized rich content without automatically loading remote images.
- Restore new input as a ticket and replies on their original open ticket. Retain
  original web form/version/metadata and revalidate current customer, type, form,
  routing and translation. Only the filtering decision is bypassed.
- Require a restoration note; new mail also requires a product-owned ticket type.
  Retain actor/time/reason and result links. Commit web restoration audit with the
  ticket/reply, reject stale reply state and prevent duplicate restoration side effects.
- Provide separate REST account-key/WebMCP read/detail/restore operations. Existing
  OAuth MCP grants do not expand. Old discarded web/API content is unavailable.

## Notifications

- Users own their notification endpoints and secrets. Products never store recipient email addresses, device keys, bot tokens, chat IDs, or webhook URLs.
- Every system user starts with an enabled email endpoint configured from their account email. Existing users without an email endpoint are backfilled, while later endpoint changes remain user-controlled.
- Resolve policies in order: tenant defaults, the ticket’s current team, then product overrides. The event product executes the result. Never merge every team associated with a product.
- Every scope can add policies, override an inherited policy as a whole, or disable it locally. Removing an override restores inheritance. Retain disabled policies through resolution so a lower-level disable masks its parent. Block deleting roots that still have overrides.
- Delivery rules select events, channels, and current assignee, current ticket team, all agents in scope, a specific team, or a specific agent. Delivery restricts recipients to the event product’s live active agents.
- Requirements select events and mandatory channels for all agents in scope, a team, or a specific agent. They directly participate in delivery. Compliance shares the delivery inheritance resolver; product compliance can select a team context.
- Resolve policies to active support agents and then to their enabled personal endpoints. Deduplicate overlapping rules and requirements by recipient plus endpoint.
- Persist a failed delivery log when a selected or mandatory endpoint type is missing; never silently discard a required notification.
- Endpoint credentials are sealed with `AUTH_SECRET`, omitted from API responses, and editable with blank-secret preservation.
- A user may send a test through only their own saved endpoint. Email endpoint tests require a product visible to that user so delivery uses that product's outbound provider; test sends do not create ticket notification logs.
- Supported endpoint types are email, PushDeer, Bark, ntfy, Telegram, Discord, Slack, Microsoft Teams, Feishu, DingTalk, and WeCom. Keep provider definitions and factories centralized so new channels do not change product policy storage.
- Email endpoints send through the event product's outbound provider. Slack, Teams, Discord, Feishu, DingTalk, and WeCom endpoints use bounded HTTPS webhook requests; Feishu and DingTalk support optional signed-robot secrets.
- Notification administration requires `notification.manage` and live owner scope. TenantAdmin manages their tenant; ProductAdmin manages assigned products and product-owned teams; TeamAdmin manages their own teams. System teams are outside the inheritance chain. Every authenticated user maintains only their own endpoints. Preview remains read-only.
- Product API-key operations keep their existing authority. Tenant/team notification operations need separate explicit grants and account resource mode. Reject mixed owner IDs and foreign targets.

## Customer Session Expiry

- Customer JWTs are valid for 24 hours and the token endpoint returns `expiresIn` in seconds.
- Products may configure a homepage URL and an optional expired-session deep-link URL. The deep link wins; the homepage is the fallback.
- On 401, ToC clears the JWT but retains only the product ID long enough to load the public, HTTP(S)-validated return destination. Concurrent 401s must not erase that product context.

## Runtime Configuration And Release Gates

- Configure `TURNSTILE_SECRET` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` together. A server secret without a build-time site key fails closed; leaving both unset disables Turnstile intentionally.
- Keep `pnpm-lock.yaml`, `wrangler.types.env`, and generated `worker-configuration.d.ts` reproducible in a clean checkout. `wrangler.types.env` contains names and empty values only.
- After a Wrangler binding or variable change, regenerate `CloudflareEnv` and require `pnpm cf-typegen --check` in CI.
- Before a release, require frozen install, generated-type check, TypeScript, tests, OpenNext build, Drizzle consistency, fresh local migration apply, Wrangler dry-run, production dependency audit, and startup profiling.
- Deployment, remote D1 migration, Cloudflare resource creation, secret changes, and commits remain explicit operator actions.

## Open-source Distribution

- OnFire source is Apache-2.0; retain `LICENSE`, `NOTICE`, and third-party notices.
- Public configuration uses example domains/resource IDs. Never commit local
  deployment configuration, secrets, customer data, database exports or raw mail.
- README setup and deployment instructions must describe shipped source, including
  optional-service limits; historical planning is not evidence of a shipped SDK.
- Regenerate the full installed dependency-license inventory after dependency
  changes, including optional native packages. Bundled distributions require
  upstream license/NOTICE retention and applicable MPL/LGPL obligations.

## Subdomain Email Agent

- Product support subdomains may use Cloudflare Email Routing/Sending while apex MX remains on Stalwart.
- Main and independent email Workers spool raw MIME to R2 and queue only references; main owns ticket processing and cron.
- Configured agent senders use a durable D1 outbox, an outbound Queue, exact address/product ownership and a restricted RPC gateway. Public reply mail intents commit with the reply.
- At-least-once deliveries use deduplication, atomic claims and persisted receipts. Confirmed sending updates reply/notification flags; ambiguous outcomes require operator verification before resend.
- Keep raw email/receipts for 30 days and Queues/DLQs for 14 days. See `.agents/EMAIL_AGENT_INTEGRATION.md` for deployment and recovery.
