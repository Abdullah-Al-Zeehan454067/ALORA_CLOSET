# ALORA CLOSET — BEGINNER SETUP & LOCAL USER GUIDE

Welcome to **Alora Closet**, a luxury South Asian bespoke pret and haute couture fashion e-commerce platform.

This guide explains how to start, use, and manage the website on your Windows computer without writing any code.

---

## 1. Quick Launch (One-Click)

To start the website at any time:
1. Navigate to the project folder:
   ```
   C:\Users\HP\.gemini\antigravity\scratch\alora_closet\alora-closet
   ```
2. Double-click the file named:
   ```
   START_WEBSITE.bat
   ```
3. A terminal window will open, verify Node.js, install any missing packages automatically, and launch the server.
4. Your default web browser will automatically open:
   ```
   http://localhost:3000
   ```

---

## 2. Storefront Navigation & Features

### A. Navigation Menu & Sidebar
- **Top Announcement Bar**: Displays luxury branding and complimentary nationwide delivery alerts.
- **Menu Button (Hamburger / "MENU")**: Click to open the left sliding navigation drawer.
- **Sidebar Options**:
  - **CLOTHING**: Expandable into *All Clothing*, *Signature Pret*, *Festive Edit*, *Embroidered*, and *Everyday Elegance*.
  - **ACCESSORIES**: Expandable into *All Accessories*, *Shawls & Dupattas*, *Clutches & Bags*, and *Handcrafted Jewellery*.
  - **CURATED EDITS**: Instant links to *New Arrivals* and *The Signature Edit*.
  - **ADMIN STUDIO**: Direct shortcut to the secure store management portal.
  - **CLIENT CONCIERGE**: Direct link to official Facebook page and WhatsApp assistance.

### B. Instant Search
- Click the **SEARCH** button in the top navigation or in the sidebar.
- Type any keyword (e.g., *Silk*, *Pret*, *Shawl*, *Velvet*, *Gold*) to filter pieces across all categories.

### C. Shopping Bag (Slide-Out Cart)
- Click the **BAG** icon in the header to open the cart drawer from the right.
- Shows live item quantity, size, prices in Bangladeshi Taka (**BDT ৳**), and a progress meter for **Complimentary Shipping** (orders above ৳10,000).

### D. Bangladeshi Checkout
- Full address input supporting all 8 administrative divisions of Bangladesh.
- Delivery options:
  - **Inside Dhaka**: ৳80 (24–48 hours)
  - **Outside Dhaka / Nationwide**: ৳150 (3–5 days)
  - **Complimentary Delivery**: Automatically applied on orders above ৳10,000.
- Payment methods:
  - **Cash on Delivery (COD)**
  - **bKash / Nagad Mobile Banking** (with Transaction ID field)
  - **Credit / Debit Cards** (sandbox test flow)
- Promo voucher support (Try entering `ALORA10` for 10% discount).
- Produces an instant order confirmation screen with Order ID (e.g. `ALR-849201`).

---

## 3. Admin Studio Guide (ID + Password + Email OTP)

To access the Admin Portal:
1. Open your browser and go to:
   ```
   http://localhost:3000/admin
   ```
   (Or click **ADMIN** in the top navigation or sidebar).

2. **Step 1: ID & Password Check**
   - **Admin ID / Email**: `admin@aloracloset.com` (or `admin`)
   - **Master Password**: `alorapremium2026`
   - Click **Verify Credentials & Send OTP**.

3. **Step 2: 2-Factor Email OTP Verification**
   - The security service generates a secure 6-digit one-time passcode.
   - For local development, an interactive alert banner appears at the top of the form showing:
     `Security OTP sent to admin@aloracloset.com: [ XXXXXX ]`
   - Click **Auto-fill OTP** or type the 6 digits.
   - Click **Confirm OTP & Access Studio**.

4. **Product Studio (Add, Edit, Delete in ANY Section)**:
   - Filter catalog by **All**, **Clothing**, or **Accessories**.
   - Click **+ ADD NEW ITEM** to create a new product:
     - Select section (*Clothing* or *Accessories*).
     - Select category (*Signature Pret*, *Festive Edit*, *Shawls*, *Clutches*, *Jewellery*, etc.).
     - Enter BDT price, inventory stock, sizes, and fabric specifications.
     - **Visual Photo Picker**: Click "Choose from 65 Brand Photographs" to view and select any of the original Alora Closet photos (`look-01.jpg` to `look-65.jpg`)!
   - Click **Edit** next to any item to change details, prices, or photographs.
   - Click **Delete** with confirmation to remove an item.
   - All changes update immediately on the storefront and persist in local storage and Supabase!

5. **Customer Orders**:
   - Click the **Customer Orders** tab in Admin Studio to view all orders placed through the website with customer phone numbers, delivery addresses, and payment modes.

6. **Security & Store Settings**:
   - Update your administrative email or master password.
   - Reset the catalog back to original brand defaults at any time.

---

## 4. How to Stop the Local Website

- In the command prompt window where the website is running, press `Ctrl + C`, then press `Y` and Enter.
- Close the command prompt window.
