# OnFire - Modern Ticket System

OnFire is a minimalist modern ticket system designed to enable users to quickly create tickets while providing development teams with a convenient dashboard for viewing and managing tickets with comprehensive permission management.

## Tech Stack

- **Runtime**: Node.js 22.17+ (22/24/26+) + Cloudflare Workers
- **Framework**: Next.js 16 (App Router) + OpenNext/Cloudflare
- **Database**: Cloudflare D1 (SQLite) + Drizzle ORM
- **Authentication**: Better Auth + scoped account API keys (ToB REST) + OAuth 2.1 (MCP) / JWT + product API keys (ToC)
- **ToB Account Security**: Password + Passkey login, with optional authenticator TOTP, trusted devices, and recovery codes
- **ToB Login Protection**: D1-backed atomic limits before authentication: 30 requests/IP/minute, 100 requests/IP/15 minutes, and 10 password attempts/normalized email/15 minutes (including successful attempts). Account keys use HMAC; unknown accounts follow the same policy. TOTP and recovery codes share Better Auth's 10-failure/15-minute account lockout. Limiter failures reject authentication, 429 responses include `Retry-After`, and scheduled maintenance purges expired login counters.
- **Frontend**: React 19 + TypeScript
- **UI Components**: shadcn/ui (zinc theme)
- **Styling**: Tailwind CSS 4
- **AI**: OpenAI/OpenRouter/Anthropic/Google/xAI/DeepSeek language models + OpenAI/OpenRouter/Qwen/Jina/Cohere/Google embeddings + OpenRouter/Cohere/Jina reranking + Cloudflare Vectorize

Current status and task requirements live in `.agents/STATUS.md` and `.agents/REQUIREMENTS.md`. Development and visual rules live in `.agents/DEVELOPMENT.md` and `.agents/DESIGN.md`.

UI metadata uses label/value groups, alignment and responsive spacing rather
than middot/bullet-delimited text. Activity records separate action, actor/details
and time; state, language and version use small semantic badges. See
`.agents/DESIGN.md` for the shared information hierarchy patterns.
Read `.agents/GUARD.md` before accepting UI changes; the OnFire development skill
links the same review checks.
UI labels and built-in system explanations follow the selected language without
appending translations. Review views preserve customer and provider-authored
originals; normal visual fixtures use one language at a time.

## Project Structure

```
onfire/
├── src/
│   ├── app/
│   │   ├── (toc)/                    # ToC routes (customer portal)
│   │   │   ├── page.tsx              # Home/ticket submission
│   │   │   └── layout.tsx
│   │   ├── admin/                    # ToB routes (admin dashboard)
│   │   │   ├── page.tsx              # Dashboard
│   │   │   ├── tickets/
│   │   │   ├── management/
│   │   │   ├── account/
│   │   │   ├── login/page.tsx
│   │   │   ├── install/page.tsx
│   │   │   └── layout.tsx
│   │   ├── api/
│   │   │   ├── tob/                  # ToB API routes
│   │   │   │   ├── auth/[...all]/route.ts
│   │   │   │   ├── tickets/route.ts
│   │   │   │   ├── dashboard/route.ts
│   │   │   │   └── admin/[...path]/route.ts
│   │   │   └── toc/                  # ToC API routes
│   │   │       ├── tokens/route.ts
│   │   │       ├── tickets/route.ts
│   │   │       └── webhooks/[...path]/route.ts
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/                   # Shared components
│   │   ├── ui/                       # shadcn/ui components
│   │   ├── tob/                      # ToB-specific components
│   │   └── toc/                      # ToC-specific components
│   ├── lib/
│   │   ├── db.ts                     # D1 database client
│   │   ├── auth.ts                   # Better Auth config
│   │   ├── auth-client.ts            # Client-side auth
│   │   ├── types.ts                  # Shared types and RBAC
│   │   ├── i18n.tsx                  # Internationalization
│   │   └── utils.ts
│   ├── services/                     # Business logic
│   │   ├── allocation.ts
│   │   ├── email/
│   │   └── notification/
│   ├── drizzle/
│   │   └── schema.ts
│   ├── locales/                      # i18n
│   │   ├── en.ts
│   │   └── zh.ts
│   └── middleware.ts                 # Multi-domain routing
├── drizzle/
│   └── migrations/                   # Database Migration Files
├── public/
├── package.json
├── next.config.ts
├── wrangler.jsonc
├── open-next.config.ts
├── drizzle.config.ts
└── tsconfig.json
```

## Architecture

OnFire is divided into two parts:

### ToB (To Business) - Internal Management System

Backend management system for internal support teams, including:
- Ticket processing and management
- Customer information viewing
- Team and personnel management
- Product and template configuration
- Dashboard statistics

### ToC (To Customer) - Customer Portal

Ticket submission and query system for end users, including:
- Ticket submission page
- Ticket list and detail viewing
- Ticket reply functionality

Both systems are served by a single Cloudflare Worker via OpenNext, with multi-domain routing handled by Next.js middleware.

### Account API Keys - REST Automation

The account page issues `ofk_` bearer keys for explicit management API operations.
Grants intersect live RBAC, tenant/product/team membership and optional selected
products on every request. Expiry is mandatory (maximum 365 days), editing cannot
extend it, and revocation is irreversible. Key management and account security
remain browser-session-only; preview cannot manage keys. Public replies/internal
notes and assignment/reassignment have separate grants. Status-based reopening
requires the reopen grant too, and bulk reassignment requires `reassign_ticket`.
Concurrent grant/expiry edits use compare-and-set checks. Assignment, status and
public-reply transactions reject stale ticket state without recording side effects.
Unknown methods/routes and static/dynamic aliases
fail closed. `GET /api/tob/api-key` discovers effective operations and input schemas.
Use `.agents/skills/onfire-api/SKILL.md` for account automation and `docs/API_KEYS.md`
for credentials, limits, compatibility and deployment. Product keys remain ToC-only;
new ones expire (90-day default), rotation preserves expiry, and legacy null-expiry
keys are preserved until explicitly constrained or revoked.

### MCP - OAuth Delegation

OnFire exposes a stateless Streamable HTTP MCP server at `/mcp` on the ToB
hostname. MCP clients authenticate through OAuth 2.1 authorization code flow
with PKCE S256. The user grants atomic ticket and product-setting capabilities,
then limits them to all currently accessible resources or selected tenants and
products. Protocol and integration details live in `.agents/MCP_INTEGRATION.md`.

### WebMCP - Logged-in Dashboard Automation

Authenticated Dashboard pages register permission-filtered `onfire_*` browser
tools for tickets, products, ticket types and immutable forms, staff, email,
notifications, AI routes and knowledge. They use the current Better Auth browser
session and the existing scoped ToB APIs. Every execution verifies live identity;
preview mode exposes reads only. Logout/expiry and page departure invalidate
tools, and writes revalidate Dashboard data. Registration prefers
`window.toolManager` and falls back to `document.modelContext` or
`navigator.modelContext`. Unsupported browsers retain the normal UI. This does not expand the separate OAuth `/mcp`
grant or expose an unauthenticated bridge. See `.agents/WEBMCP_INTEGRATION.md`.

