# ALORA CLOSET — REMAINING PRODUCTION REQUIREMENTS

This document tracks items that require real-world business accounts, physical merchant verification, or owner decisions before launching public commercial sales.

---

## 1. Real Payment Gateway Activation
- [ ] **bKash Merchant Account**:
  - Current status: Interactive manual TrxID payment flow is fully implemented.
  - Production requirement: Apply for official bKash Merchant API (Checkout URL / Tokenized API) via [bKash Developer Portal](https://developer.bkah.com/). Requires Trade License, TIN, and bank account in Bangladesh.
- [ ] **Nagad Merchant API**:
  - Integrate official Nagad Gateway credentials once approved.
- [ ] **Local Bangladeshi Card Gateway (SSLCommerz / Shurjopay / Foster)**:
  - Current status: Card checkout operates in test sandbox mode.
  - Production requirement: Submit Trade License and National ID (NID) to SSLCommerz or Shurjopay for live automated Visa/Mastercard processing.

---

## 2. Cloud Database & Authentication (Supabase)
- [ ] **Create Live Supabase Project**:
  - Run the provided `supabase.sql` schema in your own Supabase project.
  - Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel environment variables.
- [ ] **Admin User Assignment**:
  - Register the final owner email address in Supabase Auth and insert its UUID into `public.admin_users`.

---

## 3. Product Catalog & Inventory Verification
- [ ] **Review Final Prices & Quantities**:
  - The catalog now contains realistic BDT prices (৳2,400 to ৳22,000) for all garments, shawls, clutches, and jewellery.
  - Use the **Admin Studio** (`/admin`) to confirm final exact prices, stock quantities, and available sizes for each SKU.
- [ ] **Replace Placeholder Copy**:
  - Ensure all fabric descriptions match your actual imported fabrics, thread blends, and production techniques.

---

## 4. Delivery & Courier Integration
- [ ] **Courier API / Portal (Steadfast / Pathao / RedX)**:
  - Connect your merchant account with Steadfast Courier or Pathao Courier for automated consignment generation and tracking number SMS notifications to customers.

---

## 5. Domain & Brand Assets
- [ ] **Purchase Domain**: Acquire `aloracloset.com` or `aloracloset.bd`.
- [ ] **Verify Facebook Page & WhatsApp Business Link**:
  - Update direct Facebook Messenger links or integrate a live WhatsApp chat widget for order concierge.
