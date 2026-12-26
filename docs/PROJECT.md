# PROJECT: D.A.N.A FLOOR site

Read this file before any work. Update **Status** and **Session log** before ending a session.

## What this is

A brand site plus a courses platform. The owner calls it an "upgraded brand site".

- The brand: D.A.N.A FLOOR, hospitality consulting and training by Dana Shimroni (name from `CLAUDE.md` and `src/app/layout.tsx`). The brand site presents her consulting, training, establishment-support services and results.
- The platform: customers buy courses on the site, and watch them on the site. The courses are built by the business owner in the admin area (`src/app/(admin)`).
- Audience (from `CLAUDE.md`): restaurant owners, managers, shift supervisors and hospitality teams, mainly in Israel. The site is Hebrew, right to left (`src/app/layout.tsx`).

## What exists

### Brand site (public pages, `src/app`)

| Route | Path |
|---|---|
| `/` home: Hero, Introduction, Services, ForWhom, Testimonials, FAQ, CTA | `src/app/page.tsx`, `src/components/sections/` |
| `/about` | `src/app/about/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |
| `/services` overview | `src/app/services/page.tsx` |
| `/services/consulting`, `/services/establishment`, `/services/results` | `src/app/services/consulting/`, `establishment/`, `results/` |
| `/services/cafes`, `/services/hotels`: pages for cafés and hotels (added 2026-12-11) | `src/app/services/cafes/`, `hotels/` |
| `/articles` and `/articles/[slug]`: articles section | `src/app/articles/`, articles in `src/lib/articles/posts/` |
| `/services/training` and 10 training pages (`/services/training/management` redirects to `shift-managers` since 2026-12-13): `service`, `sales`, `roles`, `bar`, `coffee`, `hospitality`, `hostess`, `menu`, `shift-managers`, `wine` | `src/app/services/training/` |
| `/floor-guide`: lead-capture form that e-mails a PDF guide | `src/app/floor-guide/page.tsx`, `public/guides/` |
| `/privacy`, `/terms`, `/refund`, `/accessibility`, `/unsubscribe` | `src/app/privacy/`, `terms/`, `refund/`, `accessibility/`, `unsubscribe/` |
| 404, loading, sitemap, OG and Twitter images, `robots.txt`, `manifest.json` and icons | `src/app/not-found.tsx`, `loading.tsx`, `sitemap.ts`, `opengraph-image.tsx`, `twitter-image.tsx`, `robots.ts`, `public/manifest.json`, `public/icon-192.png`, `icon-512.png`, `apple-touch-icon.png` |

Shared pieces: Header and Footer (`src/components/layout/`), page sections and the service page layout (`src/components/sections/`), the accessibility widget and service navigation (`src/components/ui/`).

SEO (`src/lib/seo.ts`): every public page gets its own title, description, canonical URL and Open Graph/Twitter preview through `pageMetadata()`. Each page under `/services` has a metadata-only `layout.tsx` next to its `page.tsx` (the pages are client components and cannot export metadata). Login, account, course player and admin pages are `noindex` (route-group layouts), `/admin` and `/api` also send `X-Robots-Tag: noindex`, and `robots.ts` disallows `/admin` and `/api/`. The home page carries Organization/Person/WebSite structured data; published course pages carry Course structured data. `public/llms.txt` summarises the business, key facts and main pages for AI assistants (static file: update it when prices, numbers or service pages change). `src/app/sitemap.ts` lists all public pages (home, services and all 10 training pages, catalog, about, contact, floor guide, legal pages) plus every published course, rebuilt hourly.

### Courses platform

- Catalogue and course sales page: `/catalog` (`src/app/catalog/page.tsx`) and `/catalog/[slug]` (`src/app/catalog/[slug]/page.tsx`). Components in `src/components/course/` (CourseCard, PricingCard, StickyPurchaseBar, CourseTestimonials, ModuleAccordion).
- Sign-up and login (Supabase Auth): `/login`, `/signup`, `/forgot-password`, `/reset-password`, and the auth callback `src/app/(auth)/callback/route.ts`. All under `src/app/(auth)/`.
- Purchase: `PurchaseButton` (`src/components/payment/PurchaseButton.tsx`) calls `POST /api/payments/create`, which creates a PayPlus payment page and a pending row in `payments`. The course has a `payment_type` of `one_time` or `subscription` (`supabase/migrations/001_lms_schema.sql`); `src/app/api/payments/create/route.ts` selects the PayPlus charge method from it. PayPlus confirms through `/api/webhooks/payplus`; the buyer returns through `/api/payments/success`; `/api/payments/verify` is a further check. Code: `src/lib/payplus/`.
- Viewing: `/courses` (my courses) and `/courses/[slug]`, and lessons at `/courses/[slug]/lessons/[lessonId]`, all in `src/app/(platform)/`. Lesson pages are reachable without login for preview lessons (`src/middleware.ts`, `is_preview` column). Videos play through Mux signed tokens (`/api/video/token`, `src/lib/mux/tokens.ts`, `src/components/course/LessonPlayer.tsx`). Progress is saved through `/api/progress`. Lesson attachments download through `/api/attachments/[id]`. Lesson comments exist (`src/components/course/LessonComments.tsx`, per-course toggle `comments_enabled`).
- User account: `/profile` (`src/app/(platform)/profile/page.tsx`, shown as "account settings").

### Admin area (`src/app/(admin)/admin`)

Access is limited to users whose `profiles.role` is `admin` (`src/middleware.ts`).

- `/admin`: dashboard (course, enrollment and payment counts).
- `/admin/courses`, `/admin/courses/new`, `/admin/courses/[id]`: create and edit courses, modules, lessons, attachments, testimonials, images and video upload. Components in `src/components/admin/` (drag-and-drop ordering uses `@dnd-kit`).
- `/admin/students`, `/admin/payments`: lists.
- Course export and import as JSON: `/api/admin/courses/[id]/export`, `/api/admin/courses/import` (schema in `src/lib/courses/export-schema.ts`).

### API routes (`src/app/api`)

| Route | Method | Purpose |
|---|---|---|
| `/api/contact` | POST | contact form, sends e-mail through Resend |
| `/api/floor-guide` | POST | guide form: validates, e-mails the PDF in `public/guides/` |
| `/api/subscribe` | POST | adds a contact to the Resend audience |
| `/api/unsubscribe` | POST | unsubscribe |
| `/api/payments/create` | POST | start a PayPlus payment (login required, same-origin check) |
| `/api/payments/success` | GET, POST | return from PayPlus |
| `/api/payments/verify` | POST | verify a payment |
| `/api/webhooks/payplus` | POST, GET | PayPlus callback, including subscription cancel and fail events |
| `/api/webhooks/mux` | POST | Mux asset-ready events |
| `/api/mux/upload` | POST | create a Mux direct upload (admin) |
| `/api/video/token` | POST | signed playback token for a lesson |
| `/api/progress` | POST | save lesson progress |
| `/api/attachments/[id]` | GET | signed URL for a lesson attachment |
| `/api/admin/courses/import`, `/api/admin/courses/[id]/export` | POST, GET | course import and export |
| `/api/admin/testimonials/upload` | POST | upload testimonial media |

Security helpers: rate limit (Upstash Redis, `src/lib/security/rate-limit.ts`), same-origin check, HTML escaping, safe redirect (`src/lib/security/`). Security headers and the redirect from `www.dana-floor.com` and `dana-floor.com` to `floor-dana.com` are in `next.config.ts`.

### Database (Supabase, `supabase/migrations`)

| File | Adds |
|---|---|
| `001_lms_schema.sql` | `profiles` (with signup trigger), `courses`, `modules`, `lessons`, `enrollments`, `lesson_progress`, `payments`, indexes and row-level security |
| `002_attachments_comments_storage.sql` | `lesson_attachments`, `lesson_comments`, storage buckets (course thumbnails, lesson attachments) and policies |
| `003_course_comments_toggle.sql` | `courses.comments_enabled` |
| `004_security_hardening.sql` | `is_enrolled()` helper, stricter policies for lessons and attachments, private attachments bucket, `lesson_summaries` view |
| `005_protect_profile_role.sql` | trigger that blocks a user from changing their own `role` |
| `006_lesson_content_split.sql` | moves `content_html` and `download_url` into a new `lesson_content` table with strict policies; drops the `lesson_summaries` view |
| `007_lock_purchased_courses.sql` | trigger that blocks deleting a course that has buyers or enrollments |
| `008_course_testimonials.sql` | `course_testimonials` table and policies |

Generated types: `src/types/database.ts`. The migrations are applied by hand in the Supabase SQL editor (as their header comments say); there is no migration runner in the repository.

### Environment variables (names only; there is no `.env.example`, these come from `process.env` in `src`)

`NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYPLUS_API_KEY`, `PAYPLUS_SECRET_KEY`, `PAYPLUS_PAYMENT_PAGE_UID`, `MUX_TOKEN_ID`, `MUX_TOKEN_SECRET`, `MUX_SIGNING_KEY_ID`, `MUX_SIGNING_PRIVATE_KEY`, `MUX_WEBHOOK_SECRET`, `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `RESEND_SEGMENT_ID`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.

