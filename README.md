# MBWAY.PRO Frontend

Premium, conversion-oriented public site and merchant/admin application for MBWAY.PRO.

## Product principles

1. Merchants see MBWAY.PRO as their provider. Never expose Stripe, XPAY, MisticPay, provider account names, internal routing, upstream fees or provider-specific error messages.
2. Registration and demo access are available before reservation payment.
3. Demo accounts can explore the dashboard with clearly labelled simulated data, but cannot create real payment routes, API keys or live payments.
4. A merchant becomes eligible for activation only after reservation payment is confirmed and required onboarding/compliance checks are approved.
5. Show one consolidated MBWAY.PRO commercial fee. Do not display a separate provider-fee line.

## Read first

- [Frontend implementation brief](docs/IMPLEMENTATION-BRIEF.md)

## Suggested stack

Next.js App Router, TypeScript, Tailwind CSS, accessible component primitives, server-side session handling and a typed API client. Deploy on Vercel.

## Design research references

- OpenDesign: https://github.com/sergiomonteiro-atlas/open-design
- Design prompts: https://github.com/sergiomonteiro-atlas/design-prompts
- Candidate references: High Contrast Landing Page, AI System Configuration Console, Glassmorphism Dashboard: Frosted Sunrise Analytics UI.

Do not copy a reference wholesale. Create a coherent MBWAY.PRO design system that borrows the useful visual principles and adapts them to fintech trust, conversion and operational clarity.

## Release 001

Instala com `npm ci`. Executa `npm run typecheck` e `npm run build` antes do Preview. O proxy da aplicação usa `MBWAY_BACKEND_URL` no servidor. O acesso público ao catálogo depende da configuração da API.

- [Guia para merchants](docs/MERCHANT-GUIDE.md)
- [Guia para developers](docs/DEVELOPER-GUIDE.md)
- [Design System](docs/design/DESIGN-SYSTEM.md)
- [Relatório da release](docs/FINAL-RELEASE-REPORT.md)
- [Deployment e rollback](docs/DEPLOYMENT-AND-ROLLBACK.md)
