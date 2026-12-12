# AGENTS.md — MBWAY.PRO Frontend

Read README.md and docs/IMPLEMENTATION-BRIEF.md before implementation.

## Product rules

- MBWAY.PRO is the only provider identity visible to merchants.
- Never render Stripe, XPAY, MisticPay, account labels, upstream fees, provider IDs, route decisions or upstream error messages in merchant experiences.
- Do not add a "Provider Fee" line. Show only the contracted MBWAY.PRO fee.
- Registration and demo access precede reservation payment.
- Demo data must be synthetic, isolated and visibly labelled.
- Real payment features and production API keys remain disabled until backend confirms ACTIVE.
- Do not trust client-side status, redirects or local storage for payment completion.

## Engineering rules

- Next.js App Router + strict TypeScript.
- Use server-side session handling and typed backend API client.
- Never put secret keys or Supabase service-role credentials in client bundles.
- Validate all forms with shared schemas where possible.
- Handle loading, empty, pending, error and success states.
- Accessibility: keyboard navigation, semantic controls, WCAG AA contrast, reduced motion.
- Responsive design for mobile and desktop.
- Use synthetic fixtures only in demo mode; never mix demo and live records.
- Do not invent balances, settlement guarantees, partner logos or provider availability.

## Implementation sequence

1. Design tokens, typography, navigation and responsive shell.
2. Public landing, tier pricing and demo signup.
3. Registration, email verification and onboarding wizard.
4. EUR reservation checkout with server-returned FX quote and exact BRL PIX amount where MisticPay is configured.
5. Demo dashboard.
6. Merchant dashboard and transactions.
7. Merchant API key and webhook screens, gated by ACTIVE status.
8. Admin console: providers, tiers, routing, merchants, reservations, reconciliation and audit.
9. AI onboarding webchat UI with backend-controlled tool permissions.
10. E2E tests for demo, reservation, pending payment and activation.

## Design

Use the research synthesis in docs/IMPLEMENTATION-BRIEF.md. Build a coherent MBWAY.PRO visual system rather than copying reference templates. Public landing should feel premium/editorial; merchant dashboard should be calm and data-first; admin can be denser and more technical.

## Release 001

Use `npm ci` with the committed lockfile. Review [deployment gates](docs/DEPLOYMENT-AND-ROLLBACK.md) and [test evidence](docs/TEST-REPORT.md). Treat merchant lifecycle status as authoritative when demo access is retained during review. Keep payment processing clearly unavailable until the backend enables and verifies the production capability.
