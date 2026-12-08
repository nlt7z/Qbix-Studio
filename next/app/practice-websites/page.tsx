import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CHECKOUT, CONTACT_EMAIL, PRICES, checkoutHref } from '@/lib/data';
import Btn from '@/components/blocks/Btn';
import Chapter, { Steps } from '@/components/blocks/Chapter';
import Footer from '@/components/blocks/Footer';
import { Line, Mark, Rise } from '@/components/blocks/Rise';
import { PracticeHero, PracticeTourScene } from '@/components/scenes/Practice';
import { PicturesOn } from '@/components/scene/pictures';
import '../offer.css';
import './practice.css';
import { up } from '@/components/blocks/up';

const SITE_URL = 'https://qbix.space';
const P = PRICES.website;
const DESC = `A full website for your small business, built for you. ${P.start} to start, then ${P.monthly} a month for your domain, hosting and changes. Live in ${P.live}.`;
const SHARE = `Done-for-you Website: ${P.start} to start, then ${P.monthly} a month`;

export const metadata: Metadata = {
  title: `Done-for-you Website: a full website from ${P.start}`,
  description: DESC,
  alternates: { canonical: '/practice-websites' },
  // A page-level openGraph replaces the layout's, so site name and handles are
  // restated here. The share card is this offer's own (public/og), never the
  // studio card: the link goes to small businesses, not startups.
  openGraph: {
    type: 'website',
    siteName: 'Qbix',
    locale: 'en_US',
    images: [{ url: '/og/practice-websites.png', width: 1200, height: 630, alt: `Done-for-you Website: want a website without the work? ${P.start} to start, then ${P.monthly} a month.` }],
    url: `${SITE_URL}/practice-websites`,
    title: SHARE,
    description: DESC,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@QbixStudio',
    creator: '@QbixStudio',
    images: ['/og/practice-websites.png'],
    title: SHARE,
    description: DESC,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}/practice-websites/#service`,
  name: 'Done-for-you Website',
  description: DESC,
  serviceType: 'Website design and hosting for small businesses',
  provider: { '@id': `${SITE_URL}/#organization` },
  url: `${SITE_URL}/practice-websites`,
  offers: {
    '@type': 'Offer',
    name: 'Done-for-you Website',
    price: '79',
    priceCurrency: 'USD',
    description: 'USD 79 to start, then USD 29 a month. The first monthly payment is 30 days after the start.',
    url: `${SITE_URL}/practice-websites`,
  },
};

const ACT = `Start for ${P.start}`;
const HREF = checkoutHref(CHECKOUT.website, 'Done-for-you Website');

// how it works: three steps
const HOW: [string, string][] = [
  [`You pay ${P.start}.`, 'That’s all you do today.'],
  ['We build your site.', 'Design, words, pages, all of it.'],
  [`It goes live in ${P.live}.`, 'We send you the link.'],
];

// the comparison: the question, then Qbix, doing it yourself, an agency
const CMP: [string, string, string, string][] = [
  ['Who does the work?', 'We do', 'You do', 'They do'],
  ['How long?', P.live, 'Weeks, or never', '4 to 8 weeks'],
  ['Cost to start?', P.start, '$200 to $350 a year', '$1,500 to $5,000'],
  ['Changes later?', 'Free', 'You do them', 'Billed by the hour'],
];

// what you get, one stop of the tour each (the scene's seven states, in its order)
const GET: [string, string][] = [
  ['3 to 5 pages', 'We design them and we write them.'],
  ['Works on every phone', 'Fast and safe.'],
  ['One clear next step', 'A call, email or booking button on every page.'],
  ['Found on Google', 'Your name, city and services show up right.'],
  ['Your own domain', 'Use the one you have, or we get one for you.'],
  ['Hosting included', 'We host it. It’s fast, safe and always on.'],
  ['Changes included', `Email us and we change it. It’s part of the ${P.monthly}.`],
];

