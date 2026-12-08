# AU Corporate website: SEO audit update (November 2026)

This version of the site carries out the SEO audit workbook
`docs/seo-audit-2026-11/AU_Corporate_vs_KRPR_SEO_Audit.xlsx`, sheet by sheet. It also adds the
Japan–India alliance and a lead-generation setup. Every page is server-rendered HTML and can be read
without JavaScript.

## Where to look

| File | What it shows |
|---|---|
| `docs/seo-audit-2026-11/excel-compliance.md` | **Start here.** Every Excel sheet and item with its status, plus the full technical and code audit |
| `docs/seo-audit-2026-11/page-checklist.csv` | All 252 audited pages: audit numbers next to re-measured numbers. 0 open items |
| `docs/seo-audit-2026-11/lsi-terms-check.csv` | Every Excel LSI term per page, and whether it is on the page (326 of 330) |
| `docs/seo-audit-2026-11/content-gaps.md` | The Content Gaps and Country Matrix items and the page built for each |
| `docs/seo-audit-2026-11/new-pages-check.csv` | Word count and keyword check for the new pages |
| `docs/seo-audit-2026-11/ctr-and-technical.md` | Title and description rewrites from Search Console data, and technical fixes |
| `docs/seo-audit-2026-11/search-console/` | Search Console baseline and keyword validation |
| `docs/seo-audit-2026-11/off-page-plan.md` | Link building and authority plan (for the AU team) |
| `docs/VERCEL_USAGE.md` | How the site stays within Vercel's ISR read limits (from the live-site repository) |
| `docs/lead-generation/strategy.md` | Lead-generation strategy, popup rules, GA4 setup (property 559118754) |

## What changed, in short

- **Excel brief:** every service page, country hub and country post meets the audit's length and
  keyword rules, or has a written reason. Template duplication fell from 70–84% to at most 43%.
- **27 new pages:**
  - **Regional and city:** UAE and Europe hubs; city pages for Bengaluru, Gurugram, Mumbai and Pune.
  - **Setup and cost:** NRI registration, cost, timeline, 100% ownership and resident director pages.
  - **People:** hiring cost, employee benefits and the labour codes explainer.
  - **Industry and funding:** manufacturing, Press Note 3, valuation, ESOP and funding instruments.
  - **Recovered posts:** the Japan CEPA, Australia ECTA, Japan and Australia GCC, and Japan APPI/DPDP
    posts, all previously 404s.
  - **Alliance and lead pages:** /japan-alliance, /ja/japan-alliance (Japanese) and /free-consultation.
- **Japan–India alliance** with Nihon-bashi International Accounting Firm (MOU of 19 October 2026). It is
  noted on all 35 Japan pages, the About page and llms.txt.
- **Pricing:** the existing USD 750–1,000 incorporation fee wording is kept. New pages use the "best
  pricing, better work support, free first consultation" message.
- **Technical:**
  - **Links and tags:** 0 broken internal links and 0 redirects; reciprocal hreflang including en-AE
    and en/ja.
  - **Metadata and structured data:** unique titles and descriptions; valid structured data; large
    social-preview cards on every page.
  - **llms.txt:** updated for AI assistants.
- **Lead generation:**
  - **Popup:** the enquiry form opens after 6 seconds on money pages, as a small card on mobile.
    Once per week, and never after an enquiry.
  - **Landing page:** the new /free-consultation page; the header's "Get Started" button links to it.

## Content pass: full word targets (17 November 2026)

The first pass treated 90% of the Excel's required word count as done. This pass brings every page
to 100% of it.

- **Pages edited:** 112. Each got a new, country-specific section above "How AU Corporate helps",
  "Official sources" or the FAQs, and an entry in the page's table of contents. The two branch-office
  service pages got one extra FAQ each.
- **Result:** 251 of 252 audited pages now meet the full required word count. The exception is
  /insights, which stays noindexed until articles are published, as the Excel recommends.
- **New pages:** all 19 in `new-pages-check.csv` meet their targets. Four are now longer than KRPR's
  page on the same topic: NRI registration, the setup timeline, resident director services and
  manufacturing setup.
- **Checks:**
  - **Density:** no page left its density band.
  - **Similarity:** the highest cross-country template similarity fell from 44% to 42%.
  - **SEO audit:** `scripts/seo-audit.mjs` passes.
