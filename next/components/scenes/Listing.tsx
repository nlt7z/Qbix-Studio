'use client';

import '@/app/scenes-listing.css';
import Scene, { type Pick } from '@/components/scene/Scene';
import { A, T, Win, Cursor, Check, Play } from '@/components/scene/kit';
import { E, type Props, type Timeline } from '@/lib/scene/timeline';

/**
 * The Project Video Kit, for one invented project: Wren Harbor, a custom home
 * by Halden Row Builders (neither is a real company or town, and it is no
 * client's sample). Redrawn Dec 7, 2026; until then this scene was a listing
 * flyer kit.
 *
 * Five stops, each showing what its caption says:
 *   1 a short video   the phone rises and the 18-second video plays
 *   2 a page to share the phone steps aside and one page opens at its link: the
 *                     video, the poster, a contact line
 *   3 a poster        the poster lifts off the page and stands beside the video
 *   4 free changes    a change asked for in a message, made on the poster
 *   5 yours to keep   the two files, downloaded
 * The homepage's chapter stops after the third.
 *
 * The house is one photograph (public/art/house.webp), cropped three ways for
 * the video's shots. What is made for the
 * builder is ivory type on the picture or on ink, in sentence case, with a
 * short two-tone hairline, as in the builders' samples. One lime per state,
 * handed on as the story moves: the video's running time; the play mark on
 * the page; the poster's hairline; the reply that says it's done; Saved.
 */

const BUILDER = 'Halden Row Builders';
const PLACE = 'Wren Harbor';
/** the video's length, in seconds */
const SECS = 18;
const TIME = `0:${SECS}`;

const INK = '#121417';
const IVORY = '#f4f1e8';
const LIME = '#b8ff00';

const PHONE = { w: 240, h: 494 };
// the poster: the picture over an ink band
const POSTER = { w: 300, h: 440, pic: 300 };
// the page: a window, the video and the poster side by side on it
const WIN = { w: 388, h: 466 };
const TILE = { x: 24, y: 86, w: 150, h: 267 };
/** the poster's size on the page */
const SLOT_S = 0.58;
const SLOT = { x: TILE.x + TILE.w + 14, y: TILE.y, w: POSTER.w * SLOT_S, h: POSTER.h * SLOT_S };
// a glass panel's inner margin (its words start clear of the poster it overlaps)
const PAD = 32;

/** The house (public/art/house.webp, 1800 x 1400), filling its frame. */
function Photo({ k, pos }: { k?: string; pos?: string }) {
  return <img data-k={k} className="lst-shot" src="/art/house.webp" alt="" draggable={false} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />;
}

// the video's second shot: the same photograph, closer, on the living room behind its glass
// (the picture at 0.583, its corner off the frame; it pushes in about the frame's middle)
const CLOSE = { width: 1049, height: 816, left: -373, top: -245, maxWidth: 'none', transformOrigin: '486px 485px' } as const;

/** The short two-tone hairline over a label. */
function Hair({ k, x, y }: { k: string; x: number; y: number }) {
  return (
    <A k={k} x={x} y={y} w={52} h={2} c="lst-hair">
      <i data-k={`${k}.1`} />
      <i />
    </A>
  );
}

/* =============================================================================
   The pieces of the kit
   ============================================================================= */

