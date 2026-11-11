import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t, a as n } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as r } from "./jsx-runtime-DiK4U9sA.js";
import { n as i } from "./Icon-CCB7glW2.js";
import { d as a } from "./production-Nazhcks5.js";
import { i as o, n as s, o as c } from "./LayoutProvider-2809Hy-E.js";
import { T as l, c as u, m as d, p as f, u as p } from "./utils-Cq_W-JDE.js";
import { n as m, t as h } from "./ColorSelector-IUmcWWMc.js";
import { t as g } from "./Button-C8XvwiMm.js";
import { t as _ } from "./ProductTag-Df4tZJpq.js";
var v = e(t(), 1),
  y = r();
function b({
  product: e,
  className: t,
  priceClassName: n,
  compareAtPriceClassName: r,
}) {
  let i = c(e.priceRange.minVariantPrice),
    a = c(e.priceRange.maxVariantPrice),
    o = c(e.compareAtPriceRange.minVariantPrice),
    s = c(e.compareAtPriceRange.maxVariantPrice),
    l = i.currencyCode,
    u =
      i.amount === a.amount
        ? i.withoutTrailingZeros
        : `${i.withoutTrailingZeros}-${a.withoutTrailingZeros}`,
    f = null;
  return (
    parseInt(o.amount) > 0 &&
      (f =
        o.amount === s.amount
          ? o.withoutTrailingZeros
          : `${o.withoutTrailingZeros}-${s.withoutTrailingZeros}`),
    (0, y.jsx)(`div`, {
      className: `flex flex-col sm:flex-row justify-center md:justify-start items-center text-body-sm sm:text-body-base ${t}`,
      children: d(e)
        ? (0, y.jsx)(`span`, { className: n, children: `Sold out` })
        : p(e)
          ? (0, y.jsx)(`span`, { className: n, children: `Join the waitlist` })
          : (0, y.jsxs)(y.Fragment, {
              children: [
                f && (0, y.jsx)(`div`, { className: r, children: f }),
                (0, y.jsxs)(`div`, { className: n, children: [l, `\xA0`, u] }),
              ],
            }),
    })
  );
}
var x = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/blob-icon-CRnccjp4.svg`,
  S = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/flower-icon-DVJyZ7bL.svg`,
  C = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/burst-icon-BKRzETBj.svg`,
  w = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-icon-BIwlL5eA.svg`;
function T({
  iconURL: e,
  collectionHandle: t,
  className: n,
  alt: r = ``,
  ...i
}) {
  let a = S;
  if (e) a = e;
  else if (t)
    switch (t) {
      case `entrepreneur-essentials`:
        a = S;
        break;
      case `fast-finds`:
        a = x;
        break;
      case `dev-mode`:
        a = w;
        break;
      default:
        a = C;
    }
  return (0, y.jsx)(`img`, { src: a, className: n, alt: r, ...i });
}
var E = 1 / 60,
  D = [
    `shop-all`,
    `best-sellers`,
    `featured-tech`,
    `featured-apparel`,
    `featured-everything-else`,
  ],
  O = Array.from({ length: 10 }, (e, t) => t / 9),
  k = `(min-width: ${l.SIZE_MD}px)`;