- **Records:** word counts for the edited pages are updated in `page-checklist.csv` and
  `new-pages-check.csv`.
- **Not done on purpose:** padding each of the nine country versions of a topic (for example "common
  mistakes") to match a single long KRPR guide. It would push template duplication back up, which
  the Excel rated High severity.

## LSI terms pass (17 November 2026)

The Excel's "Target LSI missing" column lists related terms each page should mention.

- **Result:** 326 of the 330 listed terms are now on their pages, up from 227. The other 4 are on
  /career (a navigation page) and /insights (noindexed), and were left out on purpose. Per-term status is in
  `docs/seo-audit-2026-11/lsi-terms-check.csv`.
- **How:** one short, country-specific paragraph on each of 65 pages, placed in the relevant section.
- **Outdated terms written correctly:**
  - **Branch tax rate:** the old "40% tax rate" is explained as replaced by 35% from FY 2024-25.
  - **Form numbers:** "Form 3CEB" and "Form 3CEAA" are given as the previous numbers under the
    new Income-tax Act form numbering.
- **Checks after the pass:** word counts unchanged (251 of 252 at 100%); no density band changes;
  similarity still at most 42%; 0 broken links; every page still complete without JavaScript.

## Combined version (4 December 2026)

This copy brings together this preview work and the newer changes in the live-site repository
(au_corporate_new, up to its commit 2b4b222 of 2 December 2026). It is kept as a separate local repository
and shared as a zip, with nothing pushed.

**Taken from the live-site repository:**
- **Nihon-bashi alliance page:** /partners/nihon-bashi, with its logo files, plus the
  "Partner – UniproAsia" and "Partner – Nihon-bashi" links in the menu and footer.
- **Vercel cost fix:** components/SiteLink.tsx (links do not prefetch), used on every page, and
  `experimental.inlineCss` removed, which makes each page about 180 KB instead of about 420 KB.
  The notes are in docs/VERCEL_USAGE.md.
- **Mobile layout fix:** globals.css stops sideways scrolling on phones.

**Left out on purpose:** the live repository's automated "SEO update from zip" of 16 November. Measured
against the same Excel, it has 15 groups of duplicate page titles (for example, one title on all 9 country
"Subsidiary vs Branch vs Liaison Office" posts), 14 groups of duplicate meta descriptions, 14 internal
links that redirect, 230 of 330 LSI terms, 200 of 252 pages at the word target and 99 density rows in
band. This version: 0, 0, 0, 326, 251 and 192.

**Duplicates removed:**
- **One alliance page:** /japan-alliance now 308-redirects to /partners/nihon-bashi, and the Japanese notice
  /ja/japan-alliance is its hreflang ja version.
- **Alliance wording:** every mention now follows the approved wording. Visitors contact AU Corporate,
  an optional Japan Desk coordinated with Nihon-bashi handles the Japan side, and the firms are independent.
- **Headlines:** 8 groups of identical H1s across countries now name the country, for example
  "Resident Director Rules for a Japanese-Owned Indian Subsidiary". Duplicate H1s, titles and meta
  descriptions are now 0 across all 311 pages.
- **FAQ counts:** the US FAQ said 216 questions but has 320, and Japan has 217. The counts are corrected
  everywhere, and all FAQ pages now state their real count.

**Country pages look like service pages:**
- **One header for all in-depth pages:** country hubs, country posts and the other in-depth pages share
  the service-page header.
- **Header contents:**
  - Two columns, with the "Book Consultation with an Expert" and "Get a Fixed Quote" buttons and the
    trust line.
  - A service card: the matching service, the USD 750–1,000 fee on setup pages, free first consultation,
    fixed written quote, and the visitor's country.
  - A "Reviewed by" line in place of the blog byline.
- **Hub wording:** each hub reads "India Entry Services for [Country] Companies",
  "Set Up a Subsidiary in India from [Country]", with a service summary.
- **Post wording:** breadcrumbs and back links point to the country's India entry services, and
  "Guide" headlines are reworded.
- **Navigation:** the Jurisdictions menu now lists UAE and Europe.

**Checks:** build and TypeScript pass. 311 pages, 0 broken links or redirects, reciprocal hreflang,
valid JSON-LD, complete without JavaScript, 0 console errors, popup working. Excel: words 251 of 252,
LSI 326 of 330, density 192 rows in band, maximum similarity 43%.

## Nihon-bashi requests (4 December 2026)

Changes made at the request of Nihon-bashi International Accounting Firm (Shoji, on behalf of Nemoto-san):

1. **Audit services:** these are now attributed to **J-Bridge International Audit Firm**, a related firm of
   Nihon-bashi International Accounting Firm, on /partners/nihon-bashi (services list, responsibilities
   table, partner profile, FAQ), on the Japanese notice /ja/japan-alliance (J-Bridge 国際監査法人) and in
   llms.txt. The page no longer says that Nihon-bashi itself provides audits.
2. **Direct links to Nihon-bashi's announcement,** in English (https://www.n-cpa.com/en/au-corporate-alliance-en/)
   and Japanese (https://www.n-cpa.com/au-corporate-alliance/), on the alliance page, the Japanese notice,
   the Japan hub and llms.txt.
3. **Japan-side contact:** a "Japan-side enquiries" block on the alliance page links to Nihon-bashi's contact
   page (https://www.n-cpa.com/en/contact-us/) for Indian companies considering Japan, alongside AU
   Corporate's details. The closing button now links there too.
4. **Gurugram office:** the alliance page now lists the Gurugram office with New Delhi, matching the
   rest of the site. AU Corporate to confirm to Nihon-bashi that Gurugram is operating.

## Country pages as services, navigation (4 December 2026)

- **Country hubs:** each hub has "What We Do" (six service cards linking to the service pages) and
  "How We Work" (five steps, consultation and quote buttons) straight after the header.
- **Country posts and in-depth pages:** each has a "How AU Corporate helps" strip naming the service that
  delivers what the page covers, with "View Service" and "Get a Fixed Quote" buttons.
- **Wording:** blog-style wording is replaced with service wording across the country pages. "Related
  guides" becomes "Related Services and Resources", "The full guide series" becomes "Our Services and
  Resources for [Country] Companies", "Read the full guide" becomes "Read more", and "this guide" becomes
  "this page". Search titles and descriptions are unchanged.
- **Navigation:** the "Services" menu is removed from the navbar. Its only link, OIDAR GST registration, is
  still in the footer and linked from the tax and country pages.
- **Checks:** 0 hydration errors, every page complete without JavaScript, words 251 of 252, LSI 326 of 330,
  density 193 rows in band, maximum similarity 44%, 0 duplicate H1s, titles or descriptions.

## Interlinking and FAQs (4 December 2026)

- **Internal links:** every country hub has a "Plan Your Setup" row (cost, timeline, 100% ownership,
  resident director, hiring cost, benefits, labour codes, city pages, and Press Note 3 / Europe / NRI /
  UniproAsia where relevant) and links to case studies and About. Every country post's service strip
  links 2–3 matching planning pages. Weak country posts get related cards from two sibling posts (48 cards).
- **Results:** cost page 13 → 152 in-content links, resident director 11 → 125, labour codes 2 → 60,
  funding instruments 2 → 76, city pages 2 → 13–14, case studies 3 → 15, About 2 → 14.
- **FAQs:** every FAQ list (country hubs, posts, the 12 FAQ pages, the GCC and partner pages) now uses the
  same collapsible style as the service pages. Answers stay in the HTML, and links to a specific question
  open it. The markup uses short CSS classes, so pages are lighter than before (US FAQ 587 → 542 KB).

## To run locally

```bash
pnpm install
pnpm build
pnpm start
```

The site needs the same environment variables as production (database, auth, IndexNow). Without the
database, /insights simply shows no articles.

## Still to do (AU team)

1. Merge this branch and deploy.
2. Submit the sitemap in Search Console.
3. Send one test enquiry from the live site and check it arrives.
4. GA4: mark `book_call_click` as a key event, register the custom dimensions, and filter internal and
   preview traffic. See `docs/lead-generation/strategy.md`.
5. CA review of the new pages and of the new sections added in the content pass. Native Japanese
   review of /ja/japan-alliance.
6. Off-page authority work (`off-page-plan.md`). Review schema once genuine client reviews exist.
