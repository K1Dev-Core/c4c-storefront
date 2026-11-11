import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { H as t, K as n, j as r } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as i } from "./jsx-runtime-DiK4U9sA.js";
import { T as a, a as o, o as s } from "./utils-Cq_W-JDE.js";
import { t as c } from "./ProductCard-B9RljQzd.js";
var l = e(n(), 1),
  u = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/bag-large-DkUz8Q5F.svg`,
  d = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/bag-small-RqeMRMed.svg`,
  f = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/charm-Chqm-wLC.webp`,
  p = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/container-q62-Ar8I.svg`,
  m = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/eyeballs-DrohrnVA.svg`,
  h = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/haul-it-all-BGDl0wvE.svg`,
  g = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/handle-with-care-DFRyptwW.svg`,
  _ = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/i-D31eSMwp.svg`,
  v = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/k-DDVmnolw.svg`,
  y = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-1-DxOQVFZK.webp`,
  b = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-2-DpORtby7.webp`,
  x = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/nik-bentel-studio-C7zvnkVi.svg`,
  S = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/n-Bv_kMt-Q.svg`,
  C = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/smiley-CL1NkkIg.svg`,
  w = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/smiley-large-BvM8vbES.svg`,
  T = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/handbag-BzBXzXVM.webp`,
  E = i(),
  D = [`bg-[#FF3A3F]`, `bg-[#72B4F7]`, `bg-[#3FAE4E]`],
  ee = [
    { src: S, className: `w-[84%]` },
    { src: _, className: `h-[82%]` },
    { src: v, className: `w-[86%]` },
  ],
  O = 1100,
  k = 2e3,
  A = 1670,
  j = 1260,
  M = 1760,
  N = 1800,
  P = 1e3,
  F = {
    0: { src: T, variant: `contained`, className: `h-[146%]`, durationMs: M },
    2: {
      src: w,
      variant: `fadeOnly`,
      className: `h-[60%] w-auto max-w-none`,
      durationMs: j,
    },
    4: { src: y, variant: `cover` },
    5: { src: h, variant: `stackedRows`, durationMs: k },
    7: { src: b, variant: `cover` },
    9: { src: f, variant: `contained`, className: `h-[125%]`, durationMs: M },
    10: {
      src: d,
      variant: `contained`,
      className: `h-[42%] w-auto max-w-none`,
    },
    12: { src: g, variant: `stackedRows`, durationMs: k },
    14: {
      src: u,
      variant: `contained`,
      className: `h-[56%] w-auto max-w-none`,
    },
    16: {
      src: C,
      variant: `dotFade`,
      className: `h-[30%] w-auto max-w-none`,
      durationMs: A,
      positionClassName: `top-[27%] left-[48%]`,
    },
    17: { src: p, variant: `containerText`, textSrc: x, durationMs: N },
  },
  I = { 1: 7, 2: 0, 6: 9, 7: 10, 8: 2, 12: 12, 13: 16, 14: 17 },
  L = [
    [1, 2],
    [6, 7, 8],
    [12, 13, 14],
  ],
  R = 0,
  z = 9,
  B = P / 3,
  V = 800,
  H = 1e3;
