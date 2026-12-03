import { DESKTOP, gsap, MOBILE, MOTION_OK } from './core.ts';

export function initWorkShelf(root: HTMLElement): () => void {
  const track = root.querySelector<HTMLElement>('[data-shelf-track]');
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-shelf-item]'));
  const controls = root.querySelector<HTMLElement>('[data-shelf-controls]');
  const previous = root.querySelector<HTMLButtonElement>('[data-shelf-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-shelf-next]');
  const mm = gsap.matchMedia();

  mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
    gsap.from(items, {
      xPercent: (i) => (items.length - 1 - i) * 12,
      y: (i) => 14 + i * 6,
      rotation: (i) => (i - items.length + 1) * 1.5,
      transformOrigin: 'bottom right',
      duration: 1.05,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,transformOrigin',
      scrollTrigger: { trigger: root, start: 'top 95%', once: true },
    });
  });

  if (track && controls && previous && next) {
    mm.add(MOBILE, () => {
      const origin = items[0];
      if (!origin) return;
      const position = (item: HTMLElement) =>
        item.getBoundingClientRect().left - origin.getBoundingClientRect().left;

      const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        previous.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max - 2;
      };

      const move = (step: number) => {
        const target =
          step > 0
            ? items.find((item) => position(item) > track.scrollLeft + 2)
            : items.findLast((item) => position(item) < track.scrollLeft - 2);
        if (!target) return;
        track.scrollTo({
          left: position(target),
          behavior: matchMedia(MOTION_OK).matches ? 'smooth' : 'instant',
        });
      };

      const back = () => move(-1);
      const forward = () => move(1);
      const observer = new ResizeObserver(update);
      observer.observe(track);
      controls.hidden = false;
      update();
      previous.addEventListener('click', back);
      next.addEventListener('click', forward);
      track.addEventListener('scroll', update, { passive: true });
      return () => {
        previous.removeEventListener('click', back);
        next.removeEventListener('click', forward);
        track.removeEventListener('scroll', update);
        observer.disconnect();
        controls.hidden = true;
      };
    });
  }

  return () => mm.revert();
}
