import { wedding } from '../data/wedding';
import { BananaPlant, MangoToranam, MarigoldString, Muggu, TempleBell, Thamboolam } from './Andhra';
import { Diya } from './Ornaments';

const A = '/assets/wedding/';

/** Scene 4: Andhra wedding details on a deep-green temple wall under a mango-leaf toranam. */
export function Details() {
  const { events, venue, mapsUrl, saveTheDate } = wedding;
  return (
    <section className="details2" aria-labelledby="details-title">
      <div className="d2-toranam" aria-hidden="true"><MangoToranam count={30} /></div>
      <BananaPlant className="d2-banana d2-bl" />
      <BananaPlant className="d2-banana d2-br" flip />
      <div className="d2-inner reveal-group">
        <Muggu className="d2-muggu reveal" />
        <p className="d2-eyebrow reveal">Save the date</p>
        <h2 id="details-title" className="d2-title reveal">{saveTheDate}</h2>

        {events.length > 0 && (
          <ol className="d2-events reveal">
            {events.map((e, i) => (
              <li key={e.title}>
                {i > 0 && <MarigoldString className="d2-sep" beads={9} />}
                <Diya className="d2-diya" />
                <h3>{e.title}</h3>
                <p>{e.date}<br />{e.time}</p>
              </li>
            ))}
          </ol>
        )}

        {venue && (
          <div className="d2-venue reveal">
            <Thamboolam className="d2-plate" />
            <div className="d2-venue-text">
              <p className="d2-eyebrow">Venue</p>
              <h3>{venue.name}</h3>
              <p>{venue.address}</p>
              {mapsUrl && (
                <a className="d2-btn" href={mapsUrl} target="_blank" rel="noopener noreferrer">View on Maps</a>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="silk-band" aria-hidden="true" />
    </section>
  );
}

export function Closing() {
  const { groom, bride } = wedding.couple;
  return (
    <section className="closing2" aria-labelledby="closing-title">
      <img className="closing2-bg" src={`${A}bokeh.webp`} alt="" loading="lazy" decoding="async" width="190" height="234" />
      <img className="closing2-jasmine" src={`${A}jasmine-corner.webp`} alt="" loading="lazy" decoding="async" width="177" height="155" />
      <TempleBell className="c2-bell c2-bell-l" len={50} />
      <TempleBell className="c2-bell c2-bell-r" len={90} />
      <div className="closing2-copy reveal-group">
        <Muggu className="c2-muggu reveal" />
        <h2 id="closing-title" className="reveal">
          Join Us<br /><span>As We Begin</span><br /><em>Our Forever</em>
        </h2>
        <p className="closing2-names reveal">{groom} &amp; {bride}</p>
        {wedding.rsvpUrl && <a className="d2-btn reveal" href={wedding.rsvpUrl}>RSVP</a>}
        <button
          type="button"
          className="to-top reveal"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })
          }
        >
          Back to the beginning
        </button>
      </div>
    </section>
  );
}
