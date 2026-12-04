/**
 * About "My everyday tools" canvas (owner-requested motion, Figma not updated).
 * - Selecting (or, with a mouse, hovering) a tool links it to the other tools in
 *   its group with drawn curves, dims the rest and shows the group + use caption.
 * - With motion allowed the tools burst out from the heading when the section
 *   scrolls into view, then drift gently while it is on screen.
 * - Desktop tools can be dragged; links follow.
 */
import { gsap, ScrollTrigger, MOTION_OK, MOTION_REDUCED, CAN_HOVER } from './core';

/** The canvas layout breakpoint in Stack.astro (grid below, free canvas from it). */
const WIDE = '(min-width: 64em)';
const SVG_NS = 'http://www.w3.org/2000/svg';

interface Point {
  x: number;
  y: number;
  r: number;
}

function centre(el: Element, origin: DOMRect): Point {
  const box = el.getBoundingClientRect();
  return {
    x: box.left + box.width / 2 - origin.left,
    y: box.top + box.height / 2 - origin.top,
    r: box.width / 2,
  };
}

/** A gentle arc between two tools, trimmed so it starts and ends at their edges. */
function curve(a: Point, b: Point): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy);
  const trimA = a.r * 0.8;
  const trimB = b.r * 0.8;
  if (length <= trimA + trimB) return '';
  const ux = dx / length;
  const uy = dy / length;
  const bend = length * 0.14;
  const cx = (a.x + b.x) / 2 - uy * bend;
  const cy = (a.y + b.y) / 2 + ux * bend;
  return `M${a.x + ux * trimA} ${a.y + uy * trimA} Q${cx} ${cy} ${b.x - ux * trimB} ${b.y - uy * trimB}`;
}

