import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { wedding } from '../data/wedding';

gsap.registerPlugin(ScrollTrigger);

// Doorway centre of step2-temple-journey.png, as % of the artwork.
const PORTAL = '50.2% 42.5%';

/**
 * Step 2: one pinned, scrubbed shot built from two supplied artworks.
 * Timeline is authored on a 0-100 scale that maps 1:1 to scroll progress.
 *  A 0-15 arrive | B 15-55 dolly | C 55-75 portal dissolve | D 75-100 invitation holds.
 */
export function Step2Sequence() {
  const root = useRef<HTMLElement>(null);
  const { groom, bride } = wedding.couple;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.s2-a .s2-art', { transformOrigin: PORTAL });
        gsap.set('.s2-b', { opacity: 0, clipPath: `circle(0% at ${PORTAL})` });
        gsap.set('.s2-b .s2-art', { scale: 1.25, transformOrigin: '50% 50%' });
        // entry bridge: open from the same warm dark the hero fades out to
        gsap.set('.s2-veil', { opacity: 1 });
        gsap.set('.s2-a .s2-art', { scale: 1.08 });
        gsap.set('.s2-line', { opacity: 0, y: 22 });
        gsap.set('.s2-rule', { opacity: 0, scaleX: 0 });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => '+=' + Math.round(window.innerHeight * 6),
            pin: '.s2-stage',
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl
          // A: arrive through the dark into the temple entrance
          .to('.s2-veil', { opacity: 0, duration: 12 }, 0)
          .to('.s2-a .s2-art', { scale: 1, duration: 15 }, 0)
          // B: restrained forward dolly toward the doorway
          .to('.s2-a .s2-art', { scale: 1.5, duration: 40 }, 15)
          // C: keep advancing into the portal while the invitation opens from its centre
          .to('.s2-a .s2-art', { scale: 2.4, duration: 20 }, 55)
          .to('.s2-b', { opacity: 1, duration: 10 }, 55)
          .to('.s2-b', { clipPath: `circle(100% at ${PORTAL})`, duration: 17, ease: 'power1.in' }, 55)
          .to('.s2-b .s2-art', { scale: 1, duration: 33, ease: 'power2.out' }, 55)
          .to('.s2-a', { opacity: 0, duration: 5 }, 70)
          // D: invitation text
          .to('.s2-rule', { opacity: 1, scaleX: 1, duration: 4 }, 80)
          .to('.s2-line', { opacity: 1, y: 0, duration: 4, ease: 'power2.out', stagger: 2.4 }, 78)
          .set({}, {}, 100);
      });

      // Re-measure once the artwork and fonts are in.
      let t: number | undefined;
      const refresh = () => {
        window.clearTimeout(t);
        t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      };
      root.current?.querySelectorAll('img').forEach((img) => {
        if (!img.complete) img.addEventListener('load', refresh, { once: true });
      });
      document.fonts?.ready.then(refresh);
      return () => window.clearTimeout(t);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="s2" aria-label={`The wedding invitation of ${groom} and ${bride}`}>
      <div className="s2-stage">
        <div className="s2-layer s2-a">
          <div className="s2-art">
            <img
              src="/assets/wedding/step2-temple-journey.png"
              alt="A sunlit South Indian temple entrance with carved pillars, bells, garlands and a path to the distant mandapam"
              width={1672}
              height={941}
              loading="eager"
              decoding="async"
              // @ts-expect-error fetchpriority is valid HTML but missing from React 18 types
              fetchpriority="high"
            />
          </div>
        </div>

        <div className="s2-layer s2-b">
          <div className="s2-art">
            <img
              src="/assets/wedding/step2-invitation-unfolds.png"
              alt="An ornate Andhra temple arch with an ivory panel, framed by garlands and brass lamps, with four illustrated couple scenes"
              width={1672}
              height={941}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        <div className="s2-veil" aria-hidden="true" />

        <div className="s2-text">
          <p className="s2-line s2-kicker">With love and blessings</p>
          <h2 className="s2-names">
            <span className="s2-line s2-name">{groom}</span>
            <span className="s2-line s2-weds">weds</span>
            <span className="s2-line s2-name">{bride}</span>
          </h2>
          <span className="s2-rule" aria-hidden="true" />
          <p className="s2-line s2-note">Together with our families, we invite you to celebrate our wedding.</p>
        </div>
      </div>
    </section>
  );
}
