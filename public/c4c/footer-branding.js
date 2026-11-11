(() => {
  const logoSrc = "/c4c/c4c-store-logo-2026.png";
  const socialProfiles = {
    instagram: "https://www.instagram.com/C4CStore/",
    facebook: "https://www.facebook.com/C4CStore/",
  };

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
      if (message.textContent.trim() !== "C4C 2026 COMING SOON") {
        message.textContent = " C4C 2026 COMING SOON ";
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
        if (href.includes("instagram.com")) {
          link.href = socialProfiles.instagram;
          link.setAttribute("aria-label", "Instagram C4C Store");
        } else if (href.includes("facebook.com")) {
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
        heading.textContent = "เสื้อหนึ่งตัว อาจเป็นจุดเริ่มต้นของโอกาสอีกมากมาย";
        const copy = document.createElement("p");
        copy.className = "mt-4 text-base md:text-lg leading-relaxed text-white/80";
        copy.textContent = "C4C 2026 ไม่ได้เป็นเพียงเสื้อค่าย แต่เป็นส่วนหนึ่งของการส่งต่อความรู้ด้านคอมพิวเตอร์จากพี่ ๆ นิสิตสู่น้อง ๆ ในชุมชน เพราะเราเชื่อว่าทุกการสนับสนุนสามารถสร้างการเปลี่ยนแปลงได้";
        intro.append(heading, copy);
        paragraph.replaceWith(intro);
        return;
      }
      if (paragraph.textContent.includes("แท็ก @C4CStore เมื่อแชร์ถึงเรา")) {
        paragraph.remove();
        return;
      }
      if (paragraph.textContent.includes("ติดตามและพูดคุยกับเราได้ที่โซเชียลมีเดีย")) {
        paragraph.textContent = "ติดตาม C4C ได้ทาง Facebook และ Instagram";
      }
      if (paragraph.textContent.includes("ติดตามและแชร์ C4C ได้ทางโซเชียลมีเดีย")) {
        paragraph.textContent = "ติดตาม C4C ได้ทาง Facebook และ Instagram";
      }
    });
  }

  // Let React finish hydrating the server-rendered page before adjusting its DOM.
  // Mutating text or replacing footer nodes during hydration triggers React #418.
  const installAfterHydration = () => {
    window.setTimeout(() => {
      normalizeFooter();
      new MutationObserver(normalizeFooter).observe(document.documentElement, { childList: true, subtree: true });
    }, 1800);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installAfterHydration, { once: true });
  } else {
    installAfterHydration();
  }
})();