The checked-in configuration uses `support.example.com` (ToC) and
`admin.example.com` (ToB) as deployment placeholders. Replace them with your
own Custom Domains and matching runtime/build-time domain variables. Cloudflare
Access can protect the admin hostname; the Worker edge guard independently
rejects cross-surface APIs. The web surfaces share one Worker. The current source
also includes `workers/email-agent` for queue-backed Cloudflare mail transport,
with restricted `MailAgentGateway` access and no D1 or application secret on the
agent. The main Worker owns cron and inbound queue processing. See
`docs/DEPLOYMENT.md` for bindings, migration and deployment order.

---

## RBAC Role Permission System

### Role Hierarchy

```
SuperAdmin
    └── TenantAdmin
            └── ProductAdmin
                    └── TeamAdmin
                            └── Agent
```

### Business Hierarchy

```
Tenant
    ├── TicketTypePreset (up to 3 levels; copied into products)
    ├── Team (tenant scope) → Agent membership
    ├── Product ←→ Team  [Many-to-Many; tenant or product teams]
    │       │
    │       ├── Team (product scope) → Agent membership
    │       ├── TicketType (up to 3 levels)
    │               ├── InternalState (ToB-only boolean/select)
    │               └── TicketTemplate
    │                       └── TemplateVersion (immutable)
    │       └── ProductKey (API Key)
    │
    └── Team
            └── Agent (Support Agent)
```

System-scope teams exist outside any tenant and are SuperAdmin-only.

### Permission List

| Permission | SuperAdmin | TenantAdmin | ProductAdmin | TeamAdmin | Agent |
|------------|:----------:|:-----------:|:------------:|:---------:|:-----:|
| ticket.read | ✓ | ✓ | ✓ | ✓ | ✓ |
| ticket.write | ✓ | ✓ | ✓ | ✓ | ✓ |
| ticket.assign | ✓ | ✓ | ✓ | ✓ | - |
| ticket.escalate | ✓ | ✓ | ✓ | ✓ | ✓ |
| ticket.close | ✓ | ✓ | ✓ | ✓ | ✓ |
| ticket.reassign | ✓ | ✓ | ✓ | ✓ | - |
| ticket_type.read | ✓ | ✓ | ✓ | ✓ | - |
| ticket_type.write | ✓ | ✓ | ✓ | - | - |
| ticket_type.route | ✓ | ✓ | ✓ | ✓ | - |
| ticket_type.preset.read | ✓ | ✓ | ✓ | - | - |
| ticket_type.preset.write | ✓ | ✓ | - | - | - |
| template.read | ✓ | ✓ | ✓ | - | - |
| template.write | ✓ | ✓ | ✓ | - | - |
| ticket_template.read | ✓ | ✓ | ✓ | - | - |
| ticket_template.write | ✓ | ✓ | ✓ | - | - |
| team.manage | ✓ | ✓ | ✓ | - | - |
| product.manage | ✓ | ✓ | - | - | - |
| product.settings | ✓ | ✓ | ✓ | - | - |
| tenant.manage | ✓ | - | - | - | - |
| user.manage | ✓ | ✓ | - | - | - |
| role.manage | ✓ | ✓ | - | - | - |
| customer.read | ✓ | ✓ | ✓ | ✓ | - |
| customer.write | ✓ | ✓ | ✓ | - | - |
| agent.profile | ✓ | ✓ | ✓ | ✓ | ✓ |
| email.config | ✓ | ✓ | ✓ | - | - |
| spam.config | ✓ | ✓ | - | - | - |
| notification.manage | ✓ | ✓ | ✓ | ✓ | - |
| ai.config | ✓ | - | - | - | - |
| ai.knowledge | ✓ | ✓ | ✓ | - | - |

### Key Concepts

- **Agent**: The lowest permission user role in the system
- **Support Agent**: The assignment target for tickets, separate from system user accounts
- Administrators can also become support agents; the ability to reply to tickets is independent of RBAC permissions
- `product.manage` controls product lifecycle operations such as creation and deletion. `product.settings` controls scoped product configuration such as SLA, auto-close, and team associations.
- `template.read`/`template.write` guard email templates (legacy naming; ticket form schemas use `ticket_template.*`).
- ProductAdmin access is limited by `user_products`; IDs submitted for tenant, product, or team associations must belong to the same tenant even for SuperAdmin requests.
- Configuration landing is role-specific. SuperAdmin sees system administration. TenantAdmin is sent to their tenant page and never sees the global tenant list. ProductAdmin sees only assigned products and never tenant tabs. TeamAdmin and Agent have no management entry.
- SuperAdmin and TenantAdmin can preview a strictly lower-role user in their scope. The session stays the actor; APIs overlay the target's live role and scope. Writes are blocked except starting or leaving preview. The sidebar shows a persistent preview indicator.
- Tenant and product administrators manage teams and agents in their own scope. Product administrators may attach existing tenant users to product teams but cannot change global agent level or active state.

---

## MCP OAuth Delegation

- The protocol scopes are `onfire:mcp` and optional `offline_access`. The latter
  requests a refresh token; it is not a protected-resource challenge scope.
  Business authority is stored separately as an OnFire grant and is never
  inferred from either protocol scope alone.
- Atomic permissions are `tickets:read`, `tickets:reply`,
  `tickets:update_status`, `tickets:update_priority`, `tickets:assign`,
  `tickets:reassign`, `tickets:escalate`, `tickets:close`, `settings:read`, and
  `settings:write`.
- Effective authority is the intersection of the stored grant, the user's live
  RBAC permissions, the user's live tenant/product/team scope, and the selected
  delegated tenant/product resources. Role or membership loss narrows access
  immediately without waiting for token expiry.
- Selecting a tenant delegates accessible products in that tenant, including
  products gained later while the role still permits them. Selecting a product
  delegates only that product. "All accessible resources" follows the user's
  live role scope.
- Tools are registered only when their atomic permission is effective. Ticket
  and settings operations also recheck that permission before database access.
  Ticket mutations reuse the normal state machine, SLA, assignment, event, and
  notification behavior; settings tools expose no stored secrets. Agent
  reassignment rechecks current team membership and policy at mutation time.
- Reauthorization replaces the old grant and invalidates its access and refresh
  tokens in one D1 batch. Account-side revocation also removes OAuth consent so
  the next connection requires a fresh authorization decision.
- Authorization codes and both token types are bound to the exact grant version
  approved by the user. Browser logout does not revoke delegated tokens, while
  live user, RBAC, tenant, product, and team scope continue to apply immediately.
- Interactive authorization always revisits the fine-grained consent page so a
  user can change atomic permissions or delegated resources. OAuth
  `prompt=none` remains non-interactive.
- OAuth discovery follows RFC 8414 and RFC 9728. Public clients use dynamic
  client registration, authorization code plus refresh token grants, opaque
  bearer tokens, and mandatory PKCE S256. The exact resource indicator is the
  canonical ToB `BETTER_AUTH_URL` plus `/mcp`. CIMD is intentionally disabled
  until Workers can pin a validated DNS result across the metadata fetch; DCR
  remains the supported fallback without exposing a DNS-rebinding SSRF path.
- Authorization-server discovery endpoints are derived only from canonical
  configuration. Signed consent requests are independently revalidated for
  exact resource, supported unique scopes, code/query response, callback shape,
  parameter cardinality, and PKCE S256. Bearer tokens reject unknown or repeated
  scopes.