/** The video on a phone: three shots, story bars, a running time, a label on each shot. */
function Reel({ k, x, y, tc = '0:00', lime = false }: { k: string; x: number; y: number; tc?: string; lime?: boolean }) {
  const W = PHONE.w - 14, H = PHONE.h - 14;
  return (
    <A k={k} x={x} y={y} w={PHONE.w} h={PHONE.h} r={32} c="phone">
      <div className="phone-screen lst-reel" style={{ ['--r' as string]: '25px' }}>
        <A k={`${k}.f1`} x={0} y={0} w={W} h={H} c="lst-frame">
          <Photo k={`${k}.a1`} pos="58% 50%" />
        </A>
        <A k={`${k}.f2`} x={0} y={0} w={W} h={H} c="lst-frame">
          <img data-k={`${k}.a2`} className="lst-shot" src="/art/house.webp" alt="" draggable={false} loading="lazy" decoding="async" style={CLOSE} />
        </A>
        <A k={`${k}.f3`} x={0} y={0} w={W} h={H} c="lst-frame">
          <Photo k={`${k}.a3`} pos="36% 50%" />
        </A>
        <span className="a lst-scrim lst-scrim--top" />
        <span className="a lst-scrim" />
        <div className="phone-status lst-reel-status">
          <span>9:41</span>
          <i className="phone-island round" />
          <span className="phone-bars" aria-hidden>
            <i />
            <i />
            <i />
          </span>
        </div>
        <span className="lst-bars">
          {[1, 2, 3].map((i) => (
            <i key={i}>
              <b data-k={`${k}.b${i}`} />
            </i>
          ))}
        </span>
        <span className="a lst-reel-who">{BUILDER}</span>
        <span data-k={`${k}.tc`} className={`a lst-tc${lime ? ' lst-tc--lime' : ''}`}>
          {tc}
        </span>
        <Hair k={`${k}.hl`} x={16} y={H - 112} />
        <T k={`${k}.c1`} x={16} y={H - 100} c="f-head lst-cap">
          {PLACE}
        </T>
        <T k={`${k}.c2`} x={16} y={H - 100} c="f-head lst-cap">
          Living room
        </T>
        <T k={`${k}.c3a`} x={16} y={H - 100} c="lst-cap-s">
          Built by
        </T>
        <T k={`${k}.c3b`} x={16} y={H - 82} c="f-head lst-cap lst-cap--b">
          {BUILDER}
        </T>
      </div>
    </A>
  );
}

/** The poster: the house, and under it the place, what it is, who built it. (300 x 440) */
function Poster({ k }: { k: string }) {
  const y = POSTER.pic;
  return (
    <>
      <A k={`${k}.photo`} x={0} y={0} w={POSTER.w} h={POSTER.pic} c="lst-photo">
        <Photo pos="50% 50%" />
      </A>
      <T k={`${k}.name`} x={20} y={y + 20} c="f-head lst-po-name">
        {PLACE}
      </T>
      <Hair k={`${k}.hl`} x={20} y={y + 70} />
      <A k={`${k}.mark`} c="lst-mark" />
      <A k={`${k}.line`} x={20} y={y + 84} c="lst-po-line lst-line">
        Custom home · Finished{' '}
        <span className="lst-roll lst-roll--end">
          <span data-k={`${k}.old`} style={{ display: 'inline-block' }}>
            spring 2026
          </span>
          <span data-k={`${k}.new`} className="lst-roll-new">
            fall 2026
          </span>
        </span>
      </A>
      <T k={`${k}.by`} x={20} y={y + 110} c="lst-po-by">
        {BUILDER}
      </T>
    </>
  );
}

/** The page to share: one link, the video and the poster on it (the poster itself is laid over its place), a contact line. */
function Page({ x, y }: { x: number; y: number }) {
  return (
    <Win k="pg" x={x} y={y} w={WIN.w} h={WIN.h} url="qbix.space/wren-harbor" kUrl="pg.url" c="lst-pg">
      <T k="pg.by" x={24} y={22} c="lst-pg-by">
        {BUILDER}
      </T>
      <T k="pg.h" x={24} y={41} c="f-head lst-pg-h">
        {PLACE}
      </T>
      <A k="pg.v" x={TILE.x} y={TILE.y} w={TILE.w} h={TILE.h} c="lst-tile">
        <Photo pos="58% 50%" />
        <span data-k="pg.play" className="a lst-play">
          <Play size={11} />
        </span>
        <span className="a lst-tile-t">{TIME}</span>
      </A>
      <A k="pg.slot" x={SLOT.x} y={SLOT.y} w={SLOT.w} h={SLOT.h} />
      <A k="pg.c" x={24} y={TILE.y + TILE.h + 18} w={WIN.w - 2 - 48} h={40} c="lst-pg-c">
        <span>
          <b>{BUILDER}</b>
          <i>{PLACE}</i>
        </span>
        <span className="pill pill--ink">Get in touch</span>
      </A>
    </Win>
  );
}

const FILES = [
  { name: 'Wren-Harbor-video.mp4', kind: `Video, ${SECS} seconds`, pos: '58% 50%' },
  { name: 'Wren-Harbor-poster.jpg', kind: 'Poster', pos: '50% 50%' },
];
const DL = { w: 412, h: 66 + FILES.length * 72 + 6 };