function U(e, t) {
  return F[t ? e : (I[e] ?? e)];
}
function W(e) {
  switch (e) {
    case `cover`:
      return `nik-hover-lifestyle-fade`;
    case `contained`:
      return `nik-hover-media-pop`;
    case `containerText`:
    case `dotFade`:
    case `fadeOnly`:
    case `stackedRows`:
      return `nik-hover-fade-only`;
    default:
      return `nik-hover-media-pop`;
  }
}
function G({ className: e }) {
  let [t, n] = (0, l.useState)([]),
    [r, i] = (0, l.useState)(!0),
    o = (0, l.useRef)(new Set()),
    s = (0, l.useRef)(0),
    c = (0, l.useRef)(!1),
    u = (0, l.useRef)([]),
    d = (0, l.useRef)([]);
  (0, l.useEffect)(
    () => () => {
      (d.current.forEach((e) => window.clearTimeout(e)),
        u.current.forEach((e) => window.clearTimeout(e)));
    },
    [],
  );
  let f = (0, l.useCallback)(() => {
    (u.current.forEach((e) => window.clearTimeout(e)), (u.current = []));
  }, []);
  (0, l.useEffect)(() => {
    let e = window.matchMedia(`(min-width: ${a.SIZE_MD}px)`),
      t = () => i(e.matches);
    return (
      t(),
      e.addEventListener(`change`, t),
      () => {
        e.removeEventListener(`change`, t);
      }
    );
  }, []);
  let p = (0, l.useCallback)(
    (e) => {
      let t = U(e, r);
      if (!t || o.current.has(e)) return;
      let i = s.current + 1;
      ((s.current = i),
        o.current.add(e),
        n((t) => [...t, { id: i, cellIndex: e }]));
      let a = window.setTimeout(() => {
        (n((e) => e.filter((e) => e.id !== i)),
          o.current.delete(e),
          (d.current = d.current.filter((e) => e !== a)));
      }, t.durationMs ?? O);
      d.current.push(a);
    },
    [r],
  );
  return (
    (0, l.useEffect)(() => {
      if (r) {
        f();
        return;
      }
      let e = !1,
        t = () => {
          if (e) return;
          let n = [...L].sort(() => Math.random() - 0.5),
            r = 0;
          n.forEach((e, t) => {
            let n = e[Math.floor(Math.random() * e.length)],
              i = t * V,
              a = U(n, !1);
            r = Math.max(r, i + (a?.durationMs ?? O));
            let o = window.setTimeout(() => {
              p(n);
            }, i);
            u.current.push(o);
          });
          let i = window.setTimeout(() => {
            t();
          }, r + H);
          u.current.push(i);
        },
        n = () => {
          e || t();
        };
      return (
        document.readyState === `complete`
          ? n()
          : window.addEventListener(`load`, n),
        () => {
          ((e = !0), window.removeEventListener(`load`, n), f());
        }
      );
    }, [f, r, p]),
    (0, l.useEffect)(() => {
      if (!r || c.current) return;
      let e = [],
        t = window.setTimeout(() => {
          ((c.current = !0), p(R));
          let t = window.setTimeout(() => {
            p(z);
          }, B);
          (e.push(t), d.current.push(t));
        }, B);
      return (
        e.push(t),
        d.current.push(t),
        () => {
          (e.forEach((e) => window.clearTimeout(e)),
            (d.current = d.current.filter((t) => !e.includes(t))));
        }
      );
    }, [r, p]),
    (0, E.jsx)(`div`, {
      "aria-hidden": `true`,
      className: `nik-bentel-grid-visual grid aspect-374/321 w-[90%] xl:w-full mx-auto grid-cols-[1fr_0.43fr_1fr] grid-rows-3 gap-[2px] bg-black p-[2px] md:aspect-1260/570 md:grid-cols-[1fr_0.43fr_1fr_1fr_0.43fr_1fr] ${e ?? ``}`,
      children: Array.from({ length: 18 }).map((e, n) => {
        let i = n % 6,
          a = D[i % 3],
          o = ee[i % 3],
          s = i > 2,
          c = U(n, r),
          l = t.filter((e) => e.cellIndex === n),
          u = l.length > 0 && c?.variant !== `dotFade`,
          d = W(c?.variant),
          f =
            c?.variant === `cover`
              ? `h-full w-full object-cover`
              : `h-full w-auto max-w-none`,
          m = c?.positionClassName ?? `top-1/2 left-1/2`,
          h = c?.variant === `cover` ? `` : (c?.className ?? `h-[120%]`),
          g = c?.durationMs ?? O;
        return (0, E.jsxs)(
          `div`,
          {
            className: `relative ${a} ${s ? `hidden md:block` : ``} ${c?.variant === `cover` ? `overflow-hidden` : ``}`,
            onMouseEnter: c ? () => p(n) : void 0,
            children: [
              (0, E.jsx)(`img`, {
                src: o.src,
                alt: ``,
                className: `pointer-events-none absolute top-1/2 left-1/2 max-h-[88%] max-w-[90%] -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] ease-out ${u ? `scale-95 opacity-0 duration-400` : `scale-100 opacity-100 delay-100 duration-280`} ${o.className}`,
              }),
              c &&
                l.map((e) => {
                  switch (c.variant) {
                    case `cover`:
                      return (0, E.jsx)(
                        `div`,
                        {
                          className: `pointer-events-none absolute inset-0 z-10 overflow-hidden`,
                          children: (0, E.jsx)(`img`, {
                            src: c.src,
                            alt: ``,
                            className: f,
                            style: {
                              animation: `${d} ${g}ms ease-out forwards`,
                            },
                          }),
                        },
                        e.id,
                      );
                    case `containerText`:
                      return (0, E.jsxs)(
                        `div`,
                        {
                          className: `pointer-events-none absolute inset-0 z-10 flex items-center justify-center`,
                          style: { animation: `${d} ${g}ms ease-out forwards` },
                          children: [
                            (0, E.jsx)(`img`, {
                              src: c.src,
                              alt: ``,
                              className: `h-[78%] w-auto max-w-none`,
                            }),
                            (0, E.jsx)(`div`, {
                              className: `absolute bottom-[20%] left-1/2 flex w-[55%] -translate-x-1/2 flex-col gap-[5px] md:gap-[8px]`,
                              children: [0, 1, 2].map((e) =>
                                (0, E.jsx)(
                                  `img`,
                                  {
                                    src: c.textSrc,
                                    alt: ``,
                                    className: `h-auto w-full`,
                                    style: {
                                      animation: `nik-container-text-row-${e} ${g}ms step-end forwards`,
                                    },
                                  },
                                  e,
                                ),
                              ),
                            }),
                          ],
                        },
                        e.id,
                      );
                    case `stackedRows`:
                      return (0, E.jsx)(
                        `div`,
                        {
                          className: `pointer-events-none absolute inset-0 z-10 flex flex-col justify-start gap-[5%] px-[5%] pt-[7%]`,
                          children: [0, 1, 2].map((e) =>
                            (0, E.jsx)(
                              `img`,
                              {
                                src: c.src,
                                alt: ``,
                                className: `h-auto w-full origin-left`,
                                style: {
                                  animation: `nik-stacked-reveal-row-${e} ${g}ms step-end forwards`,
                                },
                              },
                              e,
                            ),
                          ),
                        },
                        e.id,
                      );
                    default:
                      return (0, E.jsx)(
                        `div`,
                        {
                          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 ${m} ${h}`,
                          children: (0, E.jsx)(`img`, {
                            src: c.src,
                            alt: ``,
                            className: f,
                            style: {
                              animation: `${d} ${g}ms ease-out forwards`,
                            },
                          }),
                        },
                        e.id,
                      );
                  }
                }),
            ],
          },
          n,
        );
      }),
    })
  );
}
function K() {
  return (0, E.jsx)(`section`, {
    className: `nik-bentel-superhero relative flex w-screen h-auto overflow-hidden bg-[#76B7FF] items-center justify-center border-b border-black`,
    style: {
      "--nik-bentel-cursor": `url("${m}") 39 21, auto`,
      "--nik-bentel-visual-load-fade-ms": `${P}ms`,
    },
    children: (0, E.jsx)(`div`, {
      className: `wrapper flex w-full flex-col justify-between py-6 md:py-10 lg:py-16`,
      children: (0, E.jsx)(G, {}),
    }),
  });
}
var q = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/bag-BxtavjBf.webp`,
  J = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/charm-DGYOSECT.webp`,
  Y = `Shopify × Nik Bentel Studio`,
  X = `Shopify × Nik Bentel Studio reimagine everyday shipping staples as the limited-edition Shipping Strap Handbag and Container Bag Charm.`,
  Z = `https://www.shopify.supply/nik-bentel-studio`,
  Q = `/__shopify/s/files/1/0458/4836/3030/files/shopify-supply-x-nik-bentel-social-image.jpg?v=1780500002`,
  te = () => [
    { title: Y },
    { name: `description`, content: X },
    ...o(Y, X, Q, Z),
    ...s(Y, X, Q),
  ],
  ne = t(function () {
    let { handbag: e, charm: t } = r();
    return (0, E.jsxs)(`div`, {
      className: `animate-fade-in bg-white text-black`,
      children: [
        (0, E.jsx)(K, {}),
        (0, E.jsxs)(`div`, {
          className: `xl:wrapper xl:border-x border-black`,
          children: [
            (0, E.jsx)($, {
              product: e,
              image: q,
              imageAlt: `A hand holds the Nik Bentel x Shopify Shipping Strap Handbag over pavement at night.`,
            }),
            (0, E.jsx)($, {
              product: t,
              image: J,
              imageAlt: `Close up of the Nik Bentel x Shopify Container Bag Charm on the Shipping Strap Handbag.`,
              hasTopBorder: !0,
            }),
          ],
        }),
      ],
    });
  });
function $({ product: e, image: t, imageAlt: n, hasTopBorder: r = !1 }) {
  return e
    ? (0, E.jsxs)(`div`, {
        className: `grid grid-cols-1 md:grid-cols-12 border-black md:divide-x md:divide-black ${r ? `border-t` : ``}`,
        children: [
          (0, E.jsx)(`div`, {
            className: `md:col-span-4`,
            children: (0, E.jsx)(c, {
              product: e,
              imageSizes: `(max-width: 900px) 100vw, 33vw`,
            }),
          }),
          (0, E.jsx)(`div`, {
            className: `relative aspect-square md:aspect-auto md:col-span-8 border-black border-t md:border-t-0`,
            children: (0, E.jsx)(`img`, {
              src: t,
              alt: n,
              className: `absolute inset-0 h-full w-full object-cover`,
              loading: `lazy`,
              decoding: `async`,
            }),
          }),
        ],
      })
    : null;
}
export { ne as default, te as meta };
