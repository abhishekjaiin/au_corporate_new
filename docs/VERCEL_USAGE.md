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
