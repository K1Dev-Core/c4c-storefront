import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t, M as n } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as r } from "./jsx-runtime-DiK4U9sA.js";
import { t as i } from "./useWindowSize-BZOzxiQx.js";
import { T as a, g as o } from "./utils-Cq_W-JDE.js";
import { t as s } from "./gsap-Bi_c5vh2.js";
import { t as c } from "./useCollectionTheme-C4iixQuY.js";
var l = e(t(), 1),
  u = r();
function d({ title: e, className: t, titleFontSize: r, customTheme: d }) {
  let f = (0, l.useRef)(null),
    p = (0, l.useRef)(null),
    m = (0, l.useRef)(null),
    { width: h } = i(),
    [g, _] = (0, l.useState)(!1),
    [v, y] = (0, l.useState)(!1),
    [b, x] = (0, l.useState)(31),
    [S, C] = (0, l.useState)(31),
    [w, T] = (0, l.useState)(-0.03),
    E = n(),
    D = d ?? c();
  return (
    (0, l.useEffect)(() => {
      let e = f.current;
      if (!e || !m.current || !p.current || h === void 0) return;
      let t,
        n,
        r,
        i,
        c = () => {
          if (h !== void 0) {
            switch ((_(h >= a.SIZE_MD), E.pathname)) {
              case `/hello`:
                (x(h >= a.SIZE_MD ? 0 : 31), (t = -0.03), (n = 0.1));
                break;
              default:
                ((i = h >= a.SIZE_MD ? 44 : 31), x(i), (t = -0.03), (n = 0.1));
                break;
            }
            g &&
              !v &&
              m.current &&
              (s.from(
                m.current.querySelectorAll(`.collection-banner-text-outline`),
                { y: b, stagger: t, delay: n },
              ),
              y(!0));
          }
        },
        l = (t) => {
          if (!g || h === void 0 || !e || !p.current || !m.current) return;
          let n = e.getBoundingClientRect(),
            c = n.top,
            l = n.bottom,
            u = n.left,
            d = n.right;
          switch (E.pathname) {
            case `/hello`:
              ((i = h >= a.SIZE_MD ? 180 : 31),
                C(o(t.clientY, [c, l], [-i, i])),
                (r =
                  e.clientWidth / 2 -
                  p.current.getBoundingClientRect().width / 2),
                T(o(t.clientX, [u, d], [-r, r])));
              break;
            default:
              ((i = h >= a.SIZE_MD ? 44 : 31),
                C(o(t.clientY, [c, l], [-i, i])),
                (r =
                  e.clientWidth / 2 -
                  p.current.getBoundingClientRect().width / 2 -
                  parseInt(window.getComputedStyle(m.current).paddingLeft, 10)),
                T(o(t.clientX, [0, h], [-r, r])));
              break;
          }
          s.to(m.current.querySelectorAll(`.collection-banner-text-outline`), {
            x: w,
            y: S,
            stagger: -0.01,
          });
        },
        u = () => {
          !g ||
            !m.current ||
            s.to(
              m.current.querySelectorAll(`.collection-banner-text-outline`),
              { x: 0, y: 0, stagger: -0.01 },
            );
        };
      return (
        e.addEventListener(`mousemove`, l),
        e.addEventListener(`mouseout`, u),
        window.addEventListener(`resize`, c),
        c(),
        () => {
          (e.removeEventListener(`mousemove`, l),
            e.removeEventListener(`mouseout`, u),
            window.removeEventListener(`resize`, c));
        }
      );
    }, [h, v, g, b, S, w]),
    (0, u.jsxs)(`div`, {
      className: `${D.bannerBackground} h-[var(--banner-height-mobile)] sm:h-[var(--banner-height-desktop)] flex items-center justify-center ${t}`,
      ref: f,
      children: [
        (0, u.jsx)(`h2`, { className: `sr-only`, children: e }),
        (0, u.jsxs)(
          `h2`,
          {
            className: `font-grtsk-semibold-giga text-white leading-none text-center uppercase px-12 lg:px-20 xl:px-32 ${r} text-2xl sm:text-5xl lg:text-6xl xl:text-7xl -tracking-[.02em] w-min md:w-auto mx-auto`,
            ref: m,
            children: [
              (0, u.jsx)(`div`, {
                className: `${D.bannerTextColor} collection-banner-text-outline
            collection-banner-text-stroke pointer-events-none h-1 relative -left-4 sm:-left-8 md:h-0 md:left-auto animate-collection-banner-mobile-move-1 md:animate-none`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, u.jsx)(`div`, {
                className: `${D.bannerTextColor} collection-banner-text-outline
            collection-banner-text-stroke pointer-events-none h-1 relative -left-3 sm:-left-6 md:h-0 md:left-auto animate-collection-banner-mobile-move-2 md:animate-none`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, u.jsx)(`div`, {
                className: `${D.bannerTextColor} collection-banner-text-outline
            collection-banner-text-stroke pointer-events-none h-1 relative -left-2 sm:-left-4 md:h-0 md:left-auto animate-collection-banner-mobile-move-3 md:animate-none`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, u.jsx)(`div`, {
                className: `${D.bannerTextColor} collection-banner-text-outline
            collection-banner-text-stroke pointer-events-none h-1 relative -left-1 sm:-left-2 md:h-0 md:left-auto animate-collection-banner-mobile-move-4 md:animate-none`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, u.jsx)(`div`, {
                className: `${D.bannerTextColor} collection-banner-text-outline
            collection-banner-text-stroke pointer-events-none h-1 relative md:h-0 md:left-auto animate-collection-banner-mobile-move-5 md:animate-none`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, u.jsx)(`div`, {
                className: `${D.bannerTextColor} collection-banner-text-outline
            collection-banner-text-stroke pointer-events-none h-1 relative left-1 sm:left-2 md:h-0 md:left-auto animate-collection-banner-mobile-move-6 md:animate-none`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, u.jsx)(`div`, {
                className: `${D.bannerTextColor} collection-banner-text-outline
            collection-banner-text-stroke pointer-events-none h-1 relative left-2 sm:left-4 md:h-0 md:left-auto animate-collection-banner-mobile-move-7 md:animate-none`,
                "aria-hidden": `true`,
                children: e,
              }),
              (0, u.jsx)(`div`, {
                className: `collection-banner-text-outline collection-banner-text-stroke
            pointer-events-none relative left-3 sm:left-6 md:left-auto inline-block animate-collection-banner-mobile-move-8 md:animate-none`,
                children: (0, u.jsx)(`span`, { ref: p, children: e }),
              }),
            ],
          },
          e,
        ),
      ],
    })
  );
}
export { d as t };
