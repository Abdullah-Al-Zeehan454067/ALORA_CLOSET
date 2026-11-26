# ALORA CLOSET — PRODUCTION HOSTING & DEPLOYMENT GUIDE

This guide provides simple, step-by-step instructions to take **Alora Closet** from your local computer to a live, secure website on the internet with a custom domain (e.g., `www.aloracloset.com`).

---

## 1. Recommended Production Architecture

| Service | Purpose | Pricing / Tier |
| :--- | :--- | :--- |
| **GitHub** | Private source code storage & automated updates | **Free** for private repositories |
| **Vercel** | Next.js global edge hosting & automatic SSL | **Free Tier** (Hobby plan) |
| **Supabase** | Cloud PostgreSQL database & Authentication | **Free Tier** (2 projects, 500MB DB) |
| **Custom Domain** | e.g. Namecheap, GoDaddy, or BTCL (.com.bd) | ~$10 - $15 / year |

---

## 2. Step 1: Push Code to GitHub

1. Create a free account at [github.com](https://github.com) if you do not have one.
2. Click **New Repository**:
   - Repository name: `alora-closet`
   - Select **Private** (to keep brand assets and code private).
   - Do **not** check "Add a README file" (we already have our project).
   - Click **Create repository**.
3. In your local project folder (`C:\Users\HP\.gemini\antigravity\scratch\alora_closet\alora-closet`), open PowerShell or Terminal and run:
   ```powershell
   git init
   git add .
   git commit -m "Alora Closet production release v1.0"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/alora-closet.git
   git push -u origin main
   ```

---

## 3. Step 2: Configure Supabase Database & Auth

1. Visit [supabase.com](https://supabase.com) and click **Start your project** (free).
2. Create a new project named `alora-closet`.
3. Choose a database password and select the region closest to Bangladesh (e.g., **Singapore**).
4. Go to the **SQL Editor** on the left menu:
   - Click **New Query**.
   - Open and copy the contents of `supabase.sql` from the project.
   - Paste into the SQL editor and click **Run**.
5. Go to **Authentication > Users**:
   - Click **Add User** -> Create your admin email and password.
   - Copy the User UUID.
   - In the SQL Editor, execute:
     ```sql
     insert into public.admin_users(user_id) values ('PASTE-YOUR-USER-UUID-HERE');
     ```
6. Go to **Project Settings > API**:
   - Copy your **Project URL** (`https://xyzcompany.supabase.co`).
   - Copy your **anon / public** key (`eyJhbGciOi...`).

---

## 4. Step 3: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in using your GitHub account.
2. Click **Add New... > Project**.
3. Select your private `alora-closet` repository and click **Import**.
4. In the **Environment Variables** section, add the two keys from Step 2:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://your-project.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `your-anon-key`
5. Click **Deploy**.
6. In approximately 60 seconds, Vercel will complete the build and assign you a live HTTPS web address (e.g., `https://alora-closet.vercel.app`).

---

## 5. Step 4: Connect Custom Domain & Enable SSL

1. In the Vercel Dashboard, go to **Settings > Domains**.
2. Enter your brand domain (e.g., `aloracloset.com` or `www.aloracloset.com`).
3. Vercel will show you two DNS records:
   - An **A Record** pointing `@` to `76.76.21.21`
   - A **CNAME Record** pointing `www` to `cname.vercel-dns.com`
4. Log into your domain registrar (e.g., Namecheap or GoDaddy) and add these two records.
5. Within a few hours, Vercel automatically generates free SSL security certificates (`https://`).

---

## 6. Managing Continuous Updates

Whenever you make future updates to the website:
- Commit and push changes to GitHub:
  ```powershell
  git add .
  git commit -m "Update catalog collection"
  git push
  ```
- Vercel automatically detects the push and deploys the new version live with zero downtime!
