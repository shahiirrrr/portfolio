export function initAboutStack(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLElement>('[data-canvas]');
  const reset = root.querySelector<HTMLButtonElement>('[data-reset]');
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tool]'));
  if (!canvas || !reset) return;

  const select = (index: number) => {
    buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
  };

  const restore = () => {
    buttons.forEach((button) => {
      button.style.removeProperty('--dx');
      button.style.removeProperty('--dy');
    });
    reset.disabled = true;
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
    button.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0 || !matchMedia('(min-width: 64em)').matches)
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
  select(0);
}
