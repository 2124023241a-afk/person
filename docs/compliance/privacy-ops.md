# MindQuest Privacy Operations

Last updated: 2026-09-13

This document supports the public Privacy Policy with operational details for
serving EU and US customers. Replace placeholder identities, domains, and
retention values before launch.

Public copy status: `/privacy`, `/terms`, and `/data` now describe storage in a
deployment-neutral way (local SQLite when self-hosted, operator database in the
US/EU when hosted) instead of claiming data never leaves the machine. Analytics
consent has an explicit decline option and only fires after acceptance.
Registration states that users must be 16 or older. Still required before
launch: controller identity, developer location, domain, and contact email in
the policy.

## 1. Controller

- Name: [Founder/company name]
- Contact: support@mindquest.app
- Domain: https://mindquest.app

## 2. Data map

| Data category | Examples | Purpose | Legal basis |
|---|---|---|---|
| Account | name, email, password hash | auth, support | contract |
| Assessment data | answers, scores, trends | reports and growth advice | contract, legitimate interest |
| Growth data | goals, reviews, course progress, coach messages | product features | contract |
| Billing | order email, plan, subscription IDs | entitlement enforcement | contract, legal obligation |
| Technical | server logs, IP, user agent | security, debugging | legitimate interest |

Psychological assessment answers are sensitive personal data under the GDPR.
They are processed only to provide the requested reports and are never used for
clinical diagnosis, employment screening, or sale.

## 3. Storage model

- Default: SQLite database on the server (`dev.db`) with local-first operation.
- Cloud deployment: persistent SQLite volume or the PostgreSQL adapter described
  in `docs/SCALING.md`; data stays in the chosen US/EU region.
- Optional AI coach: only when enabled, a compact snapshot of the user's own
  data is sent to an OpenAI-compatible API.

## 4. Retention

- Account and assessment data: until account deletion or a deletion request.
- Billing records: kept by Creem/Stripe for the statutory period.
- Server logs: 30 days.
- Privacy requests: until resolved plus 1 year.

## 5. Subprocessors and DPAs

| Provider | Role | Region | DPA/legal basis |
|---|---|---|---|
| Vercel or container host | hosting | US/EU | provider DPA |
| Creem | Merchant of Record, payments | global | Creem terms/DPA |
| Stripe | fallback payments | US/EU | Stripe DPA |
| OpenAI-compatible API | optional AI coach | provider region | provider terms |
| Nodemailer/SMTP | password-reset email | provider region | provider terms |

## 6. Data subject requests

Users can submit requests through `/privacy` (PrivacyRequestForm) or email
support.

Workflow:

1. Verify identity using the email on file (additional proof for sensitive
   requests).
2. Acknowledge within 5 working days (GDPR) or 10 days (CCPA).
3. Fulfil within 30 days (GDPR) or 45 days (CCPA); extendable once with notice.
4. Record the outcome against the request reference in `PrivacyRequest`.

In-app export (`/api/user/export`) and account deletion cover assessment and
growth data. Creem/Stripe payment records must be deleted through those
providers.

## 7. Incident response

- Contain: revoke access, rotate keys, snapshot logs.
- Assess: determine categories and number of affected EU/UK residents.
- Notify: competent authority within 72 hours when required; notify affected
  individuals without undue delay; follow applicable US state breach-notification
  laws.
- Review: document root cause and preventive measures.