/* =============================================================================
   The kit on a stage 720 wide (the homepage's chapter: three states; the
   kit's page: five)
   ============================================================================= */

function kitLayout(H: number) {
  const oy = Math.round((H - POSTER.h) / 2);
  return {
    // the phone and the poster as they stand side by side (state 3)
    ph: { x: 70, y: Math.round((H - PHONE.h) / 2) },
    po: { x: 350, y: oy },
    // the phone alone (state 1), and beside the page (state 2)
    phAlone: 240,
    phAside: 24,
    pg: { x: 720 - 20 - WIN.w, y: Math.round((H - WIN.h) / 2) },
    // the poster once the phone is gone (states 4 and 5); glass panels overlap its right edge
    poLeft: 20,
    chat: { x: 288, y: oy + 52 },
    dl: { x: 288, y: Math.round((H - DL.h) / 2) },
  };
}

function Kit({ H, tour }: { H: number; tour: boolean }) {
  const L = kitLayout(H);
  return (
    <>
      <Reel k="ph" x={L.ph.x} y={L.ph.y} lime />
      <Page x={L.pg.x} y={L.pg.y} />
      <A k="po" x={L.po.x} y={L.po.y} w={POSTER.w} h={POSTER.h} c="lst-poster">
        <Poster k="po" />
      </A>

      {tour && (
        <>
          {/* the change, asked for and made */}
          <A k="ch.a" x={L.chat.x} y={L.chat.y} w={352} c="lst-bub lst-bub--them glass">
            <span className="lst-who">{BUILDER}</span>
            <span>We finished in the fall. Can you fix the date?</span>
            <i className="lst-tail" />
          </A>
          <A k="ch.b" x={0} y={L.chat.y + 136} c="lst-bub lst-bub--us" style={{ left: 'auto', right: 20 }}>
            <span className="lst-who">Qbix</span>
            <span>Done. It says fall now.</span>
            <i className="lst-tail" />
          </A>

          {/* the files, downloaded */}
          <A k="dl" x={L.dl.x} y={L.dl.y} w={DL.w} h={DL.h} c="lst-dl glass">
            <div className="lst-dl-head">
              <span className="lst-dl-title">Your files</span>
              <span data-k="dl.btn" className="pill pill--ink lst-dl-btn">
                Download all
              </span>
              <span data-k="dl.saved" className="lst-dl-saved">
                <Check size={12} /> Saved
              </span>
            </div>
            {FILES.map((f, i) => (
              <A key={f.name} k={`dl.r${i}`} x={PAD} y={66 + i * 72} w={DL.w - PAD * 2} h={56} c="lst-dl-row">
                <span className="lst-dl-thumb">
                  <Photo pos={f.pos} />
                </span>
                <span className="lst-dl-t">
                  <b>{f.name}</b>
                  <i>{f.kind}</i>
                </span>
                <span data-k={`dl.t${i}`} className="lst-dl-bar">
                  <b data-k={`dl.b${i}`} />
                </span>
                <span data-k={`dl.k${i}`} className="lst-dl-ok">
                  <Check size={14} />
                </span>
              </A>
            ))}
          </A>

          <Cursor />
        </>
      )}
    </>
  );
}

/* --- the dope sheet's little phrases ---------------------------------------- */

type El = HTMLElement | SVGElement | null | undefined;
const CLIPS = {
  down: [[0, 0, 100, 0], [0, 0, 0, 0]],
  up: [[100, 0, 0, 0], [0, 0, 0, 0]],
  right: [[0, 100, 0, 0], [0, 0, 0, 0]],
  left: [[0, 0, 0, 100], [0, 0, 0, 0]],
} as const;

/** An entrance by a clip wipe (down: from the top edge; right: from the left edge; …). */
function wipe(tl: Timeline, el: El, dir: keyof typeof CLIPS, at: number, dur: number, ease: string = E.out) {
  const [a, b] = CLIPS[dir];
  tl.from(el as Element, { clip: [...a] as [number, number, number, number] }).to(el as Element, { clip: [...b] as [number, number, number, number] }, at, dur, ease);
}

/** A sheet coming out of the printer: wiped in from its top edge as it slides down the last bit. */
function print(tl: Timeline, el: El, at: number, from: Props = {}, dur = 0.26) {
  tl.from(el as Element, { y: -14, clip: 'inset(0% 0% 100% 0%)', ...from }).to(
    el as Element,
    { y: 0, clip: 'inset(0% 0% 0% 0%)' },
    at,
    dur,
    E.out,
  );
}

