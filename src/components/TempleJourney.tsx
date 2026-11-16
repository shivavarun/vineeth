import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { wedding } from '../data/wedding';
import { ScrollCue } from './ScrollCue';

gsap.registerPlugin(ScrollTrigger);

/** Opening hero and first temple push-in only. */
export function TempleJourney() {
  const wrap = useRef<HTMLElement>(null);
  const { groom, bride } = wedding.couple;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Entrance (independent of the scrubbed scroll timeline: different elements).
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro
          .from('.sky-img', { scale: 1.12, duration: 2.6, ease: 'power2.out' }, 0)
          .from('.hero-img', { yPercent: 6, duration: 2.2, ease: 'power3.out' }, 0.1)
          .from('.hero-vinayaka', { opacity: 0, y: 12, duration: 1.2 }, 0.4)
          .from('.hero-pre', { opacity: 0, y: 16, duration: 1.2 }, 0.7)
          .from('.name-vineeth', { opacity: 0, y: 40, duration: 1.4 }, 0.9)
          .from('.hero-weds', { opacity: 0, y: 20, duration: 1.2 }, 1.35)
          .from('.name-harshitha', { opacity: 0, y: 40, duration: 1.4 }, 1.5)
          .from('.scroll-cue', { opacity: 0, duration: 1.2 }, 2.4);

        // Scrubbed journey.
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: wrap.current?.parentElement,
            start: 'top top',
            end: () => '+=' + Math.round(window.innerHeight * 2),
            pin: wrap.current?.parentElement,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to('.sky-layer', { scale: 1.08, duration: 6 }, 0)
          .to('.hero-title', { opacity: 0, y: -60, scale: 0.94, duration: 2.2, ease: 'power1.in' }, 0)
          .to('.scroll-cue', { opacity: 0, duration: 0.6 }, 0)
          .to('.hero-layer', { scale: 1.9, duration: 6, ease: 'power2.in' }, 0)
          // Reveal the doorway before enlarging the raster beyond its useful resolution.
          .to('.stage', { '--door-open': '155%', duration: 3.4, ease: 'power2.inOut' }, 2.6)
          .to('.stage', { autoAlpha: 0, duration: 0.4 }, 5.6)
          // Fade the cover away in sync so InvitationPage content only appears after the hero is gone
          .to('.entrance-cover', { autoAlpha: 0, duration: 0.4 }, 5.6);

      });

      // Reduced motion: no pin, everything linear and readable via CSS.
      return undefined;
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className="journey" aria-label={`${groom} weds ${bride}`}>
      <div className="stage">
        {/* Opening scene */}
        <div className="hero-part">
          <div className="sky-layer" aria-hidden="true">
            <img className="sky-img" src="/assets/wedding/02-sky-background.webp" alt="" width={1200} height={2133} decoding="async" />
          </div>

          <div className="hero-layer">
            <img
              className="hero-img"
              src="/assets/wedding/01-temple-hero.webp"
              alt="A colourful South Indian temple gopuram under a bright blue sky, framed by jasmine and marigold garlands"
              width={941}
              height={1672}
             
              decoding="async"
              onLoad={() => ScrollTrigger.refresh()}
            />
          </div>

          <div className="hero-title">
            <img className="hero-vinayaka" src="/assets/reference/4.webp" alt="Lord Vinayaka" width="2500" height="2500" />
            <p className="hero-pre">The wedding of</p>
            <h1 className="hero-names">
              <span className="name name-vineeth">{groom}</span>
              <span className="hero-weds">weds</span>
              <span className="name name-harshitha">{bride}</span>
            </h1>
          </div>

          <ScrollCue />
        </div>


      </div>
    </section>
  );
}
