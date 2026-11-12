(() => {
  const delay = 2400;
  let progress;
  let fill;
  let scroller;
  let resizeObserver;
  let observerWorkScheduled = false;

  const findScroller = () => document.querySelector(".performance-pack__grid-apparel-template-1")?.closest(".overflow-auto") || null;
  const isOverlayOpen = () => Boolean(document.querySelector(".c4c-qv-backdrop, .c4c-cart-backdrop, [role=dialog][aria-modal=true]"));

  function installTouchVerticalScroll() {
    if (window.__c4cTouchScrollInstalled) return;
    window.__c4cTouchScrollInstalled = true;

    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let lastTime = 0;
    let velocity = 0;
    let axis = null;
    let rafId = 0;

    const stopMomentum = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const hasScrollableVerticalParent = (target, rootScroller) => {
      let node = target instanceof Element ? target : null;
      while (node && node !== rootScroller && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        if ((style.overflowY === "auto" || style.overflowY === "scroll") && node.scrollHeight > node.clientHeight + 1) {
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    window.addEventListener(
      "touchstart",
      (event) => {
        stopMomentum();
        if (event.touches.length !== 1 || isOverlayOpen()) {
          axis = null;
          return;
        }
        const activeScroller = findScroller();
        if (!activeScroller || activeScroller.scrollWidth <= activeScroller.clientWidth) {
          axis = null;
          return;
        }
        if (hasScrollableVerticalParent(event.target, activeScroller)) {
          axis = null;
          return;
        }
        const touch = event.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
        lastY = touch.clientY;
        lastTime = performance.now();
        velocity = 0;
        axis = null;
      },
      { capture: true, passive: true }
    );

    window.addEventListener(
      "touchmove",
      (event) => {
        if (event.touches.length !== 1 || isOverlayOpen()) return;
        const activeScroller = findScroller();
        if (!activeScroller) return;
        const max = activeScroller.scrollWidth - activeScroller.clientWidth;
        if (max <= 0) return;

        const touch = event.touches[0];
        const totalDx = touch.clientX - startX;
        const totalDy = touch.clientY - startY;

        if (!axis) {
          if (Math.abs(totalDx) < 6 && Math.abs(totalDy) < 6) return;
          axis = Math.abs(totalDy) >= Math.abs(totalDx) ? "y" : "x";
        }

        if (axis !== "y") return;

        if (event.cancelable) event.preventDefault();
        event.stopImmediatePropagation();

        if (window.__c4cLenis?.isStopped) {
          window.__c4cLenis.start();
        }

        const now = performance.now();
        const dt = Math.max(8, Math.min(64, now - lastTime));
        const stepY = lastY - touch.clientY;
        const delta = stepY * 1.35;
        const instVelocity = delta / dt;
        velocity = velocity * 0.35 + instVelocity * 0.65;

        activeScroller.scrollLeft = Math.max(0, Math.min(max, activeScroller.scrollLeft + delta));
        lastY = touch.clientY;
        lastTime = now;
      },
      { capture: true, passive: false }
    );

    const onTouchEnd = () => {
      if (axis !== "y") {
        axis = null;
        return;
      }
      axis = null;
      if (performance.now() - lastTime > 110 || Math.abs(velocity) <= 0.06) {
        velocity = 0;
        return;
      }

      let prevTime = performance.now();
      const stepMomentum = (now) => {
        const activeScroller = findScroller();
        if (!activeScroller || isOverlayOpen()) {
          rafId = 0;
          return;
        }
        const max = activeScroller.scrollWidth - activeScroller.clientWidth;
        if (max <= 0) {
          rafId = 0;
          return;
        }
        const dt = Math.max(8, Math.min(34, now - prevTime));
        prevTime = now;
        velocity *= Math.pow(0.94, dt / 16);
        const delta = velocity * dt;
        if (Math.abs(delta) < 0.35) {
          rafId = 0;
          return;
        }
        const next = Math.max(0, Math.min(max, activeScroller.scrollLeft + delta));
        if (next === activeScroller.scrollLeft) {
          rafId = 0;
          return;
        }
        activeScroller.scrollLeft = next;
        rafId = requestAnimationFrame(stepMomentum);
      };

      rafId = requestAnimationFrame(stepMomentum);
    };

    window.addEventListener("touchend", onTouchEnd, { capture: true, passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { capture: true, passive: true });
  }

  installTouchVerticalScroll();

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
