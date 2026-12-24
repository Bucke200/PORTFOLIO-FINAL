// The grid stays aligned to the viewport across sections and sticky navigation.
export function textTrail(signal: AbortSignal, reduced: MediaQueryList) {
  const limit = 5;
  const cells = new Map<string, HTMLElement>();
  let previous: { x: number; y: number } | undefined;
  let idle: number | undefined;

  function remove(key: string) {
    cells.get(key)?.remove();
    cells.delete(key);
  }

  function clear() {
    window.clearTimeout(idle);
    previous = undefined;
    for (const key of cells.keys()) remove(key);
  }

  function release() {
    if (!previous) return;
    cells.get(`${previous.x}:${previous.y}`)?.classList.add("departing");
    previous = undefined;
  }

  function stamp(x: number, y: number, size: number) {
    release();
    const key = `${x}:${y}`;
    remove(key);
    if (cells.size >= limit) remove(cells.keys().next().value as string);
    const cell = document.createElement("i");
    cell.className = "type-pixel";
    cell.setAttribute("aria-hidden", "true");
    cell.style.cssText = `width:${size}px;height:${size}px;left:${x * size}px;top:${y * size}px`;
    cell.addEventListener(
      "animationend",
      () => {
        if (cells.get(key) === cell) remove(key);
      },
      { once: true },
    );
    document.body.append(cell);
    cells.set(key, cell);
    previous = { x, y };
  }

  function paint(event: PointerEvent) {
    if (reduced.matches || event.buttons || event.pointerType !== "mouse") return;
    window.clearTimeout(idle);
    idle = window.setTimeout(release, 350);
    const size = Math.min(64, Math.max(36, Math.round(window.innerWidth / 22)));
    const x = Math.floor(event.clientX / size);
    const y = Math.floor(event.clientY / size);
    if (!previous) {
      stamp(x, y, size);
      return;
    }
    // Fill missed cells on quick sweeps, bounded by the visible tail length.
    const start = previous;
    const dx = x - start.x,
      dy = y - start.y;
    const steps = Math.max(Math.abs(dx), Math.abs(dy));
    for (let i = Math.max(1, steps - limit + 1); i <= steps; i++) {
      stamp(start.x + Math.round((dx * i) / steps), start.y + Math.round((dy * i) / steps), size);
    }
  }

  document.addEventListener("pointermove", paint, { passive: true, signal });
  document.addEventListener("pointerleave", release, { signal });
  document.addEventListener("pointerdown", clear, { signal });
  window.addEventListener("blur", clear, { signal });
  window.addEventListener("scroll", clear, { passive: true, signal });
  window.addEventListener("resize", clear, { signal });
  reduced.addEventListener("change", clear, { signal });
  signal.addEventListener("abort", clear, { once: true });
}
