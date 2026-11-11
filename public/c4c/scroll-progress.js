(() => {
  const delay = 2400;
  let progress;
  let fill;
  let scroller;
  let resizeObserver;
  let observerWorkScheduled = false;

  const findScroller = () => document.querySelector(".performance-pack__grid-apparel-template-1")?.closest(".overflow-auto") || null;

  function positionTrack() {
    if (!progress) return;
    const header = document.querySelector("#header");
    const top = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    progress.style.top = `${top}px`;
    progress.style.width = `${window.innerWidth}px`;
  }

  function syncOverlayVisibility() {
    if (!progress) return;
    const overlayOpen = document.querySelector(".c4c-qv-backdrop, .c4c-cart-backdrop, [role=dialog][aria-modal=true]");
    progress.style.display = overlayOpen ? "none" : "block";
  }

  function update() {
    if (!progress || !fill) return;
    syncOverlayVisibility();
    const root = document.scrollingElement;
    const max = scroller
      ? scroller.scrollWidth - scroller.clientWidth
      : root ? root.scrollHeight - root.clientHeight : 0;
    const current = scroller ? scroller.scrollLeft : root?.scrollTop || 0;
    const amount = max > 0 ? Math.min(1, Math.max(0, current / max)) : 0;
    fill.style.width = `${Math.max(22, amount * window.innerWidth)}px`;
    positionTrack();
  }

  function bindScroller() {
    const next = findScroller();
    if (next === scroller) return;
    scroller?.removeEventListener("scroll", update);
    scroller = next;
    scroller?.addEventListener("scroll", update, { passive: true });
    if (resizeObserver) {
      resizeObserver.disconnect();
      if (scroller) {
        resizeObserver.observe(scroller);
        if (scroller.firstElementChild) resizeObserver.observe(scroller.firstElementChild);
      }
    }
    update();
  }

  function mount() {
    if (progress?.isConnected || !document.body) return;
    progress = document.createElement("div");
    progress.className = "c4c-scroll-progress-track";
    progress.setAttribute("aria-hidden", "true");
    fill = document.createElement("span");
    fill.className = "c4c-scroll-progress-fill";
    progress.append(fill);
    Object.assign(progress.style, {
      position: "fixed",
      top: "0",
      left: "0",
      zIndex: "2147482000",
      display: "block",
      width: `${window.innerWidth}px`,
      height: "3px",
      overflow: "hidden",
      pointerEvents: "none",
      background: "rgba(252,68,161,.4)",
    });
    Object.assign(fill.style, {
      position: "absolute",
      top: "0",
      left: "0",
      width: "22px",
      minWidth: "22px",
      height: "100%",
      background: "#fc44a1",
      boxShadow: "0 0 10px rgba(252,68,161,.95)",
      transition: "width 80ms linear",
    });
    document.body.append(progress);
    resizeObserver = window.ResizeObserver ? new ResizeObserver(update) : null;
    bindScroller();
    new MutationObserver(() => {
      if (observerWorkScheduled) return;
      observerWorkScheduled = true;
      requestAnimationFrame(() => {
        observerWorkScheduled = false;
        if (!progress.isConnected && document.body) document.body.append(progress);
        syncOverlayVisibility();
        bindScroller();
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function scheduleMount() {
    window.setTimeout(mount, delay);
  }

  if (document.readyState === "complete") scheduleMount();
  else window.addEventListener("load", scheduleMount, { once: true });
})();
