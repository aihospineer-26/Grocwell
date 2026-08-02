# Grocwell — Pending Work

Audit date: 2026-08-02 · Branch: `feature/ui-ux-improvements`
Launch market: **Delhi only** · Platform: **Android** (Expo / React Native)

---

## Current State

TypeScript compiles clean. 30 screens built. Supabase is **partially** wired —
auth, catalog, orders, and addresses hit the real database. Everything else is
still mock data held in local React state.

| Domain | Backend | Notes |
|---|---|---|
| Auth (magic link) | ✅ Live | `signInWithOtp`, session persisted via AsyncStorage |
| Products / Categories | ✅ Live | `products`, `categories` tables |
| Orders | ✅ Live | `place_order` RPC + `fetchOrders`; falls back to local AsyncStorage when signed out (preview mode) |
| Addresses | ✅ Live | Full CRUD, falls back to local state when signed out |
| Wishlist | 🟡 Local | Persisted to AsyncStorage; needs Supabase table |
| Notifications | 🟡 Local | Read-state persisted; list still static |
| Wallet | ❌ Mock | Hardcoded `BALANCE = 280` |
| Coupons / Offers | 🟡 Local | Works end-to-end client-side; **must move server-side** |
| Payments | 🟡 Local | Methods persisted; no gateway |
| Delivery / Rider | ❌ Mock | `MOCK_ORDERS`, `MOCK_RIDER` |
| Savings Report | ❌ Mock | Static weekly array |
| Profile edits | 🟡 Local | Persisted to AsyncStorage; needs Supabase table |

---

## 1. Frontend

### 1.1 Broken / no-op UI — ✅ DONE
- ✅ **Coupon Apply** — validates code + min-order, computes flat/percent/
  free-shipping discounts, shows applied state with Remove. Auto-invalidates
  if the cart drops below the coupon's minimum.
- ✅ **Offers "Tap to Copy"** — copied nothing; now applies the coupon directly.
- ✅ **Profile save** — persists; edit fields re-seed on open so they can't
  show pre-hydration values.
- ✅ **Notification read state** — persists (stores read IDs, not the list).
- ✅ **Wishlist** — persists across reloads.
- ✅ **Payment methods** — persist across restarts.

### 1.2 Missing screens / flows — pending
- **Live tracking map** — needs `react-native-maps` + Google key (§3).
- **Order cancellation** — needs a backend status write.
- **Reorder** — blocked on the `order_items` table.
- **Product ratings & reviews** — no UI, no data model.
- ✅ **Search history** — recent searches persist, tappable, individually
  removable, with Clear all.
- **Rider order-detail screen** — no drill-in, accept/reject, or mark-delivered.
- **Referral flow** — Wallet advertises it; no screen or share sheet exists.

### 1.3 Polish
- ✅ **Error boundary** — wraps the app, offers Try Again.
- ✅ **Error states with retry** — Home and Orders both recover from a failed
  fetch instead of dead-ending.
- ✅ **Pull-to-refresh** — on Orders.
- **Delivery screens** are still visually behind the customer screens.

---

## 2. Backend — Pending

### 2.1 New Supabase tables needed

```
wishlists         user_id, product_id, created_at
notifications     user_id, type, title, body, read, created_at
wallet_txns       user_id, amount, label, type, order_id, created_at
coupons           code, discount_type, discount_value, min_order,
                  valid_from, valid_to, usage_limit, active
coupon_redemptions coupon_id, user_id, order_id
order_items       order_id, product_id, qty, price_at_purchase
deliveries        order_id, rider_id, rider_lat, rider_lng, status, updated_at
riders            user_id, name, phone, vehicle_no, rating, active
reviews           product_id, user_id, rating, comment, created_at
profiles          user_id, name, phone, avatar_url
```

### 2.2 RLS policies
Every table above needs row-level security. Critical ones:
- `wishlists`, `notifications`, `wallet_txns` → user sees only their own rows.
- `deliveries` → customer reads only their order; rider writes only assigned orders.
- `coupons` → read-only for customers; redemption enforced server-side so a
  coupon can't be reused by editing the client.

### 2.3 Server-side logic (Postgres functions / Edge Functions)
- **`apply_coupon(code, cart_total)`** — validate and return discount. Must be
  server-side; client-side discount is trivially forged.
- **`place_order` extension** — currently returns an order id. Needs to also
  write `order_items`, apply coupon, deduct wallet, and reserve stock atomically.
