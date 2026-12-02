import { DESKTOP, gsap, MOTION_OK } from './core.ts';

export function initAboutHero(stage: HTMLElement): () => void {
  const prints = stage.querySelectorAll<HTMLElement>('[data-print]');
  const title = stage.querySelector('[data-about-title]');
  const mm = gsap.matchMedia();

  mm.add(MOTION_OK, () => {
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from(prints, { y: 24, rotation: (i) => (1 - i) * 9, duration: 0.85, stagger: 0.08 });
    if (title) intro.from(title, { yPercent: 105, duration: 0.95 }, 0.12);
  });

  mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
    const images = stage.querySelectorAll('.print__image img');
    gsap.fromTo(
      images,
      { scale: 1.13, yPercent: -2 },
      {
        scale: 1.13,
        yPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom top', scrub: true },
      },
    );
  });

  return () => mm.revert();
}