function A(e) {
  let t = (0, v.useRef)(null),
    n = (0, v.useRef)(null),
    r = (0, v.useRef)(!1),
    i = (0, v.useRef)(null),
    [a, o] = (0, v.useState)(!1),
    [s, c] = (0, v.useState)(!1),
    l = (0, v.useRef)(() => {}),
    u = (0, v.useRef)(0),
    d = (0, v.useRef)(!1),
    f = (0, v.useRef)(null),
    p = (0, v.useCallback)((e) => {
      if ((f.current?.(), (f.current = null), (t.current = e), !e || d.current))
        return;
      let n = () => {
        d.current ||
          (c(!0), (d.current = !0), r.current && e.play().catch(() => {}));
      };
      if (e.readyState >= 3) {
        n();
        return;
      }
      (e.addEventListener(`canplay`, n),
        e.addEventListener(`loadeddata`, n),
        (f.current = () => {
          (e.removeEventListener(`canplay`, n),
            e.removeEventListener(`loadeddata`, n));
        }),
        e.load());
    }, []),
    m = (0, v.useCallback)(() => {
      i.current !== null &&
        (cancelAnimationFrame(i.current), (i.current = null));
    }, []),
    h = (0, v.useCallback)(
      (e) => {
        let t = e.duration / 2;
        (e.pause(), (e.currentTime = Math.max(0, t - E)), m());
      },
      [m],
    ),
    g = (e) => e.currentTime >= e.duration / 2 - E,
    _ = (0, v.useCallback)(() => {
      let e = t.current;
      if (!e?.duration || !r.current || e.paused) {
        m();
        return;
      }
      if (g(e)) {
        h(e);
        return;
      }
      i.current = requestAnimationFrame(_);
    }, [m, h]),
    y = (0, v.useCallback)(() => {
      r.current && _();
    }, [_]),
    b = (0, v.useCallback)(() => {
      let e = t.current;
      (e && (e.currentTime = 0), m());
    }, [m]),
    x = (0, v.useCallback)(
      (e) => {
        if (e === r.current || ((r.current = e), !d.current)) return;
        let n = t.current;
        n &&
          (n.paused || (n.currentTime = n.duration - n.currentTime),
          n.play().catch(() => {}),
          e || m());
      },
      [m],
    );
  ((l.current = x),
    (0, v.useEffect)(() => {
      if (!e) return;
      let t = n.current;
      if (!t) return;
      let r = window.matchMedia(k),
        i = new IntersectionObserver(
          ([e]) => {
            if ((e.isIntersecting && o(!0), r.matches)) return;
            let t = e.intersectionRatio;
            (l.current(t > u.current), (u.current = t));
          },
          { rootMargin: `0px 0px 100px 0px`, threshold: O },
        );
      return (i.observe(t), () => i.disconnect());
    }, [e]));
  let S = (0, v.useCallback)(() => {
      x(!0);
    }, [x]),
    C = (0, v.useCallback)(() => {
      x(!1);
    }, [x]);
  return (
    (0, v.useEffect)(() => m, [m]),
    {
      containerRef: n,
      videoControls: {
        ref: p,
        isInViewport: a,
        isReady: s,
        handlers: { onEnded: b, onPlay: y },
      },
      handleMouseEnter: S,
      handleMouseLeave: C,
    }
  );
}
function j(e, t) {
  let [n, r] = (0, v.useState)(null),
    i = (0, v.useMemo)(() => {
      let n = e.options?.find((e) => e.name.toLowerCase() === `color`)?.values;
      return !n || n.length <= 1
        ? null
        : t.reduce(
            (e, t) => {
              let n = t.selectedOptions.find(
                (e) => e.name.toLowerCase() === `color`,
              )?.value;
              return (n && t.image && (e[n] = t.image), e);
            },
            Object.fromEntries(n.map((e) => [e, null])),
          );
    }, [t, e.options]);
  return (
    (0, v.useEffect)(() => {
      r(i ? Object.keys(i)[0] : null);
    }, [i]),
    { selectedColor: n, setSelectedColor: r, colorVariantImageObject: i }
  );
}
function M(e, t) {
  return (0, v.useMemo)(() => {
    let n =
      e?.selectedOptions
        ?.filter((e) => e.name.toLowerCase() !== `color`)
        .map((e) => `${e.name}=${e.value}`) ?? [];
    return (t && n.push(`Color=${t}`), n.length > 0 ? `?${n.join(`&`)}` : ``);
  }, [e, t]);
}
function N({
  product: e,
  selectedVariant: t,
  hoverVideoUrl: n,
  showLastImageOnHover: r,
  hoverImage: a,
  imageSizes: s,
  selectedColor: c,
  colorVariantImageObject: l,
  video: u,
}) {
  let f = d(e);
  if (!t.image) return null;
  let p = c && l?.[c] ? l[c] : t.image;
  if (n && !f)
    return (0, y.jsxs)(y.Fragment, {
      children: [
        (0, y.jsx)(o, {
          className: i(
            `absolute inset-0 w-full h-full object-cover transition-opacity duration-300`,
            u.isReady ? `opacity-0` : `opacity-100`,
          ),
          data: p,
          sizes: s,
          loading: `eager`,
        }),
        u.isInViewport &&
          (0, y.jsx)(`video`, {
            ref: u.ref,
            src: n,
            muted: !0,
            playsInline: !0,
            preload: `none`,
            "aria-hidden": `true`,
            tabIndex: -1,
            onEnded: u.handlers.onEnded,
            onPlay: u.handlers.onPlay,
            className: i(
              `absolute inset-0 w-full h-full object-cover transition-opacity duration-300`,
              u.isReady ? `opacity-100` : `opacity-0`,
            ),
          }),
      ],
    });
  let m = r && a && !f;
  return (0, y.jsxs)(y.Fragment, {
    children: [
      (0, y.jsx)(o, {
        className: i(
          `absolute inset-0 w-full h-full object-cover`,
          f
            ? `transition-all duration-300 grayscale opacity-75 md:hover:grayscale-0 md:hover:opacity-100 md:hover:scale-[1.02]`
            : m &&
                `transition-all duration-300 ease-in-out md:group-hover/product-image:opacity-0 md:group-hover/product-image:scale-95 md:group-hover/product-image:delay-50`,
        ),
        data: p,
        sizes: s,
        loading: `eager`,
      }),
      m &&
        (0, y.jsx)(o, {
          className: `absolute inset-0 w-full h-full object-cover transition-all duration-300 ease-in-out opacity-0 scale-105 md:group-hover/product-image:opacity-100 md:group-hover/product-image:scale-100`,
          data: a,
          sizes: s,
          loading: `eager`,
        }),
    ],
  });
}
function P({ state: e, preOrder: t, className: n }) {
  let r = e === `submitting` || e === `loading`;
  return (0, y.jsx)(g, {
    type: `submit`,
    appearance: `secondary`,
    className: i(
      `block w-full text-sm! sm:text-base! whitespace-nowrap px-2! py-2!`,
      n,
    ),
    children: r ? `Adding to Cart...` : t ? `Pre-order` : `Add to Cart`,
  });
}
function F({
  product: e,
  selectedVariant: t,
  variants: n,
  quickViewDarkMode: r,
  smallButton: a = !1,
  className: o = ``,
}) {
  let { setCurrentModal: c, openModal: l } = s(),
    u = a ? `md:max-w-[66.7%] md:m-auto` : ``;
  return n.length === 1
    ? (0, y.jsx)(m, {
        lines: [{ merchandiseId: t.id, selectedVariant: t }],
        children: (0, y.jsx)(P, { preOrder: f(e), className: i(u, o) }),
      })
    : (0, y.jsx)(`div`, {
        className: `flex grow lg:justify-center`,
        children: (0, y.jsx)(g, {
          appearance: `secondary`,
          className: i(
            `text-sm! sm:text-base! grow whitespace-nowrap py-2!`,
            u,
            o,
          ),
          onClick: () => {
            (c({
              modalType: `QuickViewModal`,
              modalProps: { productHandle: e.handle, darkMode: r },
            }),
              l());
          },
          children: `Quick view`,
        }),
      });
}
function I({
  product: e,
  quickView: t = !1,
  centerAlignment: r = !1,
  smallButton: o = !1,
  hoverEffect: s = !1,
  imageSizes: c = ``,
  className: l = ``,
  bestSellers: f = !1,
  showLastImageOnHover: p = !0,
  quickViewDarkMode: m = !1,
}) {
  let g = (0, v.useMemo)(() => a(e.variants), [e]),
    x = g[0],
    S = e.hoverVideo?.reference?.sources?.[0]?.url,
    C = a(e.images ?? [])[0],
    {
      selectedColor: w,
      setSelectedColor: E,
      colorVariantImageObject: O,
    } = j(e, g),
    k = M(x, w),
    {
      containerRef: P,
      videoControls: I,
      handleMouseEnter: L,
      handleMouseLeave: R,
    } = A(S),
    z = (0, v.useMemo)(() => {
      if (e.collections)
        return a(e.collections).find((e) => !D.includes(e.handle));
    }, [e.collections]),
    B = (0, v.useMemo)(() => {
      if (e.collections)
        return a(e.collections).some((e) => e.handle === `dev-mode`);
    }, [e.collections]);
  if (!x) return null;
  let V = `/products/${e.handle}${u(e) ? `` : k}`,
    H = t && e.availableForSale && !e.isGiftCard;
  return (0, y.jsxs)(`article`, {
    className: i(
      `flex flex-col w-full h-full group/product-card`,
      B && `bg-cream`,
      l,
    ),
    children: [
      (0, y.jsxs)(`div`, {
        className: `relative`,
        children: [
          s &&
            (0, y.jsx)(T, {
              iconURL:
                e.productCardBackgroundIcon?.reference?.image?.originalSrc,
              collectionHandle: z?.handle,
              className: i(
                `w-[90%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-0 -rotate-45 md:group-hover/product-card:scale-100 md:group-hover/product-card:rotate-0 transition-transform ease-out duration-500!`,
                f && `product-card-content background-collection-icon`,
              ),
            }),
          (0, y.jsx)(_, {
            product: e,
            className: i(
              `absolute z-20 pointer-events-none top-4 py-1 lg:py-2`,
              r ? `left-1/2 -translate-x-1/2` : `left-4`,
              f && `product-card-content`,
            ),
          }),
          (0, y.jsx)(n, {
            to: V,
            prefetch: `intent`,
            "aria-label": e.title,
            children: (0, y.jsx)(`div`, {
              ref: P,
              className: i(
                `relative w-full pb-[100%] overflow-hidden group/product-image`,
                d(e) && `retired-product-shine`,
              ),
              onMouseEnter: S ? L : void 0,
              onMouseLeave: S ? R : void 0,
              children: (0, y.jsx)(N, {
                product: e,
                selectedVariant: x,
                hoverVideoUrl: S,
                showLastImageOnHover: p,
                hoverImage: C,
                imageSizes: c,
                selectedColor: w,
                colorVariantImageObject: O,
                video: I,
              }),
            }),
          }),
          H &&
            (0, y.jsx)(`div`, {
              className: i(
                `w-full absolute bottom-4 px-4 md:px-6 hidden md:group-hover/product-card:block`,
                f && `product-card-content swiper-no-swiping`,
              ),
              children: (0, y.jsx)(F, {
                product: e,
                selectedVariant: x,
                variants: g,
                quickViewDarkMode: m,
                smallButton: o,
              }),
            }),
        ],
      }),
      (0, y.jsxs)(`div`, {
        className: i(
          `flex flex-col md:flex-row flex-1 items-center m-4 md:m-6`,
          r ? `justify-center` : `justify-between`,
          f && `product-card-content`,
        ),
        children: [
          (0, y.jsxs)(`div`, {
            className: `md:pr-1`,
            children: [
              (0, y.jsx)(n, {
                to: V,
                className: i(
                  `block tracking-[-0.01em] md:tracking-normal text-center md:text-h6 mb-1`,
                  !r && `md:text-left`,
                ),
                prefetch: `intent`,
                children: e.title,
              }),
              (0, y.jsx)(b, {
                product: e,
                priceClassName: `tracking-[-0.01em] md:tracking-normal`,
                compareAtPriceClassName: `line-through sm:mr-2.5 text-middle-gray`,
                className: i(r && `justify-center!`),
              }),
            ],
          }),
          t
            ? H &&
              (0, y.jsx)(`div`, {
                className: i(
                  `w-full px-4 my-4 md:hidden`,
                  f && `swiper-no-swiping`,
                ),
                children: (0, y.jsx)(F, {
                  product: e,
                  selectedVariant: x,
                  variants: g,
                  quickViewDarkMode: m,
                  className: `px-2!`,
                }),
              })
            : O &&
              (0, y.jsx)(h, {
                product: e,
                name: `color`,
                values: Object.keys(O),
                selectedValue: w,
                smallSwatch: !0,
                className: `mt-4 md:mt-0`,
                onClick: (e) => E(e.currentTarget.value),
              }),
        ],
      }),
    ],
  });
}
export { T as n, I as t };
