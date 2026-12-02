import { gsap, MOTION_OK } from './core.ts';

export function initAboutTimeline(journey: HTMLElement): () => void {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    for (const stop of journey.querySelectorAll('[data-stop]')) {
      const ink = stop.querySelector('[data-ink]');
      const entry = stop.querySelector('[data-entry]');
      if (ink) {
        gsap.fromTo(
          ink,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: stop, start: 'top 65%', end: 'bottom 65%', scrub: true },
          },
        );
      }
      if (entry) {
        gsap.from(entry, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: entry, start: 'top 88%', once: true },
        });
      }
    }
  });
  return () => mm.revert();
}
