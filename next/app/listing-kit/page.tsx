import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CHECKOUT, CONTACT_EMAIL, PRICES, checkoutHref } from '@/lib/data';
import { VIDEO_KIT_SAMPLES } from '@/lib/samples';
import Btn from '@/components/blocks/Btn';
import Chapter, { Steps } from '@/components/blocks/Chapter';
import Converter, { type ConvItem } from '@/components/blocks/Converter';
import Footer from '@/components/blocks/Footer';
import { Line, Mark, Rise } from '@/components/blocks/Rise';
import VCard from '@/components/blocks/VCard';
import { ListingHero, ListingTour } from '@/components/scenes/Listing';
import '../offer.css';
import './listing.css';
import { up } from '@/components/blocks/up';

const SITE_URL = 'https://qbix.space';
const STARTER = PRICES.videoStarter;
const STANDARD = PRICES.videoStandard;
const DESC = `Short videos of your work, made for you. ${STARTER.now} a month for one project, or ${STANDARD.now} a month for four. Each one is ready in 48 hours, with a page to share and a poster. No contract.`;
const SHARE = `Project Video Kit: videos of your work from ${STARTER.now} a month`;

export const metadata: Metadata = {
  title: SHARE,
  description: DESC,
  alternates: { canonical: '/listing-kit' },
  // A page-level openGraph replaces the layout's, so site name and handles are
  // restated here. The share card is this offer's own (public/og), never the
  // studio card: the link goes to builders, agents and small businesses, not startups.
  openGraph: {
    type: 'website',
    siteName: 'Qbix',
    locale: 'en_US',
    images: [{ url: '/og/listing-kit.png', width: 1200, height: 630, alt: `Project Video Kit: want videos of your work without filming? From ${STARTER.now} a month.` }],
    url: `${SITE_URL}/listing-kit`,
    title: SHARE,
    description: DESC,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@QbixStudio',
    creator: '@QbixStudio',
    images: ['/og/listing-kit.png'],
    title: SHARE,
    description: DESC,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}/listing-kit/#service`,
  name: 'Project Video Kit',
  description: DESC,
  serviceType: 'Short marketing videos for builders, agents and small businesses',
  provider: { '@id': `${SITE_URL}/#organization` },
  url: `${SITE_URL}/listing-kit`,
  offers: [
    { '@type': 'Offer', name: 'Project Video Kit, Starter (1 project a month)', price: '89', priceCurrency: 'USD', url: `${SITE_URL}/listing-kit` },
    { '@type': 'Offer', name: 'Project Video Kit, Standard (4 projects a month)', price: '350', priceCurrency: 'USD', url: `${SITE_URL}/listing-kit` },
  ],
};

const STARTER_ACT = `Start for ${STARTER.now}`;
const STANDARD_ACT = `Start for ${STANDARD.now}`;
const STARTER_HREF = checkoutHref(CHECKOUT.videoStarter, 'Project Video Kit, Starter');
const STANDARD_HREF = checkoutHref(CHECKOUT.videoStandard, 'Project Video Kit, Standard');

const ask = (
  <>
    Safe checkout with Stripe. Have a question? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
  </>
);

const EACH = <b>For each project: a short video, a page to share, and a poster.</b>;
const hours = (
  <>
    48 <small>hours</small>
  </>
);

// the converter: the two plans, Starter first
const OPTIONS: ConvItem[] = [
  { k: 'starter', label: 'Starter', sub: '1 project a month', tlabel: 'Ready in', time: hours, plabel: 'Per month', price: <>{STARTER.now}</>, get: EACH, href: STARTER_HREF, act: STARTER_ACT },
  { k: 'standard', label: 'Standard', sub: '4 projects a month', tlabel: 'Ready in', time: hours, plabel: 'Per month', price: <>{STANDARD.now}</>, get: EACH, href: STANDARD_HREF, act: STANDARD_ACT },
];

// how it works: three steps
const HOW: [string, string][] = [
  ['You pay.', `Plans start at ${STARTER.now} a month.`],
  ['We make your video.', 'A page and a poster come with it.'],
  ['You get it in 48 hours.', 'Post it anywhere you like.'],
];

// the comparison: the question, then Qbix, doing it yourself, a film crew
const CMP: [string, string, string, string][] = [
  ['Who does the work?', 'We do', 'You do', 'They do'],
  ['How long?', '48 hours', 'Hours per video', '1 to 3 weeks'],
  ['Cost?', `From ${STARTER.now} a month`, 'Your time', '$500 to $2,000 a video'],
  ['What do you get?', 'Video, page, poster', 'A video, if you finish', 'A video'],
];

// what you get, one stop of the tour each (the scene shows them in this order)
const GET: [string, string][] = [
  ['A short video', '15 to 20 seconds. It fits Instagram, Facebook, and YouTube.'],
  ['A page to share', 'One link with the video and the poster.'],
  ['A poster', 'For print or social.'],
  ['Free changes', 'Tell us and we change it.'],
  ['Yours to keep', 'Use it anywhere.'],
];