/** A window's, a phone's or a bubble's clip once it's in: past its edges, so its shadow (or tail) shows. */
const OPEN = 'inset(-64px -64px -64px -64px)';

/** In from just below its place, opening from its top edge. */
function arrive(tl: Timeline, el: El, at: number, dur = 0.14, y = 14) {
  tl.from(el as Element, { y, clip: 'inset(0% 0% 100% 0%)' }).to(el as Element, { y: 0, clip: OPEN }, at, dur, E.out);
}

/** Folded away: up into its top edge. */
function fold(tl: Timeline, el: El, at: number, dur = 0.1) {
  tl.to(el as Element, { y: -6, clip: `inset(0% 0% 100% 0%)` }, at, dur, E.in);
}

/** Where an element is in the scene, in the scene's own px. */
function where(el: Element | null | undefined, root: HTMLElement) {
  if (!el) return { x: 0, y: 0, w: 0, h: 0 };
  const r = el.getBoundingClientRect(), R = root.getBoundingClientRect();
  const z = R.width / root.offsetWidth || 1;
  return { x: (r.left - R.left) / z, y: (r.top - R.top) / z, w: r.width / z, h: r.height / z };
}

/** An underline laid under a phrase on the poster (what changed), measured: just under its baseline. */
function markUnder(mark: HTMLElement | null, phrase: Element | null, sheet: HTMLElement, root: HTMLElement, w?: number) {
  if (!mark || !phrase) return;
  const p = where(phrase, root), s = where(sheet, root);
  Object.assign(mark.style, {
    left: `${p.x - s.x}px`,
    top: `${Math.round(p.y - s.y + p.h * 0.9)}px`,
    width: `${w ?? p.w}px`,
    height: '1.5px',
  });
}

/** The video plays from `at` to `at + 0.66`: three shots wipe through, the bars fill, each shot's label types, the time runs to its end. */
function playReel(tl: Timeline, q: Pick, k: string, at: number) {
  const seg = 0.22;
  for (let i = 0; i < 3; i++) {
    const t0 = at + i * seg;
    // each shot pushes in slowly while it's on
    if (i > 0) wipe(tl, q(`${k}.f${i + 1}`), 'left', t0 - 0.02, 0.07, E.move);
    tl.from(q(`${k}.a${i + 1}`), { s: 1 }).to(q(`${k}.a${i + 1}`), { s: 1.08 }, t0 - (i ? 0.02 : 0.2), seg + (i ? 0.02 : 0.2), E.lin);
    tl.from(q(`${k}.b${i + 1}`), { sx: 0 }).to(q(`${k}.b${i + 1}`), { sx: 1 }, t0, seg, E.lin);
  }
  tl.from(q(`${k}.hl`), { sx: 0 }).to(q(`${k}.hl`), { sx: 1 }, at + 0.01, 0.08, E.out);
  tl.type(q(`${k}.c1`), at + 0.03, 0.1);
  tl.to(q(`${k}.c1`), { clip: [0, 100, 0, 0] }, at + seg - 0.05, 0.03, E.in);
  tl.type(q(`${k}.c2`), at + seg + 0.04, 0.07);
  tl.to(q(`${k}.c2`), { clip: [0, 100, 0, 0] }, at + 2 * seg - 0.05, 0.03, E.in);
  tl.type(q(`${k}.c3a`), at + 2 * seg + 0.04, 0.05);
  tl.type(q(`${k}.c3b`), at + 2 * seg + 0.09, 0.09);
  const tc = q(`${k}.tc`);
  tl.on((t) => {
    const p = Math.min(1, Math.max(0, (t - at) / (3 * seg)));
    const s = `0:${String(Math.round(p * SECS)).padStart(2, '0')}`;
    if (tc && tc.textContent !== s) tc.textContent = s;
  });
}

