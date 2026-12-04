# Keeping Vercel usage under the Hobby limits

In November 2026, ISR reads reached 786K of the 1M monthly limit. Vercel bills one
ISR read per 8 KB it serves from its page cache, so usage depends on how heavy
each page is and how many times it is fetched. Two changes fixed this
(PR #2). Keep them in place:

1. **Do not re-enable `experimental.inlineCss`** in `next.config.mjs`. It copied
   the ~80 KB stylesheet into every page three times, which more than doubled
   page size (428 KB → 180 KB average HTML once it was removed).
2. **Import links from `@/components/SiteLink`, not `next/link`.** SiteLink
   turns prefetching off by default. With `next/link`, every link that scrolls
   into view fetches its page in the background, and each fetch costs ISR reads.
   Pass `prefetch={true}` only for a link you know most visitors click.

Other things that raise ISR reads:

- **Very large pages.** The country FAQ pages and `/oidar-gst-registration-india`
  are 400–780 KB each. Large FAQ JSON-LD blocks are sent twice (in the HTML and
  in the RSC payload).
- **Frequent deploys.** Each production deploy clears the CDN cache, so the
  first visit to each page afterwards reads from ISR storage again.
- **Bot crawling.** If usage climbs while human traffic does not, check the
  Vercel Firewall for heavy crawlers.

Check usage at https://vercel.com/abhishek-57ba/~/usage.

## December 2026 additions

3. **FAQ structured data is capped at 40 questions** on the country FAQ pages and
   `/oidar-gst-registration-india`. Every question is still visible on the page;
   only the JSON-LD copy (which Next.js also repeats in the RSC payload) is
   shorter. This cut the heaviest pages by 100–180 KB each (for example, the US FAQ
   went from 765 KB to 587 KB, and OIDAR from 761 KB to 664 KB). Keep the `.slice(0, 40)`.
4. **Low-value crawlers are blocked in `app/robots.ts`:** MJ12bot, DotBot, Bytespider,
   PetalBot, BLEXBot, DataForSeoBot, Barkrowler and SeekportBot. Search engines,
   AI search crawlers, AhrefsBot and SemrushBot stay allowed. If a bot ignores
   robots.txt, block it with a Vercel Firewall rule.
5. **Deploy in batches.** Each production deploy clears the CDN cache, so the next
   visit to every page reads from ISR storage again. Combine changes into one
   deploy rather than many small ones.

Measured on the production build (4 Dec 2026): 311 pages, average HTML 184 KB,
median 169 KB, average RSC payload 90 KB. All links use SiteLink (prefetch off),
and `inlineCss` is off.
6. **FAQ accordions use the short `.faq-i` classes** in `app/globals.css`
   (components/FaqAccordion.tsx). Long utility-class strings on 300+ FAQ items
   added about 280 KB to the US FAQ page; the short classes keep it at about 540 KB.
   Keep FAQ markup short when adding questions.

Measured 4 Dec 2026 after the FAQ change: average HTML 183 KB, median 170 KB,
average RSC 88 KB; one full pass of all 311 pages is about 7,300 ISR reads.
