# MBWAY.PRO — Visual Redesign Brief
Status: implementation direction for review
Date: 10 December 2026

## Objective
Replace the current generic mint-gradient / AI-template appearance with a distinctive, premium fintech identity. The site must feel designed by a mature payments company: confident, precise, warm, tactile and trustworthy. Avoid purple/blue glow, floating glass cards, random 3D blobs, excessive blur, stock illustrations and generic icon-card grids.

## Source repositories and design references
- Product: https://github.com/mgjexpert/mbway.pro-frontend
- Design research: https://github.com/sergiomonteiro-atlas/open-design
- Prompt library: https://github.com/sergiomonteiro-atlas/design-prompts
- High Contrast Landing Page: editorial hierarchy, confident typography, strong contrast and whitespace.
- Glassmorphism Dashboard / Frosted Sunrise Analytics UI: restrained translucent surfaces for the merchant dashboard only.
- AI System Configuration Console: dense, legible information hierarchy for admin operations.
- Follow the existing frontend implementation brief. This document changes visual direction only, not product, payment, pricing, onboarding or compliance rules.

## Visual concept: Confident movement
A refined European fintech aesthetic, retaining green as a recognizable brand cue but giving it depth and contrast:
- Core palette: deep ink / forest green, warm off-white / mineral paper, controlled emerald.
- Accent: one warm citrus / brass note for highlights and campaign emphasis; use sparingly.
- Typography: editorial display face with character for headlines, highly legible neutral sans for interface and body. Avoid one geometric font for everything.
- Composition: asymmetric editorial layouts, generous negative space, strong alignment, large typography and purposeful section transitions.
- Texture: layered, low-contrast living mesh, subtle paper/grain texture, fine linework and topographic / flow patterns. Build CSS/SVG textures with controlled contrast and reduced-motion fallback—not a large glowing AI blob.
- Motion: slow, subtle mesh drift or light movement; no distracting constant pulsing. Respect reduced-motion preferences.
- Surfaces: solid and tactile first; glass only where it improves hierarchy. Avoid excessive rounded cards and pill-shaped everything.

## Page-specific direction
### Public landing
1. Header: restrained brand lockup, simple navigation and one primary CTA.
2. Hero: distinctive dark/ink or deep-green field with layered texture; strong editorial headline; short proof-led subcopy; two clear actions. Add a product/checkout composition only if built from real UI components—not a fake dashboard illustration.
3. Payment ecosystem strip: calm, high-contrast neutral band with official marks, equal visual weight and correct clear space. Follow brand-owner order and pairing rules.
4. Benefits: editorial split layouts, not three identical floating cards.
5. Plans: preserve the live API catalog and exact prices; make a plan prominent only if supported by catalog data.
6. How it works: compact process/timeline, responsive to stacked mobile.
7. Trust / operations: explain demo access, review and activation accurately. No unsupported partnerships, guaranteed settlement, certifications or availability.
8. Footer: concise and legible, with legal links when ready.

### Merchant dashboard
Bright, calm, data-first. Clear status colors, restrained borders, dense but breathable tables, meaningful charts and subtle elevation. Use few glass surfaces. DEMO state remains unmistakable.

### Admin
Operational console, not marketing. Neutral/dark surfaces selectively, dense tables, strong contrast, clear destructive-action boundaries, explicit audit and state cues. Readability over effects.

## Payment brand marks — source and compliance
Use only original downloadable assets from brand owners; preserve proportions, colors, clear space and minimum sizes. Do not use third-party icon packs, text approximations, screenshots or hand-redrawn logos.
- MB WAY official brandbook: https://www.docs.pay.sibs.com/portugal/our-brands/mb-way-brandbook/brand-mb-way/
- MULTIBANCO official brandbook: https://www.docs.pay.sibs.com/portugal/our-brands/multibanco-brandbook/
- SIBS says logo integrations require review before launch; submit implementation for validation to marketing@sibs.pt / marketing@mbway.pt as applicable. MB WAY precedes MULTIBANCO when shown together, with matching scale and a suitable neutral background.
- Mastercard official Brand Center: https://www.mastercard.com/brandcenter/us/en/download-artwork.html
- Visa official Brand Center: https://corporate.visa.com/en/about-visa/brand.html
- Bizum official brand rules: https://bizum.com/wp-content/uploads/2024/09/BIZUM-RULES_v1.5_EN.pdf
- Confirm eligibility/permission for each mark before public launch. Visa guidance limits use to approved partners, clients and merchants. Mastercard artwork is subject to its download agreement. Do not show Bizum as active acceptance unless the service is enabled and brand rules are satisfied.
- If approvals or assets are pending, show a neutral “Métodos de pagamento” text area without unofficial logos rather than implying an active integration.

## Technical implementation requirements
- Create reusable logo components/assets only after official source files and usage permission are confirmed.
- Keep logos in public/brands/payments/ with source URL, retrieval date and license/approval notes in a README.
- Use object-fit: contain; never crop or recolor.
- CSS backgrounds must be lightweight, responsive and accessible. Add reduced-motion support and preserve contrast.
- Do not add large dependencies solely for background effects.
- Preserve current route behavior, forms, API calls, pricing fetch, auth and dashboard functionality.
- Fix literal escaped newline artifacts encountered in JSX as part of normal quality review.
- Run lint, typecheck, build and responsive visual review before merging/deploying.
- Keep changes scoped and independently reviewable: landing first, merchant dashboard second, admin third.

## Acceptance criteria
- The result no longer resembles a generic AI-generated landing page.
- Hero is recognisable and premium without relying on a giant gradient blob.
- Text hierarchy, spacing, color and texture feel intentional and consistent.
- Payment marks are official, approved, equally legible and correctly spaced—or omitted until approval.
- No unsupported claims about payment methods or partner status.
- Pricing, onboarding, authentication and payment flows remain unchanged.
- Desktop and mobile layouts are deliberate; reduced-motion users get a static but complete design.