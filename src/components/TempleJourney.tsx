import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { wedding } from '../data/wedding';
import { Diya, Garland, Petals } from './Ornaments';
import { ScrollCue } from './ScrollCue';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scenes 01-03 in one pinned stage so the world stays continuous:
 * hero -> push-in through the gopuram doorway -> ornate invitation arch.
 */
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
          .from('.hero-pre', { opacity: 0, y: 16, duration: 1.2 }, 0.7)
          .from('.name-vineeth', { opacity: 0, y: 40, duration: 1.4 }, 0.9)
          .from('.hero-weds', { opacity: 0, y: 20, duration: 1.2 }, 1.35)
          .from('.name-harshitha', { opacity: 0, y: 40, duration: 1.4 }, 1.5)
          .from('.scroll-cue', { opacity: 0, duration: 1.2 }, 2.4);

        // Scrubbed journey.
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: wrap.current,
            start: 'top top',
            end: () => '+=' + Math.round(window.innerHeight * 3.4),
            pin: '.stage',
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to('.sky-layer', { scale: 1.18, duration: 8 }, 0)
          .to('.hero-title', { opacity: 0, y: -60, scale: 0.94, duration: 2.2, ease: 'power1.in' }, 0)
          .to('.scroll-cue', { opacity: 0, duration: 0.6 }, 0)
          // push-in toward the doorway
          .to('.hero-layer', { scale: 9, duration: 7, ease: 'power2.in' }, 0)
          .to('.portal-dark', { opacity: 1, duration: 2.2, ease: 'power1.in' }, 4.4)
          .to('.hero-layer', { opacity: 0, duration: 1.2 }, 5.8)
          .to('.sky-layer', { opacity: 0, duration: 1.2 }, 5.8)
          // arrival inside: arch scene
          .fromTo('.arch-scene', { opacity: 0 }, { opacity: 1, duration: 2.2 }, 6.2)
          .fromTo('.arch-scale', { scale: 1.25 }, { scale: 1, duration: 3, ease: 'power2.out' }, 6.2)
          .to('.portal-dark', { opacity: 0, duration: 2 }, 7)
          .fromTo('.arch-line', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1, stagger: 0.55, ease: 'power2.out' }, 7.6)
          .to({}, { duration: 1.5 }); // calm hold for reading
      });

      // Reduced motion: no pin, everything linear and readable via CSS.
      return undefined;
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className="journey" aria-label={`${groom} weds ${bride}`}>
      <div className="stage">
        {/* SCENE 01 + 02 */}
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
            <p className="hero-pre">The wedding of</p>
            <h1 className="hero-names">
              <span className="name name-vineeth">{groom}</span>
              <span className="hero-weds">weds</span>
              <span className="name name-harshitha">{bride}</span>
            </h1>
          </div>

          <ScrollCue />
        </div>

        <div className="portal-dark" aria-hidden="true" />

        {/* SCENE 03 */}
        <div className="arch-scene">
          <div className="arch-scale">
            <div className="arch-glow" aria-hidden="true" />
            <div className="arch-garlands" aria-hidden="true">
              <Garland beads={26} sag={40} />
            </div>
            <div className="pillar pillar-l" aria-hidden="true" />
            <div className="pillar pillar-r" aria-hidden="true" />
            <Petals />
            <div className="arch">
              <div className="arch-content">
                <p className="eyebrow arch-line">With love and blessings</p>
                <h2 className="arch-title arch-line">
                  We invite you to celebrate the wedding of
                </h2>
                <p className="arch-names arch-line">
                  {groom} <span className="amp">&amp;</span> {bride}
                </p>
                <p className="arch-sub arch-line">Your presence and blessings will mean the world to us.</p>
              </div>
              <Diya className="diya-l" />
              <Diya className="diya-r" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