function buildKit(q: Pick, tl: Timeline, H: number, tour: boolean) {
  const L = kitLayout(H);
  const ph = q('ph'), pg = q('pg'), po = q('po');
  const root = ph?.closest<HTMLElement>('.scn');
  if (!ph || !pg || !po || !root) return;

  /* 0 → 1 · a short video: the phone rises, alone, and the video plays to its end */
  tl.from(ph, { x: L.phAlone - L.ph.x, y: 90, clip: 'inset(0% 0% 100% 0%)' }).to(ph, { y: 0, clip: OPEN }, 0.04, 0.26, E.out);
  playReel(tl, q, 'ph', 0.2);

  /* 1 → 2 · a page to share: the phone steps aside, the page opens at its link, the video and the poster on it */
  tl.to(ph, { x: L.phAside - L.ph.x }, 1.0, 0.2, E.move);
  tl.to(q('ph.tc'), { bg: INK, color: IVORY }, 1.0, 0.08, E.lin);
  arrive(tl, pg, 1.12, 0.18);
  tl.type(q('pg.url'), 1.22, 0.14);
  wipe(tl, q('pg.by'), 'right', 1.32, 0.08);
  wipe(tl, q('pg.h'), 'right', 1.35, 0.1);
  wipe(tl, q('pg.v'), 'down', 1.42, 0.2);
  // the poster, on the page: it is the poster itself, at the page's size, laid over its place
  const slot = where(q('pg.slot'), root);
  tl.from(po, { x: slot.x - L.po.x, y: slot.y - L.po.y, s: SLOT_S, clip: 'inset(0% 0% 100% 0%)' }).to(po, { clip: 'inset(0% 0% 0% 0%)' }, 1.5, 0.2, E.out);
  wipe(tl, q('pg.play'), 'right', 1.66, 0.08);
  wipe(tl, q('pg.c'), 'right', 1.7, 0.14);
  tl.from(q('po.mark'), { clip: [0, 100, 0, 0] });

  /* 2 → 3 · a poster: the page folds away around it; it lifts to its full size beside the video */
  fold(tl, pg, 2.02, 0.1);
  tl.to(ph, { x: 0 }, 2.06, 0.22, E.move);
  tl.to(po, { x: 0, y: 0, s: 1 }, 2.08, 0.26, E.move);
  tl.to(q('po.hl.1'), { bg: LIME }, 2.36, 0.1, E.lin);

  if (!tour) return;

  /* 3 → 4 · free changes: asked for in a message, made on the poster, done */
  const ask = q('ch.a'), done = q('ch.b'), mark = q('po.mark');
  fold(tl, ph, 3.0, 0.1);
  tl.to(q('po.hl.1'), { bg: IVORY }, 3.0, 0.08, E.lin);
  tl.to(po, { x: L.poLeft - L.po.x }, 3.06, 0.2, E.move);
  arrive(tl, ask, 3.24);
  // the date rolls over to the fall, and is underlined
  markUnder(mark, q('po.old'), po, root, q('po.new')?.offsetWidth);
  tl.to(q('po.old'), { y: -22 }, 3.42, 0.08, E.in);
  tl.from(q('po.new'), { y: 22 }).to(q('po.new'), { y: 0 }, 3.5, 0.12, E.out);
  tl.to(mark, { clip: [0, 0, 0, 0] }, 3.58, 0.12, E.out);
  arrive(tl, done, 3.68);

  /* 4 → 5 · yours to keep: the two files, downloaded */
  const dl = q('dl'), cur = q('cursor'), btn = q('dl.btn');
  fold(tl, ask, 4.0, 0.08);
  fold(tl, done, 4.02, 0.08);
  tl.to(mark, { clip: [0, 0, 0, 100] }, 4.04, 0.06, E.in);
  arrive(tl, dl, 4.12, 0.16);
  const b = where(btn, root);
  const aim = { x: b.x + b.w * 0.5, y: b.y + b.h * 0.55 };
  tl.from(cur, { x: 760, y: H + 40, o: 0 });
  tl.to(cur, { o: 1 }, 4.2, 0.02, E.lin)
    .to(cur, { x: aim.x, y: aim.y }, 4.2, 0.16, E.move)
    .to(cur, { s: 0.86 }, 4.36, 0.03, E.lin)
    .to(cur, { s: 1 }, 4.39, 0.03, E.lin);
  tl.to(btn, { s: 0.96 }, 4.36, 0.03, E.lin).to(btn, { s: 1 }, 4.39, 0.03, E.lin);
  FILES.forEach((_, i) => {
    const t = 4.42 + i * 0.08;
    tl.from(q(`dl.b${i}`), { sx: 0 }).to(q(`dl.b${i}`), { sx: 1 }, t, 0.16, E.soft);
    tl.set(q(`dl.t${i}`), { o: 0 }, t + 0.18);
    tl.from(q(`dl.k${i}`), { o: 0 }).set(q(`dl.k${i}`), { o: 1 }, t + 0.18);
  });
  tl.set(btn, { o: 0 }, 4.74);
  wipe(tl, q('dl.saved'), 'right', 4.74, 0.1);
  tl.to(cur, { x: aim.x + 70, y: aim.y + 150 }, 4.76, 0.18, E.soft);
}

