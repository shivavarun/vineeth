import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { wedding } from '../data/wedding';
import { Muggu } from './Andhra';

const A = '/assets/reference/';

/** Independently crop the four edges, preserving the original artwork proportions. */
function TempleFrame() {
  return (
    <div className="temple-frame" aria-hidden="true">
      {(['top', 'left', 'right', 'bottom'] as const).map((edge) => (
        <img key={edge} className={`temple-frame-${edge}`} src={`${A}3.webp`} alt="" width="2048" height="3072" decoding="async" />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE 1 — Main invitation
───────────────────────────────────────────── */
export function InvitationPage() {
  const { groom, bride } = wedding.couple;
  return (
    <section className="ref-invite" aria-labelledby="invite-heading">
      <TempleFrame />
      <div className="ref-invite-copy">
        <img className="ref-ganesha" src={`${A}4.webp`} alt="Lord Ganesha" width="2500" height="2500" loading="lazy" />
        <p className="ref-mantra">॥ శ్రీ గణేశాయ నమః ॥</p>
        <p className="ref-overline">With the grace of God &amp; Best Wishes of all</p>
        <p className="ref-parents-note">our youngest son</p>
        <h2 id="invite-heading" className="ref-groom-name">{groom}</h2>
        <p className="ref-weds-word">weds</p>
        <p className="ref-bride-name">{bride}</p>
        <div className="ref-date-block">
          <span className="ref-date-line">on <strong>16 · 12 · 2026</strong></span>
          <span className="ref-date-day">Wednesday night · 07:13 PM</span>
        </div>
        <div className="ref-venue-block">
          <p className="ref-venue-name">
            <a href={wedding.mapsUrl!} target="_blank" rel="noopener noreferrer" className="ref-venue-link">
              Aikyam Convention
            </a>
          </p>
          <p className="ref-venue-city">Rajahmundry</p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PAGE 2 — Events schedule
───────────────────────────────────────────── */
function EventsPage() {
  return (
    <section className="ref-events-page" aria-labelledby="events-heading">
      <TempleFrame />
      <div className="ref-events-couple-wrap">
        <img
          className="ref-events-couple"
          src={`${A}9.webp`}
          alt="Vineeth and Harshitha exchanging flower garlands"
          width="1872"
          height="3344"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="ref-events-copy">
        <Muggu className="ref-events-muggu" />
        <h2 id="events-heading" className="ref-script">Join Us</h2>
        <ol className="ref-events-list">
          <li>
            <span className="ref-event-flower">🪷</span>
            <div>
              <p className="ref-event-date">13.12.2026 · Sunday · 08:08 AM</p>
              <p className="ref-event-title">Bridegroom Ceremony</p>
              <p className="ref-event-venue">Rajahmundry</p>
            </div>
          </li>
          <li>
            <span className="ref-event-flower">🪷</span>
            <div>
              <p className="ref-event-date">15.12.2026 · Tuesday · Evening</p>
              <p className="ref-event-title">Sangeet</p>
              <p className="ref-event-venue">Rajahmundry</p>
            </div>
          </li>
          <li>
            <span className="ref-event-flower">🪷</span>
            <div>
              <p className="ref-event-date">16.12.2026 · Wednesday · 07:13 PM</p>
              <p className="ref-event-title">Wedding Ceremony</p>
              <p className="ref-event-venue">
                <a href={wedding.mapsUrl!} target="_blank" rel="noopener noreferrer" className="ref-venue-link">
                  Aikyam Convention
                </a>
                , Rajahmundry
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PAGE 3 — Venue / map (no date/time)
───────────────────────────────────────────── */
function VenuePage() {
  return (
    <section className="mandapam-panel" aria-label="Venue details">
      <svg className="mandapam-art mandapam-doorway" viewBox="0 1400 1872 1060" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <image href={`${A}8.webp`} width="1872" height="3344" />
      </svg>
      <div className="mandapam-content mandapam-details">
        <Muggu className="mandapam-muggu" />
        <p className="ref-overline">Venue</p>
        <h3 className="ref-venue-heading">
          <a href={wedding.mapsUrl!} target="_blank" rel="noopener noreferrer" className="ref-venue-link ref-venue-link--lg">
            Aikyam Convention
          </a>
        </h3>
        <p className="ref-venue-city-lg">Rajahmundry</p>
        <a className="ref-button" href={wedding.mapsUrl!} target="_blank" rel="noopener noreferrer">
          View on Maps ↗
        </a>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PAGE 4 — Closing blessing + parents (no photo)
───────────────────────────────────────────── */
function ClosingPage() {
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    if (!burst) return;
    const timer = window.setTimeout(() => setBurst(0), 6500);
    return () => window.clearTimeout(timer);
  }, [burst]);

  return (
    <section className="mandapam-panel ref-closing-page" aria-labelledby="closing-blessing-heading">
      <div className="mandapam-content ref-social-copy reveal-group">
        <Muggu className="ref-closing-muggu reveal" />
        <p id="closing-blessing-heading" className="ref-blessing-line reveal">
          Waiting to receive you for your august presence and blessings 🙏
        </p>
        <div className="ref-parents reveal">
          <p>Thota D Reddemma</p>
          <p>Thota VV Lakshmi</p>
        </div>
        <p className="ref-hashtag reveal">#VineethWedsHarshitha</p>
        <button className="ref-button reveal" type="button" onClick={() => setBurst((v) => v + 1)}>
          Click here to shower your blessings ✿
        </button>
      </div>
      {burst > 0 && (
        <div className="blessing-shower" key={burst} aria-hidden="true">
          {Array.from({ length: 128 }, (_, i) => {
            const edge = i % 4;
            const across = (i * 37) % 100;
            const x = edge === 0 ? -5 : edge === 1 ? 105 : across;
            const y = edge === 2 ? -5 : edge === 3 ? 105 : (i * 19) % 90;
            const targetX = 10 + (i * 29) % 80;
            const targetY = 35 + (i * 17) % 80;
            return (
              <span
                className={`blessing-particle blessing-particle-${i % 3}`}
                key={i}
                style={{
                  left: `${x}vw`, top: `${y}vh`,
                  '--dx': `${targetX - x}vw`, '--dy': `${targetY - y}vh`,
                  '--lift': `${Math.min(targetY - y, -15) - 15}vh`,
                  '--spin': `${(i % 2 ? 1 : -1) * (360 + i * 7)}deg`,
                  animationDelay: `${(i % 16) * 0.055}s`,
                  animationDuration: `${3.5 + (i % 6) * 0.3}s`,
                  fontSize: `${16 + (i % 5) * 6}px`,
                } as CSSProperties}
              >
                {i % 3 === 0 ? '✿' : i % 3 === 1 ? '❀' : '❁'}
              </span>
            );
          })}
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────────────────────────
   COUNTDOWN — days + hh:mm:ss to 16 Dec 2026 06:30 PM IST
───────────────────────────────────────────── */
// Wedding at 2026-12-16 18:30 IST = UTC+5:30, so UTC = 13:00
const WEDDING_UTC = Date.UTC(2026, 11, 16, 13, 0, 0);

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function CountdownTimer() {
  const [diff, setDiff] = useState(() => Math.max(0, WEDDING_UTC - Date.now()));
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const tick = () => {
      setDiff(Math.max(0, WEDDING_UTC - Date.now()));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); };
  }, []);

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hh = Math.floor((totalSec % 86400) / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  const done = diff === 0;

  return (
    <div className="countdown-wrap" aria-live="polite" aria-label="Countdown to the wedding">
      {done ? (
        <p className="countdown-done">The wedding has begun 🪷</p>
      ) : (
        <>
          <p className="countdown-label">Wedding begins in</p>
          <div className="countdown-clock">
            <div className="countdown-unit">
              <span className="countdown-num">{days}</span>
              <span className="countdown-seg">days</span>
            </div>
            <span className="countdown-colon">:</span>
            <div className="countdown-unit">
              <span className="countdown-num">{pad(hh)}</span>
              <span className="countdown-seg">hrs</span>
            </div>
            <span className="countdown-colon">:</span>
            <div className="countdown-unit">
              <span className="countdown-num">{pad(mm)}</span>
              <span className="countdown-seg">min</span>
            </div>
            <span className="countdown-colon">:</span>
            <div className="countdown-unit">
              <span className="countdown-num">{pad(ss)}</span>
              <span className="countdown-seg">sec</span>
            </div>
          </div>
          <p className="countdown-date">16 · 12 · 2026 · Wednesday · 06:30 PM</p>
        </>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   LIVESTREAM + COUNTDOWN section
───────────────────────────────────────────── */
function LivestreamSection() {
  return (
    <section className="livestream-section" aria-labelledby="livestream-heading">
      <div className="livestream-inner">
        <Muggu className="livestream-muggu" />
        <h2 id="livestream-heading" className="ref-script livestream-heading">
          Live Streaming
        </h2>
        <div className="livestream-frame-wrap">
          <div className="livestream-frame">
            <div className="livestream-soon">
              <p>🪷</p>
              <p className="livestream-soon-text">Live streaming will start soon</p>
              <p className="livestream-soon-sub">The ceremony will be broadcast here on the wedding day</p>
            </div>
          </div>
        </div>
        <CountdownTimer />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   ROOT EXPORT — composes all four pages + livestream
───────────────────────────────────────────── */
export function ReferenceInvitation() {
  const { groom, bride } = wedding.couple;
  return (
    <div className="reference-invitation">
      <EventsPage />
      <VenuePage />
      <ClosingPage />
      <LivestreamSection />
      <footer className="ref-footer">
        <p>{groom} <em>&amp;</em> {bride}</p>
        <span>With love, always</span>
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })
          }
        >
          Back to the beginning ↑
        </button>
      </footer>
    </div>
  );
}