## Stack

From `package.json`:

- Next.js 16.1.1 (App Router), React 19.2.3, TypeScript ^5
- Tailwind CSS ^4 (`@tailwindcss/postcss`), Framer Motion ^12, Lucide React ^0.562
- Supabase (`@supabase/supabase-js` ^2.103, `@supabase/ssr` ^0.10): auth, Postgres, storage
- Mux (`@mux/mux-node` ^12.8, `@mux/mux-player-react` ^3.11): lesson video
- PayPlus (called with `fetch` from `src/lib/payplus/`, no SDK): payments
- Resend ^6.9: e-mail and mailing-list contacts
- Upstash Redis and Ratelimit: rate limiting
- Zod ^4, `@dnd-kit` (core 6, sortable 10), clsx, use-debounce
- ESLint ^9 with `eslint-config-next` 16.1.1
- Hosting: Vercel (see Release)

## Verify

Scripts in `package.json`: `npm run lint` (ESLint), `npm run build` (production build), `npm run dev`, `npm run start`.

There is no `test` script and no test files: **there are no automated tests**. There is no typecheck script either; `npx tsc --noEmit` can be run by hand (not run when this file was written). There is no CI workflow in the repository (no `.github` directory). Before a merge to `master`: run lint and build, and check the pages you touched by eye.

