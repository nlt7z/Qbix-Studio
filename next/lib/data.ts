// =============================================================================
// QBIX — content / positioning
// =============================================================================

// ----- NAVIGATION -------------------------------------------------------------

export type NavItem = {
  num: string;
  label: string;
  href: string;
  tip: string;    // hover tooltip / title
  disabled?: boolean; // shown but not navigable (e.g. Careers — coming soon)
};

export const navItems: NavItem[] = [
  { num: '01', label: 'Services', href: '#services', tip: 'Services'  },
  { num: '02', label: 'Products', href: '#products', tip: 'Products' },
  { num: '03', label: 'About us', href: '#about',    tip: 'About us' },
  { num: '04', label: 'Careers',  href: '#',         tip: 'Careers — coming soon', disabled: true },
];

// ----- SERVICES (studio cards on the homepage; enquiries go to the contact form)

export type Service = {
  slug: string;
  num: string;       // "01"
  audience: string;  // "AI startups" / "Local business" / etc — primary buyer
  title: string;
  blurb: string;
  tags: string[];
  priceFrom: string; // "$2k" / "$15k" — starting anchor
  typical: string;   // "1 – 3 weeks" — duration anchor
};

export const services: Service[] = [
  {
    slug: 'web',
    num: '01',
    audience: 'Founders · Launch sites · Brand',
    title: 'Design service',
    blurb:
      'From moodboard to a live domain. We design it, write the code, and ship it ready for business. Done in one to three weeks.',
    tags: ['Marketing site', 'Portfolio', 'Brand'],
    priceFrom: '$400',
    typical: '1 to 3 weeks',
  },
  {
    slug: 'redesign',
    num: '02',
    audience: 'Growing teams · 1 → 100',
    title: 'Brand upgrade',
    blurb:
      'Your product already runs. We take it from usable to worth sharing. We iterate round by round and merge code straight into your repo.',
    tags: ['Redesign', 'User feedback', 'Iteration'],
    priceFrom: '$5,000',
    typical: '5 to 10 weeks',
  },
];

// ----- THE TWO OFFERS (own landing pages, Stripe checkout) ------------------

/**
 * Stripe Payment Links for the two offers (same-tab checkout).
 * If a link is empty, its "Start" button opens an email to CONTACT_EMAIL with
 * the offer named in the subject (checkoutHref below), so it's never a dead end.
 *
 * Dec 7, 2026: a small start fee plus a monthly price. The website is $79 today,
 * then $29 a month (the first $29 is 30 days after the start). The videos are
 * $89 a month for 1 project (Starter) or $350 a month for 4 (Standard).
 * The keys were renamed that day: practiceDeposit is now website, listingKit is
 * now videoStandard, and listingVideo (empty since Nov 20) is gone.
 *
 * Retired links (left active in Stripe for older emails):
 *   https://buy.stripe.com/14AfZ946b4J11o04zi6Vq00  $99 Listing Launch Kit
 *   https://buy.stripe.com/5kQbIT1Y31wP5Eg3ve6Vq01  $49 listing video only
 *   https://buy.stripe.com/4gMeV5auz4J16Ik6Hq6Vq02  $300 practice deposit
 *   https://buy.stripe.com/8x25kvauzfnF7Mo2ra6Vq09  $400 one payment, Website, All In (Nov 24 to Dec 7)
 */
export const CHECKOUT = {
  website: 'https://buy.stripe.com/7sY00bbyDfnFd6I5Dm6Vq0a',       // $79 today, then $29 a month
  videoStarter: 'https://buy.stripe.com/aFadR146b5N52s43ve6Vq0b',  // $89 a month, 1 project
  videoStandard: 'https://buy.stripe.com/cNicMXauz4J1d6I4zi6Vq08', // $350 a month, 4 projects (unchanged)
};

/** A checkout link, or an email that names the offer when the link is empty. */
export const checkoutHref = (href: string, offer: string) =>
  href || `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Start: ${offer}`)}`;

/**
 * Prices. One source for both offer pages, the homepage cards and the bar.
 * `build` is the website's full build price: what is left of it is paid by a
 * client who cancels and takes the site along.
 */
export const PRICES = {
  website: { start: '$79', monthly: '$29', build: '$400', live: '7 days' },
  videoStarter: { now: '$89', unit: 'a month', projects: 1 },
  videoStandard: { now: '$350', unit: 'a month', projects: 4 },
};

export type Offer = {
  slug: string;
  href: string;          // its own landing page
  num: string;
  audience: string;
  title: string;
  blurb: string;
  tags: string[];
  priceLead: string;     // "From" — or '' when price is a phrase
  price: string;
  wasPrice?: string;     // regular price, shown struck through next to an offer price
  typical: string;
};

export const offers: Offer[] = [
  {
    slug: 'listing-kit',
    href: '/listing-kit',
    num: '03',
    audience: 'Builders · agents · small businesses',
    title: 'Project Video Kit',
    blurb:
      'Want videos of your work? We make one for every project, ready in 48 hours.',
    tags: ['Short video', 'Page to share', 'Poster'],
    priceLead: 'From',
    price: `${PRICES.videoStarter.now} a month`,
    typical: '48 hours',
  },
  {
    slug: 'practice-websites',
    href: '/practice-websites',
    num: '04',
    audience: 'Small businesses',
    title: 'Done-for-you Website',
    blurb:
      'Want a website without the work? Pay $79 and we build it. It’s live in 7 days.',
    tags: ['3 to 5 pages', 'Your own domain', 'Hosting included'],
    priceLead: '',
    price: `${PRICES.website.start} to start, then ${PRICES.website.monthly} a month`,
    typical: '7 days',
  },
];

// ----- CONTACT ---------------------------------------------------------------

export const CONTACT_EMAIL = 'contact@qbix.space';
export const BOOKING_URL   = 'https://cal.com/qbix-studio/30min';
