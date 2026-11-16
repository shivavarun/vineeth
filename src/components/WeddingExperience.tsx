import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TempleJourney } from './TempleJourney';
import { InvitationPage, ReferenceInvitation } from './ReferenceInvitation';
import { BreezePetals } from './BreezePetals';

gsap.registerPlugin(ScrollTrigger);

export function WeddingExperience() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Keep InvitationPage hidden until the hero scroll animation finishes.
        const entrance = root.current?.querySelector<HTMLElement>('.temple-entrance .reference-invitation');
        if (entrance) {
          gsap.set(entrance, { autoAlpha: 0 });
          ScrollTrigger.create({
            trigger: root.current?.querySelector('.temple-entrance'),
            start: 'top top',
            end: () => '+=' + Math.round(window.innerHeight * 2),
            onLeave: () => gsap.to(entrance, { autoAlpha: 1, duration: 0.4 }),
            onEnterBack: () => gsap.to(entrance, { autoAlpha: 0, duration: 0.2 }),
          });
        }

        // Gentle reveals for the reading sections after the pinned journey.
        gsap.utils.toArray<HTMLElement>('.reveal-group').forEach((group) => {
          const items = group.querySelectorAll('.reveal');
          gsap.set(items, { opacity: 0, y: 28 });
          gsap.to(items, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            stagger: 0.14,
            scrollTrigger: { trigger: group, start: 'top 78%', once: true },
          });
        });

        // Slow drift for photo tiles inside overflow-hidden frames.
        gsap.utils.toArray<HTMLElement>('.plx').forEach((el) => {
          const speed = Number(el.dataset.speed ?? 0);
          gsap.fromTo(el, { yPercent: -speed }, {
            yPercent: speed,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          });
        });
      });

      // Lazy images shift layout after triggers are measured; re-measure as they land.
      let t: number | undefined;
      const refresh = () => {
        window.clearTimeout(t);
        t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      };
      document.querySelectorAll('img').forEach((img) => {
        if (!img.complete) img.addEventListener('load', refresh, { once: true });
      });
      document.fonts?.ready.then(refresh);
      window.addEventListener('load', refresh);
      return () => window.removeEventListener('load', refresh);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={root}>
      <div className="temple-entrance">
        <TempleJourney />
        <div className="reference-invitation"><InvitationPage /></div>
      </div>
      <ReferenceInvitation />
      <BreezePetals />
    </main>
  );
}