- **Wallet balance** — derive as `SUM(wallet_txns.amount)`, never a stored column.
- **Rider assignment** — auto-assign nearest available rider on order placement.

### 2.4 Realtime
- Customer subscribes to `deliveries` row for their order (Supabase Realtime
  `postgres_changes`) → drives the live map marker.
- Rider app pushes GPS every 5–10s.

---

## 3. Maps & Tracking (Delhi launch)

Decision made: **Google Maps** (best Delhi coverage, traffic-aware ETAs).

- [ ] Google Cloud project + billing; enable **Maps SDK for Android**,
      **Directions API**, **Geocoding API**
- [ ] `npx expo install react-native-maps`
- [ ] API key in `app.json` under `android.config.googleMaps.apiKey`
- [ ] Restrict key by package name + SHA-1 fingerprint (else anyone can bill you)
- [ ] Replace step tracker in `OrderTrackingScreen` with `MapView` +
      animated rider marker + route polyline
- [ ] **Replace Nominatim** — [geocoding.ts:19](src/services/geocoding.ts#L19)
      uses OpenStreetMap's free Nominatim, whose usage policy **prohibits
      commercial production traffic**. Must move to Google Geocoding before launch.
- [ ] `MapPicker` (Leaflet in a WebView) works for address picking but should
      move to the same native map for consistency.

---

## 4. Payments

- [ ] Choose gateway — **Razorpay** is the standard for India (UPI, cards, COD)
- [ ] Razorpay account + KYC (business PAN, GST, bank account) — this takes days
- [ ] `react-native-razorpay` integration
- [ ] Server-side order creation + **signature verification** (never trust the
      client's "payment succeeded")
- [ ] Refund flow for cancelled orders
- [ ] Remove the fake card form in `PaymentsScreen` — storing raw card numbers,
      even in local state, is a PCI problem. Use gateway tokens only.

---

## 5. Production Readiness

### 5.1 Build & release
- [ ] `eas.json` + EAS Build setup (no native folders committed — `/android`
      is gitignored)
- [ ] `app.json`: add `android.package`, `versionCode`, `permissions`
- [ ] Signing keystore, stored securely
- [ ] Play Store listing: screenshots, feature graphic, description,
      privacy policy URL, data-safety form

### 5.2 Config & secrets
- [x] `.env.local` holds Supabase keys and is gitignored
- [ ] Production env vars set in EAS secrets
- [x] `SKIP_AUTH_FOR_PREVIEW` tied to `__DEV__` ([App.tsx:246](App.tsx#L246)) —
      always skips login on the dev server, always enforces it in a release build

### 5.3 Observability
- [ ] Crash reporting (Sentry)
- [ ] Analytics — funnel: view → add to cart → checkout → order placed
- [ ] Supabase logs / alerting on RPC failures

### 5.4 Notifications
- [ ] `expo-notifications` + FCM for Android
- [ ] Push on order status change (triggered from a Postgres trigger →
      Edge Function)
- [ ] Store device tokens per user

### 5.5 Legal / operational (Delhi)
- [ ] FSSAI license — mandatory for grocery/food delivery in India
- [ ] GST registration
- [ ] Real privacy policy + terms (current screen is placeholder copy)
- [ ] Delhi serviceability check — reject pincodes outside the delivery zone
      (nothing currently stops a Mumbai address)

---

## Suggested Order of Work

**Phase 1 — Make existing UI real** (no new infra)
1. Wishlist → Supabase
2. Notifications → Supabase
3. Profile save → Supabase
4. Coupons → server-side validation, wire up Apply button

**Phase 2 — Money**
5. Razorpay integration + server verification
6. Wallet as derived ledger

**Phase 3 — Tracking**
7. Google Maps key + `react-native-maps`
8. `deliveries` table + Realtime subscription
9. Rider app flows (accept, pick up, mark delivered)

**Phase 4 — Ship**
10. Push notifications
11. Sentry + analytics
12. EAS build, Play Store submission
13. FSSAI / GST / legal

---

## Known Risks

| Risk | Impact | Fix |
|---|---|---|
| Nominatim in production | ToS violation, IP ban | Google Geocoding |
| **Coupon logic runs client-side** | **Revenue loss via forged discounts** | **Move to `apply_coupon` RPC before launch — the UI is done, the trust boundary is not** |
| Unrestricted Maps API key | Unbounded billing | Package + SHA-1 restriction |
| No `order_items` table | Can't show what was in an order | Add table, extend `place_order` |
| No RLS on new tables | Any user reads any user's data | Policies before go-live |
