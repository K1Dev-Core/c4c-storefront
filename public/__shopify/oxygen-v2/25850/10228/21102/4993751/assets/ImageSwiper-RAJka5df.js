import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { n as r } from "./Icon-CCB7glW2.js";
import { t as i } from "./CarouselButton-B4PYUwjG.js";
var a = e(t(), 1),
  o = n();
function s({ label: e = `Images`, images: t = [] }) {
  let n = (0, a.useRef)(null),
    [s, c] = (0, a.useState)(0),
    l = t.filter(Boolean);
  if (l.length === 0) return null;
  (0, a.useEffect)(() => {
    let e = n.current;
    if (!e) return;
    let t = e.querySelectorAll(`[data-slide-index]`);
    if (t.length === 0) return;
    let r = new IntersectionObserver(
      (e) => {
        let t = 0,
          n = 0;
        for (let r of e) {
          if (!r.isIntersecting) continue;
          let e = Number(r.target.getAttribute(`data-slide-index`) || 0);
          r.intersectionRatio > n && ((n = r.intersectionRatio), (t = e));
        }
        n > 0 && c(t);
      },
      { root: e, threshold: [0.6] },
    );
    return (t.forEach((e) => r.observe(e)), () => r.disconnect());
  }, [l.length]);
  let u = (e) => {
      let t = n.current?.querySelector?.(`[data-slide-index="${e}"]`);
      t?.scrollIntoView &&
        t.scrollIntoView({
          behavior: `smooth`,
          block: `nearest`,
          inline: `start`,
        });
    },
    d = l.length > 1 && s > 0,
    f = l.length > 1 && s < l.length - 1;
  return (0, o.jsxs)(`div`, {
    className: `group relative h-full w-full overflow-hidden bg-neutral-200`,
    children: [
      (0, o.jsx)(`div`, {
        ref: n,
        className: `absolute inset-0 flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none]`,
        style: { WebkitOverflowScrolling: `touch` },
        "aria-label": e,
        children: l.map((e, t) =>
          (0, o.jsx)(
            `div`,
            {
              "data-slide-index": t,
              className: `relative h-full w-full flex-none snap-start overflow-hidden`,
              children: (0, o.jsx)(`img`, {
                src: e.src,
                alt: e.alt ?? ``,
                className: r(
                  `absolute inset-0 h-full w-full object-cover`,
                  `will-change-transform transition-transform duration-500 ease-in-out`,
                  `group-hover:scale-105`,
                  `motion-reduce:transform-none motion-reduce:transition-none`,
                  e.className,
                ),
                loading: `lazy`,
                decoding: `async`,
                draggable: `false`,
              }),
            },
            t,
          ),
        ),
      }),
      l.length > 1
        ? (0, o.jsxs)(`div`, {
            className: `absolute bottom-4 left-4 z-10 flex items-center gap-2`,
            children: [
              (0, o.jsx)(i, {
                mini: !0,
                disabled: !d,
                onClick: () => u(Math.max(0, s - 1)),
              }),
              (0, o.jsx)(i, {
                mini: !0,
                directionLeft: !1,
                disabled: !f,
                onClick: () => u(Math.min(l.length - 1, s + 1)),
              }),
            ],
          })
        : null,
    ],
  });
}
export { s as t };