const SURE: [string, ReactNode][] = [
  ['Is there a contract?', <><b>No.</b> Cancel anytime.</>],
  ['Can I see it first?', <><b>Yes.</b> Nothing goes live until you say yes.</>],
  ['What if I don’t like it?', <><b>Tell us.</b> We fix it until you do.</>],
  ['Can I take the site with me?', <><b>Yes.</b> Pay the rest of the {P.build} build price and it’s yours.</>],
];

const FAQ: { q: string; a: ReactNode; open?: boolean }[] = [
  { q: 'What do I have to do?', a: <><Mark>Pay.</Mark> We handle the rest.</>, open: true },
  { q: 'I already have a website. Is that okay?', a: 'Yes. We rebuild it and keep what works.' },
  { q: 'What happens if I cancel?', a: 'The payments stop. The site goes offline at the end of the month.' },
  { q: 'Is paying safe?', a: 'Yes. It goes through Stripe. We never see your card.' },
  { q: 'Who are you?', a: 'Sera and a small design team in Seattle. We build websites and videos for small businesses.' },
];

// the samples: the two sites we have built start to finish (a sample for a restaurant, and our example practice)
// the one website on show: our own example, built start to finish
const SITE = { name: 'Willow Counseling', line: 'Our example practice', img: '/previews/site-willow.jpg' };

