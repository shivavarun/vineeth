import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BananaPlant, MangoToranam, Muggu, TempleBell } from './Andhra';
import { HandsArt, MandapamArt, UnderTreeArt } from './Illustrations';
import { wedding } from '../data/wedding';

gsap.registerPlugin(ScrollTrigger);

interface Chapter {
  id: string;
  title: ReactNode;
  text: ReactNode;
  art: ReactNode;
}

const CHAPTERS: Chapter[] = [
  {
    id: 'story',
    title: <>Our <em>Story</em></>,
    text: <>Two paths, different places, but the same values, dreams and a shared love for life&rsquo;s simple joys.</>,
    art: <UnderTreeArt />,
  },
  {
    id: 'friends',
    title: <>From Friendship<br />to <em>Forever</em></>,
    text: <>A simple meeting that turned into something beautiful.</>,
    art: <HandsArt />,
  },
  {
    id: 'chapter',
    title: <>The <em>Next</em> Chapter</>,
    text: <>We are getting married and would love to have you with us as we begin this new journey together.</>,
    art: <MandapamArt />,
  },
];

/** Scene 3: the invitation scroll unrolls between temple pillars; chapters dissolve one into the next. */
export function Invitation() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const chaps = gsap.utils.toArray<HTMLElement>('.chap');
        gsap.set(chaps, { opacity: 0, y: 36 });
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => '+=' + Math.round(window.innerHeight * 4.2),
            pin: '.unfold-stage',
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo('.uf-lintel', { yPercent: -110 }, { yPercent: 0, duration: 1.2, ease: 'power2.out' }, 0)
          .fromTo('.uf-pillar', { opacity: 0 }, { opacity: 1, duration: 1 }, 0)
          .fromTo('.uf-banana', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'power2.out' }, 0.2)
          .fromTo('.silk', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.6, ease: 'power2.inOut' }, 0.8)
          .fromTo('.unfold-glow', { scale: 0.6, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 2.4 }, 0.6);
        chaps.forEach((el, i) => {
          const at = 2.2 + i * 2.6;
          tl.to(el, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, at)
            .fromTo(el.querySelector('.art'), { scale: 1.08 }, { scale: 1, duration: 2.4 }, at);
          if (i < chaps.length - 1) tl.to(el, { opacity: 0, y: -28, duration: 0.7, ease: 'power1.in' }, at + 2);
        });
        tl.to({}, { duration: 1 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="unfold" aria-label={`The invitation of ${wedding.couple.groom} and ${wedding.couple.bride}`}>
      <div className="unfold-stage">
        <div className="unfold-bg" aria-hidden="true" />
        <div className="unfold-glow" aria-hidden="true" />
        <div className="uf-pillar uf-l" aria-hidden="true" />
        <div className="uf-pillar uf-r" aria-hidden="true" />
        <BananaPlant className="uf-banana uf-bl" />
        <BananaPlant className="uf-banana uf-br" flip />
        <div className="uf-lintel" aria-hidden="true">
          <MangoToranam count={26} />
          <TempleBell className="uf-bell uf-bell-l" len={30} />
          <TempleBell className="uf-bell uf-bell-r" len={30} />
        </div>
        <div className="silk">
          <div className="silk-border" aria-hidden="true" />
          <Muggu className="silk-muggu" />
          {CHAPTERS.map((c, i) => (
            <article className={`chap ${i % 2 ? 'chap-flip' : ''}`} key={c.id}>
              <div className="chap-art">{c.art}</div>
              <div className="chap-text">
                <h2 className="chap-title">{c.title}</h2>
                <p>{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
