# GharSaathi website (Next.js 15, App Router, RTK Query, Supabase)

Tenant site + owner landing for KirayaSaathi. Backend = your Supabase project (only the `api_public_*` functions are used).

## Run
```bash
npm install
cp .env.example .env.local     # fill Supabase URL, anon key, Google Maps key, site URL
npm run dev                    # http://localhost:3000
npm run build && npm start     # production
```
Optional: run `supabase/24_website_indexes.sql` once in the Supabase SQL Editor (faster search, safe grants).

## What is in it
| Route | What |
|---|---|
| `/` | Room list: search, filters, pagination (loads next page by itself), SEO text, FAQ |
| `/rooms/[name-area-city-id]` | Property page: gallery, amenities, **Google Map pin**, enquiry, related rooms, JSON-LD |
| `/rooms-in/[city]` and `/rooms-in/[city]/[area]` | SEO pages like "PG in Sunderpur, Varanasi" (made from `api_public_localities`) |
| `/for-owners` | Owner landing: features, pricing, FAQ, guides |
| `/blog`, `/blog/[slug]` | 24 static SEO blogs (tenants + owners), built at deploy time |
| `/download` | APK link from Supabase `web_app_download()` |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, OG image | automatic |

## Loaders
- Property cards show shimmer skeletons while loading (first page, filter change, next page).
- Tap a property card -> **full-screen loader** blocks every tap until the page opens, so 2-3 cards cannot be opened together (`NavLoader.tsx`).
- Buttons (enquiry) show a spinner; map shows a loader until it is ready; every route has a `loading.tsx`.

## Rent filter
`FilterPanel.tsx` uses two stacked range inputs, so **both min and max** handles drag (touch + mouse + keyboard).

## Pagination
`hooks/useInfiniteListings.ts` loads `PAGE_SIZE` (12) properties per page with RTK Query (`limit` + `offset`).
While more can load: a loader shows below the list and the footer is hidden (`body[data-more="1"]`). After the last property the footer appears.
Crawlable pages: `/page/2`, `/rooms-in/varanasi/page/2` ... (clean URLs, cached, linked from the hidden `Pager`).

## Project structure
```
src/app          routes (pages, sitemap, robots, error pages)
src/components   UI pieces (Header, Listings, PropertyCard, FilterPanel, ...)
src/hooks        useInfiniteListings (paging + RTK Query), useStickyPanel
src/lib          config, types, data (server fetch), supabase rpc, seo helpers, posts
src/store        RTK Query api + store
src/content      posts.json (24 blogs)
supabase         optional SQL (indexes)
```

## Speed
- Home, area pages, property pages: static + cached, rebuilt in the background (`revalidate` 5-10 min). Blogs are built once at deploy.
- Data calls are cached by Next.js; the browser only calls Supabase for next pages / filters / enquiry.
- Photos: lazy, `srcset`, first photo high priority, max 4 per card. Turn on `NEXT_PUBLIC_IMAGE_TRANSFORM=true` if your Supabase plan has Image Transformations.
- Blog list sends only titles to the browser (no article HTML). No splash screen. Fonts via `next/font`.

## SEO checklist (done in code)
Unique title/description/canonical per page, Open Graph + Twitter, sitemap with every live property and area, robots, JSON-LD
(Organization, WebSite, ItemList, Product+Offer, Accommodation+geo, BreadcrumbList, FAQPage, Article, SoftwareApplication),
server-rendered HTML for all content, clean /page/n URLs, 301 to the clean property URL, `notFound()` for removed properties (no thin pages), lazy images with alt text.
After deploy: add the site in Google Search Console, submit `/sitemap.xml`, set `NEXT_PUBLIC_GOOGLE_VERIFICATION`.

## Google Maps
Enable **Maps Embed API** in Google Cloud, put the key in `NEXT_PUBLIC_GOOGLE_MAPS_KEY`, and restrict it to your domain (HTTP referrers).
The pin uses the property `lat`/`lng` (database gives about 100 m accuracy on purpose).

## Change text / brand
`src/lib/config.ts` (name, city, WhatsApp), `src/app/for-owners/page.tsx` (plans), `src/content/posts.json` (blogs).
Enquiries are sent with `site: "gharsaathi"`, so owners see "New lead from GharSaathi" in the app.

## Design
`src/app/globals.css` is the original CSS of the preview (header, hero, cards, filters, footer, download page, blog). Components use the same class names as the preview. Extra rules are at the bottom of the file under "additions".

## Before you go live (checklist)
1. `npm install` then `npm run build` on your computer. Fix anything it shows, then deploy (Vercel: import the repo, add the same variables from `.env.local`).
2. Set `NEXT_PUBLIC_SITE_URL` to your real domain, then redeploy (it is used for canonical URLs and the sitemap).
3. Restrict the Google Maps key to your domain. Never put the Supabase service_role key in any `NEXT_PUBLIC_` variable.
4. Run `supabase/24_website_indexes.sql` once. Test an enquiry end to end (it must arrive as a lead in the app).
5. Google Search Console: add the site, submit `/sitemap.xml`, check a property page with the Rich Results Test.
6. Run Lighthouse on `/` and a property page (mobile). Fix photo size first if the score is low.

## Razorpay plan payment (/pay) and free-trial form (/free-trial)

**Owner pays from the app:** App > Plans > Pay opens `https://YOUR-SITE/pay?t=TOKEN`. The page reads the order with the
Supabase service_role key (server only), opens Razorpay Checkout, verifies the signature in `/api/pay/verify`, and
`/api/razorpay/webhook` is the safety net. Full step by step: **RAZORPAY_SETUP.md**.

**Free trial:** `/free-trial` shows the form. It saves the request in Supabase (`trial_requests`) and then offers a
WhatsApp message with the same details. Read requests in Supabase: `select * from trial_requests order by created_at desc;`

SQL to run once in Supabase (after the app's parts 19 and 20): `supabase/22_razorpay_payments.sql` and `supabase/25_trial_requests.sql`.

Secrets (set in Cloudflare, never NEXT_PUBLIC_): `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`.
Deploy to Cloudflare: `npm install` then `npm run deploy` (OpenNext, same as the old owner site).
