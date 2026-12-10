# MBWAY.PRO — Frontend & Design Implementation Brief

## Design direction

Create a premium fintech experience: confident, clear, modern and conversion-oriented. Avoid generic crypto visuals, excessive neon, generic AI dashboard layouts and overused purple gradients.

Research reviewed:
- OpenDesign repository: collaborative AI design workspace, reusable design systems, prototype workflow and coding-agent integration.
- Design prompts repository: 140 prompt library; relevant examples:
  - High Contrast Landing Page: Swiss editorial typography, monochrome contrast and whitespace.
  - AI System Configuration Console: technical dark operating-console patterns suitable for internal admin only.
  - Glassmorphism Dashboard: warm light SaaS dashboard with KPI hierarchy, transactions and charts.

Recommended MBWAY.PRO synthesis:
- Public landing: high-contrast editorial structure, strong typography, premium whitespace, restrained motion and a distinctive living mesh / soft gradient field used as background texture only.
- Merchant dashboard: bright, calm, data-first fintech UI; readable tables, clear balances, restrained glass surfaces, strong status hierarchy.
- Admin console: denser technical workspace; dark or neutral surfaces may be used selectively for provider/routing operations, but prioritise legibility over decorative cyberpunk styling.
- Use one shared token system across all surfaces. Keep color semantics consistent and accessible.
- Responsive first; keyboard accessible; respect reduced-motion preference.

## Public website

- Header: MBWAY.PRO identity, product, pricing, documentation, login.
- Hero: clear proposition that MBWAY.PRO provides payment routes and a simple integration experience. Do not claim unsupported provider partnerships or guaranteed settlement speeds.
- Tier cards: D0 Unlimited, D0 Limited, D3 Unlimited; display reservation price, commercial conditions and eligibility caveats.
- Quantity selector: 1 / 3 / 5 or custom quantity; calculate total in EUR.
- How it works: register → explore demo → reserve → complete onboarding/review → activation.
- Payment methods / regions: show only methods actually available and approved for the merchant's country and tier.
- Dashboard preview: use synthetic data, never real merchant data.
- FAQ, trust/security section, legal/compliance notes and footer.
- CTA: create account / explore demo / reserve.

## Merchant registration and onboarding

Allow registration and demo dashboard access before reservation payment.

Collect progressively:
- full name
- email and verified contact
- company (optional initially)
- business type and description
- monthly processing volume range
- countries of operation
- WhatsApp or Telegram (one required)
- selected tier and quantity

Do not ask for sensitive documents until required by the approved onboarding process. Keep progress saved and show missing fields.

## Reservation checkout

- Price catalog is denominated in EUR.
- Fetch a fresh FX quote server-side before creating a reservation payment.
- Show EUR base price, exchange rate/source timestamp, converted amount and final PIX amount in BRL if MisticPay PIX is the confirmed method.
- Require explicit confirmation of the BRL amount.
- Display QR code / copy-and-paste PIX instructions returned by backend.
- Poll reservation status or subscribe to status updates; never trust browser redirect alone.
- If quote expires, refresh and ask for confirmation again.
- Clearly show pending / paid / failed / expired.
- MisticPay public docs currently describe PIX in BRL and no sandbox; don't design a EUR card payment flow against that API.

## Demo dashboard

- Use realistic synthetic records with a persistent DEMO label.
- Show overview, sample transactions, wallet preview, route preview and API documentation preview.
- Disable live payment actions, production API key creation, payouts and routing changes.
- CTAs lead to finish onboarding / reserve.
- Never mix demo records with production data.

## Merchant dashboard

- Overview: gross volume, MBWAY.PRO fee, net amount, pending, available (only where legally/operationally meaningful).
- Transactions: searchable table with MBWAY.PRO references and statuses.
- Routes: merchant-friendly route names only; no underlying provider labels.
- API keys: create/revoke only after activation; show secret once.
- Webhooks: merchant endpoint management and delivery history.
- Wallet / settlements: clear pending vs available vs paid-out semantics.
- Profile and onboarding status.
- Help / AI onboarding chat.

Never display a line item called Provider Fee. Show one consolidated MBWAY.PRO fee according to the merchant's contract. Never expose Stripe, XPAY, MisticPay, internal account labels, route decisions or upstream errors.

## Admin console

Admin-only screens:
1. Overview and operations health.
2. Provider Connections:
   - Provider dropdown (Stripe initially).
   - Account Name (free text, e.g. Conta A).
   - Internal Comments.
   - Secret API Key field.
   - Publishable Key field (optional).
   - Validate & Connect action.
   - Connected status, internal account ID, country, currencies, balance snapshot, available methods, webhook status, last health check.
   - Mask secret forever after save; allow rotate/revoke, not reveal.
3. Tiers and pricing.
4. Routing policies: global, tier, merchant and currency overrides; single, threshold, weighted, manual.
5. Merchant management and activation queue.
6. Reservations and payment status.
7. Transactions and reconciliation.
8. Ledger / settlements.
9. Audit log.
10. Support inbox / AI assistant handoff.

Provider labels and internal notes may appear only in this admin console, protected by admin role and audit log.

## AI onboarding webchat

The webchat is an assistant, not an autonomous financial operator. It can answer questions, gather onboarding information, explain tiers and guide the reservation checkout. It must not activate merchants, create live credentials, change routing, view provider credentials or claim a payment is confirmed. Backend tools must be allowlisted and tenant-scoped. Human review remains mandatory.

## States and copy

Use clear merchant-facing statuses: Demo, Profile incomplete, Reservation awaiting payment, Payment confirmed, Under review, Active, Suspended. Do not expose upstream provider state names.

## Quality gates

- Mobile and desktop responsive.
- WCAG AA contrast and keyboard access.
- Reduced motion support.
- No secrets in client bundles.
- No provider metadata in merchant network responses.
- Demo/production data isolation.
- Empty, loading, error and pending states for every data-driven view.
- End-to-end tests for registration, demo, reservation checkout and activation.
