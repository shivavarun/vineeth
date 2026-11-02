import { wedding, type EventIcon } from '../data/wedding';

const A = '/assets/wedding/';

/** Small lotus + rule ornament used under every heading (matches the boards). */
function Orn() {
  return (
    <svg className="orn" viewBox="0 0 120 16" aria-hidden="true">
      <path d="M8 8h38M74 8h38" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M60 2c3 3 5 6 0 12-5-6-3-9 0-12zM52 6c4 0 6 3 8 8-5 0-8-3-8-8zM68 6c-4 0-6 3-8 8 5 0 8-3 8-8z" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

const ICONS: Record<EventIcon, JSX.Element> = {
  sangeet: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="18" rx="16" ry="6" />
      <path d="M8 18v14c0 4 7 7 16 7s16-3 16-7V18M12 24l6 10M20 26l4 11M28 26l-4 11M36 24l-6 10" />
    </svg>
  ),
  wedding: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 4c3 4 3 8 0 11-3-3-3-7 0-11zM10 24h28l-4 8H14zM18 32v6h12v-6M14 40h20" />
    </svg>
  ),
  reception: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="18" cy="28" r="10" />
      <circle cx="30" cy="20" r="10" />
    </svg>
  ),
};

export function OurStory() {
  return (
    <section className="paper story" aria-labelledby="story-title">
      <div className="story-copy reveal-group">
        <h2 id="story-title" className="script-title reveal">
          Our <em>Story</em>
        </h2>
        <Orn />
        <p className="reveal story-text">
          Two paths,<br />different places,<br />but the same values,<br />dreams and a shared<br />love for life&rsquo;s simple joys.
        </p>
        <img className="story-lake reveal" src={`${A}lake-strip.webp`} alt="" loading="lazy" decoding="async" width="485" height="107" />
      </div>
      <figure className="story-photo">
        <img
          src={`${A}couple.webp`}
          alt={`${wedding.couple.groom} and ${wedding.couple.bride} walking together in a temple hall`}
          loading="lazy" decoding="async" width="460" height="257"
        />
      </figure>
    </section>
  );
}

export function Friendship() {
  return (
    <section className="hands" aria-labelledby="hands-title">
      <div className="hands-img">
        <img className="plx" data-speed="7" src={`${A}hands.webp`} alt="Two hands reaching toward each other" loading="lazy" decoding="async" width="560" height="165" />
      </div>
      <div className="hands-shade" aria-hidden="true" />
      <div className="hands-copy reveal-group">
        <h2 id="hands-title" className="plain-title reveal">
          From<br />Friendship<br />to Forever
        </h2>
        <Orn />
      </div>
    </section>
  );
}

export function TheWedding() {
  return (
    <section className="paper polaroids" aria-labelledby="wedding-title">
      <div className="pola-stack reveal-group">
        <figure className="pola pola-a reveal"><img src={`${A}pola-temple.webp`} alt="A temple gopuram" loading="lazy" decoding="async" width="145" height="152" /></figure>
        <figure className="pola pola-b reveal"><img src={`${A}pola-palm.webp`} alt="Palm trees over green fields" loading="lazy" decoding="async" width="170" height="125" /></figure>
        <figure className="pola pola-c reveal"><img src={`${A}pola-lotus.webp`} alt="Lotus flowers in a temple pond" loading="lazy" decoding="async" width="160" height="118" /></figure>
      </div>
      <div className="pola-copy reveal-group">
        <h2 id="wedding-title" className="plain-title dark reveal">The<br />Wedding</h2>
        <Orn />
      </div>
    </section>
  );
}