- OAuth callbacks use HTTPS or exact HTTP loopback hosts only: `localhost`,
  `127.0.0.1`, and `[::1]`. Private-use schemes and non-loopback HTTP are
  rejected, persisted client metadata is revalidated at use time, and only
  native HTTP loopback callbacks may vary their registered port.
- `/mcp` allows requests without `Origin` for native clients, but any present
  `Origin` must exactly match the canonical ToB origin before rate limiting or
  bearer lookup. OAuth, MCP, consent, and connected-application responses are
  never cacheable. The consent page displays the validated callback hostname
  and warns for local loopback callbacks.
- Invalid canonical MCP/OAuth configuration fails before D1 or provider access.
  The Worker also checks decoded and normalized path variants when enforcing the
  ToB/ToC API, discovery, and MCP boundary.

---

## Ticket Lifecycle

### Ticket Numbers

User-facing ticket references use immutable, positive decimal numbers (`#123`).
D1 assigns them atomically across the instance on every ticket insert and never
reuses a deleted ticket's number. Migration `0033_ticket_numbers.sql` backfills
existing tickets by creation time, then UUID. UUIDs remain internal relationship
and API route identifiers. Ticket reads include `number`; creation returns
`ticketNumber` alongside `ticketId`. UI, search, notifications and the
`{{ticket_id}}` email variable use the numeric number. Inbound subjects accept
numeric and legacy UUID markers, always checking the product and current customer
email; validated RFC thread headers take precedence.

### Status Flow

```
New
  ↓ [Accept]
Processing
  ↓ [Reply]
Replied
  ↓ [Customer replies] → Processing
  ↓ [Timeout/Manual close]
Closed

Any status → [Escalate] → Escalated
Closed → [Reopen] → Processing (reply SLA restarts when assigned)
```

Moving a ticket to `replied` (single, bulk, or MCP) requires an existing public
agent reply; otherwise the transition is rejected.

Manual single/bulk closure and MCP closure default to notifying the customer.
`notifyCustomer: false` skips only the customer closure email; staff notification
policies and the closure audit still run. The choice is recorded in history,
and stale concurrent closure requests cannot emit another closure event.
The workspace offers priority-first, updated-time and created-time sorting;
sorting runs before pagination, uses ticket numbers to break ties, and persists
in the URL. Changing sort resets pagination and bulk selection.

### Rich-Text Replies and Inline Images

- Agent (ToB) and customer (ToC) replies use a shared TipTap editor (bold,
  italic, strike, lists, quote, code, link, inline image). Markdown is not
  used; replies persist `content` (plain text) plus sanitized `contentHtml`.
- All stored reply HTML passes `sanitizeRichHtml` (strict allowlist) at write
  time — composer payloads, customer portal replies, and inbound mail alike.
  Views render stored HTML directly; never render unsanitized markup.
- Inline images upload via `POST /api/tob/tickets/:id/attachments` or
  `POST /api/toc/tickets/:id/attachments` (PNG/JPEG/GIF/WebP ≤ 5MB, verified
  by magic bytes; SVG is rejected). Blobs live in R2 and are served publicly
  at `/api/attachments/[id]` under an unguessable 128-bit key so email clients
  can load them; outbound mail absolutizes these URLs against the public ToC
  origin. Non-image email attachments and `cid:` images are filtered out.
- `{{reply_content}}` injects the sanitized reply HTML verbatim in outbound
  HTML mail (plain text part uses `content`).

### Product Languages And Translation

- Products have one immutable authored-content default language and may enable
  English and Chinese portal languages. Enabling more than one language
  requires an effective Translation AI credential route. Once authored ticket
  types exist, the default language cannot change.
- Ticket type and immutable form-version base text uses the product default
  language. `*I18n` companions contain only display text; field keys, option
  values, conditions, and submitted metadata remain language-neutral. Tenant
  presets use English base text and are rebased when copied into a product.
- ToC resolves product content language from explicit `?lang=`, then the
  language cookie, supported `Accept-Language`, and finally product default.
  The language switcher shows only product-supported choices and is hidden for
  single-language products.
- Ticket and reply base columns preserve the author's original text.
  Translation JSON is cached separately. Valid Web/email tickets translate
  after filtering and form/routing validation but before insertion. Public
  Web, email, ToB, and MCP replies likewise complete required translation
  before insertion; internal notes never invoke translation.
- Customer ticket APIs project exactly one resolved language and never expose
  translation maps, detected-language metadata, alternate originals, internal
  notes, or AI fields. ToB keeps the original available for audit and shows the
  customer-facing reply translation as a disclosure. Outbound email reuses the
  stored customer-language projection instead of translating again.

### Status Descriptions

| Status | Description |
|--------|-------------|
| new | Newly submitted ticket, awaiting acceptance |
| processing | Agent has accepted, currently processing |
| replied | Agent has replied, awaiting customer feedback |
| escalated | Ticket has been escalated to a higher-level agent |
| closed | Ticket is closed, no longer accepting customer replies; agents can still add internal notes and reopen |

### Priority Levels

| Priority | Description |
|----------|-------------|
| high | High priority, process first |
| medium | Medium priority, default |
| low | Low priority |

### SLA Management

Product administrators can configure different SLA timeframes for each priority:

- **Accept SLA** (slaAcceptMinutes): Time allowed to accept a ticket after creation
- **Reply SLA** (slaReplyMinutes): Time allowed for first reply after acceptance

Overdue tickets are marked as breached in the system and displayed with alerts on the Dashboard.
Unassigned tickets do not start reply SLA. Assignment, reassignment, and escalation start or reset it; the first public agent reply clears it. A later customer reply does not reactivate that completed first-reply deadline, and read-side overdue queries count only deadlines valid for the current ticket state.

### Auto-Close Configuration

Product administrators can configure automatic ticket closure:

- **Auto-Close Timeout** (autoCloseMinutes): Minutes of customer inactivity before auto-closing a ticket in "replied" status
- When set, tickets in "replied" status will be automatically closed if the customer doesn't respond within the configured time
- Set to `null` to disable auto-close for a product

---

## Ticket Assignment Mechanism

### Auto-Assignment Rules

1. The customer selects a product-owned ticket type; the form version is hidden from the customer
2. The system resolves the nearest team route from the selected type through its ancestors
3. If no type route matches, it uses the tenant's default team
4. Selects an agent within the team using load balancing algorithm

### Load Balancing Algorithm

```
Sorting Rules:
1. Current pending ticket count (ascending)
2. Agent level (descending)
```

### Ticket Escalation

Lower-level agents can escalate tickets they cannot handle:
- Escalation finds a higher-level agent within the current team
- Auto-assigns based on load balancing algorithm
- Ticket status changes to escalated after escalation

### Reassignment

Team administrators can control whether agents can reassign tickets:
- If allowed, agents can reassign to others within the current team
- Reassignment resets SLA timers

---

## Notification System

OnFire supports multi-channel notifications to keep agents informed about ticket events.

### Notification Channels

| Channel | Description |
|---------|-------------|
| Email | Email notifications via configured provider |
| PushDeer | iOS/macOS push notifications |
| Bark | iOS push notifications |
| ntfy | Open-source push notification service |
| Telegram | Telegram bot notifications |
| Discord | Discord webhook notifications |
| Slack | Slack incoming webhook notifications |
| Microsoft Teams | Teams Adaptive Card webhook notifications |
| Feishu | Feishu custom bot notifications with optional signing |
| DingTalk | DingTalk robot notifications with optional signing |
| WeCom | WeCom robot notifications |

