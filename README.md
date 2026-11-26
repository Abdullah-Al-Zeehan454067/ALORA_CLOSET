# Alora Closet — premium fashion storefront starter

## Status
A Next.js storefront and Supabase-backed admin CRUD starter. The catalog images, names, prices, copy and collections are **fictional placeholders**, not scraped from the Facebook page. Facebook prevented automated inspection. There is no integrated payment, real checkout, order management, inventory reservation, shipping or image uploader yet. Do not represent this as production-complete.

## Run locally
1. Install Node.js 20.9+.
2. Run `npm install` and `npm run dev`.
3. Open http://localhost:3000.
4. Copy `.env.example` to `.env.local`, create a Supabase project, and add project URL and publishable/anon key. Never expose service-role keys in NEXT_PUBLIC variables.
5. Execute `supabase.sql` in the Supabase SQL editor. Create admin account under Authentication > Users, then insert its UUID into `public.admin_users` using the commented SQL example.
6. Visit `/admin` to sign in and create/edit/delete products. Database RLS ensures only approved admin users can modify products. Without Supabase, the storefront shows clearly fictional demo products.

## Before production
- Replace demo imagery and copy with original, licensed Alora Closet assets and verified products, categories, sizes, prices, stock, policies and brand palette.
- Add Supabase Storage or another image host with upload validation, file size/type limits and image optimization.
- Build real cart, server-validated checkout, shipping, orders, returns and payment integration (e.g. approved Bangladeshi gateway); implement payment webhooks with signature verification and idempotency. Never trust browser-calculated prices.
- Implement size-variant stock and atomic inventory reservation; order statuses, admin order management, customer notifications and refunds.
- Add secure server-side sessions and admin route protection (current admin route is login-gated client-side, while RLS enforces actual database permissions). Add MFA, rate limiting, audit logs and scoped roles.
- Configure domain, hosting (e.g. Vercel), SSL, environment variables, error monitoring, backups, privacy and terms, SEO metadata, sitemap, robots, analytics consent and accessibility testing.
- Test on mobile, performance, keyboard navigation, screen readers and actual payment sandbox; run `npm run build` before deployment.
- Verify Facebook/Messenger ordering destination and remove demo alert. Avoid deploying placeholder catalog as real stock.