export function initAboutStack(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLElement>('[data-canvas]');
  const reset = root.querySelector<HTMLButtonElement>('[data-reset]');
  const links = root.querySelector<SVGSVGElement>('[data-links]');
  const groupLabel = root.querySelector<HTMLElement>('[data-caption-group]');
  const nameLabel = root.querySelector<HTMLElement>('[data-caption-name]');
  const useLabel = root.querySelector<HTMLElement>('[data-caption-use]');
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tool]'));
  if (!canvas || !reset || !links) return;

  let selected = 0;
  let shown = -1;
  let related: HTMLButtonElement[] = [];
  /** False while the entrance is still to play; links wait for it. */
  let entered = true;
  let motion = false;

  const paths = (): SVGPathElement[] => Array.from(links.querySelectorAll('path'));

  /** Re-trace the current links in place (drag, resize). */
  const trace = () => {
    const active = buttons[shown];
    if (!active || !matchMedia(WIDE).matches) return;
    const origin = canvas.getBoundingClientRect();
    links.setAttribute('viewBox', `0 0 ${origin.width} ${origin.height}`);
    const from = centre(active, origin);
    paths().forEach((path, i) => {
      const target = related[i];
      if (target) path.setAttribute('d', curve(from, centre(target, origin)));
    });
  };

  const show = (index: number, animate: boolean) => {
    const active = buttons[index];
    if (!active || !entered) return;
    const changed = index !== shown;
    shown = index;
    related = buttons.filter(
      (button) => button !== active && button.dataset.group === active.dataset.group,
    );
    buttons.forEach((button) => {
      button.toggleAttribute('data-active', button === active);
      button.toggleAttribute('data-related', related.includes(button));
    });
    canvas.setAttribute('data-linked', '');
    if (groupLabel) groupLabel.textContent = active.dataset.group ?? '';
    if (nameLabel) nameLabel.textContent = active.dataset.tool ?? '';
    if (useLabel) useLabel.textContent = active.dataset.use ?? '';

    if (!changed) return trace();
    gsap.killTweensOf(paths());
    links.replaceChildren(
      ...related.map(() => {
        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('pathLength', '1');
        return path;
      }),
    );
    trace();
    if (animate && motion) {
      gsap.fromTo(
        paths(),
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', stagger: 0.06 },
      );
    }
  };

  const select = (index: number) => {
    selected = index;
    buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
    show(index, true);
  };

  const restore = () => {
    buttons.forEach((button) => {
      button.style.removeProperty('--dx');
      button.style.removeProperty('--dy');
    });
    reset.disabled = true;
    trace();
  };

  buttons.forEach((button, index) => {
    button.disabled = false;
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (step === undefined) return;
      event.preventDefault();
      const next = (index + step + buttons.length) % buttons.length;
      select(next);
      buttons[next]?.focus();
    });
    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse' || !matchMedia(CAN_HOVER).matches) return;
      if (!canvas.querySelector('[data-dragging]')) show(index, true);
    });
    button.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse' || button.hasAttribute('data-dragging')) return;
      show(selected, true);
    });
    button.addEventListener('pointerdown', (event) => {
      if (
        event.pointerType === 'touch' ||
        !event.isPrimary ||
        event.button !== 0 ||
        !matchMedia(WIDE).matches
      )
        return;
      const bounds = canvas.getBoundingClientRect();
      const box = button.getBoundingClientRect();
      const initialX = parseFloat(button.style.getPropertyValue('--dx')) || 0;
      const initialY = parseFloat(button.style.getPropertyValue('--dy')) || 0;
      const drag = new AbortController();
      const move = (e: PointerEvent) => {
        if (e.pointerId !== event.pointerId) return;
        const dx = Math.max(
          bounds.left - box.left,
          Math.min(e.clientX - event.clientX, bounds.right - box.right),
        );
        const dy = Math.max(
          bounds.top - box.top,
          Math.min(e.clientY - event.clientY, bounds.bottom - box.bottom),
        );
        if (!button.hasAttribute('data-dragging') && Math.hypot(dx, dy) < 4) return;
        button.setAttribute('data-dragging', '');
        button.style.setProperty('--dx', initialX + dx + 'px');
        button.style.setProperty('--dy', initialY + dy + 'px');
        reset.disabled = false;
        trace();
      };
      const finish = (end: Event) => {
        if (end instanceof PointerEvent && end.pointerId !== event.pointerId) return;
        if (button.hasAttribute('data-dragging')) select(index);
        button.removeAttribute('data-dragging');
        drag.abort();
      };
      window.addEventListener('pointermove', move, { signal: drag.signal });
      window.addEventListener('pointerup', finish, { signal: drag.signal });
      window.addEventListener('pointercancel', finish, { signal: drag.signal });
      window.addEventListener('blur', finish, { signal: drag.signal });
    });
  });

  reset.addEventListener('click', restore);
  new ResizeObserver(restore).observe(canvas);

  const mm = gsap.matchMedia();

  mm.add(MOTION_REDUCED, () => {
    motion = false;
    entered = true;
    select(selected);
  });

  mm.add(MOTION_OK, (context) => {
    motion = true;
    entered = false;
    shown = -1;
    canvas.removeAttribute('data-linked');
    links.replaceChildren();

    const origin = canvas.getBoundingClientRect();
    const middle = { x: origin.width / 2, y: origin.height / 2 };
    const wide = matchMedia(WIDE).matches;
    const reach = Math.hypot(middle.x, middle.y) || 1;
    const icons: Element[] = [];

    const intro = gsap.timeline({
      paused: true,
      onComplete: () => {
        gsap.set(buttons, { clearProps: 'opacity' });
        entered = true;
        select(selected);
        context.add(() => drift(icons));
      },
    });

    buttons.forEach((button) => {
      const icon = button.firstElementChild;
      if (!icon) return;
      icons.push(icon);
      const point = centre(button, origin);
      // Desktop: burst out from the heading. Grid: rise into place.
      const x = wide ? (middle.x - point.x) * 0.85 : 0;
      const y = wide ? (middle.y - point.y) * 0.85 : 40;
      const delay = (Math.hypot(point.x - middle.x, point.y - middle.y) / reach) * 0.5;
      intro
        .set(button, { opacity: 0 }, 0)
        .to(button, { opacity: 1, duration: 0.35 }, delay)
        .from(
          icon,
          {
            x,
            y,
            scale: 0.3,
            rotation: gsap.utils.random(-50, 50),
            duration: 1.2,
            ease: 'expo.out',
          },
          delay,
        );
    });
    intro.progress(0).pause();

    ScrollTrigger.create({
      trigger: canvas,
      start: 'top 60%',
      once: true,
      onEnter: () => intro.play(),
    });

    return () => {
      motion = false;
      entered = true;
    };
  });

  /** Idle float, paused while the canvas is off screen. */
  function drift(icons: Element[]) {
    const tweens = icons.map((icon) =>
      gsap.to(icon, {
        y: gsap.utils.random(-6, 6),
        rotation: gsap.utils.random(-4, 4),
        duration: gsap.utils.random(2.2, 3.6),
        delay: gsap.utils.random(0, 1),
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      }),
    );
    ScrollTrigger.create({
      trigger: canvas,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => tweens.forEach((tween) => tween.paused(!self.isActive)),
    });
  }
}