### Notification Events

Tenant, team, and product notification rules and requirements can match these events:

| Event | Description |
|-------|-------------|
| ticket_created | New ticket has been created |
| ticket_assigned | Ticket assigned to an agent |
| ticket_reassigned | Ticket reassigned to a different agent |
| ticket_escalated | Ticket escalated to higher-level agent |
| ticket_expiring | Ticket SLA is about to breach (fired once, 30 min before the deadline; tickets that breach without a prior warning are notified at breach time) |
| customer_replied | Customer has replied to a ticket |
| ticket_closed | Ticket has been closed |

### Delivery Model

- Every system user owns their receiving endpoints. Endpoint credentials and destinations are configured from the user's account and are not stored on products.
- Every system user starts with an enabled email endpoint configured from their account email. Backfill only users who have no email endpoint, and preserve later user changes to endpoint state.
- Tenant defaults are inherited by the ticket’s current team, then overridden by the product. Delivery resolves this complete chain for the event product; unrelated associated teams are never merged.
- Each scope can add a policy, override an inherited policy as a whole, or disable it locally. Removing an override restores inheritance. Parents with remaining overrides cannot be deleted.
- A delivery rule selects trigger events, channel types, and recipients: current assignee, current ticket team, all agents in scope, a specific team, or a specific agent. Delivery restricts recipients to the event product’s live active agents.
- A requirement declares mandatory channel types for all agents in scope, a team, or a specific agent on selected events. Requirements participate directly in delivery and expose compliance gaps using the same inheritance resolver.
- Rules and requirements resolve to active support agents, then send through each matching enabled personal endpoint. Overlapping policies deduplicate the same endpoint.
- Missing required or selected endpoints are recorded as failed notification logs instead of being silently skipped.
- Email endpoints use the event product's configured outbound email provider. Other endpoint types use their provider-specific APIs or webhooks.
- Policies and compliance live on tenant/product configuration tabs and scoped team notification pages. Product settings can preview the chain for a selected team. TeamAdmin configures only their own teams; ProductAdmin configures assigned products and their product-owned teams. System teams are outside the chain. `/admin/notifications` routes administrators to configuration and provides TeamAdmin’s own-team entry.

---

## Email System

OnFire supports ticket creation and communication via email, including:
- **Inbound Email**: Receive emails via webhooks, automatically create tickets
- **Outbound Email**: Automatically send email notifications when agents reply
- **AI Filtering**: Use LLM to filter spam/junk, prevent invalid ticket creation

### Inbound Email Flow

```
Email arrives → Webhook receives → Security check (SPF/DKIM)
    ↓
Spam check → Is spam → Log, don't create ticket
    ↓
Reply detection → Is reply → Add to existing ticket
    ↓ New email
AI Classification → Support request → Create ticket
                  → Non-support → Log, don't create ticket
```

Optional external spam classification runs after local checks and before AI.
Built-in adapters are Postmark SpamCheck, Akismet, OOPSpam, and Stop Forum Spam.
A custom HTTPS endpoint must speak the `onfire-spam-v1` JSON contract.

### Outbound Email Providers

| Provider | Type | Description |
|----------|------|-------------|
| Resend | API | Modern email API |
| SendGrid | API | Enterprise email service |
| Mailgun | API | Developer-friendly |
| Maileroo | API | Simple and easy to use |
| SMTP | Protocol | Generic SMTP server |
| Cloudflare Email | Worker binding | Native Cloudflare Email Sending, no API key |

Outbound replies preserve email threading with `In-Reply-To` and `References` headers. Maileroo sending uses its v2 structured email endpoint (`/api/v2/emails`).

### Email Configuration

Each product's inbound, outbound, template, and log settings live on that
product's configuration page. `/admin/email` redirects there and is not a
first-level sidebar destination.

Each product can be independently configured:
- **Inbound Address**: Address for receiving support emails
- **Outbound Provider**: Choose email sending service
- **Sender Info**: Sender name and email
- **Email Templates**: Customize notification email content
- **AI Filtering**: Enable only after the Ticket Prescreening task has an
  enabled AI credential route

### Filtered Input Review

Review separates a bounded content reader from filtering evidence and restoration
controls. Formatted content, plain text and submitted fields switch in place;
model/score evidence expands on demand. Compact list rows use a labeled ticket
button for restored results. Images use a thumbnail strip and keyboard-accessible
lightbox rather than expanding inside the body.
AI filtering reuses the existing spam-task credential/model editor, including
Jev and inherited/fallback credentials; it never collects a second model API key.

The system/tenant spam settings include a paginated table of inputs filtered in
the last 30 days: existing inbound email quarantine and web/API submissions.
Only `spam.config` administrators within live product/tenant scope can read or
restore entries; preview is read-only. Detail reads retain complete original
text and sanitized rich content. Image references are separated from review HTML;
remote images remain placeholders until explicitly opened, with no referrer sent.
New email requires an explicit product ticket type. Web/API restoration retains
its original type, immutable form version, metadata and customer identity;
customer replies return to their original open ticket. Restoration bypasses the
filter decision only, rechecks business validity and translation, records actor,
reason and result, and uses the normal routing/SLA/notification flow. Duplicate
restoration cannot create another ticket/reply. Migration `0036_filtered_inputs.sql`
must precede the Worker release; previously discarded web/API content cannot be
backfilled. REST account-key and WebMCP tools expose separate read/restore grants.

### Customer Portal Return URLs

Each product may configure:
- **Product Homepage URL** (`homepageUrl`): fallback destination when a customer session expires
- **Expired-session Return URL** (`portalReturnUrl`): optional deep link used before the homepage

Customer JWTs are valid for 24 hours (`expiresIn: 86400`). After a 401, the ToC portal clears the token, retains only the product ID, loads the safe public return configuration, and guides the customer back to the product. Only `http://` and `https://` URLs are accepted; if neither URL is configured, the portal falls back to its own root.

### Customer Portal Reverse Proxy And Identity

- A product may proxy `/support` and all descendants to this Worker without stripping the prefix. Next assets remain isolated under `/support/_next`; ToB routes below `/support` are denied.
- Reverse-proxied browser requests are same-origin. CORS is intentionally not enabled for unrelated origins.
- Product Identity Resolver v1 accepts a short-lived opaque credential from `#credential=...`, calls the configured product HTTPS endpoint from the server, and then signs an internal customer JWT.
- Internal customer JWTs contain only `sub`, `productId`, and `tenantId`; email, external ID, and level are hydrated from D1 for every request.
- The complete proxy contract, nginx/Worker examples, and identity protocol are documented in `.agents/TOC_INTEGRATION.md`.

### Email Template Types

| Template Type | Trigger |
|---------------|---------|
| ticket_created | Ticket created successfully |
| ticket_replied | Agent replied to ticket |
| ticket_closed | Ticket closed |
| ticket_escalated | Ticket escalated |

### Template Variables

```
{{ticket_id}}      - Ticket ID
{{subject}}        - Ticket subject
{{customer_name}}  - Customer name
{{customer_email}} - Customer email
{{agent_name}}     - Agent name
{{reply_content}}  - Reply content
{{product_name}}   - Product name
```