/* =============================================================================
   The scenes
   ============================================================================= */

/** The homepage (for business): the video, the page to share, the poster. */
export function ListingStory() {
  return (
    <Scene
      n={3}
      w={720}
      h={560}
      label={`A short vertical video of a new home, ${PLACE} by ${BUILDER}, plays on a phone; a page opens at one link with the video and the poster on it; then the poster stands beside the video`}
      build={(q, tl) => buildKit(q, tl, 560, false)}
    >
      <Kit H={560} tour={false} />
    </Scene>
  );
}

/** The kit's page, What you get: the video, the page, the poster, a change made, the files downloaded. */
export function ListingTour() {
  return (
    <Scene
      n={5}
      w={720}
      h={640}
      label={`The Project Video Kit for one home, ${PLACE} by ${BUILDER}: a short vertical video on a phone, a page to share with the video and the poster, the poster, a change asked for and made on the poster, and the two files downloaded`}
      build={(q, tl) => buildKit(q, tl, 640, true)}
    >
      <Kit H={640} tour />
    </Scene>
  );
}

/* --- the kit at a glance (the kit's page, beside the price): the poster and the video, as tall as each
       other. No lime here: the page's button beside it is the one. --- */

const HPZ = POSTER.h / PHONE.h;
const HG = 16;
const HPW = Math.round(PHONE.w * HPZ);
const HX = Math.round((600 - (POSTER.w + HG + HPW)) / 2);
const HY = Math.round((600 - POSTER.h) / 2);

export function ListingHero() {
  return (
    <Scene
      n={1}
      w={600}
      h={600}
      intro="load"
      label={`The poster for ${PLACE}, a custom home by ${BUILDER}, and its short video on a phone`}
      build={(q, tl) => {
        print(tl, q('po'), 0, {}, 0.24);
        wipe(tl, q('po.name'), 'right', 0.2, 0.12);
        tl.from(q('po.hl'), { sx: 0 }).to(q('po.hl'), { sx: 1 }, 0.28, 0.1, E.out);
        wipe(tl, q('po.line'), 'right', 0.32, 0.1);
        wipe(tl, q('po.by'), 'right', 0.36, 0.1);
        tl.from(q('po.mark'), { clip: [0, 100, 0, 0] });
        tl.from(q('ph'), { y: 70, clip: 'inset(0% 0% 100% 0%)' }).to(q('ph'), { y: 0, clip: OPEN }, 0.3, 0.3, E.out);
        tl.from(q('ph.hl'), { sx: 0 }).to(q('ph.hl'), { sx: 1 }, 0.6, 0.08, E.out);
        tl.type(q('ph.c1'), 0.64, 0.14);
        tl.from(q('ph.b1'), { sx: 0 }).to(q('ph.b1'), { sx: 0.4 }, 0.4, 0.6, E.out);
        tl.from(q('ph.a1'), { s: 1 }).to(q('ph.a1'), { s: 1.05 }, 0.3, 0.7, E.out);
        ['ph.f2', 'ph.f3', 'ph.c2', 'ph.c3a', 'ph.c3b'].forEach((k) => tl.from(q(k), { clip: [0, 100, 0, 0] }));
        ['ph.b2', 'ph.b3'].forEach((k) => tl.from(q(k), { sx: 0 }));
      }}
    >
      <A k="po" x={HX} y={HY} w={POSTER.w} h={POSTER.h} c="lst-poster">
        <Poster k="po" />
      </A>
      <A k="phwrap" x={HX + POSTER.w + HG} y={HY} w={HPW} h={POSTER.h}>
        <div style={{ zoom: HPZ, position: 'relative', width: PHONE.w, height: PHONE.h }}>
          <Reel k="ph" x={0} y={0} tc="0:06" />
        </div>
      </A>
    </Scene>
  );
}
