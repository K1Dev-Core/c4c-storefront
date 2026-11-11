(() => {
  const logoSrc = "/c4c/c4c-logo-white.png";
  const socialProfiles = {
    instagram: "#",
    facebook: "https://www.facebook.com/c4cmsu2023",
  };
  let storefront = {};
  let canTouchDom = false;

  function applyStorefrontText() {
    const settings = storefront;
    if (settings.announcement) {
      document.querySelectorAll(".c4c-announcement span").forEach((message) => { const text = ` ${settings.announcement} `; if (message.textContent !== text) message.textContent = text; });
    }
    if (settings.heroTitle) {
      document.querySelectorAll(".performance-pack__hero-placeholder-text, .performance-pack__hero-text").forEach((node) => {
        if (node.textContent.trim() === "คอลเลกชันเสื้อผ้า" || node.dataset.c4cHeroTitle === "true") { if (node.textContent !== settings.heroTitle) node.textContent = settings.heroTitle; node.dataset.c4cHeroTitle = "true"; }
      });
    }
    if (settings.heroCopy) {
      document.querySelectorAll(".performance-pack__hero-text").forEach((node) => {
        if (node.textContent.includes("เสื้อตัวนี้ใส่แล้ว") || node.dataset.c4cHeroCopy === "true") { const copy = settings.heroCopy.split(/\r?\n/).map((line) => line.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])).join("<br>"); if (node.innerHTML !== copy) node.innerHTML = copy; node.dataset.c4cHeroCopy = "true"; }
      });
    }
    if (settings.slogan) {
      document.querySelectorAll(".performance-pack__ticker-content > span:not([aria-hidden='true'])").forEach((node, index) => { if (index % 2 === 1 && node.textContent !== settings.slogan) node.textContent = settings.slogan; });
    }
    if (settings.tickerTitle) {
      document.querySelectorAll(".performance-pack__ticker-content > span:not([aria-hidden='true'])").forEach((node, index) => { if (index % 2 === 0 && node.textContent !== settings.tickerTitle) node.textContent = settings.tickerTitle; });
    }
    if (settings.about) {
      document.querySelectorAll("footer .max-w-\\[58ch\\], footer [data-c4c-about]").forEach((block) => {
        const lines = settings.about.split(/\r?\n/);
        const heading = block.querySelector("h2"); const copy = block.querySelector("p");
        const headingText = lines.shift() || "";
        const copyText = lines.join(" ");
        if (heading && heading.textContent !== headingText) heading.textContent = headingText;
        if (copy && copy.textContent !== copyText) copy.textContent = copyText;
        block.dataset.c4cAbout = "true";
      });
    }
    if (settings.socialText) document.querySelectorAll("footer p").forEach((paragraph) => { if (paragraph.textContent.includes("ติดตาม C4C ได้ทาง") || paragraph.dataset.c4cSocial === "true") { if (paragraph.textContent !== settings.socialText) paragraph.textContent = settings.socialText; paragraph.dataset.c4cSocial = "true"; } });
  }

  function installLogo(anchor, widthClass) {
    if (!anchor) return;
    const existing = anchor.querySelector('img[data-c4c-logo="true"]');
    if (existing) return;
    anchor.href = "/";
    anchor.setAttribute("aria-label", "C4C Store");
    anchor.replaceChildren();
    const image = document.createElement("img");
    image.src = logoSrc;
    image.alt = "C4C Store";
    image.dataset.c4cLogo = "true";
    image.className = `h-auto max-w-full ${widthClass}`;
    anchor.append(image);
  }

  function normalizeFooter() {
    document.querySelectorAll(".c4c-announcement span").forEach((message) => {
      if (message.textContent.trim() !== (storefront.announcement || "C4C 2026 COMING SOON")) {
        message.textContent = ` ${storefront.announcement || "C4C 2026 COMING SOON"} `;
      }
    });
    document.querySelectorAll(".c4c-announcement p").forEach((separator) => {
      if (separator.textContent !== "✦") separator.textContent = "✦";
    });

    document.querySelectorAll('a[aria-label="Powered by Shopify"], a[aria-label="ขับเคลื่อนด้วย Shopify"]').forEach((anchor) => {
      installLogo(anchor, "w-[120px] md:w-[140px] my-8");
    });

    document.querySelectorAll('footer a[aria-label="C4C Store"]').forEach((anchor) => {
      const shopifyMark = anchor.querySelector('svg[viewBox="0 0 36 40"], svg[viewBox="0 0 36 40 "]');
      if (shopifyMark) installLogo(anchor, "mb-4 w-[200px]");
    });

    document.querySelectorAll("ul").forEach((list) => {
      if (list.querySelector(".footer-link")) {
        list.remove();
        return;
      }
      const items = [...list.children].filter((item) => item.matches(".footer-social-link-wrapper"));
      if (!items.length) return;
      items.forEach((item) => {
        const link = item.querySelector("a");
        if (!link) {
          item.remove();
          return;
        }
        const href = link.href.toLowerCase();
        const label = (link.getAttribute("aria-label") || "").toLowerCase();
        if (href.includes("instagram.com") || label.startsWith("instagram")) {
          link.setAttribute("href", socialProfiles.instagram);
          link.removeAttribute("target");
          link.removeAttribute("rel");
          link.setAttribute("aria-label", "Instagram C4C Store");
        } else if (href.includes("facebook.com") || label.startsWith("facebook")) {
          link.href = socialProfiles.facebook;
          link.setAttribute("aria-label", "Facebook C4C Store");
        } else {
          item.remove();
        }
      });
    });

    document.querySelectorAll("p").forEach((paragraph) => {
      if (paragraph.textContent.includes("C4C Store พื้นที่ของคนสายเทคโนโลยีและนักสร้างสรรค์")) {
        const intro = document.createElement("div");
        intro.className = "md:max-w-[58ch]";
        const heading = document.createElement("h2");
        heading.className = "text-xl md:text-2xl font-semibold leading-tight";
        heading.textContent = storefront.about?.split(/\r?\n/)[0] || "เสื้อหนึ่งตัว อาจเป็นจุดเริ่มต้นของโอกาสอีกมากมาย";
        const copy = document.createElement("p");
        copy.className = "mt-4 text-base md:text-lg leading-relaxed text-white/80";
        copy.textContent = storefront.about?.split(/\r?\n/).slice(1).join(" ") || "C4C 2026 ไม่ได้เป็นเพียงเสื้อค่าย แต่เป็นส่วนหนึ่งของการส่งต่อความรู้ด้านคอมพิวเตอร์จากพี่ ๆ นิสิตสู่น้อง ๆ ในชุมชน เพราะเราเชื่อว่าทุกการสนับสนุนสามารถสร้างการเปลี่ยนแปลงได้";
        intro.dataset.c4cAbout = "true";
        intro.append(heading, copy);
        paragraph.replaceWith(intro);
        return;
      }
      if (paragraph.textContent.includes("แท็ก @C4CStore เมื่อแชร์ถึงเรา")) {
        paragraph.remove();
        return;
      }
      if (paragraph.textContent.includes("ติดตามและพูดคุยกับเราได้ที่โซเชียลมีเดีย")) {
        const text = storefront.socialText || "ติดตาม C4C ได้ทาง Facebook และ Instagram";
        if (paragraph.textContent !== text) paragraph.textContent = text;
        paragraph.dataset.c4cSocial = "true";
      }
      if (paragraph.textContent.includes("ติดตามและแชร์ C4C ได้ทางโซเชียลมีเดีย")) {
        const text = "ติดตาม C4C ได้ทาง Facebook และ Instagram";
        if (paragraph.textContent !== text) paragraph.textContent = text;
      }
    });
    applyStorefrontText();
  }

  // Let React finish hydrating the server-rendered page before adjusting its DOM.
  // Mutating text or replacing footer nodes during hydration triggers React #418.
  const installAfterHydration = () => {
    window.setTimeout(() => {
      canTouchDom = true;
      storefront = window.C4CStorefrontSettings || {};
      normalizeFooter();
    }, 1800);
  };
  window.addEventListener("c4c:storefront-updated", (event) => { storefront = event.detail || {}; if (canTouchDom) normalizeFooter(); });
  fetch("/api/storefront", { cache: "no-store" }).then((response) => response.ok ? response.json() : null).then((result) => { if (!result?.settings) return; storefront = result.settings; if (canTouchDom) normalizeFooter(); }).catch(() => {});
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installAfterHydration, { once: true });
  } else {
    installAfterHydration();
  }
})();