## Release

The site is deployed by Vercel from `master` (stated by the owner; the repository holds no Vercel config file). Every merge to `master` is therefore a production release and needs the owner's approval first.

Applying a database migration to the real Supabase database is a separate step and also needs the owner's approval. Merging a migration file does not apply it.

## Status

2026-11-16: this file was written from a reading of the code on that date. Nothing was run. The earlier documents (`CLAUDE.md`, `README.md`) described only a brochure site on Next.js 14; they were updated in the same change. `IMPLEMENTATION_PLAN.md` is the original brochure-site plan, kept as history.

2026-11-17 (branch `claude/builder-video-preview-slug-fix`, not merged): course slugs are now restricted to letters, digits, "-" and "_" (`sanitizeSlug`, `isValidSlug` in `src/lib/utils.ts`, used by `CourseForm`), and the course builder shows a still image of each lesson's video that opens a player on click (`src/components/admin/LessonVideoPreview.tsx`, thumbnail tokens signed in `src/app/(admin)/admin/courses/[id]/page.tsx`). Checked with `npx tsc --noEmit` and ESLint on the touched files. `npm run build` could not run in the work environment (Google Fonts unreachable), and the builder was not viewed in a browser with real Mux keys: check the thumbnails on the Vercel preview before merging.

Production data to fix by hand: the course "muster floor" has the slug `https://floor-dana.com/admin/courses/new`, so its two customer-view links return 404. After this change is deployed, opening the course in the admin shows a suggested slug (`muster-floor`); saving the course fixes it.

