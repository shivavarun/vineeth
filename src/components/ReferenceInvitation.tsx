import { useEffect, useState, type CSSProperties } from 'react';
import { wedding } from '../data/wedding';

const A = '/assets/reference/';
export function InvitationPage() {
  const { groom, bride } = wedding.couple;
  return (
      <section className="ref-invite" aria-labelledby="invite-heading">
        <img className="ref-frame" src={`${A}3.webp`} alt="" width="2048" height="3072" />
        <div className="ref-invite-copy reveal-group">
          <img className="ref-ganesha reveal" src={`${A}4.webp`} alt="Lord Ganesha" width="2500" height="2500" loading="lazy" />
          <p className="ref-mantra reveal">॥ శ్రీ గణేశాయ నమః ॥</p>
          <p className="ref-overline reveal">With the blessings of God & our beloved families</p>
          <h2 id="invite-heading" className="ref-script reveal">You’re invited</h2>
          <p className="ref-invite-intro reveal">We cordially invite you to celebrate<br />the auspicious wedding of</p>
          <p className="ref-couple reveal">{groom}<span>&</span>{bride}</p>
          <p className="ref-blessing reveal">Together with our families,<br />we seek your presence and blessings<br />as we begin this beautiful journey.</p>
          <p className="ref-following reveal">Join us for our wedding</p>
        </div>
      </section>
  );
}

export function ReferenceInvitation() {
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    if (!burst) return;
    const timer = window.setTimeout(() => setBurst(0), 6500);
    return () => window.clearTimeout(timer);
  }, [burst]);
  const ceremony = wedding.events.find((event) => event.icon === 'wedding');
  const { groom, bride } = wedding.couple;
  return (
    <div className="reference-invitation">


      <section className="ref-wedding-scene" aria-labelledby="events-heading">
        <div className="ref-marriage-tableau">
        <div className="ref-ceremony-copy reveal-group">
          <span className="ref-small-flower reveal" aria-hidden="true">✺</span>
          <h2 id="events-heading" className="ref-script reveal">The Wedding</h2>
          <p className="reveal">With sacred vows and your blessings,<br />we begin our forever.</p>
          <div className="ref-ceremony-details reveal">
            <p><span>Date & time</span>{ceremony?.date || wedding.saveTheDate}{ceremony?.time && ` · ${ceremony.time}`}</p>
            <p><span>Venue</span>{wedding.venue?.name || 'Details coming soon'}</p>
          </div>
          {wedding.mapsUrl && <a className="ref-button reveal" href={wedding.mapsUrl} target="_blank" rel="noreferrer">View location ↗</a>}
        </div>
          <img className="ref-marriage-temple" src={`${A}8.webp`} alt="A decorated South Indian wedding temple" width="1872" height="3344" loading="lazy" />
          <img className="ref-marriage-couple" src={`${A}9.webp`} alt="The bride and groom exchanging flower garlands in the temple" width="1872" height="3344" loading="lazy" />
        </div>
      </section>

      <section className="ref-rsvp ref-rsvp-art" aria-label="Ornate temple and floral artwork" />

      <section className="ref-social" aria-labelledby="social-heading">
        <div className="ref-social-copy reveal-group">
          <p className="ref-overline reveal">Every smile. Every little moment.</p>
          <h2 id="social-heading" className="ref-script reveal">Made for memories</h2>
          <p className="reveal">A celebration to remember, together.</p>
          <p className="ref-hashtag reveal">#VineethWedsHarshitha</p>
          <button className="ref-button reveal" type="button" onClick={() => setBurst((value) => value + 1)}>Click here to shower your blessings ✿</button>
        </div>
        {burst > 0 && <div className="blessing-shower" key={burst} aria-hidden="true">{Array.from({ length: 128 }, (_, i) => {
          const edge = i % 4;
          const across = (i * 37) % 100;
          const x = edge === 0 ? -5 : edge === 1 ? 105 : across;
          const y = edge === 2 ? -5 : edge === 3 ? 105 : (i * 19) % 90;
          const targetX = 10 + (i * 29) % 80;
          const targetY = 35 + (i * 17) % 80;
          return <span className={`blessing-particle blessing-particle-${i % 3}`} key={i} style={{
            left: `${x}vw`, top: `${y}vh`, '--dx': `${targetX - x}vw`, '--dy': `${targetY - y}vh`,
            '--lift': `${Math.min(targetY - y, -15) - 15}vh`, '--spin': `${(i % 2 ? 1 : -1) * (360 + i * 7)}deg`,
            animationDelay: `${(i % 16) * .055}s`, animationDuration: `${3.5 + i % 6 * .3}s`,
            fontSize: `${16 + i % 5 * 6}px`,
          } as CSSProperties}>{i % 3 === 0 ? '✿' : i % 3 === 1 ? '❀' : '❁'}</span>;
        })}</div>}

      </section>
      <footer className="ref-footer"><p>{groom} <em>&</em> {bride}</p><span>With love, always</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>Back to the beginning ↑</button></footer>
    </div>
  );
}
