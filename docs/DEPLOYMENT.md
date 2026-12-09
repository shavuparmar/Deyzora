# Deyzora Infotech — Production Deployment & Configuration Guide

**Document Version:** 1.0.0  
**Target Architecture:** React 18 / Vite 5 / Supabase / Vercel  
**Database Host:** Supabase Cloud (`https://uoduspkrljbbyeqmshwa.supabase.co`)  

---

## 1. Supabase Database Migration & Initialization

Follow these exact steps to apply the database schema, seed default agency offerings, and bootstrap your primary administrator:

### Step 1.1: Execute Schema Migration
1. Log in to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open your project: **`uoduspkrljbbyeqmshwa`**.
3. Navigate to **SQL Editor** in the left navigation sidebar.
4. Open or copy the contents of [`supabase/migrations/01_initial_schema.sql`](file:///f:/Deyzora/supabase/migrations/01_initial_schema.sql).
5. Click **Run**.
   - This creates all 7 tables (`profiles`, `contact_submissions`, `pricing_plans`, `offers`, `announcement_campaigns`, `integration_settings`, `activity_logs`).
   - Enables Row Level Security (RLS) on all tables.
   - Installs triggers for auto-updating timestamps and syncing auth users.

### Step 1.2: Seed Initial Catalog & Stubs
1. In the **SQL Editor**, open or copy the contents of [`supabase/migrations/02_seed_data.sql`](file:///f:/Deyzora/supabase/migrations/02_seed_data.sql).
2. Click **Run**.
   - Populates 12 production pricing plans with Indian Rupee (₹) pricing and deliverables.
   - Populates the default Growth Pack promotional offer.
   - Configures non-sensitive metadata stubs for WhatsApp, Telegram, and Resend.

### Step 1.3: Bootstrap Primary Administrator
1. Navigate to your website's admin login screen at `/malik`.
2. Toggle to **Register Administrator** (or sign up the user in Supabase Authentication -> Users).
3. Enter your admin email (e.g. `deyzorainfotech@gmail.com`) and choose a strong password.
4. Return to the **Supabase SQL Editor** and execute the bootstrap procedure:
   ```sql
   SELECT public.bootstrap_first_admin('deyzorainfotech@gmail.com');
   ```
5. Your user is now promoted to the `admin` role with active permissions. You can log in directly at `/malik` to access the Malik Administrative Console.

---

## 2. Production Environment Variables

### Frontend Environment Variables (Set in Vercel / Netlify / Hosting)
These variables are baked into the client bundle at build time:

| Variable Name | Required | Example / Production Value | Notes |
| :--- | :--- | :--- | :--- |
| `VITE_SITE_URL` | Yes | `https://deyzora.online` | Canonical domain used for sitemap generation |
| `VITE_SUPABASE_URL` | Yes | `https://uoduspkrljbbyeqmshwa.supabase.co` | Supabase API endpoint |
| `VITE_SUPABASE_ANON_KEY` | Yes | `sb_publishable_MUaeNthH44YWcKbN4FTS4Q_eIAgjwUi` | Supabase publishable / anon client key |
| `VITE_GTM_ID` | Optional | `GTM-XXXXXXX` | Google Tag Manager ID (leave blank if unused) |
| `VITE_GA_ID` | Optional | `G-XXXXXXXXXX` | Google Analytics 4 Measurement ID |

### Server-Side Secrets (Set in Supabase Edge Functions / Secret Store)
**NEVER expose these keys to the frontend repository or browser bundles:**

| Secret Name | Service | Purpose |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Resend | Dispatching transactional lead acknowledgments and announcement emails |
| `WHATSAPP_ACCESS_TOKEN` | Meta Graph API | Official WhatsApp Business Cloud API bearer token |
| `TELEGRAM_BOT_TOKEN` | Telegram | Telegram Bot token provided by @BotFather |

---

## 3. Hosting Platform Configuration (Vercel)

1. Connect your GitHub repository to Vercel.
2. Select the **`frontend`** directory as the Root Directory.
3. Configure build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Add the frontend environment variables from Section 2.
5. Deploy.

The included [`frontend/vercel.json`](file:///f:/Deyzora/frontend/vercel.json) automatically enforces:
- Single Page Application (SPA) routing: all non-asset routes rewrite cleanly to `/index.html`.
- Strict HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## 4. Third-Party Integrations Setup

### 4.1. Resend Email Setup
1. Register at [resend.com](https://resend.com).
2. Add and verify your sending domain (e.g. `deyzora.online` with DKIM and SPF DNS records).
3. Set your verified sender address in the Malik Console under `/malik/integrations` (e.g. `noreply@deyzora.online`).

### 4.2. WhatsApp Business Cloud API Setup
1. Create a Meta Business App at [developers.facebook.com](https://developers.facebook.com).
2. Set up the WhatsApp Business product and register your phone number.
3. In `/malik/integrations`, enter your **Phone Number ID**, **WABA ID**, and **Approved Template Name**.

### 4.3. Telegram Bot Setup
1. Open Telegram and search for `@BotFather`.
2. Send `/newbot` to generate a bot and token.
3. Add the bot to your private notifications channel as an Administrator.
4. In `/malik/integrations`, enter your Bot Username (e.g. `@DeyzoraBot`) and Channel ID (e.g. `-100...`).

---

## 5. Post-Deployment Verification Checklist

- [ ] Visit `https://your-domain/` and verify homepage, services, and pricing render properly.
- [ ] Visit `https://your-domain/contact` and submit a test inquiry. Verify success response and database entry.
- [ ] Visit `https://your-domain/malik` and log in with your bootstrapped admin account.
- [ ] Verify inquiries appear under `/malik/leads`.
- [ ] Verify pricing plans display and can be updated under `/malik/pricing`.
- [ ] Verify promotional bundles can be created under `/malik/offers`.
- [ ] Verify employee accounts can be provisioned under `/malik/employees`.
- [ ] Verify team login at `/malik/employee` with restricted permissions.