2026-11-17 (branch `claude/builder-durations`, merged to `master` the same day on the owner's approval): the course builder shows each lesson's length in its row and the total length of each module in the module header (`src/components/admin/ModuleManager.tsx`; `formatDuration` moved to `src/lib/utils.ts`). Lengths come from `lessons.duration_seconds`, which the Mux webhook fills; lessons without it add nothing to the total. Checked with `npx tsc --noEmit` and ESLint (the two ESLint errors in `AttachmentManager.tsx` were there before). `npm run build` could not run in the work environment (Google Fonts unreachable), and the screen was not viewed in a browser before the merge.

2026-12-11 (PR #4, branch `claude/project-thread-fzh2gk`): technical SEO pass, merged to `master` on the owner's approval the same day. Before it, all 15 pages under `/services/*` shared the title "שירותים" and one description; no page had a canonical URL; every page's `og:url` pointed at the home page; the sitemap missed 7 training pages and the catalogue; there was no structured data; login/account/admin pages were indexable; `manifest.json` and the root metadata linked icons that did not exist. All fixed (see SEO above). Checked: `npx tsc --noEmit`, ESLint on the touched files, `npm run build` (passes, with dummy Supabase env), and the rendered `<head>` of home, services, training, catalog, login and admin pages on `next start`. Page bodies were not changed. Not checked: the live site (not reachable from the work environment), and whether `www.floor-dana.com` redirects to `floor-dana.com` in Vercel.

2026-12-11 (PR #5, branch `claude/project-thread-1od2ol`, merged to `master` on the owner's approval on 2026-12-12): content step of the SEO work, following the keyword research doc (https://claude.ai/artifact/BQVUWs9Laefsmgfn5KDTCC). Six pages retargeted to one search phrase each (title, H1, description, first paragraph, new FAQs): service training "הדרכת שירות למלצרים וצוותי מסעדות", consulting "ייעוץ למסעדות ובתי קפה", shift managers (אחמ"שים), establishment "ליווי הקמת מסעדה ובית קפה", sales "הדרכת מכירות למלצרים" (אפסייל, חשבון ממוצע), hostess "הדרכת מארחות למסעדות". URLs unchanged. New pages `/services/cafes` and `/services/hotels`, linked from the header services menu, `/services` and the home page "למי זה מתאים" cards, and in the sitemap. Articles section: articles are TypeScript files in `src/lib/articles/posts/` with a Markdown body (`src/lib/articles/markdown.tsx`, no raw HTML). An article with `status: "draft"` shows only in development and on Vercel preview deployments (`VERCEL_ENV=preview`); on production it is a 404 and out of the sitemap. `/articles` is `noindex` and not linked until one article is published; then the footer links it and the sitemap lists it. Two draft articles written for the owner and Dana to edit. All new copy uses only facts already on the site; the price/duration FAQ says there are no fixed packages (as the consulting page does) and gives no numbers. Checked: `npx tsc --noEmit`, ESLint on touched files, `npm run build` (preview and production env), pages viewed on `next start` at desktop and phone width, production build serves drafts as 404.

2026-12-12 (PR #7, branch `claude/project-thread-ez4wmb`, merged to `master` on the owner's approval on 2026-12-13): SEO phase 1 on the owner's priority list (1: `/services/training`, 2: `/services/consulting`). Live check first: the live titles are already per page (PR 4/5 deployed); Google still shows the old "שירותים" titles because it has not re-crawled. `site:` search shows `/services/training` indexed and `/services/consulting` and `/services/training/management` not. Search Console domain property verified 2026-12-12 (TXT record in Vercel DNS), sitemap submitted; baseline before the change in the project files (`seo/search-console-baseline-2026-12.md`): one day of data, brand searches only. robots.txt allows all crawlers, including OAI-SearchBot. Changes: training page retitled "הדרכות שירות ומכירות למסעדות" and aimed at owners (for whom, what the team practises, how to book a call, 7 FAQs); consulting page retitled "ייעוץ למסעדות, בתי קפה וברים" around service, sales and team management, with owner FAQs. Both pages show booking buttons (form, WhatsApp with a page-specific opening line, phone) in the hero and at the end (`src/components/ui/BookCall.tsx`, `booking` prop on `ServicePageLayout`), and carry Service + FAQPage structured data (`serviceJsonLd` in `src/lib/seo.ts`; copy in each page's `content.ts`). `/contact?service=<value>` preselects the service field, so lead e-mails show which page the inquiry came from. Checked: `npx tsc --noEmit`, ESLint on touched files, `npm run build`, pages viewed on `next start` at desktop and phone width.

2026-12-13 (PR 8, branch `claude/project-thread-ez4wmb`, merged to `master` on the owner's approval on 2026-12-13): SEO phase 2 (owner's priorities 3 and 4). Before: `/services/establishment` indexed (1 impression); `/services/training/management` "crawled, not indexed" and overlapping `/services/training/shift-managers` (indexed, same searches). On the owner's choice the two were merged: `shift-managers` is now "ליווי מנהלי משמרת והדרכת אחמ\"שים" (load management, team feedback, shift routines), `management` is deleted and redirects there (`next.config.ts`), and it left the sitemap. Establishment is now "ליווי פתיחת מסעדה ובית קפה" with the focus on building the team, service procedures and practice before opening. Both pages: booking buttons, `content.ts`, Service + FAQPage structured data. Checked: tsc, ESLint, build, redirect, pages viewed at desktop and phone width.

Not known from the code: see Open questions.

Repository oddities noticed: three empty files at the repository root named `dana-floor-app@0.1.0`, `next` and `npm` (likely created by a mistyped shell command such as `npm run ... > next`). They are tracked in git and do nothing. Left in place.

## Open questions

For the owner to answer; none are guessed here.

1. Is PayPlus the live payment provider, and is it in production or test mode?
2. Is any course published (`status = 'published'`) and for sale today? What are the prices and access terms (one-time or subscription)?
3. Are all eight migrations applied to the production Supabase database, and in which project?
4. Which environment variables are set in Vercel, and is Upstash configured? Without it the rate limiter uses an in-memory fallback (`src/lib/security/rate-limit.ts`).
5. Is Vercel connected to `master` for production, and are preview deployments used?
6. What is planned next: more courses, subscriptions, more admin features, changes to the brand pages?
7. ~~Should `/catalog` and its course pages be added to the sitemap, and the legal pages too?~~ Added on 2026-12-11 (SEO branch), legal pages at low priority.
8. Should the three empty root files be removed?
9. The legal pages were reviewed on 2026-12-24: no blanks or placeholders. The seller details a remote seller must give the buyer (dealer number, address) are in `src/lib/seller.ts`; the legal pages, the accessibility statement and the purchase e-mail show them from there.

## Session log

- 2026-11-16: created this file from a reading of the code (routes, `src/lib`, migrations, `package.json`, `next.config.ts`). Updated `README.md` and `CLAUDE.md` to match. No code changed.
- 2026-11-17: found the cause of the 404 on the builder's "חווית למידה" link (a URL saved as a course slug; looked at production in the owner's browser, read only). Added slug sanitising and a warning in `CourseForm`. Added video stills with click-to-play in the course builder. Not merged, not deployed.
- 2026-11-17: added lesson lengths and per-module total length to the course builder. Merged to `master` on the owner's approval (production release through Vercel).
- 2026-12-11: technical SEO audit and fixes (per-page titles and descriptions, canonical URLs, social previews, sitemap, robots, noindex on private pages, structured data, missing icons). PR #4, merged to `master` on the owner's approval (production release through Vercel).
- 2026-12-11: SEO content step: six pages retargeted to search phrases, café and hotel pages, articles section with two draft articles. Merged to `master` on 2026-12-12 on the owner's approval (production release through Vercel).
- 2026-12-12: owner's answers added to PR 5: price range 1,500-2,500 NIS per training and 1-3 months of ongoing support (before VAT; FAQ on training, café and hotel pages; duration on consulting), and two success stories (consulting: monthly turnover tripled; establishment: new restaurant from concept to running on its own) through `src/components/sections/CaseStory.tsx`.
- 2026-12-12: both articles published on the owner's approval (status "published"); /articles is now indexed, linked from the footer and in the sitemap.
- 2026-12-12: SEO phase 1 (training and consulting pages for business owners, booking buttons, FAQ structured data for Google and ChatGPT). Search Console verified and sitemap submitted; baseline taken; merged to `master` on 2026-12-13 on the owner's approval (production release through Vercel). Monthly ChatGPT mention check scheduled (3rd of each month).
- 2026-12-13: SEO phase 2 (establishment page; management page merged into the shift-managers page). PR 8, merged on the owner's approval (production release through Vercel).
- 2026-12-13: "מאמרים" added to the main menu (desktop and phone); desktop menu spacing tightened at 1024-1279px so items do not wrap. PR 9, merged on the owner's approval (production release through Vercel).
- 2026-12-21: SEO check (Search Console 3 clicks / 45 impressions in 28 days; /services/consulting still not crawled; ChatGPT and Claude name Dana first, Gemini does not; details in project files seo/seo-check-2026-12-21.md). Follow-up PR on the owner's request: contextual links to /services/consulting (training page, both articles, footer), `public/llms.txt`, richer Organization/Person structured data, Dana's two Facebook pages (confirmed by the owner) in sameAs. PR 10, merged on the owner's approval (production release through Vercel). Then: ChatGPT showed a photo of another woman next to Dana's name (not from this site; the site had no photo of Dana in its social or structured data), so /about's social image and the Person structured data now use `/media/main-hero.jpeg` (PR 11, merged on the owner's approval).
- 2026-12-23: Dana is listed as a lecturer in Shenkar's "מסעדנים מלמדים מסעדנות" (https://ext.shenkar.ac.il/courses/88). Added a "מלמדת גם בשנקר" section on /about, `subjectOf` on the Person structured data, and one line in the first FAQ answer on the training and consulting pages. PR 12.
- 2026-12-23: signing out on the site now ends the session on that device only (`AuthProvider`). Before, it also signed the person out of the Floor D.a.N.A app, which uses the same Supabase accounts. PR 13, merged on the owner's approval (production release through Vercel).
- 2026-12-24: privacy policy: new section 12 (`/privacy#app`) for the Floor D.a.N.A app: what it collects, who sees it, its providers, how to delete an account (`/privacy#app-delete`) and what Dana keeps afterwards (owner's decision). It must match the app's deletion screen and what the app's database keeps (migration 111 there). PR 14, merged on the owner's approval (production release through Vercel).
- 2026-12-24: legal texts reviewed (site, app, agreement PDF) on the owner's request. Wording fixes in terms and refund, corrected law citation in refund section 2 ("מידע", section 14ג(ד)), accessibility contact details in terms 11.2, new privacy section 2.8 (giving information is voluntary). PR 15, merged on the owner's approval (production release through Vercel).
- 2026-12-24: accessibility statement at `/accessibility` (footer, sitemap, terms 11.2), on the owner's request. It claims only what was checked: axe-core (WCAG 2.1 A and AA) on the main public pages at 1280 and 390 px, and keyboard navigation on the home page. Known gap, stated on the page: the brand orange (#f69a62) and the light grey fail contrast in the normal view (about 2.1:1 and 2.7:1; 4.5:1 is needed). The widget's high contrast mode was broken (dark text on black); it now swaps the palette and passes axe on those pages. "Stop animations" now also stops the background videos, and Esc closes the widget. Seller details moved to `src/lib/seller.ts`; the buyer's e-mail now has the purchase and seller details. Not checked: the logged-in course area. Dealer number and address added on the owner's approval. PR 16, merged on the owner's approval (production release through Vercel).
- 2026-12-24: accessibility of the logged-in course area, on the owner's request. Checked on a local build with invented sample data (no real account): axe-core (WCAG 2.1 A and AA) at 1280 and 390 px on /courses, a course page, lesson pages and /profile, plus the keyboard on a lesson page, the player, the account menu, the lesson list on a phone and the testimonial popup. Fixed: buttons and fields without names, a skip link that led nowhere, heading order, focus in the phone lesson list and the testimonial popup, Hebrew labels in the Mux player (`src/components/course/playerHebrew.ts`), and two floating buttons that covered the previous/next lesson buttons on a phone. Left: orange and light grey contrast in the normal view (high contrast mode passes). Captions: uploads request none and the admin has no place to add them; Mux's automatic captions do not support Hebrew, but a caption file can be added per video through its API, and the player then shows a captions button. Not checked: whether captions are burned into the real videos or were added in the Mux dashboard, and a real screen reader. The statement at `/accessibility` was updated to match. PR 17, merged on the owner's approval (production release through Vercel).
- 2026-12-25: the owner confirmed that the course videos are uploaded with captions burned in, so no caption upload is needed. The statement at `/accessibility` now says the videos have captions (on the owner's word; the videos were not viewed). Every new course video must have them too, or the statement must change.
- 2026-12-26: hotels page FAQ, on the owner's request: the sentence on how long ongoing support lasts was removed from the price answer, and the question is now "כמה עולה הדרכה?". The other pages still have the old question and sentence. PR 19, merged on the owner's approval (production release through Vercel).
