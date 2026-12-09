# Deyzora Infotech — Application Security Architecture & Hardening Guide

**Document Version:** 1.0.0  
**Classification:** Enterprise Security Documentation  
**Target Architecture:** React 18 / Vite 5 / Supabase / PostgreSQL (RLS)  

---

## 1. Security Overview & Philosophy

The Deyzora Infotech web platform adheres to the **Principle of Least Privilege (PoLP)** and **Defense in Depth**. Security controls are enforced at the database level using PostgreSQL Row Level Security (RLS) rather than relying exclusively on frontend UI state or obfuscated routes.

---

## 2. Row Level Security (RLS) Policy Matrix

All 7 public database tables enforce RLS (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`). Default behavior for unauthenticated access is **DENY ALL**, with explicit exceptions granted strictly through verified policies:

| Table | Operations | Public (Anon) | Employee (`emp`) | Administrator (`admin`) |
| :--- | :--- | :--- | :--- | :--- |
| **`profiles`** | SELECT | Denied | Own record (`id = auth.uid()`) | All records |
| | INSERT | Trigger only via `auth.users` | Denied | Trusted bootstrap / admin |
| | UPDATE | Denied | Own name only (no role/status changes) | All records & role assignment |
| | DELETE | Denied | Denied | Permitted |
| **`contact_submissions`** | SELECT | Denied | Permitted (CRM inspection) | Permitted |
| | INSERT | Permitted (validated public lead submission) | Permitted | Permitted |
| | UPDATE | **STRICTLY DENIED** | **STRICTLY DENIED** | **STRICTLY DENIED** |
| | DELETE | Denied | Permitted (if authorized) | Permitted |
| **`pricing_plans`** | SELECT | Permitted (`is_active = true`) | Permitted (all plans) | Permitted (all plans) |
| | INSERT / UPDATE / DELETE | Denied | Denied (Read-Only) | Permitted |
| **`offers`** | SELECT | Permitted (active & unexpired only) | Permitted | Permitted |
| | INSERT / UPDATE / DELETE | Denied | Permitted | Permitted |
| **`announcement_campaigns`** | ALL | Denied | Denied | Permitted |
| **`integration_settings`** | ALL | Denied | Denied | Permitted |
| **`activity_logs`** | SELECT / INSERT | Denied | Insert audit events only | Full view |

---

## 3. Key Security Controls & Mechanisms

### 3.1. Role Privilege Escalation Prevention
- Roles are constrained to an enumerated type (`CREATE TYPE user_role AS ENUM ('admin', 'emp', 'user');`).
- The database trigger `on_auth_user_created` always forces new signups to `'user'`, completely blocking self-promotion during registration.
- Profile update policies (`profiles_user_update_self`) verify that `role` and `is_active` remain identical to existing database records, preventing users from modifying their privileges via direct REST requests.
- The first administrator is bootstrapped exclusively through the safe, server-side function `public.bootstrap_first_admin(email)` in the Supabase SQL editor.

### 3.2. Contact Submission Immutability (Lead Integrity)
- Customer inquiries are genuine business records. To prevent fraud, altering contact details, or tampering with inquiries, **no `UPDATE` policy exists on `contact_submissions`**.
- Even authenticated staff members cannot edit or rewrite past customer submissions.

### 3.3. Zero-Exposed-Secrets Architecture
- Public environment variables are restricted to `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- Administrative database credentials (`DIRECT_CONECTION_URI`) and third-party service tokens (Meta Graph API tokens, Telegram Bot tokens, Resend API keys) are **strictly isolated** to server-side configurations.
- The `integration_settings` table stores only non-sensitive metadata (e.g. Phone Number ID, Bot username, from-email). Plaintext secret tokens are never persisted in frontend-readable tables.
- `.env` and `.env.*` are explicitly ignored in both `frontend/.gitignore` and root `.gitignore`.

### 3.4. Anti-Spam & Rate Limiting Controls
- **Honeypot Trap:** The contact form incorporates a hidden input field (`website_bot_trap`). If filled by automated web scrapers or bots, the submission is silently intercepted without database write.
- **Client Cooldown:** Contact submissions enforce a 15-second cooldown timestamp per session to prevent rapid double-clicks and repeated requests.
- **Input Sanitization:** Phone numbers are validated against strict 10-to-15 digit formats; emails are checked against RFC standards; text inputs are normalized and stripped of executable code.

### 3.5. HTTP Security Headers
Configured in `frontend/vercel.json`:
- `X-Frame-Options: DENY` (prevents clickjacking)
- `X-Content-Type-Options: nosniff` (prevents MIME-sniffing)
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 4. Deactivation & Session Invalidation
- When an employee or administrator account is marked `is_active = false`, the application immediately terminates the session on next operation and rejects authentication attempts with a clear deactivation notification.
