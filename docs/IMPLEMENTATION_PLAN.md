# Deyzora Infotech — Comprehensive Implementation Plan

**Plan Version:** 1.0.0  
**Target Platform:** Production-Ready React 18 / Vite 5 / Supabase Application  
**Execution Mode:** Sequential, verifiable, non-destructive increments  

---

## Task Roadmap & Ordering

```
[Phase 1: Audit & Planning] ──► [Phase 2: DB Migrations & Schema] ──► [Phase 3: Supabase Client & SDK]
                                                                                │
                                                                                ▼
[Phase 6: Pricing Engine] ◄── [Phase 5: Lead Management & Contact] ◄── [Phase 4: Roles & Auth Matrix]
            │
            ▼
[Phase 7: Offers Engine] ──► [Phase 8: Dashboards (/malik)] ──► [Phase 9: API Services & Integrations]
                                                                                │
                                                                                ▼
[Phase 12: Deployment & Docs] ◄── [Phase 11: Security & Quality] ◄── [Phase 10: Email Workflow (Resend)]
```

---

## Detailed Task Breakdown

### Task 1: Supabase Dependency & Environment Synchronization
- [x] Audit existing `.env` and identify missing prefixes.
- [ ] Add `@supabase/supabase-js` to `frontend/package.json`.
- [ ] Ensure `frontend/.env` includes `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` matching the live Supabase project (`https://uoduspkrljbbyeqmshwa.supabase.co`).
- [ ] Create sanitized `frontend/.env.example` with clear placeholder values and no secrets.
- [ ] Configure `src/config/supabase.js` initializing the Supabase client safely with fallback detection and error reporting.

### Task 2: PostgreSQL Database Migrations & Security (RLS)
- [ ] Create `supabase/migrations/01_initial_schema.sql` defining:
  - Custom enum or check constraint for roles: `'admin'`, `'emp'`, `'user'`.
  - Table 1: `profiles` (`id` UUID FK to `auth.users`, `full_name`, `email`, `role`, `is_active`, `created_at`, `updated_at`).
  - Table 2: `contact_submissions` (`id`, `full_name`, `email`, `phone`, `service`, `budget`, `project_type`, `timeline`, `message`, `status`, `notes`, `created_at`).
  - Table 3: `pricing_plans` (`id`, `name`, `tagline`, `category`, `price_inr`, `original_price_inr`, `billing_type`, `features` JSONB, `popular` boolean, `is_enterprise` boolean, `badge`, `cta_text`, `cta_link`, `display_order`, `is_active`, `created_at`, `updated_at`).
  - Table 4: `offers` (`id`, `title`, `description`, `badge`, `discount_type`, `discount_value`, `price_inr`, `original_price_inr`, `start_date`, `end_date`, `terms_conditions`, `is_published`, `cta_text`, `cta_link`, `created_at`, `updated_at`).
  - Table 5: `announcement_campaigns` (`id`, `title`, `subject`, `message`, `recipient_group`, `recipient_count`, `status`, `sent_at`, `created_by`, `error_log`, `created_at`).
  - Table 6: `integration_settings` (`id`, `provider`, `is_enabled`, `metadata` JSONB, `updated_at`).
  - Table 7: `activity_logs` (`id`, `user_id`, `user_email`, `action`, `resource`, `details` JSONB, `created_at`).
- [ ] Add automated triggers:
  - `handle_updated_at` on tables with `updated_at`.
  - `on_auth_user_created` trigger for `profiles` with safe role assignment (defaults to `'user'`, never self-promotes).
