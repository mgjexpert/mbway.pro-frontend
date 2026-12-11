# MBWAY.PRO Merchant UX — License Accounts and Payouts

Status: target UX contract. Backend endpoints and migrations must be verified before the UI is enabled.

## Navigation
Merchant dashboard:
- Overview
- My Accounts (new; replaces the single-tier assumption)
- License purchases
- Direct API / Developer documentation
- Expected Releases ("Liberações previstas")
- Funds Destination ("Destino dos fundos")
- Support

Remove merchant-facing Provider configuration and Stripe credential forms. Providers, Stores and provider routing are platform-owned XPAY operations. Do not expose provider names or internal Store IDs.

## My Accounts
Render one card per acquired license instance, not one card per merchant. Each card shows public account reference (e.g. SIBS 482731), commercial license label, status/dates, limits/settlement terms, allowed methods when enabled, API key prefix and last-used timestamp.

The full MBWAY.PRO account API key is shown once at issuance/rotation. It is not the XPAY Store key. A+A+B purchase produces three cards and three different merchant-facing keys. A+A map to the same internal tier Store but remain separate license instances and references.

## License purchase
- Catalog supports quantity per product and multiple product lines per order.
- Total is calculated on the server; browser prices and Store IDs are untrusted.
- Checkout is for license acquisition only in this release.
- Show pending/paid/failed/expired states.
- Browser return is not proof of payment.
- On confirmed payment, show every provisioned account reference and one-time API key.

## Direct API / Developer
Document authentication with MBWAY.PRO account API key, account/license scope, allowed methods/restrictions, idempotency, correlation references, status retrieval, webhook events, errors and rate limits. State clearly that XPAY keys and Store IDs are internal. Direct end-customer processing is a later release; do not imply it is enabled now.

## Funds Destination
Merchant can add/edit/disable:
- PIX: key type, key, beneficiary name, CPF/CNPJ.
- IBAN: IBAN, beneficiary name, optional BIC/SWIFT/country/address.
- Crypto: asset/currency, network/chain, wallet address, optional memo/tag.

Mask sensitive values after saving. Warn that crypto network mismatch may cause irreversible loss. Destination changes never trigger transfers.

## Expected Releases
Merchant sees "Liberações previstas", not automatic withdrawals. Show estimated date, gross, fees, net, currency and status. Distinguish forecast from reconciled/eligible funds and manually paid funds. Merchant cannot create, approve or execute payout batches.

## Master Admin
Admin-only areas: license catalog/orders, merchant/license/account administration, XPAY integration health (never raw keys), destination review, release reconciliation, batch preview/grouping by merchant + currency + destination, approval, manual execution recording, evidence and audit history.

A batch can be marked manually paid only after an operator transfers funds outside the application and records exact reference, date, amount, currency and evidence. No payout provider API is called in this release.
