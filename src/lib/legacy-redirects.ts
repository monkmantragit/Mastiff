/** Old URLs that returned 404, permanently redirected to their current page. */

/** Plain redirects, applied in next.config.ts. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/blog/indoor-vs-outdoor-corporate-event': '/blog/indoor-vs-outdoor-corporate-events',
  '/blog/team-outing-places-near-bangalore': '/services/employee-engagement-activities',
  '/business-event-management-services': '/corporate-event-management-company-bangalore',
  '/business-events': '/corporate-event-management-company-bangalore',
}

/**
 * Redirects that need an exact match, applied in src/middleware.ts.
 *
 * Do not move these to next.config.ts: its matching ignores case, so a rule from
 * /blog/In-house-... to /blog/in-house-... also matches its own target and loops forever.
 * The "%20" URL is here too so it is compared with the encoded path as requested.
 */
export const EXACT_BLOG_REDIRECTS = new Map<string, string>([
  ['/blog/In-house-vs-outsourced-event-management', '/blog/in-house-vs-outsourced-event-management'],
  ['/blog/Retail-technology-conferences', '/blog/retail-technology-conferences'],
  ['/blog/indias-city-mice-Bureaus', '/blog/indias-city-mice-bureaus'],
  ['/blog/event%20-risk-management', '/blog/event-risk-management'],
])
