# Grocwell — Beta Launch Checklist

Target: **closed beta, next week** · Delhi only · Android
Last updated: 2026-08-04

Legend: **[You]** needs an account, dashboard, or legal action · **[Me]** I can code it

---

## 🔴 BLOCKERS — beta cannot ship without these

### 1. Run migration 001 **[You]**
[supabase/migrations/001_order_items_and_rls.sql](supabase/migrations/001_order_items_and_rls.sql)

**Run Section 0 first** — it's read-only and answers three things I had to guess:
- Does `orders` have a `user_id` column?
- Are `orders.id` / `products.id` uuid or text?
- What does your existing `place_order` body contain?

Then Sections 1–6, one at a time. **Without this there is no RLS**, which means any
beta tester can read every other tester's orders and addresses.

### 2. Supabase redirect allowlist **[You]**
Authentication → URL Configuration → Redirect URLs, add:
```
grocewell://
grocewell://*
```
The scheme is in `app.json` now, but Supabase refuses any redirect not on this
list. Miss it and login fails server-side before reaching the app.

### 3. First EAS build **[You]**
```
eas build --profile preview --platform android
```
Never been run. First builds always surprise, and the magic-link fix **cannot be
verified on localhost** — web takes a different code path. Do this in the next
48h, not on day 6.

Project now passes `npx expo-doctor` 21/21 — four build-blocking issues were
found and fixed (see DONE). Re-run it after any dependency change.

### 4. Confirm product ID type **[You]**
Falls out of Section 0. If `products.id` is text (`p1`, `p2`…) rather than uuid:
- `order_items.product_id uuid` in the migration must change to `text`
- Reviews will work as seeded

If it's uuid, [reviews.ts](src/data/reviews.ts) needs re-seeding with real IDs or
**no reviews will show at all**.

### 5. Payments decision **[You]**
Only a blocker if you're taking money in beta. **COD-only sidesteps it entirely** —
strongly recommended for a closed beta.

### 6. FSSAI + GST **[You]**
Legally required to deliver groceries for money in India. "Beta" is not an
exemption. If these aren't filed, that's real exposure.

---

## 🟠 SHOULD DO — before testers touch it

| # | Task | Who |
|---|---|---|
| 7 | **Sentry crash reporting** — a beta without it is mostly wasted; testers report badly | [Me] + your DSN |
| 8 | **Hide dark-mode toggle** — one line, removes a whole class of visual bugs from feedback | [Me] |
| 9 | **Product images → Supabase Storage** — currently Wikimedia Commons: not a CDN, rate-limited, slow on Indian mobile data | [Me] + you upload |
| 10 | **Rider status buttons → real writes** — only matters if riders are in the beta | [Me], needs #1 done |
| 11 | **Seed enough products** — catalog has no local fallback; empty table = empty app | [You] |

---

## 🟡 AFTER BETA

- Nominatim → Google Geocoding (ToS violation at commercial volume)
- Server-side `apply_coupon` (discounts are forgeable client-side today)
- Live GPS tracking + `react-native-maps` — **needs Google Play background-location
  review, 1–3 weeks; do not put on the beta critical path**
- Split rider into its own app (do this when GPS lands, not before)
- Owner/staff web dashboard
- Dark-mode colour audit (~12 screens with hardcoded light hexes)
- Reorder, referrals, wallet ledger, push notifications
- `order_items` UI — line items in order history

---

## ✅ DONE THIS PASS

**Build readiness — `expo-doctor` now 21/21 (was 4 failures):**
- `expo-font` was missing as a direct peer of `@expo/vector-icons` — *"your app
  may crash outside Expo Go"*, i.e. exactly your build, not your dev server
- `expo-font` duplicated at v57 and v56 in an SDK 56 project — duplicate native
  modules break Android builds
- Root-level `splash` key is invalid in SDK 56 — moved to the
  `expo-splash-screen` plugin
- 5 packages off their SDK 56 versions — realigned via `expo install --fix`


- Magic-link deep linking — `scheme` in app.json **plus** the URL handler in
  `AuthContext` that actually consumes the token (scheme alone was not enough)
- Expired-link error surfaced instead of silently dead-ending
- Order tracker no longer fakes progress on a timer for real orders
- `Alert` replaced with cross-platform [confirm()](src/utils/confirm.ts) —
  react-native-web no-ops `Alert`, so cancellation was dead in browser
- Theme persists across launches
- Checkout guards empty cart + missing address
- Delhi serviceability check on addresses
- Raw card collection removed (PCI)
- `android.package`, `versionCode`, permissions, `eas.json`
- Order status lifecycle with back-compat normaliser
- Rider screens redesigned; role-based landing routing

---

## Decisions I need from you

1. **COD-only for beta?** → removes the payments blocker entirely
2. **Are riders part of the beta**, or are you self-delivering? → decides whether #10 matters
3. **Where does FSSAI stand?** → the only item with no code path around it