### Generic Inbound Webhook

OnFire provides a generic inbound email webhook, allowing users to use any email routing service (Zapier, Make, custom scripts, etc.) to forward emails to the system.

**Endpoint**: `POST /api/toc/webhooks/inbound`

**Authentication Methods** (choose one):
1. Bearer Token: `Authorization: Bearer <webhook_secret>`
2. HMAC Signature: `X-Webhook-Signature: sha256=<hmac_signature>`
   - Signature calculation: `HMAC-SHA256(request_body, webhook_secret)`

**Payload Format**:
```json
{
  "from_email": "customer@example.com",    // Required: Sender email
  "to_email": "support@yourcompany.com",   // Required: Recipient email (configured inbound address)
  "subject": "Issue title",                // Required: Email subject
  "body_plain": "Email body...",           // Optional: Plain text content
  "body_html": "<p>Email body...</p>",     // Optional: HTML content
  "from_name": "Customer Name",            // Optional: Sender name
  "message_id": "<unique-id@mail.com>",    // Optional: Message ID (for deduplication)
  "spf_result": "pass",                    // Optional: SPF check result
  "dkim_result": true,                     // Optional: DKIM check result
  "is_spam": false                         // Optional: Whether it's spam
}
```

**Note**: At least one of `body_plain` or `body_html` is required.

**Generate Webhook Secret**:
```
POST /admin/email-config/:productId/webhook-secret
```
Returns a newly generated webhook secret. Store it securely.

### Cloudflare Email Routing

Cloudflare Email Routing delivers inbound mail to the main Worker or the
independent `workers/email-agent` Worker. Both persist raw MIME and the SMTP
envelope in R2, then enqueue a reference for the main Worker to parse and process
through the existing inbound pipeline. Product subdomains can use Cloudflare MX
while the apex domain keeps Stalwart. Cloudflare-routed mail needs no webhook
secret.

Configured agent senders use a D1 outbox and outbound Queue. Public ToB/MCP
replies persist a mail intent in the reply transaction; cron repairs interrupted
rendering/enqueue. The agent sends through Cloudflare Email Sending and saves a
receipt before confirming via the main Worker's restricted `MailAgentGateway`
RPC. It has no D1 binding or application secret. Reply and notification delivery
flags update on confirmation, and ambiguous sends remain `uncertain` for operator
review. Exact address/product bindings prevent cross-product use. Deployment,
retention, DLQ replay and limitations are documented in
`.agents/EMAIL_AGENT_INTEGRATION.md`.

### Provider Inbound Webhooks

Maileroo Inbound Routing posts the full parsed message (recipients, headers,
stripped/plain bodies) to `/api/toc/webhooks/maileroo`. Maileroo cannot send
custom headers, so authenticity is established by calling the one-shot
`validation_url` in the payload; only `https://inbound-api.maileroo.net` URLs
are accepted and a `{success: true}` response is required.

Resend's `email.received` webhook at `/api/toc/webhooks/resend` carries
metadata only and is verified with the product's Svix signing secret
(`whsec_…`, stored as `inboundWebhookSecret`). The body is then pulled from
`GET https://api.resend.com/emails/receiving/{email_id}` using the product's
Resend API key (`inboundApiKey`, sealed). Non-`email.received` events are
acknowledged with 200 and ignored.

Stalwart is supported through two product-scoped endpoints using the generated
webhook secret. Configure its DATA-stage MTA Hook at
`/api/toc/webhooks/stalwart/:productId/mta-hook` with Bearer authentication;
the endpoint rebuilds the raw MIME message from Stalwart's headers and
`contents`, then runs the normal inbound pipeline. Configure Stalwart's
Telemetry Webhook at `/api/toc/webhooks/stalwart/:productId/events` with the
same secret; it verifies the native `X-Signature` Base64 HMAC-SHA256 header and
acknowledges supported `message-ingest.*`, `delivery.*`, and `smtp.*` events
for observability. Telemetry events do not contain the complete MIME body and
do not create tickets; MTA Hook DATA events are the ticket-ingestion path.

A blank plain-text MIME alternative falls back to usable HTML-derived text; it never overwrites valid content with an empty body.

Custom product templates use the same escaped variable renderer for preview and delivery. Template authoring uses a locally bundled Monaco HTML editor that lazy-loads when a template opens, formats HTML by default, provides format/minify actions and shortcuts, and supports cursor-aware quick-variable insertion with highlighted `{{variable}}` tokens. Email settings discard restores the persisted product snapshot when the settings tab is revisited, and secret drafts clear after a successful save. Preview runs in a sandboxed iframe with scripts and external requests disabled. User-correctable validation and HTTP 4xx feedback use warning toasts; authorization, network, and server failures use error toasts.

---

## AI System

- Use the installed `.agents/skills/typesafe-ai/SKILL.md` when working on
  TypeSafe/Jev capabilities. Read its live API and question guidance before
  changing the integration.
- TypeSafe Jev uses native System One typed decisions for prescreening and dedicated spam filtering,
  including fixed-label tagging and inbound spam/support/type classification.
  It is not a text-generation, translation, embedding or rerank provider.
  Decision routes retain scoped credentials, failover, cooldown and usage;
  raw probabilities and resolved model versions remain in internal audit JSON.
  The `spam` task also supports Hugging Face classification and custom decision
  endpoints. Spam and genuine-support labels are explicit. Enabled filtering
  blocks all non-ticket customer intake before web/API/email writes, including
  suspect decisions and verification failures. Email is quarantined for review;
  web/API returns localized 400/503. Reply context excludes internal notes.
  Configuring a spam model route does not activate admission: separately enable
  global/tenant spam filtering. Settings show the saved effective filter and
  tenant inheritance independently of model-route readiness.
  See `docs/DECISION_SPAM.md` for
  activation, probability thresholds and endpoint contracts.
  See `docs/TYPESAFE.md` for setup, thresholds, limits and evaluation.

- Dashboard assistant sessions use `ticket-<ticketId>` and recheck current ticket
  visibility for both history and generation; a session cannot be reused with
  another ticket. Failed completions do not persist an unmatched user message.
- Prescreening and email verdicts validate model output before credential
  success. Invalid embedding dimensions/values and rerank responses trigger
  credential failover. Email classification failures remain best-effort.
- Pre-reply context excludes internal notes and defaults to the customer's
  language. AI screening/suggestion writes do not reset ticket inactivity.
- Rich reply translation keeps sanitized HTML structure, links and images
  locally and translates text nodes only. Image-only replies skip translation;
  repeated HTML sanitization preserves escaped text without double encoding.
- Product-only AI calls resolve their owning tenant for usage accounting;
  retention also purges tenant aggregates and tenants without products.