export default function DoneForYouWebsitePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="blocks pg-offer pg-practice" data-stack="">
        {/* 1 · white: the promise, and the price at a glance */}
        <section className="block block--flat pr-hero" id="top" data-tone="white">
          <div className="in">
            <div className="pr-hero-say">
              <p className="kicker">
                A full website from {P.start}. <span>We do everything.</span>
              </p>
              <Rise as="h1" className="display" fit={{ max: 150, min: 30 }}>
                <Line>Want a website</Line>
                <Line>
                  without the <Mark>work?</Mark>
                </Line>
              </Rise>
              <p className="lede" {...up()}>
                Pay {P.start} and we build it for you. It’s live in {P.live}.
              </p>
              <div className="of-acts" {...up(80)}>
                <Btn href={HREF}>{ACT}</Btn>
                <Btn href="/samples" variant="2">
                  See examples
                </Btn>
              </div>
              <ul className="points" {...up(140)}>
                <li>Your own domain</li>
                <li>Hosting included</li>
                <li>Works on phones</li>
                <li>Live in {P.live}</li>
              </ul>
            </div>
            <div {...up(200)}>
              <div className="conv" data-tone="black">
                <p className="conv-q">How much is it?</p>
                <dl className="conv-out" data-n="3">
                  <div className="conv-cell">
                    <dt>To start</dt>
                    <dd>{P.start}</dd>
                  </div>
                  <div className="conv-cell">
                    <dt>Then</dt>
                    <dd>
                      {P.monthly} <small>a month</small>
                    </dd>
                  </div>
                  <div className="conv-cell">
                    <dt>Live in</dt>
                    <dd>
                      7 <small>days</small>
                    </dd>
                  </div>
                </dl>
                <p className="conv-foot">
                  Safe checkout with Stripe. Have a question? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2 · black: the sample, one site we built start to finish */}
        <section className="block pr-samples" id="samples" data-tone="black">
          <div className="in">
            <div className="pr-samples-say">
              <div className="of-head">
                <Rise className="h1">
                  What will it <Mark>look like?</Mark>
                </Rise>
                <p className="lede" {...up()}>
                  Like this. We built it, start to finish.
                </p>
              </div>
              <div className="acts">
                <Btn href="/samples" variant="2">
                  See examples
                </Btn>
              </div>
            </div>
            <figure className="pr-site" {...up(80)}>
              <span className="pr-site-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={SITE.img} alt="The Willow Counseling homepage, on a laptop and a phone" decoding="async" width={1280} height={800} />
              </span>
              <figcaption className="pr-site-t">
                <span className="pr-site-name">{SITE.name}</span>
                <span className="pr-site-line">{SITE.line}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 3 · white: how it works, three steps */}
        <section className="block of-foot pr-how" id="how" data-tone="white">
          <div className="in">
            <Rise className="h1">
              How does it <Mark>work?</Mark>
            </Rise>
            <ol className="how">
              {HOW.map(([k, v], i) => (
                <li key={k} {...up(i * 80)}>
                  <p>{k}</p>
                  <span className="how-v">{v}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4 · black: the comparison */}
        <section className="block of-foot pr-cmp" id="compare" data-tone="black">
          <div className="in">
            <div className="of-head">
              <Rise className="h1">
                Why not build it <Mark>yourself?</Mark>
              </Rise>
              <p className="lede" {...up()}>
                You can. Most people start and never finish.
              </p>
            </div>
            <table className="cmp" {...up(80)}>
              <colgroup>
                <col className="cmp-q" />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="of-sr">Question</span>
                  </th>
                  <th scope="col" className="is-us">
                    Qbix
                  </th>
                  <th scope="col">Do it yourself</th>
                  <th scope="col">Agency</th>
                </tr>
              </thead>
              <tbody>
                {CMP.map(([q, us, diy, other]) => (
                  <tr key={q}>
                    <th scope="row">{q}</th>
                    <td className="is-us">{us}</td>
                    <td>{diy}</td>
                    <td>{other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5 · white: what you get, Willow Counseling's site one piece at a time */}
        <Chapter
          id="what"
          className="pr-tour"
          tone="white"
          side="left"
          moves={GET.length - 1}
          steps
          caps={GET.map(([k]) => k)}
          copy={
            <>
              <Rise className="h2">What do you get?</Rise>
              <Steps items={GET.map(([k]) => k)} />
              <div className="notes">
                {GET.map(([k, v]) => (
                  <p key={k}>{v}</p>
                ))}
              </div>
              <div className="acts">
                <Btn href={HREF}>{ACT}</Btn>
              </div>
            </>
          }
          scene={
            <PicturesOn>
              <PracticeTourScene />
            </PicturesOn>
          }
        />

        {/* 6 · black: the price, the site live beside it */}
        <section className="block pr-sign" id="price" data-tone="black">
          <div className="in">
            <div>
              <Rise className="h2">How much is it?</Rise>
              <p className="of-price" {...up()}>
                <span>{P.start}</span>
                <span className="of-price-u">today</span>
              </p>
              <p className="of-price-2" {...up(60)}>
                Then {P.monthly}
                <small>a month</small>
              </p>
              <dl className="of-cover">
                <dt>What does the {P.monthly} cover?</dt>
                <dd>
                  Your domain, hosting, and changes. The first {P.monthly} comes 30 days after you start.
                </dd>
                <dt>Anything else?</dt>
                <dd>Yes. Posters, business cards and logo files come with it.</dd>
              </dl>
              <div className="acts pr-sign-acts">
                <Btn href={HREF}>{ACT}</Btn>
              </div>
              <p className="of-note">
                Safe checkout with Stripe. Have a question? Email{' '}
                <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <div className="pr-live" data-chapter="">
              <div className="scene" data-tone="dark">
                <PicturesOn>
                  <PracticeHero />
                </PicturesOn>
              </div>
            </div>
          </div>
        </section>

        {/* 7 · white: no surprises */}
        <section className="block of-foot pr-sure" id="no-surprises" data-tone="white">
          <div className="in">
            <Rise className="h1">
              No <Mark>surprises.</Mark>
            </Rise>
            <dl className="sure">
              {SURE.map(([q, a], i) => (
                <div key={q} {...up(i * 60)}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 8 · black: questions */}
        <section className="block of-q pr-q" id="questions" data-tone="black">
          <div className="in">
            <Rise className="h1">Questions?</Rise>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q} open={f.open}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