- [ ] Apply database-level Row Level Security (RLS) on all 7 tables:
  - Deny access by default.
  - `profiles`: Users can read their own profile; admins can read/manage all profiles; users cannot alter their own `role` or `is_active` flag.
  - `contact_submissions`: Public can `INSERT`; admins can `SELECT` and `DELETE`; employees can `SELECT` and `DELETE` (if allowed); **NO ONE can UPDATE** (neither public nor employee).
  - `pricing_plans`: Public can `SELECT` where `is_active = true`; admins have full CRUD; employees have `SELECT` only.
  - `offers`: Public can `SELECT` where `is_published = true AND (start_date IS NULL OR start_date <= now()) AND (end_date IS NULL OR end_date >= now())`; admins and employees have full CRUD.
  - `announcement_campaigns`: Admins only.
  - `integration_settings`: Admins only.
  - `activity_logs`: Admins can read; trusted functions insert.
- [ ] Provide initial seeding script `supabase/migrations/02_seed_data.sql` with default pricing plans matching existing agency catalog and default growth pack offer.
- [ ] Provide safe first-admin bootstrap procedure script `supabase/bootstrap_admin.sql`.

### Task 3: Authentication, Session Management & Route Protection
- [ ] Create `src/context/AuthContext.jsx`:
  - Supabase Auth state listener (`onAuthStateChange`).
  - Auto-fetch user profile from `profiles` table to load role (`admin`, `emp`, `user`).
  - Session restoration, login, logout, password reset request, and password update functions.
- [ ] Create `src/components/auth/ProtectedRoute.jsx`:
  - Route guard checking authentication and required role (`admin` or `emp`).
  - Redirect unauthenticated requests to `/malik` or `/malik/employee`.
  - Redirect unauthorized roles to their permitted view with a clean notification.
- [ ] Build Authentication Pages:
  - `/malik` & `/malik/login`: Admin Login portal.
  - `/malik/employee`: Employee Login portal.
  - `/malik/forgot-password`: Email-based password recovery.
  - `/malik/reset-password`: Set new password via Supabase recovery token.

### Task 4: Public Contact Form Connection & Lead Engine
- [ ] Update `src/pages/ContactPage.jsx`:
  - Add client-side validation for email, phone (10-15 digits, regex), required message length.
  - Add honeypot field (`website_bot_trap`) to catch automated spam bots.
  - Add rate-limiting timestamp to prevent repeated spam clicks.
  - Insert lead record directly into `contact_submissions` table via Supabase client.
  - Show responsive, accessible states: Idle, Submitting (loader), Success confirmation, and Error alert with human-friendly guidance.
  - Retain direct WhatsApp connection as an optional convenience after successful submission.

### Task 5: Dynamic Pricing Management
- [ ] Update `src/pages/PricingPage.jsx` and `src/components/sections/PricingPreview.jsx`:
  - Fetch active pricing plans from Supabase `pricing_plans` table ordered by `display_order`.
  - Fallback smoothly to default static catalog if Supabase is offline.
  - Ensure all currency displays consistently use Indian Rupees (`₹`).
- [ ] Build Admin Pricing Management Screen (`/malik/pricing`):
  - List all plans with status tags (Active / Draft, Popular, Enterprise).
  - Create new pricing plan modal/form.
  - Edit existing plan details, prices, and features.
  - Toggle published status and reorder display priorities.
  - Delete plan with confirmation dialog.
- [ ] Enforce Employee Read-Only access on pricing.

### Task 6: Dynamic Offers Management
- [ ] Update `src/pages/OffersPage.jsx` and `src/components/sections/OfferBanner.jsx`:
  - Fetch published, unexpired offers from `offers` table.
  - Render terms, discount percentages, savings badges, and direct CTA actions.
- [ ] Build Admin & Employee Offers Management Screen (`/malik/offers`):
  - View all offers with active/expired badges.
  - Create offer modal (title, description, discount value, start/end dates, terms).
  - Edit existing offer.
  - Delete offer with confirmation modal.
  - Search and filter by active/draft.

### Task 7: Comprehensive Admin Dashboard (`/malik/dashboard`)
- [ ] Overview Metrics:
  - Total inquiries, inquiries this week, active pricing plans, active offers, registered employees.