- Language tasks (`agent`, `prescreening`, `prereply`, `translation`) support OpenAI, OpenRouter, Anthropic, Google, xAI, and DeepSeek.
- OpenAI explicitly selects `responses` or `chat`; new configurations default to Responses API.
- Embedding is separate and supports OpenAI, OpenRouter, Qwen/DashScope, Jina AI, Cohere, and Google. Models must support the dimension of the bound Vectorize index, discovered at runtime.
- Reranking is separate and supports OpenRouter, Cohere and Jina AI. Knowledge retrieval reranks a bounded candidate set and preserves vector/D1 order when no rerank route is configured or reranking fails.
- OpenRouter discovery reads text, embedding and `models?output_modalities=rerank` catalogs. Shared model pickers search by ID/display name without changing the selected model, support keyboard selection and manual custom IDs, and show disabled explanations for incompatible or unverified embedding dimensions.
- Provider-specific model catalogs are fetched with each provider's required authentication and pagination. Route saves persist server-verified text, embedding, or rerank capability metadata for catalog-listed models; models outside the catalog are accepted when name-based classification matches the task capability (custom embedding models request the bound index dimension), while catalog-listed models with the wrong capability or incompatible dimensions stay rejected.
- Catalog and TypeSafe screening fetches use `redirect: "manual"` and reject non-2xx responses. Cloudflare Workers does not implement `redirect: "error"`; do not replace this with automatic redirect following. Preset model sources and refresh behavior are recorded in `docs/AI_MODELS.md`.
- Provider credentials are stored once in an encrypted credential pool and can be reused by multiple AI tasks.
- Each task has an ordered credential route and a model per route entry. Provider failures fall through to the next available credential; failed credentials enter their configured cooldown only when another route entry is available.
- Adapters request the bound Vectorize index dimension (currently 1024 in production). Runtime validates dimensions and finite values; hashed product/model namespaces isolate coordinate spaces.
- Embedding model/endpoint/dimension changes trigger a durable, leased, retryable knowledge rebuild in the scheduled scan. Fallback keys must share the same coordinate space. Knowledge settings expose rebuild progress and manual retry. See `.agents/EMBEDDING_MIGRATION.md` for dimension changes and index replacement.
- Knowledge mutations synchronize Vectorize. AI assistant and pre-reply use semantic retrieval with scoped D1 fallback.
- System AI credentials and routes require SuperAdmin. Tenant and product scopes can manage their own credentials, inherit the parent route, or select parent-scope keys. Product knowledge requires `ai.knowledge` plus product scope.
- Every AI call records token usage events and daily rollups at system, tenant, and product dimensions. Retention is configurable in days and defaults to permanent.
- AI task assignments render as compact single rows. Daily usage distinguishes
  credentials, providers and models; the usage UI provides filtered totals and
  daily details with input/output tokens. Migration `0031_ai_usage_models.sql`
  recovers retained historical events and leaves expired-detail remainders
  explicitly unattributed while preserving totals.
- Credentials and task routes are scoped to system, tenant, or product. Product and tenant routes may inherit the parent route or select parent-scope credentials. Usage events and daily token rollups are recorded for system, tenant, and product dimensions and rotate by the configured retention.
- Successful HTTP responses with empty provider completions are treated as protocol failures across all language adapters.

---

## API Structure

### ToB API (`/api/tob`)

Authentication: Better Auth browser session, or an `ofk_` account Bearer key for
explicitly granted operations. Account/security and key-management APIs remain
session-only. See `docs/API_KEYS.md` and `GET /api/tob/api-key` for the live contract.

```
# System
GET  /health              - Health check
GET  /me                  - Get current user info and permissions
POST /preview             - Start a read-only preview of a lower-role user
DELETE /preview           - Leave preview identity

# Authentication
POST /auth/email/sign-in  - Email login
POST /auth/email/sign-up  - Email registration
POST /auth/change-password - Change password

# Better Auth Account Security
POST /auth/sign-in/email                 - Password sign-in; may return a TOTP challenge
GET  /auth/passkey/list-user-passkeys   - List current user's Passkeys
POST /auth/passkey/*                     - Register, rename, delete, or authenticate a Passkey
POST /auth/two-factor/*                  - Enable, verify, disable TOTP, or manage recovery codes

# MCP OAuth Provider
GET  /auth/oauth2/authorize              - Authorization code request (PKCE S256)
POST /auth/oauth2/token                  - Authorization code or refresh exchange
POST /auth/oauth2/register               - Dynamic public-client registration
POST /auth/oauth2/revoke                 - Access or refresh token revocation
GET  /oauth/authorize                    - Load scoped consent context
POST /oauth/authorize                    - Accept or deny scoped consent
GET  /oauth/grants                       - List current user's connected MCP applications
DELETE /oauth/grants/:id                 - Revoke a connected MCP application

# Installation
GET  /install/status      - Check if initialization is needed
POST /install/finalize    - Complete initialization setup

# Dashboard
GET  /dashboard           - Get dashboard statistics
GET  /search              - Advanced scoped ticket search
GET  /search/suggest      - Scoped ticket suggestions for quick navigation

# Ticket Management
GET    /tickets           - Ticket list (filters + pagination)
GET    /tickets/:id       - Ticket details (with timeline)
POST   /tickets/:id       - Reply to ticket (content, internal)
POST   /tickets/:id/status    - Update status
PATCH  /tickets/:id/internal-states - Update a ToB-only internal state value
POST   /tickets/:id/assign    - Assign/reassign
POST   /tickets/:id/priority  - Change priority
POST   /tickets/:id/close     - Close ticket
POST   /tickets/:id/escalate  - Escalate ticket
POST   /tickets/bulk/status   - Bulk update status
POST   /tickets/bulk/assign   - Bulk assign
POST   /tickets/bulk/close    - Bulk close

# Admin
GET/POST/PATCH/DELETE /admin/tenants      - Tenant management
GET/POST/PATCH/DELETE /admin/products     - Product management
GET/POST/PATCH/DELETE /admin/teams        - Team management
GET/POST/PATCH/DELETE /admin/ticket-types - Ticket type tree management
GET/POST/DELETE       /admin/ticket-types/:id/template - Versioned form management
GET/PATCH/DELETE      /admin/ticket-types/:id/team-route - Type routing
GET/POST/PATCH/DELETE /admin/ticket-type-presets - Tenant preset-tree management
POST                  /admin/ticket-type-presets/apply - Copy preset subtree into a product
GET/POST/PATCH/DELETE /admin/ticket-types/:id/internal-states - ToB-only state definitions
GET/PATCH             /admin/users        - User management
GET/PATCH             /admin/agents       - Agent management
GET                   /admin/customers    - Customer query
GET/POST              /admin/product-keys     - API key management
POST                  /admin/product-keys/:id/rotate - Rotate key

# AI Configuration (Admin)
GET/POST/PATCH/DELETE /admin/ai/config       - Per-task model configuration
GET/POST/PATCH/DELETE /admin/ai/knowledge    - Product knowledge entries
GET/POST/DELETE       /admin/ai/documents    - Product knowledge documents

# Email Configuration (Admin)
GET/POST/PATCH        /admin/email-config     - Email config management
GET/POST/PATCH/DELETE /admin/email-templates  - Email template management
GET                   /admin/email-logs/inbound  - Inbound email logs
POST                  /admin/email-logs/inbound/:id/release - Release quarantined email
GET                   /admin/email-logs/outbound - Outbound email logs
GET/PATCH             /admin/spam-filter - Global or tenant external spam service
GET                   /admin/spam-filter/inputs - Recent scoped filtered inputs
GET                   /admin/spam-filter/inputs/:source/:id - Full filtered input
POST                  /admin/spam-filter/inputs/:source/:id/release - Restore with audit reason
POST                  /admin/email-config/:productId/test - Test outbound config
POST                  /admin/email-config/:productId/webhook-secret - Generate webhook secret

# Translation Drafts (Admin)
POST /admin/ai/translate-content - Batch product-scoped type/form text translation

# Personal Notification Endpoints
GET/POST              /notification-endpoints           - Current user's receiving methods
GET/PATCH/DELETE      /notification-endpoints/:id       - Current user's receiving method detail
POST                  /notification-endpoints/:id/test  - Test the current user's saved endpoint

# Notification Policies (Admin)
GET/POST              /admin/notification-rules             - Product delivery rules
GET/PATCH/DELETE      /admin/notification-rules/:id          - Product delivery rule detail
GET/POST              /admin/notification-requirements      - Mandatory receiving requirements
GET/PATCH/DELETE      /admin/notification-requirements/:id  - Requirement detail
GET                   /admin/notification-compliance         - Product endpoint compliance

# Metadata
GET  /meta/teams          - Get accessible teams
GET  /meta/products       - Get accessible products
GET  /meta/agents         - Agents of a team (assignment pickers; ticket.assign)
```