const SURE: [string, ReactNode][] = [
  ['Is there a contract?', <><b>No.</b> Cancel anytime.</>],
  ['Do I keep the videos if I cancel?', <><b>Yes.</b> They’re yours.</>],
  ['What if I don’t like it?', <><b>Tell us.</b> We redo it for free.</>],
  ['Can I switch plans?', <><b>Yes,</b> anytime.</>],
];

const FAQ: { q: string; a: ReactNode; open?: boolean }[] = [
  { q: 'What do I have to do?', a: <><Mark>Pay.</Mark> We handle the rest.</>, open: true },
  { q: 'Do I have to film anything?', a: 'No. We take care of it.' },
  { q: 'How fast is it?', a: '48 hours for each video.' },
  { q: 'Is paying safe?', a: 'Yes. It goes through Stripe. We never see your card.' },
];

export default function ProjectVideoKitPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="blocks pg-offer pg-listing" data-stack="">
        {/* 1 · white: the promise, and what each plan costs (the converter) */}
        <section className="block block--flat lk-hero" id="top" data-tone="white">
          <div className="in">
            <div className="lk-hero-say">
              <p className="kicker">
                Videos from {STARTER.now} a month. <span>No contract.</span>
              </p>
              <Rise as="h1" className="display" fit={{ max: 150, min: 30 }}>
                <Line>Want videos</Line>
                <Line>of your work</Line>
                <Line>
                  without <Mark>filming?</Mark>
                </Line>
              </Rise>
              <p className="lede" {...up()}>
                Pay {STARTER.now} a month and we make them for you. Each one is ready in 48 hours.
              </p>
              <div className="of-acts" {...up(80)}>
                <Btn href={STARTER_HREF}>{STARTER_ACT}</Btn>
                <Btn href="/samples" variant="2">
                  See examples
                </Btn>
              </div>
              <ul className="points" {...up(140)}>
                <li>Ready in 48 hours</li>
                <li>Yours to keep</li>
                <li>Free changes</li>
                <li>No contract</li>
              </ul>
            </div>
            <div {...up(200)}>
              <Converter question="How much is it?" items={OPTIONS} foot={ask} />
            </div>
          </div>
        </section>

        {/* 2 · black: the samples, made for builders and for agents */}
        <section className="block lk-samples" id="samples" data-tone="black">
          <div className="in">
            <div className="lk-samples-head">
              <div className="of-head">
                <Rise className="h1">
                  What do they <Mark>look like?</Mark>
                </Rise>
                <p className="lede" {...up()}>
                  Like these. We made each one for a builder or an agent.
                </p>
              </div>
              <Btn href="/samples" variant="2">
                See examples
              </Btn>
            </div>
            <div className="reel-wrap">
              <div className="reel">
                {VIDEO_KIT_SAMPLES.map((s) => (
                  <VCard key={s.slug} s={s} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3 · white: how it works, three steps */}
        <section className="block of-foot lk-how" id="how" data-tone="white">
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
        <section className="block of-foot lk-cmp" id="compare" data-tone="black">
          <div className="in">
            <div className="of-head">
              <Rise className="h1">
                Why not hire a <Mark>film crew?</Mark>
              </Rise>
              <p className="lede" {...up()}>
                You can. It costs more and takes weeks.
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
                  <th scope="col">Film crew</th>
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

        {/* 5 · white: what you get, one piece at a time (the scene is one invented project, Wren Harbor by Halden Row Builders) */}
        <Chapter
          id="what"
          className="lk-tour"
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
                <Btn href={STARTER_HREF}>{STARTER_ACT}</Btn>
              </div>
            </>
          }
          scene={<ListingTour />}
        />

        {/* 6 · black: the price, the same project's poster and video beside it */}
        <section className="block lk-sign" id="price" data-tone="black">
          <div className="in">
            <div>
              <Rise className="h2">How much is it?</Rise>
              <p className="of-price" {...up()}>
                <span>{STARTER.now}</span>
                <span className="of-price-u">a month for one project</span>
              </p>
              <p className="of-price-2" {...up(60)}>
                {STANDARD.now}
                <small>a month for four</small>
              </p>
              <div className="acts lk-sign-acts">
                <Btn href={STARTER_HREF}>{STARTER_ACT}</Btn>
                <Btn href={STANDARD_HREF} variant="2">
                  {STANDARD_ACT}
                </Btn>
              </div>
              <p className="of-note">
                Safe checkout with Stripe. Have a question? Email{' '}
                <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <div className="lk-kit" data-chapter="">
              <div className="scene" data-tone="dark">
                <ListingHero />
              </div>
            </div>
          </div>
        </section>

        {/* 7 · white: no surprises */}
        <section className="block of-foot lk-sure" id="no-surprises" data-tone="white">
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
        <section className="block of-q lk-q" id="questions" data-tone="black">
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