- [ ] Contact & Lead Management (`/malik/leads`):
  - Search by name, email, phone, or service.
  - Filter by status (`new`, `in_progress`, `contacted`, `closed`).
  - View full inquiry brief modal (company, budget, timeline, project description).
  - Delete inquiry with confirmation modal.
  - Export leads to CSV (admin only).
- [ ] Employee Management (`/malik/employees`):
  - View active/inactive employee accounts.
  - Invite new employee by email or create employee account.
  - Deactivate or reactivate employee accounts.
  - Reset employee password trigger.
- [ ] Email Announcement Campaigns (`/malik/announcements`):
  - Compose announcement subject, headline, and markdown/HTML body.
  - Select recipient group (e.g. leads, employees, custom list).
  - Preview email template in real-time.
  - Require explicit send confirmation with recipient count.
  - Send via Resend integration.
- [ ] API Services / Integrations (`/malik/integrations`):
  - WhatsApp Business Platform configuration (Phone Number ID, Template Name, Enablement toggle).
  - Telegram Bot API configuration (Bot Username, Channel ID, Enablement toggle).
  - Resend configuration (From Email, API Key status indicator, Send Test Email).
  - Store non-sensitive metadata in `integration_settings`.
  - Test connection triggers with live feedback.
- [ ] Activity / Audit Log (`/malik/activity`):
  - Record logins, employee creation, offer edits, pricing modifications, and message dispatches.

### Task 8: Dedicated Employee Dashboard (`/malik/employee/dashboard`)
- [ ] Tailored Navigation and Role Limits:
  - Lead Management (View inquiries, inspect details, delete if authorized; **strictly no update ability**).
  - Offers Management (Create, edit, view, delete promotional bundles).
  - Pricing Overview (Read-only view of current investment matrix).
  - Profile & Password Security.
  - Blocked from employee management, pricing edits, email campaigns, integration secrets, and system audit logs.

### Task 9: Resend Email & Communications Workflow
- [ ] Create `src/services/emailService.js`:
  - Lead acknowledgement email trigger.
  - Employee welcome / invite email trigger.
  - Password reset notification using Supabase Auth redirect URLs.
  - Announcement campaign dispatcher.
  - Fail-safe error handling and logging.

### Task 10: WhatsApp & Telegram Direct Integration Services
- [ ] Create `src/services/messagingService.js`:
  - WhatsApp Business message composer and template dispatcher.
  - Telegram Bot notification dispatcher for incoming leads.
  - Error normalization without leaking access tokens.

### Task 11: Design System, Accessibility & Responsive Quality
- [ ] Verify seamless responsiveness across all screen sizes (320px mobile to 4K desktop).
- [ ] Dark theme aesthetic harmony: Deep black `#000000`, surface `#0A0A0A`, borders `rgba(255,255,255,0.08)`, brand blue `#0070F3`, cyan `#50E3C2`.
- [ ] Keyboard navigation and accessibility checks: `aria-expanded`, `focus:ring-2`, proper label bindings.
- [ ] Mobile table transformations (card view or smooth horizontal swipe container).

### Task 12: Security Hardening & Audit Verification
- [ ] Verify RLS policies with test scenarios:
  - Anonymous user cannot read leads.
  - Employee cannot modify leads.
  - Employee cannot modify pricing.
  - Anonymous user cannot read integration settings or campaigns.
- [ ] Ensure all input fields are sanitized against XSS.
- [ ] Validate rate limits on lead submissions and auth endpoints.
- [ ] Run full production build (`npm run build`) and lint verification (`npm run lint`).

### Task 13: Documentation & Production Handover
- [ ] Create `docs/SECURITY.md`.
- [ ] Create `docs/TESTING.md`.
- [ ] Create `docs/DEPLOYMENT.md`.
- [ ] Update `frontend/.env.example`.
- [ ] Final executive implementation report.