### ToC API (`/api/toc`)

Authentication: customer JWT (Bearer Token). Product API keys are accepted only
by `POST /tokens` to issue a customer JWT, not as direct ticket credentials.

```
# System
GET  /health              - Health check
GET  /whoami              - Verify current identity
GET  /portal-config       - Get safe product return URLs for expired-session guidance

# Token
POST /tokens              - Issue customer JWT using a product API key (server-to-server)
POST /identity/exchange   - Exchange a product-issued opaque credential server-side

# Ticket Types
GET  /ticket-types             - Get the active product ticket type tree
GET  /ticket-types/:id/form    - Get the current hidden form version

# Tickets
POST   /tickets           - Submit ticket
GET    /tickets           - Get user ticket list
GET    /tickets/:id       - Get ticket details
POST   /tickets/:id/reply     - Reply to ticket
POST   /tickets/:id/escalate  - Escalate ticket

# Background Tasks
POST /tasks/sla-scan      - SLA breach scan + auto-close (cron-invoked; Bearer AUTH_SECRET)

# Webhooks
POST /webhooks/maileroo   - Maileroo inbound email webhook (validation_url callback auth)
POST /webhooks/resend     - Resend inbound email webhook (Svix signature auth)
POST /webhooks/inbound    - Generic inbound email webhook (requires auth; relative to /api/toc)
POST /webhooks/stalwart/:productId/mta-hook - Stalwart DATA-stage MTA Hook (Bearer auth)
POST /webhooks/stalwart/:productId/events   - Stalwart Telemetry Webhook (X-Signature auth)
```

### MCP API

Authentication: OAuth Bearer token issued for the canonical `/mcp` resource.

```text
GET  /.well-known/oauth-protected-resource/mcp
GET  /.well-known/oauth-authorization-server/api/tob/auth
POST /mcp                  - Stateless MCP Streamable HTTP JSON-RPC
```

---

## Customer Integration

This repository does not currently include or publish an `@onfire/sdk` package.
Use the HTTP APIs and `.agents/TOC_INTEGRATION.md` for server-side API-key JWT
issuance, fragment-held credentials, and reverse-proxy integration. Do not present
historical SDK examples as an installable dependency.

---

## Database Schema

### Main Tables

| Table | Description |
|-------|-------------|
| tenants | Tenants |
| products | Products (with SLA and auto-close settings) |
| teams | Teams |
| product_teams | Product-Team association (many-to-many) |
| users | System users |
| passkey | Better Auth WebAuthn credentials owned by authentication users |
| two_factor | Better Auth encrypted TOTP secrets, recovery codes, and lockout state |
| oauth_client | Dynamically registered OAuth public clients |
| oauth_access_token | Hashed opaque MCP access-token records |
| oauth_refresh_token | Hashed opaque refresh-token records and rotation state |
| oauth_consent | OAuth protocol consent state |
| mcp_oauth_grants | Atomic permissions and delegated tenant/product resources per user and client |
| mcp_oauth_authorizations | Grant-version binding for authorization code and token families |
| agents | Support agents |
| agent_teams | Agent-Team association (many-to-many) |
| user_products | ProductAdmin-Product scope association (many-to-many) |
| ticket_types | Product-owned ticket type hierarchy and archive state |
| ticket_type_presets | Tenant-owned reusable ticket type trees |
| ticket_type_routes | Optional direct team mappings with ancestor fallback |
| ticket_type_internal_states | Product type-owned ToB-only state definitions |
| ticket_internal_state_values | Current per-ticket internal state values |
| ticket_templates | One soft-deletable form series per ticket type |
| ticket_template_versions | Immutable form versions and invalidation audit |
| templates | Read-only legacy ticket templates |
| product_keys | API keys |
| product_identity_configs | Encrypted per-product remote identity resolver configuration |
| tickets | Tickets (authorial subject/content plus cached language projections) |
| replies | Ticket replies (authorial plain/rich content plus cached language projections) |
| attachments | Inline reply images (unguessable public id, blob in R2) |
| history | Operation history |
| customers | Customer information |
| category_routes | Read-only legacy category routing rules |
| agent_profiles | Agent profiles (can differ from user info) |
| email_configs | Email configuration (per product) |
| email_templates | Email templates |
| inbound_emails | Inbound email logs |
| spam_filter_configs | Global and tenant external spam-filter configuration (built-in or custom) |
| outbound_emails | Outbound email logs |
| notification_endpoints | User-owned notification destinations and sealed credentials |
| notification_rules | Product event, recipient, and channel routing rules |
| notification_requirements | Mandatory product/team/agent receiving-channel requirements |
| notification_logs | Notification delivery logs |
| rate_limits | Fixed-window rate-limit counters for public endpoints |

Customers may be email-backed or `externalId`-only. Ticket lists, search, labels, and notification actions must handle nullable email explicitly.

---

## UI/UX Design Guidelines

### Theme

- **Color System**: zinc (neutral gray tones)
- **Supported Modes**: Light mode + Dark mode
- **SSR Theme Contract**: `onfire-theme=light|dark` is read by the server and emitted on `<html>` before hydration. First visits use a pre-paint system-preference fallback; client toggles persist cookie and localStorage together to prevent theme flashing.

### Rendering and Loading

- Authenticated layouts resolve live identity and preview scope once per SSR request and seed an identity-scoped SWR cache. Never cache private identity or page data across requests.
- Dashboard, ticket workspace and customer directory pre-render their initial data through the same scoped services as their APIs. SWR continues mount, focus and reconnect revalidation for business data.
- The ticket workspace requests `summary=true` rows; default REST list responses retain full ticket fields. Keep heavy bodies, metadata, translation maps and AI output in detail reads. Synthetic D1 batch columns require unique SQL aliases.
- Prefetch navigation on pointer or keyboard intent. Avoid eagerly downloading every sidebar destination. Product/team metadata is preloaded with relevant pages and deduplicated for one minute.
- Load ticket detail, closed preview/assistant dialogs, authentication actions and unsupported-browser WebMCP code on demand. Pass only the selected UI dictionary from SSR; load another language when selected.
- Import language cookie constants from the shared server-safe module. SSR timestamps hydrate in UTC before switching to browser-local time.
- OpenNext 1.20.13 includes Next 16.4's `preview-props.json` manifest fix upstream; the former local pnpm patch is removed. A successful build alone is insufficient: smoke-test the production Worker over HTTP after framework/adapter changes.

