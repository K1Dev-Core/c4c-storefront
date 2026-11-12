(() => {
  const headerLogoSelector = '#header a[aria-label="C4C Store"]';

  // The store wordmark is decorative; keep clicks from triggering the broken root route.
  document.addEventListener("click", (event) => {
    const logoLink = event.target instanceof Element ? event.target.closest(headerLogoSelector) : null;
    if (!logoLink) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  function nudgeHoverMark() {
    document.querySelectorAll(`${headerLogoSelector} > .absolute`).forEach((mark) => {
      // Move the animated badge slightly farther left while leaving its animation intact.
      mark.style.setProperty("left", "-4px", "important");
    });
  }

  nudgeHoverMark();
  new MutationObserver(nudgeHoverMark).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