export function NextChapter() {
  return (
    <section className="paper chapter" aria-labelledby="chapter-title">
      <img className="chapter-art" src={`${A}next-chapter.webp`} alt="Watercolour of a Kerala homestead beside a still lake" loading="lazy" decoding="async" width="315" height="250" />
      <div className="chapter-copy reveal-group">
        <h2 id="chapter-title" className="script-title reveal">
          The <em>Next</em><br />Chapter
        </h2>
        <p className="reveal">
          We are getting married<br />and would love to have you<br />with us as we begin<br />this new journey together.
        </p>
        <Orn />
      </div>
    </section>
  );
}

export function Celebrations() {
  const { events } = wedding;
  if (!events.length) return null;
  return (
    <section className="paper celebrations" aria-labelledby="cel-title">
      <div className="cel-inner reveal-group">
        <h2 id="cel-title" className="script-title reveal">
          Wedding<br />Celebrations
        </h2>
        <ul className="cel-list reveal">
          {events.map((e) => (
            <li key={e.title}>
              <span className="cel-icon">{ICONS[e.icon]}</span>
              <h3>{e.title}</h3>
              <p>{e.date}<br />{e.time}</p>
            </li>
          ))}
        </ul>
      </div>
      <img className="lotus-band" src={`${A}lotus-band.webp`} alt="" loading="lazy" decoding="async" width="625" height="71" />
    </section>
  );
}

export function Venue() {
  const { venue, mapsUrl } = wedding;
  if (!venue) return null;
  return (
    <section className="paper venue" aria-labelledby="venue-title">
      <div className="venue-copy reveal-group">
        <h2 id="venue-title" className="script-title reveal"><em>Venue</em></h2>
        <Orn />
        <p className="venue-name reveal">{venue.name}</p>
        <p className="venue-addr reveal">{venue.address}</p>
        {mapsUrl && (
          <a className="pill reveal" href={mapsUrl} target="_blank" rel="noopener noreferrer">View on Maps</a>
        )}
      </div>
      <img className="venue-roof" src={`${A}venue-roof.webp`} alt="Carved wooden temple eaves with a hanging brass bell" loading="lazy" decoding="async" width="255" height="237" />
    </section>
  );
}

/** Two photo panels from the board's bottom row: jasmine offering and temple bells. */
export function Offerings() {
  return (
    <section className="offerings" aria-label="Temple offerings">
      <div className="off"><img className="plx" data-speed="5" src={`${A}jasmine-bowl.webp`} alt="A brass bowl of jasmine and lotus beside a cream and gold kasavu cloth" loading="lazy" decoding="async" width="535" height="204" /></div>
      <div className="off"><img className="plx" data-speed="5" src={`${A}bells.webp`} alt="Brass temple bells hanging beside jasmine garlands" loading="lazy" decoding="async" width="522" height="204" /></div>
    </section>
  );
}

export function SaveTheDate() {
  return (
    <section className="paper save" aria-labelledby="save-title">
      <div className="save-copy reveal-group">
        <h2 id="save-title" className="plain-title dark small reveal">Save the Date</h2>
        <p className="save-date reveal">{wedding.saveTheDate}</p>
        <Orn />
      </div>
      <img className="save-sketch" src={`${A}sketch-temple.webp`} alt="" loading="lazy" decoding="async" width="228" height="140" />
    </section>
  );
}

export function Closing() {
  const { groom, bride } = wedding.couple;
  return (
    <section className="closing2" aria-labelledby="closing-title">
      <img className="closing2-bg" src={`${A}bokeh.webp`} alt="" loading="lazy" decoding="async" width="190" height="234" />
      <img className="closing2-jasmine" src={`${A}jasmine-corner.webp`} alt="" loading="lazy" decoding="async" width="177" height="155" />
      <div className="closing2-copy reveal-group">
        <Orn />
        <h2 id="closing-title" className="reveal">
          Join Us<br /><span>As We Begin</span><br /><em>Our Forever</em>
        </h2>
        <p className="closing2-names reveal">{groom} &amp; {bride}</p>
        {wedding.rsvpUrl && <a className="pill pill-light reveal" href={wedding.rsvpUrl}>RSVP</a>}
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