### Color Specifications

**Light Mode**:
- Background: white / zinc-50
- Primary actions: zinc-900
- Success state: emerald-500/600
- Warning state: amber-500/600
- Danger actions: red-500/600
- Info hints: sky-500/600
- Secondary text: zinc-400/500

**Dark Mode**:
- Background: zinc-950 / zinc-900
- Primary actions: zinc-50
- Success state: emerald-400
- Warning state: amber-400
- Danger actions: red-400
- Info hints: sky-400
- Secondary text: zinc-500/600

### Component Library

Using shadcn/ui as the base component library, including:
- Button, Input, Textarea, Select
- Card, Badge, Table
- Dialog, Sheet, Tabs
- DropdownMenu, Tooltip
- Avatar, Progress, Skeleton
- ScrollArea, Separator, Accordion

### Layout Guidelines

**ToB Admin Dashboard**:
- Collapsible left navigation bar
- Fixed top header bar
- Split view for ticket list (list + details)
- Product configuration hosts per-product email, ticket-type, access, and knowledge settings
- Page-form reset/save actions stay in normal flow after the fields, with a top divider and responsive status/actions; do not use floating save bars.
- Toasts clear the app header and preview bar, respect mobile safe areas, and follow the current theme.
- Focused OAuth consent page with atomic permission and tenant/product selectors
- Connected MCP application review and revocation on the account page
- Responsive design

**ToC Customer Portal**:
- Clean single-page application
- Top product and user info display
- Form-driven ticket submission
- Card-style ticket list

---

## Technical Requirements

1. **Security**
   - All credentials set via environment variables
   - Strict API permission checks to prevent unauthorized access
   - Turnstile CAPTCHA protection for public endpoints
   - `TURNSTILE_SECRET` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` configured together; a secret without a site key fails closed
   - D1-backed fixed-window rate limiting on public ToC endpoints (token issuance, ticket create/reply/escalate, inbound webhooks)
   - OAuth authorization requires PKCE S256 and the exact canonical MCP resource;
     DCR, token, revocation, and MCP requests are size-, media-type-, method-,
     and rate-limited; MCP uses both pre-authentication IP and post-authentication
     grant buckets
   - Cloudflare Access must leave the exact OAuth discovery, DCR/token/revoke,
     and `/mcp` machine paths reachable by standard clients while continuing to
     protect the remaining ToB surface

2. **Code Standards**
   - TypeScript strict mode
   - Well-organized directory structure with multi-level subdirectories
   - Shared type definitions in @onfire/shared

3. **Deployment**
   - Frontend and backend bundled together and uploaded to Cloudflare Worker
   - Deployment managed via Wrangler
   - D1 database migrations managed via Drizzle

---

## Environment Variables

The app runs as a single Cloudflare Worker. Secrets are set via
`wrangler secret put` (production) or `.dev.vars` (local); plain vars live in
`wrangler.jsonc`.

### Secrets

```env
AUTH_SECRET=xxx          # Better Auth secret; also signs customer JWTs and the cron task endpoint
TURNSTILE_SECRET=xxx     # Cloudflare Turnstile secret (unset = CAPTCHA disabled)
```

### Vars (wrangler.jsonc)

```env
BETTER_AUTH_URL=https://admin.example.com  # Canonical ToB, OAuth issuer, and MCP origin
JWT_ISSUER=onfire        # Customer JWT issuer
JWT_AUDIENCE=onfire-toc  # Customer JWT audience
```

### Frontend (build-time)

```env
NEXT_PUBLIC_TURNSTILE_SITE_KEY=xxx  # Pair with TURNSTILE_SECRET; leave both unset to disable
```

### Bindings (wrangler.jsonc)

- `DB` — D1 database
- `R2` — R2 bucket (AI document storage)
- `VECTORIZE` — `onfire-knowledge` index, 1024 dimensions, cosine metric
- `SEND_EMAIL` — Cloudflare Email Sending binding for the native outbound provider
- `WORKER_SELF_REFERENCE` — service binding used by the cron trigger to invoke `/api/toc/tasks/sla-scan`

- `EMAIL_STORAGE` — shared R2 bucket for inbound MIME and email transport records
- `EMAIL_INBOUND_QUEUE` — inbound jobs consumed by the application Worker
- `EMAIL_OUTBOUND_QUEUE` — outbound jobs consumed by the email agent
- `MAIN_MAIL` — email-agent-only service binding to `MailAgentGateway`

Public Wrangler files contain example deployment values. The operator's prior
configuration was preserved in ignored `wrangler.production.local.jsonc` files
beside each public config during open-source preparation. Do not deploy the
placeholders to an existing environment. Follow `docs/DEPLOYMENT.md`; historical
production records remain in `.agents/STATUS.md`.

---

## Development Commands

```bash
# Install dependencies
pnpm install

# Development mode (ToC on :3000, ToB on :3001)
pnpm dev

# Build (Next.js) / build worker bundle (OpenNext)
pnpm build
pnpm build:worker

# Type check / tests
pnpm cf-typegen --check
pnpm lint
pnpm test

# Database migrations
pnpm db:generate        # Generate migration from schema
pnpm db:migrate:local   # Apply migrations (local)
pnpm db:migrate:remote  # Apply migrations (remote)

# Local demo data (never run against remote D1)
pnpm db:reset           # Wipe local D1, migrate, seed tenant/product/admin, add sample tickets
pnpm db:seed            # Seed demo tenant/product/admin if missing
pnpm db:seed:tickets    # Insert more sample tickets (`--count 20` optional)

# Local ToB login after reset/seed: admin@local.onfire / admin

# First-deploy local validation (no remote mutation)
pnpm exec drizzle-kit check
pnpm exec wrangler deploy --dry-run
pnpm exec wrangler check startup
pnpm audit --prod

# Deploy (single Worker serving ToB + ToC)
pnpm deploy
```

## Current Predeployment Verification

The 2026-09-09 CI recovery updates the application dependencies to patched
versions and records one exact historical Gitleaks false-positive fingerprint.
Frozen install, generated binding checks, TypeScript, 92 test files / 705 tests,
both Worker builds, Drizzle metadata, 30 local migrations, deployment dry-run,
startup profiling, and desktop/mobile editor browser checks pass. Production
and full dependency audits report zero known vulnerabilities; Gitleaks scans
150 commits with no remaining findings. See `docs/OPEN_SOURCE_READINESS.md`
for the validation scope and publication follow-up, and `.agents/STATUS.md`
for the separately recorded production deployment.

## Contribution Convention

- Use `xxx(comp): desc`, for example `feat(ai): add qwen embeddings` or `fix(rbac): scope assistant tickets`.
- Do not commit, deploy, apply remote migrations, or create remote Cloudflare resources unless explicitly requested.
- The verified OpenNext Cloudflare 1.20.13 / Next 16.4.3 build uses Web API-only `src/middleware.ts`. Verify adapter support before migrating to Node `proxy.ts`; domain routing is covered by `src/middleware.test.ts`.
- Track `pnpm-lock.yaml`, `wrangler.types.env`, and generated `worker-configuration.d.ts`; regenerate types after Wrangler config changes. pnpm 11 overrides belong in `pnpm-workspace.yaml`.
