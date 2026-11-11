import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import {
  H as t,
  K as n,
  a as r,
  j as i,
  z as a,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as o } from "./jsx-runtime-DiK4U9sA.js";
import { n as s, t as c } from "./Icon-CCB7glW2.js";
import { i as l, n as u } from "./LayoutProvider-2809Hy-E.js";
import { t as d } from "./useWindowSize-BZOzxiQx.js";
import { t as f } from "./ExternalLink-wWXKRR-_.js";
import {
  E as p,
  O as m,
  T as h,
  a as g,
  d as _,
  o as v,
} from "./utils-Cq_W-JDE.js";
import { t as y } from "./gsap-Bi_c5vh2.js";
import { t as b } from "./src-BuyXfkzM.js";
import { t as x } from "./MoneyPrice-C9TO9on7.js";
import { t as S } from "./SocialLink-ClDCGTZP.js";
import { t as C } from "./Ticker-BM1EiqMg.js";
import { t as w } from "./Button-C8XvwiMm.js";
import {
  At as T,
  Bt as ee,
  F as te,
  Ft as ne,
  Ht as re,
  Lt as ie,
  Rt as E,
  St as ae,
  T as oe,
  Wt as D,
  Y as se,
  Yt as ce,
  _ as le,
  a as ue,
  an as O,
  at as k,
  ct as A,
  d as de,
  g as fe,
  in as j,
  lt as pe,
  st as M,
  t as me,
  tt as N,
  wt as he,
  y as ge,
  zt as _e,
} from "./three.module-CG1LuT6S.js";
import { t as P } from "./ScrollTrigger-BTGKJApg.js";
import { n as F, t as I } from "./ShopAll-BoI1Iwb2.js";
import { t as ve } from "./dist-EiSFboGF.js";
import { n as ye, t as be } from "./DRACOLoader-C2a1F_UN.js";
import { t as xe } from "./skeleton-CB2boD5Y.js";
var L = e(n(), 1),
  R = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-1-Brb9WgGC.webp`,
  z = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-1-BtrvkoCY.webp`,
  Se = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-2-Ds4Cdgf6.webp`,
  Ce = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-2-DDqmzNQz.webp`,
  B = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-3-DK3vTOIN.webp`,
  we = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-3-CQ8ZUj50.webp`,
  Te = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-4-CHbuIeIb.webp`,
  Ee = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-4-kgu2P0u7.webp`,
  De = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-5-ONqPErJq.webp`,
  V = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-5-B4G7_hW6.webp`,
  Oe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-6-nnzso_Xw.webp`,
  ke = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-6-DHYZiz1t.webp`,
  Ae = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-7-CwqPBlDT.webp`,
  je = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-7-DZ0cRkdc.webp`,
  H = o(),
  U = [
    { rotation: 0, xPercent: 0, yPercent: 0 },
    { rotation: -6, xPercent: -8, yPercent: -6 },
    { rotation: 6, xPercent: 14, yPercent: 0 },
    { rotation: 0, xPercent: 0, yPercent: 0 },
    { rotation: -8, xPercent: 15, yPercent: 0 },
    { rotation: 0, xPercent: 0, yPercent: 0 },
    { rotation: 10, xPercent: -10, yPercent: 0 },
  ];
function Me({
  lenisRef: e,
  containerRef: t,
  contentRef: n,
  paddingRef: r,
  shopAllButtonRef: i,
  mobile: a,
}) {
  (y.registerPlugin(b), y.registerPlugin(P));
  let o = (0, L.useRef)(null),
    [s, c] = (0, L.useState)(!1),
    { width: l } = d();
  return (
    (0, L.useEffect)(() => {
      let a,
        o = () => {
          e.current && t.current && n.current && r.current && i.current
            ? c(!0)
            : (a = requestAnimationFrame(o));
        };
      return (o(), () => cancelAnimationFrame(a));
    }, []),
    b(
      () => {
        let c = t.current,
          u = n.current,
          d = r.current,
          f = o.current,
          p = i.current;
        if (!s || !f || !p) return;
        (e.current?.on(`scroll`, () => P.update()),
          f.querySelectorAll(`.performance-pack__hero-title`).forEach((e) => {
            Ne(e);
          }),
          y.set(`.performance-pack__hero-title-letter`, {
            yPercent: 120,
            skewY: 12,
          }));
        let m = f.querySelectorAll(`.performance-pack__hero-image-wrapper`),
          g = f.querySelectorAll(`.performance-pack__hero-image`);
        if (!a && l && l >= h.SIZE_LG) {
          let e = 360 / (m?.length || 0);
          m?.forEach((t, n) => {
            (y.set(t, { rotation: -e * n }), y.set(g[n], { rotation: e * n }));
          });
        }
        if (
          (y
            .timeline({
              onStart: () => {
                e.current?.stop();
              },
            })
            .to(g, {
              opacity: 1,
              duration: 0.2,
              ease: `power3.inOut`,
              delay: 0.4,
            })
            .to(g, {
              rotation: (e) => `+=${U[e].rotation}`,
              xPercent: (e) => `+=${U[e].xPercent}`,
              yPercent: (e) => `+=${U[e].yPercent}`,
              duration: 0.3,
              ease: `power2.inOut`,
              onComplete: () => {
                e.current?.start();
              },
            })
            .to(`.performance-pack__hero-placeholder-text`, {
              opacity: 0,
              duration: 0.4,
              ease: `power3.inOut`,
            })
            .to(d, { opacity: 1, duration: 0.5, ease: `power3.inOut` }, `<`)
            .to(
              `.performance-pack__hero-title-letter`,
              {
                yPercent: 0,
                skewY: 0,
                ease: `power3.out`,
                duration: 0.5,
                stagger: 0.05,
              },
              `<=0.2`,
            )
            .to(
              `.performance-pack__hero-text`,
              { y: 0, ease: `power3.out`, duration: 0.6, stagger: 0.1 },
              `<`,
            )
            .to(
              `.performance-pack__hero-helper-text`,
              { opacity: 1, y: 0, ease: `power3.out`, duration: 0.5 },
              `>-0.3`,
            ),
          a || (l && l < h.SIZE_LG))
        ) {
          let e = [];
          (m.forEach(() => {
            e.push({
              yPercent: Math.random() * 15 * (Math.random() < 0.5 ? 1 : -1),
              rotation: Math.random() * 70 * (Math.random() < 0.5 ? 1 : -1),
            });
          }),
            y
              .timeline({
                scrollTrigger: {
                  trigger: u,
                  scroller: c,
                  start: `left left`,
                  end: () =>
                    `+=${Math.max(window.innerWidth, window.innerHeight) * 1.5}`,
                  horizontal: !0,
                  scrub: !0,
                },
              })
              .to(`.performance-pack__hero-title`, {
                yPercent: -100,
                ease: `power3.out`,
              })
              .to(
                `.performance-pack__hero-text`,
                { opacity: 0, ease: `power4.out` },
                `<`,
              )
              .to(
                `.performance-pack__hero-helper-text`,
                { opacity: 0, ease: `expo.out` },
                `<`,
              )
              .to(
                m,
                {
                  x: Math.max(window.innerWidth, window.innerHeight) * -1.25,
                  yPercent: (t) => e[t].yPercent,
                  rotation: (t) => e[t].rotation,
                  stagger: { each: 0.03, from: `end` },
                  ease: `power1.out`,
                },
                `<`,
              )
              .to(
                p,
                {
                  autoAlpha: 1,
                  ease: `expo.in`,
                  onComplete: () => {
                    p.style.pointerEvents = `auto`;
                  },
                },
                `<`,
              ));
        } else
          y.timeline({
            scrollTrigger: {
              trigger: u,
              scroller: c,
              start: `left left`,
              end: () => `+=${Math.max(window.innerWidth, window.innerHeight)}`,
              horizontal: !0,
              scrub: !0,
            },
          })
            .to(`.performance-pack__hero-title`, {
              yPercent: -100,
              ease: `power3.out`,
            })
            .to(
              `.performance-pack__hero-text`,
              { opacity: 0, ease: `power4.out` },
              `<`,
            )
            .to(
              m,
              { rotation: `+=180`, stagger: 0.04, ease: `power1.out` },
              `<`,
            )
            .to(
              g,
              {
                x: `70vmax`,
                rotation: `-=180`,
                ease: `power1.out`,
                stagger: 0.04,
              },
              `<`,
            )
            .to(
              p,
              {
                autoAlpha: 1,
                ease: `expo.in`,
                onComplete: () => {
                  p.style.pointerEvents = `auto`;
                },
              },
              `<`,
            );
        if (a || (l && l < h.SIZE_MD)) {
          let e = f.querySelectorAll(`path`),
            t = [
              f.querySelector(`#shadow-1`),
              f.querySelector(`#shadow-2`),
              f.querySelector(`#shadow-3`),
            ],
            n = y.timeline({ repeat: -1 });
          t.forEach((t, r) => {
            let i = e[r];
            n.to(
              t,
              {
                attr: { "flood-opacity": 1 },
                duration: 0.8,
                yoyo: !0,
                repeat: 1,
                ease: `power1.inOut`,
              },
              r * 0.3,
            ).to(
              i,
              {
                attr: { stroke: `#6FC992` },
                duration: 0.8,
                yoyo: !0,
                repeat: 1,
                ease: `power1.inOut`,
              },
              `<`,
            );
          });
        }
      },
      { scope: o, dependencies: [s, a, l], revertOnUpdate: !0 },
    ),
    (0, H.jsxs)(`div`, {
      className: `fixed top-0 left-0 w-full h-full overflow-hidden z-20 pointer-events-none`,
      ref: o,
      children: [
        (0, H.jsx)(`div`, {
          className: `absolute w-full h-full flex items-center justify-center`,
          children: (0, H.jsxs)(`div`, {
            className: `relative performance-pack__hero-placeholder-text w-full wrapper`,
            children: [
              (0, H.jsxs)(`div`, {
                className: `md:hidden w-full h-[50vh]`,
                children: [
                  (0, H.jsx)(`div`, {
                    className: `text-sm uppercase text-center absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[200%]`,
                    children: `Apparel Collection`,
                  }),
                  (0, H.jsx)(`div`, {
                    className: `text-sm uppercase w-full max-w-[23ch] text-center absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[200%]`,
                    children: `High-performance merch built for builders`,
                  }),
                ],
              }),
              (0, H.jsxs)(`div`, {
                className: `hidden md:flex gap-[10%] xl:gap-[5%] 2xl:gap-[2%]`,
                children: [
                  (0, H.jsx)(`div`, {
                    className: `text-sm xl:text-base 2xl:text-lg uppercase`,
                    children: `Shopify Supply`,
                  }),
                  (0, H.jsx)(`div`, {
                    className: `text-sm xl:text-base 2xl:text-lg uppercase`,
                    children: `Apparel Collection`,
                  }),
                  (0, H.jsx)(`div`, {
                    className: `text-sm xl:text-base 2xl:text-lg uppercase grow-2 text-right`,
                    children: `High-performance merch built for builders`,
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, H.jsxs)(`div`, {
          className: `absolute w-[55%] sm:w-[50%] md:w-[30%] lg:w-[23%] max-w-[530px] aspect-[4/5] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`,
          children: [
            (0, H.jsx)(`div`, {
              className: `performance-pack__hero-image-wrapper`,
              children: (0, H.jsxs)(`picture`, {
                children: [
                  (0, H.jsx)(`source`, {
                    media: `(min-width:640px)`,
                    srcSet: R,
                    type: `image/webp`,
                  }),
                  (0, H.jsx)(`img`, {
                    src: z,
                    alt: `Hero image`,
                    className: `performance-pack__hero-image performance-pack__hero-image--first-image`,
                  }),
                ],
              }),
            }),
            (0, H.jsx)(`div`, {
              className: `performance-pack__hero-image-wrapper`,
              children: (0, H.jsxs)(`picture`, {
                children: [
                  (0, H.jsx)(`source`, {
                    media: `(min-width:640px)`,
                    srcSet: Se,
                    type: `image/webp`,
                  }),
                  (0, H.jsx)(`img`, {
                    src: Ce,
                    alt: `Hero image`,
                    className: `performance-pack__hero-image`,
                  }),
                ],
              }),
            }),
            (0, H.jsx)(`div`, {
              className: `performance-pack__hero-image-wrapper`,
              children: (0, H.jsxs)(`picture`, {
                children: [
                  (0, H.jsx)(`source`, {
                    media: `(min-width:640px)`,
                    srcSet: B,
                    type: `image/webp`,
                  }),
                  (0, H.jsx)(`img`, {
                    src: we,
                    alt: `Hero image`,
                    className: `performance-pack__hero-image`,
                  }),
                ],
              }),
            }),
            (0, H.jsx)(`div`, {
              className: `performance-pack__hero-image-wrapper`,
              children: (0, H.jsxs)(`picture`, {
                children: [
                  (0, H.jsx)(`source`, {
                    media: `(min-width:640px)`,
                    srcSet: Te,
                    type: `image/webp`,
                  }),
                  (0, H.jsx)(`img`, {
                    src: Ee,
                    alt: `Hero image`,
                    className: `performance-pack__hero-image`,
                  }),
                ],
              }),
            }),
            (0, H.jsx)(`div`, {
              className: `performance-pack__hero-image-wrapper`,
              children: (0, H.jsxs)(`picture`, {
                children: [
                  (0, H.jsx)(`source`, {
                    media: `(min-width:640px)`,
                    srcSet: De,
                    type: `image/webp`,
                  }),
                  (0, H.jsx)(`img`, {
                    src: V,
                    alt: `Hero image`,
                    className: `performance-pack__hero-image`,
                  }),
                ],
              }),
            }),
            (0, H.jsx)(`div`, {
              className: `performance-pack__hero-image-wrapper`,
              children: (0, H.jsxs)(`picture`, {
                children: [
                  (0, H.jsx)(`source`, {
                    media: `(min-width:640px)`,
                    srcSet: Oe,
                    type: `image/webp`,
                  }),
                  (0, H.jsx)(`img`, {
                    src: ke,
                    alt: `Hero image`,
                    className: `performance-pack__hero-image`,
                  }),
                ],
              }),
            }),
            (0, H.jsx)(`div`, {
              className: `performance-pack__hero-image-wrapper`,
              children: (0, H.jsxs)(`picture`, {
                children: [
                  (0, H.jsx)(`source`, {
                    media: `(min-width:640px)`,
                    srcSet: Ae,
                    type: `image/webp`,
                  }),
                  (0, H.jsx)(`img`, {
                    src: je,
                    alt: `Hero image`,
                    className: `performance-pack__hero-image`,
                  }),
                ],
              }),
            }),
          ],
        }),
        (0, H.jsxs)(`div`, {
          className: `relative wrapper h-full`,
          children: [
            (0, H.jsxs)(`div`, {
              className: `performance-pack__hero-text-wrapper relative w-full h-[75%] top-[12.5%]`,
              children: [
                (0, H.jsxs)(`div`, {
                  className: `flex justify-between gap-[15%] -translate-y-full`,
                  children: [
                    (0, H.jsx)(`div`, {
                      className: `text-sm xl:text-base 2xl:text-lg uppercase overflow-hidden`,
                      children: (0, H.jsx)(`div`, {
                        className: `hidden md:block performance-pack__hero-text translate-y-[120%] leading-[1.1]`,
                        children: `Shopify Supply`,
                      }),
                    }),
                    (0, H.jsx)(`div`, {
                      className: `text-sm xl:text-base 2xl:text-lg uppercase overflow-hidden`,
                      children: (0, H.jsx)(`div`, {
                        className: `hidden md:block performance-pack__hero-text translate-y-[120%] leading-[1.1]`,
                        children: `Apparel Collection`,
                      }),
                    }),
                    (0, H.jsx)(`div`, {
                      className: `text-sm xl:text-base 2xl:text-lg uppercase grow-2 text-right overflow-hidden`,
                      children: (0, H.jsx)(`div`, {
                        className: `performance-pack__hero-text translate-y-[120%] leading-[1.1] max-w-[25ch] md:max-w-none justify-self-end`,
                        children: `High-performance merch built for builders`,
                      }),
                    }),
                  ],
                }),
                (0, H.jsx)(`div`, {
                  className: `text-sm xl:text-base 2xl:text-lg uppercase text-left w-[23ch] absolute bottom-0 md:bottom-[10%] left-[5%] sm:left-[8%] md:left-[10%] overflow-hidden`,
                  children: (0, H.jsxs)(`div`, {
                    className: `performance-pack__hero-text translate-y-[120%] leading-[1.1]`,
                    children: [
                      `Explore the latest drop `,
                      (0, H.jsx)(`br`, {}),
                      ` in our 3d shop `,
                      (0, H.jsx)(`br`, {}),
                      ` powered by Shopify`,
                    ],
                  }),
                }),
                (0, H.jsx)(`div`, {
                  className: `hidden md:block text-sm xl:text-base 2xl:text-lg uppercase absolute bottom-0 right-0 md:right-[5%] text-right overflow-hidden`,
                  children: (0, H.jsxs)(`div`, {
                    className: `performance-pack__hero-text translate-y-[120%] flex gap-2`,
                    children: [
                      (0, H.jsx)(`div`, {
                        className: `leading-[1.1]`,
                        children: `Scroll`,
                      }),
                      (0, H.jsx)(`div`, {
                        className: `-translate-y-[3%] leading-[1.1]`,
                        children: `>>>`,
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, H.jsxs)(`div`, {
              className: `performance-pack__hero-helper-text absolute bottom-[5%] right-0 md:hidden flex gap-1 opacity-0 translate-y-[30%]`,
              children: [
                (0, H.jsx)(`div`, {
                  className: `uppercase whitespace-nowrap text-sm sm:text-base`,
                  children: `Swipe left to explore`,
                }),
                (0, H.jsx)(Pe, { className: `w-10` }),
              ],
            }),
          ],
        }),
        (0, H.jsxs)(`div`, {
          className: `performance-pack__hero-title-wrapper absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full font-condor uppercase text-dark-theme-white`,
          children: [
            (0, H.jsx)(`div`, {
              className: `overflow-hidden`,
              children: (0, H.jsx)(`div`, {
                className: `performance-pack__hero-title text-[11vw] md:text-[9vw] xl:text-[170px] text-nowrap text-center leading-[1] overflow-hidden`,
                "data-text": `Performance`,
                children: (0, H.jsx)(`span`, {
                  className: `sr-only`,
                  children: `Performance`,
                }),
              }),
            }),
            (0, H.jsx)(`div`, {
              className: `overflow-hidden`,
              children: (0, H.jsx)(`div`, {
                className: `performance-pack__hero-title text-[14vw] md:text-[12vw] xl:text-[220px] text-nowrap text-center leading-[1] tracking-tight overflow-hidden`,
                "data-text": `Pack`,
                children: (0, H.jsx)(`span`, {
                  className: `sr-only`,
                  children: `Pack`,
                }),
              }),
            }),
          ],
        }),
      ],
    })
  );
}
function Ne(e) {
  let t = e.dataset.text;
  if (t) {
    e.innerHTML = ``;
    for (let n of t) {
      let t = document.createElement(`span`);
      ((t.className = `performance-pack__hero-title-letter relative inline-block`),
        (t.textContent = n),
        e.appendChild(t));
    }
  }
}
function Pe({ className: e }) {
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(`svg`, {
        width: `0`,
        height: `0`,
        style: { position: `absolute` },
        children: (0, H.jsxs)(`defs`, {
          children: [
            (0, H.jsx)(`filter`, {
              id: `glow-1`,
              x: `-100%`,
              y: `-100%`,
              width: `300%`,
              height: `300%`,
              children: (0, H.jsx)(`feDropShadow`, {
                id: `shadow-1`,
                dx: `0`,
                dy: `0`,
                stdDeviation: `4`,
                floodColor: `rgb(193,251,212)`,
                floodOpacity: `0`,
              }),
            }),
            (0, H.jsx)(`filter`, {
              id: `glow-2`,
              x: `-100%`,
              y: `-100%`,
              width: `300%`,
              height: `300%`,
              children: (0, H.jsx)(`feDropShadow`, {
                id: `shadow-2`,
                dx: `0`,
                dy: `0`,
                stdDeviation: `4`,
                floodColor: `rgb(193,251,212)`,
                floodOpacity: `0`,
              }),
            }),
            (0, H.jsx)(`filter`, {
              id: `glow-3`,
              x: `-100%`,
              y: `-100%`,
              width: `300%`,
              height: `300%`,
              children: (0, H.jsx)(`feDropShadow`, {
                id: `shadow-3`,
                dx: `0`,
                dy: `0`,
                stdDeviation: `4`,
                floodColor: `rgb(193,251,212)`,
                floodOpacity: `0`,
              }),
            }),
          ],
        }),
      }),
      (0, H.jsxs)(`div`, {
        className: `flex justify-end ${e}`,
        children: [
          (0, H.jsx)(`svg`, {
            width: `35%`,
            viewBox: `0 0 38 40`,
            fill: `none`,
            xmlns: `http://www.w3.org/2000/svg`,
            children: (0, H.jsx)(`path`, {
              d: `M23.0583 5L33 19.9983L23.0583 35H6L15.6355 20.4649L15.9433 19.9999L15.6355 19.5349L6 5H23.0583Z`,
              fill: `#090909`,
              stroke: `#B3B2AA`,
              strokeWidth: `1.25`,
              filter: `url(#glow-1)`,
            }),
          }),
          (0, H.jsx)(`svg`, {
            className: `ml-[-10%]`,
            width: `35%`,
            viewBox: `0 0 38 40`,
            fill: `none`,
            xmlns: `http://www.w3.org/2000/svg`,
            children: (0, H.jsx)(`path`, {
              d: `M23.0583 5L33 19.9983L23.0583 35H6L15.6355 20.4649L15.9433 19.9999L15.6355 19.5349L6 5H23.0583Z`,
              fill: `#090909`,
              stroke: `#B3B2AA`,
              strokeWidth: `1.25`,
              filter: `url(#glow-2)`,
            }),
          }),
          (0, H.jsx)(`svg`, {
            className: `ml-[-10%]`,
            width: `35%`,
            viewBox: `0 0 38 40`,
            fill: `none`,
            xmlns: `http://www.w3.org/2000/svg`,
            children: (0, H.jsx)(`path`, {
              d: `M23.0583 5L33 19.9983L23.0583 35H6L15.6355 20.4649L15.9433 19.9999L15.6355 19.5349L6 5H23.0583Z`,
              fill: `#090909`,
              stroke: `#B3B2AA`,
              strokeWidth: `1.25`,
              filter: `url(#glow-3)`,
            }),
          }),
        ],
      }),
    ],
  });
}
function W({ product: e, mobile: t, className: n = `` }) {
  let r = e.variants.nodes[0],
    i = e.availableForSale;
  if (r == null) return null;
  let { setCurrentModal: a, openModal: o } = u();
  return (0, H.jsxs)(`article`, {
    className: `${n} group`,
    children: [
      (0, H.jsx)(`div`, {
        className: `relative w-full aspect-square model-placeholder mb-16 cursor-grab active:cursor-grabbing`,
        "data-model-handle": e.handle,
        children:
          r.image &&
          (0, H.jsx)(l, {
            className: `absolute w-full h-full top-0 right-0 bottom-0 left-0 object-cover`,
            data: r.image,
            sizes: `(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 20vw`,
            loading: `lazy`,
          }),
      }),
      (0, H.jsxs)(`div`, {
        className: `md:hidden flex flex-col justify-between items-center mb-4`,
        children: [
          (0, H.jsx)(`div`, { className: `mb-1`, children: e.title }),
          (0, H.jsx)(x, { money: r.price, showCurrencyCode: !1 }),
          (0, H.jsx)(w, {
            appearance: `custom`,
            className: `relative z-10 bg-dark-theme-white text-black px-6 py-3 font-medium border-none block mt-3 select-none`,
            onClick: () => {
              (a({
                modalType: `QuickViewModal`,
                modalProps: {
                  productHandle: e.handle,
                  darkMode: !0,
                  isMobile: t,
                  imageCarousel: !0,
                  newTab: !0,
                  modalHandle: !0,
                },
              }),
                o());
            },
            children: i ? `QUICK VIEW` : `SOLD OUT`,
          }),
        ],
      }),
    ],
  });
}
function Fe({ className: e = ``, tickerIndex: t }) {
  return (0, H.jsx)(`div`, {
    className: `w-full overflow-hidden ${e}`,
    children: (0, H.jsx)(`div`, {
      className: `flex will-change-transform whitespace-nowrap performance-pack__ticker-container`,
      children: [...[, ,]].map((e, n) =>
        (0, H.jsx)(
          G,
          { className: `text-dark-theme-white`, tickerIndex: t },
          n,
        ),
      ),
    }),
  });
}
function G({ className: e = ``, tickerIndex: t }) {
  switch (t) {
    case 0:
      return (0, H.jsxs)(`div`, {
        className: `font-condor flex items-center gap-6 performance-pack__ticker-content ${e}`,
        children: [
          (0, H.jsx)(`span`, {
            className: `pl-6 text-h1 tracking-wide uppercase leading-none translate-y-0.5 md:translate-y-1`,
            children: `COMSCI MSU CLUB`,
          }),
          (0, H.jsx)(c, {
            name: `performance-pack`,
            className: `inline-block w-[50px]`,
          }),
          (0, H.jsx)(`span`, {
            className: `text-h1 tracking-wide uppercase leading-none translate-y-0.5 md:translate-y-1`,
            children: `CODE CREATE SOLVE`,
          }),
          (0, H.jsx)(c, {
            name: `performance-pack`,
            className: `inline-block w-[50px]`,
          }),
        ],
      });
    case 1:
      return (0, H.jsxs)(`div`, {
        className: `font-condor flex items-center gap-6 performance-pack__ticker-content ${e}`,
        children: [
          (0, H.jsx)(`span`, {
            className: `pl-6 text-h1 tracking-wide uppercase leading-none translate-y-0.5 md:translate-y-1`,
            children: `EAT SLEEP CODE REPEAT`,
          }),
          (0, H.jsx)(c, {
            name: `performance-pack`,
            className: `inline-block w-[50px]`,
          }),
          (0, H.jsx)(`span`, {
            className: `text-h1 tracking-wide uppercase leading-none translate-y-0.5 md:translate-y-1`,
            children: `C4C CLUB TEE`,
          }),
          (0, H.jsx)(c, {
            name: `performance-pack`,
            className: `inline-block w-[50px]`,
          }),
        ],
      });
    case 2:
      return (0, H.jsxs)(`div`, {
        className: `font-condor flex items-center gap-6 performance-pack__ticker-content ${e}`,
        children: [
          (0, H.jsx)(`span`, {
            className: `pl-6 text-h1 tracking-wide uppercase leading-none translate-y-0.5 md:translate-y-1`,
            children: `C4C • MSU`,
          }),
          (0, H.jsx)(c, {
            name: `performance-pack`,
            className: `inline-block w-[50px]`,
          }),
          (0, H.jsx)(`span`, {
            className: `text-h1 tracking-wide uppercase leading-none translate-y-0.5 md:translate-y-1`,
            children: `CODE • CREATE • REPEAT`,
          }),
          (0, H.jsx)(c, {
            name: `performance-pack`,
            className: `inline-block w-[50px]`,
          }),
        ],
      });
  }
}
function K({ image: e, products: t, ...n }) {
  if (!t || t.length === 0 || !e) return null;
  let { ref: i, inView: a } = ve({ threshold: 0.8, triggerOnce: !0 }),
    [o, s] = (0, L.useState)(0);
  return (0, H.jsxs)(`div`, {
    ...n,
    ref: i,
    children: [
      (0, H.jsxs)(`picture`, {
        className: `block w-full h-full performance-pack__shoppable-picture`,
        children: [
          (0, H.jsx)(`source`, {
            media: `(min-width:640px)`,
            srcSet: e.desktop,
          }),
          (0, H.jsx)(`img`, {
            src: e.mobile,
            alt: e.alt,
            className: `w-full h-full object-cover performance-pack__shoppable-image`,
            loading: `lazy`,
          }),
        ],
      }),
      t.map((e, t) =>
        !e.product || !e.hotSpot
          ? null
          : (0, H.jsxs)(
              `div`,
              {
                className: `absolute`,
                style: { top: `${e.hotSpot.y}`, right: `${e.hotSpot.x}` },
                children: [
                  (0, H.jsx)(`span`, {
                    className: `relative flex size-3`,
                    onMouseEnter: () => s(t),
                    onClick: () => s(t),
                    children: (0, H.jsx)(`span`, {
                      className: `relative inline-flex size-3 rounded-full bg-white`,
                    }),
                  }),
                  (0, H.jsx)(r, {
                    to: `/products/${e.product.handle}`,
                    prefetch: `intent`,
                    target: `_blank`,
                    children: (0, H.jsxs)(`div`, {
                      className: `performance-pack__shoppable-image-product-tag group ${a ? `scale-100` : `scale-0`} ${o === t ? `opacity-100` : `opacity-0`}`,
                      children: [
                        (0, H.jsx)(`div`, {
                          className: `hidden md:block w-[60px] xl:w-[80px] aspect-square bg-white rounded-sm`,
                          children: (0, H.jsx)(`img`, {
                            src: e.product.variants.nodes[0].image?.url,
                            alt: ``,
                            className: `w-full h-full object-cover`,
                            loading: `lazy`,
                          }),
                        }),
                        (0, H.jsxs)(`div`, {
                          className: `text-white text-xs md:text-sm font-medium mr-1 md:mr-2 max-w-[20ch]`,
                          children: [
                            (0, H.jsx)(`p`, {
                              className: `mb-[2px] max-w-[20ch]`,
                              children: e.product.title,
                            }),
                            (0, H.jsx)(x, {
                              money: e.product.variants.nodes[0].price,
                            }),
                          ],
                        }),
                        (0, H.jsx)(c, {
                          name: `arrow-upwards`,
                          className: `w-3 h-3 inline-block text-white group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-transform duration-250 ease-in-out`,
                        }),
                      ],
                    }),
                  }),
                ],
              },
              e.product.id,
            ),
      ),
    ],
  });
}
var q = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-1-yA3niPx3.webp`,
  Ie = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/shader-image-1-D8oZmJiT.webp`;
function J({ product: e, mobile: t, className: n }) {
  let r = e.availableForSale,
    i = e.variants.nodes[0],
    { setCurrentModal: a, openModal: o } = u();
  return (0, H.jsx)(`div`, {
    className: `hidden md:block performance-pack__product-name-and-price w-fit 2xl:text-lg ${n}`,
    children: (0, H.jsxs)(`div`, {
      className: `pt-3 pl-3 pr-4 pb-4 xl:pt-4 xl:pl-4 xl:pr-5 xl:pb-5 select-none`,
      children: [
        (0, H.jsx)(`p`, { className: `sr-only`, children: e.title }),
        (0, H.jsx)(`div`, {
          className: `performance-pack__product-name overflow-hidden flex`,
          "data-product-name": e.title,
          children: e.title,
        }),
        (0, H.jsx)(x, { money: i.price, showCurrencyCode: !1 }),
        (0, H.jsx)(w, {
          appearance: `custom`,
          className: s(
            r && `button-placeholder`,
            `relative z-10 bg-dark-theme-white text-black px-6 py-3 md:px-6 md:py-2 font-medium border-none block mt-3 select-none`,
          ),
          onClick: () => {
            (a({
              modalType: `QuickViewModal`,
              modalProps: {
                productHandle: e.handle,
                darkMode: !0,
                isMobile: t,
                imageCarousel: !0,
                newTab: !0,
                modalHandle: !0,
              },
            }),
              o());
          },
          children: r ? `QUICK VIEW` : `SOLD OUT`,
        }),
      ],
    }),
  });
}
function Le({ product: e, shoppableImageData: t, tickerIndex: n, mobile: r }) {
  return (0, H.jsxs)(`div`, {
    className: `relative grid performance-pack__grid-apparel-template-1 overflow-hidden`,
    children: [
      (0, H.jsx)(`span`, {
        className: `r1 absolute top-[32.5%] md:top-[37.5%] 2xl:top-[32.5%] left-[-2%] -translate-x-full bg-[#6FC992] shadow-[0_0_30px_2px_rgba(193,251,212,0.8)] w-[40%] h-[1px]`,
      }),
      (0, H.jsx)(`div`, {
        className: `relative w-[300px] sm:w-[400px] xl:w-[500px] 2xl:w-[600px] aspect-square self-center col-[2/span_2] row-[2/span_4] md:row-[1/span_5]`,
        children: (0, H.jsx)(W, { product: e, mobile: r }),
      }),
      (0, H.jsx)(J, {
        product: e,
        mobile: r,
        className: `col-[4/span_1] row-[2/span_1] xl:row-[3/span_1] text-white`,
      }),
      (0, H.jsx)(`div`, {
        className: `hidden md:block col-[4/span_1] row-[5/span_1]`,
        children: (0, H.jsx)(X, {}),
      }),
      (0, H.jsxs)(`div`, {
        className: `relative aspect-[2/3] md:aspect-[9/10] h-full justify-self-stretch self-start col-[4/span_2] md:col-[5/span_2] row-[2/span_5]`,
        children: [
          t
            ? (0, H.jsx)(K, {
                image: t.image,
                products: t.products,
                className: `relative w-full h-full overflow-hidden`,
              })
            : (0, H.jsx)(`img`, {
                src: q,
                className: `absolute w-full h-full top-0 left-0 object-cover select-none`,
                loading: `lazy`,
              }),
          !r &&
            (0, H.jsx)(`div`, {
              className: `hidden md:block w-full absolute top-0 left-0 -translate-y-1/2`,
              children: (0, H.jsx)(Fe, { tickerIndex: n }),
            }),
        ],
      }),
    ],
  });
}
function Y({ product: e, shoppableImageData: t, mobile: n }) {
  return (0, H.jsxs)(`div`, {
    className: `relative grid performance-pack__grid-apparel-template-2 overflow-hidden`,
    children: [
      (0, H.jsx)(`span`, {
        className: `r2 absolute top-[-2%] left-[28%] md:left-[25.362%] lg:left-[26.667%] 2xl:left-[25%] -translate-y-full bg-[#6FC992] shadow-[0_0_30px_2px_rgba(193,251,212,0.8)] w-[1px] h-[40%]`,
      }),
      (0, H.jsx)(`div`, {
        className: `relative w-[300px] sm:w-[400px] xl:w-[500px] 2xl:w-[600px] aspect-square col-[2/span_2] md:col-[3/span_2] row-[2/span_4] md:row-[1/span_5] justify-self-start self-center`,
        children: (0, H.jsx)(W, { product: e, mobile: n }),
      }),
      (0, H.jsx)(J, {
        product: e,
        mobile: n,
        className: `md:max-w-auto col-[2/span_1] row-[4/span_1] md:row-[3/span_1]`,
      }),
      (0, H.jsx)(`div`, {
        className: `hidden md:block col-[4/span_1] row-[2/span_1]`,
        children: (0, H.jsx)(X, { direction: `left` }),
      }),
      (0, H.jsx)(`div`, {
        className: `relative h-full aspect-[2/3] md:aspect-[4/5] col-[4/span_2] md:col-[5/span_2] row-[1/span_5] justify-self-center md:justify-self-start self-start`,
        children: t
          ? (0, H.jsx)(K, {
              image: t.image,
              products: t.products,
              className: `relative w-full h-full overflow-hidden`,
            })
          : (0, H.jsx)(`img`, {
              src: q,
              className: `absolute inset-0 object-cover select-none`,
              loading: `lazy`,
            }),
      }),
    ],
  });
}
function Re({ product: e, imageSrc: t, shoppableImageData: n, mobile: r }) {
  return (0, H.jsxs)(`div`, {
    className: `relative grid performance-pack__grid-apparel-template-3 overflow-hidden`,
    children: [
      (0, H.jsx)(`span`, {
        className: `r3 absolute left-[-2%] top-[67.5%] -translate-x-full bg-[#6FC992] shadow-[0_0_30px_2px_rgba(193,251,212,0.8)] w-[40%] h-[1px]`,
      }),
      (0, H.jsxs)(`div`, {
        className: `image-placeholder relative min-w-[25vmin] aspect-[2/3] md:aspect-[9/10] self-stretch md:self-end justify-self-end md:justify-self-stretch col-[2/span_1] row-[4/span_2] md:row-[3/span_3]`,
        children: [
          (0, H.jsx)(`div`, {
            className: `absolute top-0 left-0 w-[5%] h-[5%] border-t-1 border-l-1 border-white`,
          }),
          (0, H.jsx)(`div`, {
            className: `absolute bottom-0 left-0 w-[5%] h-[5%] border-b-1 border-l-1 border-white`,
          }),
          (0, H.jsx)(`div`, {
            className: `absolute top-0 right-0 w-[5%] h-[5%] border-t-1 border-r-1 border-white`,
          }),
          (0, H.jsx)(`div`, {
            className: `absolute bottom-0 right-0 w-[5%] h-[5%] border-b-1 border-r-1 border-white`,
          }),
          (0, H.jsx)(`img`, {
            src:
              t ||
              `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/shader-image-1-D8oZmJiT.webp`,
            className: `relative w-[90%] h-[90%] object-cover top-[5%] left-[5%] select-none`,
          }),
        ],
      }),
      (0, H.jsx)(`div`, {
        className: `hidden md:block col-[3/span_1] row-[5/span_1]`,
        children: (0, H.jsx)(X, { direction: `right` }),
      }),
      (0, H.jsx)(`div`, {
        className: `relative w-[300px] sm:w-[400px] xl:w-[500px] 2xl:w-[600px] aspect-square col-[3/span_1] md:col-[4/span_1] row-[2/span_4] md:row-[2/span_5] justify-self-center md:justify-self-start self-center md:self-start`,
        children: (0, H.jsx)(W, { product: e, mobile: r }),
      }),
      (0, H.jsx)(J, {
        product: e,
        mobile: r,
        className: `text-white col-[3/span_1] row-[2/span_1]`,
      }),
      (0, H.jsx)(`div`, {
        className: `relative h-full aspect-[3/5] md:aspect-[4/5] justify-self-center md:justify-self-end col-[4/span_1] md:col-[5/span_1] row-[1/span_6]`,
        children: n
          ? (0, H.jsx)(K, {
              image: n.image,
              products: n.products,
              className: `relative w-full h-full overflow-hidden`,
            })
          : (0, H.jsx)(`img`, {
              src: q,
              className: `absolute w-full h-full top-0 left-0 object-cover select-none`,
              loading: `lazy`,
            }),
      }),
    ],
  });
}
function X({ direction: e = `left` }) {
  return (0, H.jsxs)(`div`, {
    className: `relative w-full`,
    children: [
      (0, H.jsxs)(`div`, {
        className: `absolute top-0 -translate-y-1/2 ${e === `left` ? `left-0 -translate-x-1/2` : `right-0 translate-x-1/2`} w-[12px] aspect-square`,
        children: [
          (0, H.jsx)(`div`, {
            className: `w-full h-full border border-white rounded-full`,
          }),
          (0, H.jsx)(`div`, {
            className: `w-[2px] h-[2px] bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`,
          }),
          (0, H.jsx)(`div`, {
            className: `w-[8px] h-[1px] bg-white absolute top-0 left-1/2 -rotate-90 origin-left`,
          }),
          (0, H.jsx)(`div`, {
            className: `w-[8px] h-[1px] bg-white absolute top-1/2 right-0 translate-x-full`,
          }),
          (0, H.jsx)(`div`, {
            className: `w-[8px] h-[1px] bg-white absolute botom-0 left-1/2 rotate-90 origin-left`,
          }),
          (0, H.jsx)(`div`, {
            className: `w-[8px] h-[1px] bg-white absolute top-1/2 left-0 -translate-x-full`,
          }),
        ],
      }),
      (0, H.jsx)(`svg`, {
        width: `100%`,
        height: `1px`,
        viewBox: `0 0 100 1`,
        preserveAspectRatio: `none`,
        className: `w-[calc(100%-16px)] ${e === `left` ? `float-right` : `float-left`}`,
        children: (0, H.jsx)(`line`, {
          x1: `0`,
          y1: `0.5`,
          x2: `100`,
          y2: `0.5`,
          stroke: `white`,
          strokeWidth: `1`,
          strokeDasharray: `5`,
          vectorEffect: `non-scaling-stroke`,
        }),
      }),
    ],
  });
}
function ze() {
  let [e, t] = (0, L.useState)(!1);
  return {
    copyText: () => {
      navigator.clipboard
        .writeText(window.location.origin)
        .then(() => {
          e ||
            (t(!0),
            setTimeout(() => {
              t(!1);
            }, 2e3));
        })
        .catch((e) => {
          console.error(`Failed to copy text to clipboard:`, e);
        });
    },
    copySuccess: e,
  };
}
function Be() {
  let { copyText: e, copySuccess: t } = ze();
  return (0, H.jsx)(`div`, {
    className: `relative font-inter bg-[#1d1e1e] text-white w-screen sm:w-[450px] h-full flex items-center overflow-hidden z-20`,
    children: (0, H.jsxs)(`div`, {
      className: `flex flex-col`,
      children: [
        (0, H.jsx)(`div`, {
          className: `w-full border-middle-gray border-b flex items-center`,
          children: (0, H.jsxs)(`div`, {
            className: `xl:text-lg px-4 pb-6 sm:pb-10 2xl:pb-20`,
            children: [
              (0, H.jsx)(r, {
                to: `/`,
                "aria-label": `Shopify Supply`,
                children: (0, H.jsx)(c, {
                  name: `shopify`,
                  color: `white`,
                  className: `mb-6`,
                }),
              }),
              (0, H.jsxs)(`p`, {
                children: [
                  `Discover Shopify Supply—the store designed for the commerce community. Our store runs on`,
                  ` `,
                  (0, H.jsx)(f, {
                    to: `https://hydrogen.shopify.dev/`,
                    className: `underline`,
                    children: `Hydrogen`,
                  }),
                  `, Shopify’s React-based headless commerce stack, deployed on`,
                  ` `,
                  (0, H.jsx)(f, {
                    to: `https://shopify.dev/docs/custom-storefronts/oxygen`,
                    className: `underline`,
                    children: `Oxygen`,
                  }),
                  `.`,
                ],
              }),
            ],
          }),
        }),
        (0, H.jsxs)(`div`, {
          className: `w-full flex flex-col`,
          children: [
            (0, H.jsxs)(`div`, {
              className: `w-full px-4 py-4 sm:py-8 text-lg`,
              children: [
                (0, H.jsx)(`p`, {
                  className: `max-w-[25ch]`,
                  children: `Give Supply a shout out on social`,
                }),
                (0, H.jsx)(`p`, {
                  className: `mt-1 text-[#6FC992]`,
                  children: `Tag us @Shopify when you share`,
                }),
              ],
            }),
            (0, H.jsxs)(`ul`, {
              className: `flex h-full border-t border-middle-gray`,
              children: [
                (0, H.jsx)(`li`, {
                  className: `footer-social-link-wrapper max-2xl:min-h-[110px]`,
                  children: (0, H.jsx)(S, {
                    url: `https://twitter.com/intent/tweet?text=The%20Entrepreneur%20Store%2C%20designed%20for%20your%209-5%2C%205-9%2C%20and%20everything%20in%20between.%20${m}`,
                    svg: `TwitterIcon`,
                    label: `Share on X`,
                    color: `white`,
                    className: `footer-social-link`,
                    wrapperStyle: `md:hover:border border-white rounded-full`,
                  }),
                }),
                (0, H.jsx)(`li`, {
                  className: `footer-social-link-wrapper max-2xl:min-h-[110px]`,
                  children: (0, H.jsx)(S, {
                    url: `https://www.facebook.com/sharer/sharer.php?u=${m}`,
                    svg: `FacebookIcon`,
                    label: `Share on Facebook`,
                    color: `white`,
                    className: `footer-social-link`,
                    wrapperStyle: `md:hover:border border-white rounded-full`,
                  }),
                }),
                (0, H.jsx)(`li`, {
                  className: `footer-social-link-wrapper max-2xl:min-h-[110px]`,
                  children: (0, H.jsx)(S, {
                    url: `https://www.linkedin.com/sharing/share-offsite/?url=${m}`,
                    svg: `LinkedInIcon`,
                    label: `Share on LinkedIn`,
                    color: `white`,
                    className: `footer-social-link`,
                    wrapperStyle: `md:hover:border border-white rounded-full`,
                  }),
                }),
                (0, H.jsxs)(`li`, {
                  className: `footer-social-link-wrapper max-2xl:min-h-[110px] border-r-0 relative`,
                  children: [
                    (0, H.jsx)(`button`, {
                      onClick: e,
                      "aria-label": `Copy link`,
                      className: `p-3 md:p-4 md:hover:border border-white rounded-full`,
                      children: (0, H.jsx)(c, {
                        name: `link`,
                        className: `footer-social-link`,
                        color: `white`,
                      }),
                    }),
                    t &&
                      (0, H.jsxs)(`div`, {
                        className: `text-xs lg:text-body-base absolute w-max mx-auto bottom-[2%] left-[50%] -translate-x-[50%] animate-fade-in-out py-0.5 px-2 bg-white rounded-md text-black`,
                        children: [
                          (0, H.jsx)(`span`, {
                            className: `block sm:hidden font-sm font-medium`,
                            children: `Copied`,
                          }),
                          (0, H.jsx)(`span`, {
                            className: `hidden sm:block font-sm font-medium`,
                            children: `Link copied`,
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, H.jsxs)(`div`, {
          className: `px-4 pt-4 sm:pt-10 2xl:pt-20 border-t border-middle-gray flex flex-col`,
          children: [
            (0, H.jsxs)(`ul`, {
              className: `w-full grid grid-cols-2`,
              children: [
                (0, H.jsx)(`li`, {
                  className: `footer-link`,
                  children: (0, H.jsx)(r, { to: `/faqs`, children: `FAQs` }),
                }),
                (0, H.jsx)(`li`, {
                  className: `footer-link`,
                  children: (0, H.jsx)(r, {
                    to: `/shipping-and-returns`,
                    children: `Shipping and returns`,
                  }),
                }),
                (0, H.jsx)(`li`, {
                  className: `footer-link`,
                  children: (0, H.jsx)(r, {
                    to: `/price-protection-policy`,
                    children: `Price protection policy`,
                  }),
                }),
                (0, H.jsx)(`li`, {
                  className: `footer-link`,
                  children: (0, H.jsx)(r, {
                    to: `/terms-of-service`,
                    children: `Terms of service`,
                  }),
                }),
                (0, H.jsx)(`li`, {
                  className: `footer-link`,
                  children: (0, H.jsx)(f, {
                    to: `https://www.shopify.com/legal/privacy`,
                    children: `Privacy policy`,
                  }),
                }),
                (0, H.jsx)(`li`, {
                  className: `footer-link`,
                  children: (0, H.jsx)(f, {
                    to: `https://hydrogen.shopify.dev/`,
                    children: `Built on Hydrogen`,
                  }),
                }),
              ],
            }),
            (0, H.jsx)(f, {
              to: `https://www.shopify.com/`,
              "aria-label": `Powered by Shopify`,
              children: (0, H.jsx)(c, {
                name: `powered-by-shopify`,
                className: `w-[160px] mt-4 sm:mt-8`,
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
function Ve() {
  return (0, H.jsx)(`div`, {
    className: `relative w-[56px] md:w-[68px] h-[calc(100dvh-var(--top-nav-height-mobile))] md:h-[calc(100dvh-var(--top-nav-height))] z-10`,
    children: (0, H.jsx)(`div`, {
      className: `w-[calc(100dvh-var(--top-nav-height-mobile))] md:w-[calc(100dvh-var(--top-nav-height))] overflow-hidden -rotate-90 origin-top-left absolute left-0 bottom-0 translate-y-full`,
      children: (0, H.jsx)(C, {
        tickerStyle: `bg-[#6FC992]`,
        button: !1,
        children: [...Array(8)].map((e, t) => (0, H.jsx)(He, {}, t)),
      }),
    }),
  });
}
function He({ className: e = `` }) {
  return (0, H.jsxs)(`div`, {
    className: `font-condor mx-4 text-black my-2.5 md:my-4 flex items-center gap-8 ${e}`,
    children: [
      (0, H.jsx)(`span`, {
        className: `text-h4 tracking-wide uppercase leading-none translate-y-0.5 md:translate-y-1`,
        children: `Performance Pack`,
      }),
      (0, H.jsx)(c, {
        name: `performance-pack`,
        className: `inline-block w-[30px] lg:w-[35px]`,
      }),
    ],
  });
}
var Ue = [
    Ie,
    `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/shader-image-2-CNoe7ebt.webp`,
    `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/shader-image-3-D3C1bGwd.webp`,
  ],
  We = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-1-DjB04JE_.webp`,
  Ge = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-2-V4HWxrig.webp`,
  Z = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-3-DdpvGwQI.webp`,
  Ke = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-4-BOrCvVjt.webp`,
  qe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-5-DKbVovYf.webp`,
  Je = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-6-C0EsNefl.webp`,
  Ye = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-7-icLqSDHU.webp`,
  Xe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-8-CQlJ3qC1.webp`,
  Ze = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-mobile-9-CSX-ENVY.webp`,
  Qe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-2-BS0UjKv7.webp`,
  $e = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-3-D_cubuez.webp`,
  et = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-4-v01Ydwfc.webp`,
  tt = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-5-DdsR2T56.webp`,
  nt = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-6-BMFcwUUr.webp`,
  rt = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-7-CQHmid6U.webp`,
  it = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-8-gI-45skA.webp`,
  at = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/lifestyle-image-desktop-9-CM3dAUKd.webp`,
  ot = [
    `the-mvp-crew`,
    `shopify-moves-hat`,
    `power-moves-duffel`,
    `sprint-quarter-zip`,
    `front-runner-tee`,
    `launch-pads`,
    `power-on-tee`,
    `velocity-long-sleeve-tee`,
    `commerce-champion-tee`,
  ];
function st(e, c4cReady = !1) {
  return (0, L.useMemo)(() => {
    let t = [...e].sort((e, t) => ot.indexOf(e.handle) - ot.indexOf(t.handle));
    return [
      {
        image: c4cReady ? { desktop: `/c4c/black.png`, mobile: `/c4c/black.png`, alt: `C4C Club Tee — Black` } : { desktop: q, mobile: We, alt: `The MVP crew` },
        products: [{ product: t[0], hotSpot: { x: `20%`, y: `55%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/black.png`, mobile: `/c4c/black.png`, alt: `C4C Club Tee — Black` } : { desktop: Qe, mobile: Ge, alt: `Shopify moves hat` },
        products: [{ product: t[1], hotSpot: { x: `20%`, y: `50%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/white.png`, mobile: `/c4c/white.png`, alt: `C4C Club Tee — White` } : { desktop: $e, mobile: Z, alt: `Power moves duffel` },
        products: [{ product: t[2], hotSpot: { x: `15%`, y: `35%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/white.png`, mobile: `/c4c/white.png`, alt: `C4C Club Tee — White` } : { desktop: et, mobile: Ke, alt: `Sprint quarter zip` },
        products: [{ product: t[3], hotSpot: { x: `20%`, y: `65%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/pink.png`, mobile: `/c4c/pink.png`, alt: `C4C Club Tee — Pink` } : { desktop: tt, mobile: qe, alt: `Front runner tee` },
        products: [{ product: t[4], hotSpot: { x: `25%`, y: `75%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/burgundy.png`, mobile: `/c4c/burgundy.png`, alt: `C4C Club Tee — Burgundy` } : { desktop: nt, mobile: Je, alt: `Launch pads socks` },
        products: [{ product: t[5], hotSpot: { x: `20%`, y: `40%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/navy.png`, mobile: `/c4c/navy.png`, alt: `C4C Club Tee — Navy` } : { desktop: rt, mobile: Ye, alt: `Power on tee` },
        products: [{ product: t[6], hotSpot: { x: `20%`, y: `70%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/burgundy.png`, mobile: `/c4c/burgundy.png`, alt: `C4C Club Tee — Burgundy` } : { desktop: it, mobile: Xe, alt: `Velocity long sleeve tee` },
        products: [{ product: t[7], hotSpot: { x: `5%`, y: `70%` } }],
      },
      {
        image: c4cReady ? { desktop: `/c4c/yellow.png`, mobile: `/c4c/yellow.png`, alt: `C4C Club Tee — Yellow` } : { desktop: at, mobile: Ze, alt: `Commerce champion tee` },
        products: [{ product: t[8], hotSpot: { x: `10%`, y: `80%` } }],
      },
    ];
  }, [e, c4cReady]);
}
var ct = `1.3.23`;
function lt(e, t, n) {
  return Math.max(e, Math.min(t, n));
}
function ut(e, t, n) {
  return (1 - n) * e + n * t;
}
function dt(e, t, n, r) {
  return ut(e, t, 1 - Math.exp(-n * r));
}
function ft(e, t) {
  return ((e % t) + t) % t;
}
var pt = class {
  isRunning = !1;
  value = 0;
  from = 0;
  to = 0;
  currentTime = 0;
  lerp;
  duration;
  easing;
  onUpdate;
  advance(e) {
    if (!this.isRunning) return;
    let t = !1;
    if (this.duration && this.easing) {
      this.currentTime += e;
      let n = lt(0, this.currentTime / this.duration, 1);
      t = n >= 1;
      let r = t ? 1 : this.easing(n);
      this.value = this.from + (this.to - this.from) * r;
    } else
      this.lerp
        ? ((this.value = dt(this.value, this.to, this.lerp * 60, e)),
          Math.round(this.value) === Math.round(this.to) &&
            ((this.value = this.to), (t = !0)))
        : ((this.value = this.to), (t = !0));
    (t && this.stop(), this.onUpdate?.(this.value, t));
  }
  stop() {
    this.isRunning = !1;
  }
  fromTo(e, t, { lerp: n, duration: r, easing: i, onStart: a, onUpdate: o }) {
    ((this.from = this.value = e),
      (this.to = t),
      (this.lerp = n),
      (this.duration = r),
      (this.easing = i),
      (this.currentTime = 0),
      (this.isRunning = !0),
      a?.(),
      (this.onUpdate = o));
  }
};
function mt(e, t) {
  let n;
  return function (...r) {
    (clearTimeout(n),
      (n = setTimeout(() => {
        ((n = void 0), e.apply(this, r));
      }, t)));
  };
}
var ht = class {
    width = 0;
    height = 0;
    scrollHeight = 0;
    scrollWidth = 0;
    debouncedResize;
    wrapperResizeObserver;
    contentResizeObserver;
    constructor(e, t, { autoResize: n = !0, debounce: r = 250 } = {}) {
      ((this.wrapper = e),
        (this.content = t),
        n &&
          ((this.debouncedResize = mt(this.resize, r)),
          this.wrapper instanceof Window
            ? window.addEventListener(`resize`, this.debouncedResize)
            : ((this.wrapperResizeObserver = new ResizeObserver(
                this.debouncedResize,
              )),
              this.wrapperResizeObserver.observe(this.wrapper)),
          (this.contentResizeObserver = new ResizeObserver(
            this.debouncedResize,
          )),
          this.contentResizeObserver.observe(this.content)),
        this.resize());
    }
    destroy() {
      (this.wrapperResizeObserver?.disconnect(),
        this.contentResizeObserver?.disconnect(),
        this.wrapper === window &&
          this.debouncedResize &&
          window.removeEventListener(`resize`, this.debouncedResize));
    }
    resize = () => {
      (this.onWrapperResize(), this.onContentResize());
    };
    onWrapperResize = () => {
      this.wrapper instanceof Window
        ? ((this.width = window.innerWidth), (this.height = window.innerHeight))
        : ((this.width = this.wrapper.clientWidth),
          (this.height = this.wrapper.clientHeight));
    };
    onContentResize = () => {
      this.wrapper instanceof Window
        ? ((this.scrollHeight = this.content.scrollHeight),
          (this.scrollWidth = this.content.scrollWidth))
        : ((this.scrollHeight = this.wrapper.scrollHeight),
          (this.scrollWidth = this.wrapper.scrollWidth));
    };
    get limit() {
      return {
        x: this.scrollWidth - this.width,
        y: this.scrollHeight - this.height,
      };
    }
  },
  gt = class {
    events = {};
    emit(e, ...t) {
      let n = this.events[e] || [];
      for (let e = 0, r = n.length; e < r; e++) n[e]?.(...t);
    }
    on(e, t) {
      return (
        this.events[e] ? this.events[e].push(t) : (this.events[e] = [t]),
        () => {
          this.events[e] = this.events[e]?.filter((e) => t !== e);
        }
      );
    }
    off(e, t) {
      this.events[e] = this.events[e]?.filter((e) => t !== e);
    }
    destroy() {
      this.events = {};
    }
  },
  _t = 100 / 6,
  Q = { passive: !1 };
function vt(e, t) {
  return e === 1 ? _t : e === 2 ? t : 1;
}
var yt = class {
    touchStart = { x: 0, y: 0 };
    lastDelta = { x: 0, y: 0 };
    window = { width: 0, height: 0 };
    emitter = new gt();
    constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
      ((this.element = e),
        (this.options = t),
        window.addEventListener(`resize`, this.onWindowResize),
        this.onWindowResize(),
        this.element.addEventListener(`wheel`, this.onWheel, Q),
        this.element.addEventListener(`touchstart`, this.onTouchStart, Q),
        this.element.addEventListener(`touchmove`, this.onTouchMove, Q),
        this.element.addEventListener(`touchend`, this.onTouchEnd, Q));
    }
    on(e, t) {
      return this.emitter.on(e, t);
    }
    destroy() {
      (this.emitter.destroy(),
        window.removeEventListener(`resize`, this.onWindowResize),
        this.element.removeEventListener(`wheel`, this.onWheel, Q),
        this.element.removeEventListener(`touchstart`, this.onTouchStart, Q),
        this.element.removeEventListener(`touchmove`, this.onTouchMove, Q),
        this.element.removeEventListener(`touchend`, this.onTouchEnd, Q));
    }
    onTouchStart = (e) => {
      let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e;
      ((this.touchStart.x = t),
        (this.touchStart.y = n),
        (this.lastDelta = { x: 0, y: 0 }),
        this.emitter.emit(`scroll`, { deltaX: 0, deltaY: 0, event: e }));
    };
    onTouchMove = (e) => {
      let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e,
        r = -(t - this.touchStart.x) * this.options.touchMultiplier,
        i = -(n - this.touchStart.y) * this.options.touchMultiplier;
      ((this.touchStart.x = t),
        (this.touchStart.y = n),
        (this.lastDelta = { x: r, y: i }),
        this.emitter.emit(`scroll`, { deltaX: r, deltaY: i, event: e }));
    };
    onTouchEnd = (e) => {
      this.emitter.emit(`scroll`, {
        deltaX: this.lastDelta.x,
        deltaY: this.lastDelta.y,
        event: e,
      });
    };
    onWheel = (e) => {
      let { deltaX: t, deltaY: n, deltaMode: r } = e,
        i = vt(r, this.window.width),
        a = vt(r, this.window.height);
      ((t *= i),
        (n *= a),
        (t *= this.options.wheelMultiplier),
        (n *= this.options.wheelMultiplier),
        this.emitter.emit(`scroll`, { deltaX: t, deltaY: n, event: e }));
    };
    onWindowResize = () => {
      this.window = { width: window.innerWidth, height: window.innerHeight };
    };
  },
  bt = (e) => Math.min(1, 1.001 - 2 ** (-10 * e)),
  xt = class {
    _isScrolling = !1;
    _isStopped = !1;
    _isLocked = !1;
    _preventNextNativeScrollEvent = !1;
    _resetVelocityTimeout = null;
    _rafId = null;
    isTouching;
    time = 0;
    userData = {};
    lastVelocity = 0;
    velocity = 0;
    direction = 0;
    options;
    targetScroll;
    animatedScroll;
    animate = new pt();
    emitter = new gt();
    dimensions;
    virtualScroll;
    constructor({
      wrapper: e = window,
      content: t = document.documentElement,
      eventsTarget: n = e,
      smoothWheel: r = !0,
      syncTouch: i = !1,
      syncTouchLerp: a = 0.075,
      touchInertiaExponent: o = 1.7,
      duration: s,
      easing: c,
      lerp: l = 0.1,
      infinite: u = !1,
      orientation: d = `vertical`,
      gestureOrientation: f = d === `horizontal` ? `both` : `vertical`,
      touchMultiplier: p = 1,
      wheelMultiplier: m = 1,
      autoResize: h = !0,
      prevent: g,
      virtualScroll: _,
      overscroll: v = !0,
      autoRaf: y = !1,
      anchors: b = !1,
      autoToggle: x = !1,
      allowNestedScroll: S = !1,
      __experimental__naiveDimensions: C = !1,
      naiveDimensions: w = C,
      stopInertiaOnNavigate: T = !1,
    } = {}) {
      ((window.lenisVersion = ct),
        window.lenis || (window.lenis = {}),
        (window.lenis.version = ct),
        d === `horizontal` && (window.lenis.horizontal = !0),
        i === !0 && (window.lenis.touch = !0),
        (!e || e === document.documentElement) && (e = window),
        typeof s == `number` && typeof c != `function`
          ? (c = bt)
          : typeof c == `function` && typeof s != `number` && (s = 1),
        (this.options = {
          wrapper: e,
          content: t,
          eventsTarget: n,
          smoothWheel: r,
          syncTouch: i,
          syncTouchLerp: a,
          touchInertiaExponent: o,
          duration: s,
          easing: c,
          lerp: l,
          infinite: u,
          gestureOrientation: f,
          orientation: d,
          touchMultiplier: p,
          wheelMultiplier: m,
          autoResize: h,
          prevent: g,
          virtualScroll: _,
          overscroll: v,
          autoRaf: y,
          anchors: b,
          autoToggle: x,
          allowNestedScroll: S,
          naiveDimensions: w,
          stopInertiaOnNavigate: T,
        }),
        (this.dimensions = new ht(e, t, { autoResize: h })),
        this.updateClassName(),
        (this.targetScroll = this.animatedScroll = this.actualScroll),
        this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll),
        this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, {
          capture: !0,
        }),
        (this.options.anchors || this.options.stopInertiaOnNavigate) &&
          this.options.wrapper.addEventListener(`click`, this.onClick),
        this.options.wrapper.addEventListener(
          `pointerdown`,
          this.onPointerDown,
        ),
        (this.virtualScroll = new yt(n, {
          touchMultiplier: p,
          wheelMultiplier: m,
        })),
        this.virtualScroll.on(`scroll`, this.onVirtualScroll),
        this.options.autoToggle &&
          (this.checkOverflow(),
          this.rootElement.addEventListener(
            `transitionend`,
            this.onTransitionEnd,
          )),
        this.options.autoRaf &&
          (this._rafId = requestAnimationFrame(this.raf)));
    }
    destroy() {
      (this.emitter.destroy(),
        this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll),
        this.options.wrapper.removeEventListener(
          `scrollend`,
          this.onScrollEnd,
          { capture: !0 },
        ),
        this.options.wrapper.removeEventListener(
          `pointerdown`,
          this.onPointerDown,
        ),
        (this.options.anchors || this.options.stopInertiaOnNavigate) &&
          this.options.wrapper.removeEventListener(`click`, this.onClick),
        this.virtualScroll.destroy(),
        this.dimensions.destroy(),
        this.cleanUpClassName(),
        this._rafId && cancelAnimationFrame(this._rafId));
    }
    on(e, t) {
      return this.emitter.on(e, t);
    }
    off(e, t) {
      return this.emitter.off(e, t);
    }
    onScrollEnd = (e) => {
      e instanceof CustomEvent ||
        ((this.isScrolling === `smooth` || this.isScrolling === !1) &&
          e.stopPropagation());
    };
    dispatchScrollendEvent = () => {
      this.options.wrapper.dispatchEvent(
        new CustomEvent(`scrollend`, {
          bubbles: this.options.wrapper === window,
          detail: { lenisScrollEnd: !0 },
        }),
      );
    };
    get overflow() {
      let e = this.isHorizontal ? `overflow-x` : `overflow-y`;
      return getComputedStyle(this.rootElement)[e];
    }
    checkOverflow() {
      [`hidden`, `clip`].includes(this.overflow)
        ? this.internalStop()
        : this.internalStart();
    }
    onTransitionEnd = (e) => {
      e.propertyName?.includes(`overflow`) &&
        e.target === this.rootElement &&
        this.checkOverflow();
    };
    setScroll(e) {
      this.isHorizontal
        ? this.options.wrapper.scrollTo({ left: e, behavior: `instant` })
        : this.options.wrapper.scrollTo({ top: e, behavior: `instant` });
    }
    onClick = (e) => {
      let t = e
          .composedPath()
          .filter((e) => e instanceof HTMLAnchorElement && e.href)
          .map((e) => new URL(e.href)),
        n = new URL(window.location.href);
      if (this.options.anchors) {
        let e = t.find(
          (e) => n.host === e.host && n.pathname === e.pathname && e.hash,
        );
        if (e) {
          let t =
              typeof this.options.anchors == `object` && this.options.anchors
                ? this.options.anchors
                : void 0,
            n = `#${e.hash.split(`#`)[1]}`;
          this.scrollTo(n, t);
          return;
        }
      }
      if (
        this.options.stopInertiaOnNavigate &&
        t.some((e) => n.host === e.host && n.pathname !== e.pathname)
      ) {
        this.reset();
        return;
      }
    };
    onPointerDown = (e) => {
      e.button === 1 && this.reset();
    };
    onVirtualScroll = (e) => {
      if (
        typeof this.options.virtualScroll == `function` &&
        this.options.virtualScroll(e) === !1
      )
        return;
      let { deltaX: t, deltaY: n, event: r } = e;
      if (
        (this.emitter.emit(`virtual-scroll`, {
          deltaX: t,
          deltaY: n,
          event: r,
        }),
        r.ctrlKey || r.lenisStopPropagation)
      )
        return;
      let i = r.type.includes(`touch`),
        a = r.type.includes(`wheel`);
      this.isTouching = r.type === `touchstart` || r.type === `touchmove`;
      let o = t === 0 && n === 0;
      if (
        this.options.syncTouch &&
        i &&
        r.type === `touchstart` &&
        o &&
        !this.isStopped &&
        !this.isLocked
      ) {
        this.reset();
        return;
      }
      let s =
        (this.options.gestureOrientation === `vertical` && n === 0) ||
        (this.options.gestureOrientation === `horizontal` && t === 0);
      if (o || s) return;
      let c = r.composedPath();
      c = c.slice(0, c.indexOf(this.rootElement));
      let l = this.options.prevent,
        u = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`;
      if (
        c.find(
          (e) =>
            e instanceof HTMLElement &&
            ((typeof l == `function` && l?.(e)) ||
              e.hasAttribute?.(`data-lenis-prevent`) ||
              (u === `vertical` &&
                e.hasAttribute?.(`data-lenis-prevent-vertical`)) ||
              (u === `horizontal` &&
                e.hasAttribute?.(`data-lenis-prevent-horizontal`)) ||
              (i && e.hasAttribute?.(`data-lenis-prevent-touch`)) ||
              (a && e.hasAttribute?.(`data-lenis-prevent-wheel`)) ||
              (this.options.allowNestedScroll &&
                this.hasNestedScroll(e, { deltaX: t, deltaY: n }))),
        )
      )
        return;
      if (this.isStopped || this.isLocked) {
        r.cancelable && r.preventDefault();
        return;
      }
      if (!((this.options.syncTouch && i) || (this.options.smoothWheel && a))) {
        ((this.isScrolling = `native`),
          this.animate.stop(),
          (r.lenisStopPropagation = !0));
        return;
      }
      let d = n;
      (this.options.gestureOrientation === `both`
        ? (d = Math.abs(n) > Math.abs(t) ? n : t)
        : this.options.gestureOrientation === `horizontal` && (d = t),
        (!this.options.overscroll ||
          this.options.infinite ||
          (this.options.wrapper !== window &&
            this.limit > 0 &&
            ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
              (this.animatedScroll === 0 && n > 0) ||
              (this.animatedScroll === this.limit && n < 0)))) &&
          (r.lenisStopPropagation = !0),
        r.cancelable && r.preventDefault());
      let f = i && this.options.syncTouch,
        p = i && r.type === `touchend`;
      (p &&
        (d =
          Math.sign(d) *
          Math.abs(this.velocity) ** this.options.touchInertiaExponent),
        this.scrollTo(this.targetScroll + d, {
          programmatic: !1,
          ...(f
            ? { lerp: p ? this.options.syncTouchLerp : 1 }
            : {
                lerp: this.options.lerp,
                duration: this.options.duration,
                easing: this.options.easing,
              }),
        }));
    };
    resize() {
      (this.dimensions.resize(),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        this.emit());
    }
    emit() {
      this.emitter.emit(`scroll`, this);
    }
    onNativeScroll = () => {
      if (
        (this._resetVelocityTimeout !== null &&
          (clearTimeout(this._resetVelocityTimeout),
          (this._resetVelocityTimeout = null)),
        this._preventNextNativeScrollEvent)
      ) {
        this._preventNextNativeScrollEvent = !1;
        return;
      }
      if (this.isScrolling === !1 || this.isScrolling === `native`) {
        let e = this.animatedScroll;
        ((this.animatedScroll = this.targetScroll = this.actualScroll),
          (this.lastVelocity = this.velocity),
          (this.velocity = this.animatedScroll - e),
          (this.direction = Math.sign(this.animatedScroll - e)),
          this.isStopped || (this.isScrolling = `native`),
          this.emit(),
          this.velocity !== 0 &&
            (this._resetVelocityTimeout = setTimeout(() => {
              ((this.lastVelocity = this.velocity),
                (this.velocity = 0),
                (this.isScrolling = !1),
                this.emit());
            }, 400)));
      }
    };
    reset() {
      ((this.isLocked = !1),
        (this.isScrolling = !1),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        (this.lastVelocity = this.velocity = 0),
        this.animate.stop());
    }
    start() {
      if (this.isStopped) {
        if (this.options.autoToggle) {
          this.rootElement.style.removeProperty(`overflow`);
          return;
        }
        this.internalStart();
      }
    }
    internalStart() {
      this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
    }
    stop() {
      if (!this.isStopped) {
        if (this.options.autoToggle) {
          this.rootElement.style.setProperty(`overflow`, `clip`);
          return;
        }
        this.internalStop();
      }
    }
    internalStop() {
      this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
    }
    raf = (e) => {
      let t = e - (this.time || e);
      ((this.time = e),
        this.animate.advance(t * 0.001),
        this.options.autoRaf &&
          (this._rafId = requestAnimationFrame(this.raf)));
    };
    scrollTo(
      e,
      {
        offset: t = 0,
        immediate: n = !1,
        lock: r = !1,
        programmatic: i = !0,
        lerp: a = i ? this.options.lerp : void 0,
        duration: o = i ? this.options.duration : void 0,
        easing: s = i ? this.options.easing : void 0,
        onStart: c,
        onComplete: l,
        force: u = !1,
        userData: d,
      } = {},
    ) {
      if ((this.isStopped || this.isLocked) && !u) return;
      let f = e,
        p = t;
      if (typeof f == `string` && [`top`, `left`, `start`, `#`].includes(f))
        f = 0;
      else if (typeof f == `string` && [`bottom`, `right`, `end`].includes(f))
        f = this.limit;
      else {
        let e = null;
        if (
          (typeof f == `string`
            ? ((e = document.querySelector(f)),
              e ||
                (f === `#top`
                  ? (f = 0)
                  : console.warn(`Lenis: Target not found`, f)))
            : f instanceof HTMLElement && f?.nodeType && (e = f),
          e)
        ) {
          if (this.options.wrapper !== window) {
            let e = this.rootElement.getBoundingClientRect();
            p -= this.isHorizontal ? e.left : e.top;
          }
          let t = e.getBoundingClientRect(),
            n = getComputedStyle(e),
            r = this.isHorizontal
              ? Number.parseFloat(n.scrollMarginLeft)
              : Number.parseFloat(n.scrollMarginTop),
            i = getComputedStyle(this.rootElement),
            a = this.isHorizontal
              ? Number.parseFloat(i.scrollPaddingLeft)
              : Number.parseFloat(i.scrollPaddingTop);
          f =
            (this.isHorizontal ? t.left : t.top) +
            this.animatedScroll -
            (Number.isNaN(r) ? 0 : r) -
            (Number.isNaN(a) ? 0 : a);
        }
      }
      if (typeof f == `number`) {
        if (((f += p), this.options.infinite)) {
          if (i) {
            this.targetScroll = this.animatedScroll = this.scroll;
            let e = f - this.animatedScroll;
            e > this.limit / 2
              ? (f -= this.limit)
              : e < -this.limit / 2 && (f += this.limit);
          }
        } else f = lt(0, f, this.limit);
        if (f === this.targetScroll) {
          (c?.(this), l?.(this));
          return;
        }
        if (((this.userData = d ?? {}), n)) {
          ((this.animatedScroll = this.targetScroll = f),
            this.setScroll(this.scroll),
            this.reset(),
            this.preventNextNativeScrollEvent(),
            this.emit(),
            l?.(this),
            (this.userData = {}),
            requestAnimationFrame(() => {
              this.dispatchScrollendEvent();
            }));
          return;
        }
        (i || (this.targetScroll = f),
          typeof o == `number` && typeof s != `function`
            ? (s = bt)
            : typeof s == `function` && typeof o != `number` && (o = 1),
          this.animate.fromTo(this.animatedScroll, f, {
            duration: o,
            easing: s,
            lerp: a,
            onStart: () => {
              (r && (this.isLocked = !0),
                (this.isScrolling = `smooth`),
                c?.(this));
            },
            onUpdate: (e, t) => {
              ((this.isScrolling = `smooth`),
                (this.lastVelocity = this.velocity),
                (this.velocity = e - this.animatedScroll),
                (this.direction = Math.sign(this.velocity)),
                (this.animatedScroll = e),
                this.setScroll(this.scroll),
                i && (this.targetScroll = e),
                t || this.emit(),
                t &&
                  (this.reset(),
                  this.emit(),
                  l?.(this),
                  (this.userData = {}),
                  requestAnimationFrame(() => {
                    this.dispatchScrollendEvent();
                  }),
                  this.preventNextNativeScrollEvent()));
            },
          }));
      }
    }
    preventNextNativeScrollEvent() {
      ((this._preventNextNativeScrollEvent = !0),
        requestAnimationFrame(() => {
          this._preventNextNativeScrollEvent = !1;
        }));
    }
    hasNestedScroll(e, { deltaX: t, deltaY: n }) {
      let r = Date.now();
      e._lenis ||= {};
      let i = e._lenis,
        a,
        o,
        s,
        c,
        l,
        u,
        d,
        f,
        p,
        m;
      if (r - (i.time ?? 0) > 2e3) {
        i.time = Date.now();
        let t = window.getComputedStyle(e);
        if (
          ((i.computedStyle = t),
          (a = [`auto`, `overlay`, `scroll`].includes(t.overflowX)),
          (o = [`auto`, `overlay`, `scroll`].includes(t.overflowY)),
          (l = [`auto`].includes(t.overscrollBehaviorX)),
          (u = [`auto`].includes(t.overscrollBehaviorY)),
          (i.hasOverflowX = a),
          (i.hasOverflowY = o),
          !(a || o))
        )
          return !1;
        ((d = e.scrollWidth),
          (f = e.scrollHeight),
          (p = e.clientWidth),
          (m = e.clientHeight),
          (s = d > p),
          (c = f > m),
          (i.isScrollableX = s),
          (i.isScrollableY = c),
          (i.scrollWidth = d),
          (i.scrollHeight = f),
          (i.clientWidth = p),
          (i.clientHeight = m),
          (i.hasOverscrollBehaviorX = l),
          (i.hasOverscrollBehaviorY = u));
      } else
        ((s = i.isScrollableX),
          (c = i.isScrollableY),
          (a = i.hasOverflowX),
          (o = i.hasOverflowY),
          (d = i.scrollWidth),
          (f = i.scrollHeight),
          (p = i.clientWidth),
          (m = i.clientHeight),
          (l = i.hasOverscrollBehaviorX),
          (u = i.hasOverscrollBehaviorY));
      if (!((a && s) || (o && c))) return !1;
      let h = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`,
        g,
        _,
        v,
        y,
        b,
        x;
      if (h === `horizontal`)
        ((g = Math.round(e.scrollLeft)),
          (_ = d - p),
          (v = t),
          (y = a),
          (b = s),
          (x = l));
      else if (h === `vertical`)
        ((g = Math.round(e.scrollTop)),
          (_ = f - m),
          (v = n),
          (y = o),
          (b = c),
          (x = u));
      else return !1;
      return (!x && (g >= _ || g <= 0)) || ((v > 0 ? g < _ : g > 0) && y && b);
    }
    get rootElement() {
      return this.options.wrapper === window
        ? document.documentElement
        : this.options.wrapper;
    }
    get limit() {
      return this.options.naiveDimensions
        ? this.isHorizontal
          ? this.rootElement.scrollWidth - this.rootElement.clientWidth
          : this.rootElement.scrollHeight - this.rootElement.clientHeight
        : this.dimensions.limit[this.isHorizontal ? `x` : `y`];
    }
    get isHorizontal() {
      return this.options.orientation === `horizontal`;
    }
    get actualScroll() {
      let e = this.options.wrapper;
      return this.isHorizontal
        ? (e.scrollX ?? e.scrollLeft)
        : (e.scrollY ?? e.scrollTop);
    }
    get scroll() {
      return this.options.infinite
        ? ft(this.animatedScroll, this.limit)
        : this.animatedScroll;
    }
    get progress() {
      return this.limit === 0 ? 1 : this.scroll / this.limit;
    }
    get isScrolling() {
      return this._isScrolling;
    }
    set isScrolling(e) {
      this._isScrolling !== e &&
        ((this._isScrolling = e), this.updateClassName());
    }
    get isStopped() {
      return this._isStopped;
    }
    set isStopped(e) {
      this._isStopped !== e && ((this._isStopped = e), this.updateClassName());
    }
    get isLocked() {
      return this._isLocked;
    }
    set isLocked(e) {
      this._isLocked !== e && ((this._isLocked = e), this.updateClassName());
    }
    get isSmooth() {
      return this.isScrolling === `smooth`;
    }
    get className() {
      let e = `lenis`;
      return (
        this.options.autoToggle && (e += ` lenis-autoToggle`),
        this.isStopped && (e += ` lenis-stopped`),
        this.isLocked && (e += ` lenis-locked`),
        this.isScrolling && (e += ` lenis-scrolling`),
        this.isScrolling === `smooth` && (e += ` lenis-smooth`),
        e
      );
    }
    updateClassName() {
      (this.cleanUpClassName(),
        this.className.split(` `).forEach((e) => {
          this.rootElement.classList.add(e);
        }));
    }
    cleanUpClassName() {
      for (let e of Array.from(this.rootElement.classList))
        (e === `lenis` || e.startsWith(`lenis-`)) &&
          this.rootElement.classList.remove(e);
    }
  };
function St({ lenisRef: e, containerRef: t, contentRef: n }) {
  (0, L.useEffect)(() => {
    if (!(!t.current || !n.current))
      return (
        (document.body.style.overflow = `hidden`),
        (e.current = new xt({
          wrapper: t.current,
          content: n.current,
          orientation: `horizontal`,
          gestureOrientation: `both`,
          autoRaf: !1,
        })),
        e.current.stop(),
        () => {
          ((document.body.style.overflow = `initial`), e.current?.destroy());
        }
      );
  }, []);
}
var Ct = { velocity: 0.1 },
  $ = new O(),
  wt = new O(),
  Tt = new M(new D(0.03), new A({ transparent: !0 })),
  Et = class {
    options;
    target;
    targetHelper;
    currentHelper;
    originPosition;
    originRotation;
    oldBoneWorldPosition;
    oldBoneWorldRotation;
    restLength;
    _isFirstStep;
    ms;
    constructor(e, t = {}) {
      this.options = { ...Ct, ...t };
      let n = e.clone();
      (e.parent.add(n),
        n.add(e),
        (this.target = e),
        (this.targetHelper = Tt.clone()),
        t.scene && t.scene.add(this.targetHelper),
        (this.currentHelper = Tt.clone()),
        t.scene && t.scene.add(this.currentHelper),
        this.currentHelper.add(Tt.clone()),
        (this.currentHelper.children[0].position.y = -0.1),
        (this._isFirstStep = !0),
        (this.originPosition = e.position.clone()),
        (this.originRotation = e.rotation.clone()),
        (this.oldBoneWorldPosition = new O()),
        (this.oldBoneWorldRotation = new T()),
        this.target.getWorldPosition(this.oldBoneWorldPosition),
        this.target.getWorldQuaternion(this.oldBoneWorldRotation),
        (this.restLength = this.target.parent.position.length()));
    }
    reset() {
      ((this._isFirstStep = !0),
        this.target.position.copy(this.originPosition),
        this.target.rotation.copy(this.originRotation),
        this.target.updateWorldMatrix(!0, !1),
        this.target.getWorldPosition(this.oldBoneWorldPosition));
    }
    dispose() {
      this.reset();
      let e = this.target.parent,
        t = e.parent;
      (t.remove(e), t.add(this.target));
    }
    updateVelocity(e = 0) {
      this.options.velocity = e;
    }
    update(e = null) {
      if (!e)
        if (this.ms) {
          let t = performance.now();
          ((e = (t - this.ms) / 1e3), (this.ms = t));
        } else ((this.ms = performance.now()), (e = 16 / 1e3));
      let t = 1;
      if (
        ((e = Math.min(e, 100)),
        e > 0.01 && (t = 2),
        e >= 100 && (t = 25),
        !(e < 0.006))
      )
        for (let e = 0; e < t; e++) this.step(0.0085 * 100);
    }
    step(e) {
      (this.target.parent.updateWorldMatrix(!0, !1),
        this.targetHelper.position.copy(this.originPosition),
        this.target.parent.localToWorld(this.targetHelper.position),
        this._isFirstStep &&
          ((this._isFirstStep = !1),
          this.oldBoneWorldPosition.copy(this.targetHelper.position)),
        $.copy(this.oldBoneWorldPosition).lerp(
          this.targetHelper.position,
          Math.min(this.options.velocity * e, 0.99999),
        ),
        this.target.position.copy($),
        this.target.parent.worldToLocal(this.target.position),
        this.oldBoneWorldPosition.copy($));
      let t = this.target.parent.getWorldPosition(wt);
      (this.currentHelper.position.copy($),
        this.currentHelper.updateWorldMatrix(!0, !1),
        this.currentHelper.lookAt(t));
      let n = this.target.position.clone();
      (n.normalize(),
        this.target.up.set(0, 1, 0),
        this.target.quaternion.setFromUnitVectors(this.target.up, n),
        this.target.position.set(0, 0, 0),
        this.target.updateMatrix());
    }
  },
  Dt = {
    "the-mvp-crew": {
      model: `/__shopify/3d/models/7a3aea322de6bfc2/crewneck_3_.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/crewneck-diffuse.webp?v=1758468114`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/green-large-normal-tile.png?v=1758553121`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/crewneck-ao.webp?v=1758305692`,
      tiling: 16,
      normalStrength: 1,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 0.5,
      fresnelInject: 0,
      fresnelPower: 4,
    },
    "commerce-champion-tee": {
      model: `/__shopify/3d/models/d78312f9465c6d16/shirt-pocket-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/black-large-diffuse.png?v=1758471841`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/shirt-pocket-ao.webp?v=1758305202`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/green-large-normal-tile.png?v=1758553121`,
      tiling: 20,
      normalStrength: 1,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 0.4,
      fresnelInject: 0.3,
      fresnelPower: 3,
    },
    "power-on-tee": {
      model: `/__shopify/3d/models/d78312f9465c6d16/shirt-pocket-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/green-large-diffuse.jpg?v=1759759937`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/shirt-pocket-ao.webp?v=1758305202`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/green-large-normal-tile.png?v=1758553121`,
      tiling: 10,
      normalStrength: 1,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 0.6,
      fresnelInject: 0.3,
      fresnelPower: 4,
    },
    "front-runner-tee": {
      model: `/__shopify/3d/models/35c731e98a40dd56/shirt-no-pocket-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/white-large-diffuse.webp?v=1758473837`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/shirt-no-pocket-ao.webp?v=1758305536`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/green-large-normal-tile.png?v=1758553121`,
      tiling: 12,
      normalStrength: 0.5,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 1,
      fresnelInject: 0,
      fresnelPower: 4,
    },
    "velocity-long-sleeve-tee": {
      model: `/__shopify/3d/models/8ae14a5c1c4af242/long-sleeve-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/longsleeve-diffuse.webp?v=1758470135`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/longsleeve-ao.webp?v=1758305621`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/green-large-normal-tile.png?v=1758553121`,
      tiling: 12,
      normalStrength: 0.35,
      roughStrength: 10,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 1,
      fresnelInject: 0,
      fresnelPower: 4,
    },
    "sprint-quarter-zip": {
      model: `/__shopify/3d/models/55964ea432dd5579/zipper-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/zipper-diffuse.webp?v=1758477634`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/zipper-ao.webp?v=1758305447`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/green-large-normal-tile.png?v=1758553121`,
      tiling: 16,
      normalStrength: 1,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 0.4,
      fresnelInject: 0.4,
      fresnelPower: 2,
    },
    "power-moves-duffel": {
      model: `/__shopify/3d/models/732653e099880726/bag-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/bag-diffuse.webp?v=1758640355`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/bag-normal.webp?v=1758471224`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/bag-ao.webp?v=1758305771`,
      tiling: 12,
      normalStrength: 1,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.9,
      fresnelStrength: 0.5,
      fresnelInject: 0,
      fresnelPower: 3,
    },
    "shopify-moves-hat": {
      model: `/__shopify/3d/models/e680c58a236eefa6/cap-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/cap-diffuse_6e74e6b3-db29-4246-a394-8ec3397e50e6.png?v=1759697881`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/green-large-normal-tile.png?v=1758553121`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/ao-cap.webp?v=1758637305`,
      tiling: 8,
      normalStrength: 1,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 0.2,
      fresnelInject: 0,
      fresnelPower: 4,
    },
    "launch-pads": {
      model: `/__shopify/3d/models/a1692e467d0918b8/socks-no-material.glb`,
      diffuse: `/__shopify/s/files/1/0601/6676/6614/files/socks-diffuse.webp?v=1758639590`,
      normal: `/__shopify/s/files/1/0601/6676/6614/files/cotton-normal-tile.png?v=1758305404`,
      ao: `/__shopify/s/files/1/0601/6676/6614/files/socks-ao.webp?v=1758639590`,
      tiling: 10,
      normalStrength: 1,
      roughStrength: 1,
      aoStrength: 1,
      wiggleVelocity: 0.8,
      fresnelStrength: 1,
      fresnelInject: 0,
      fresnelPower: 4,
    },
  };
for (const [handle, color] of [
  [`the-mvp-crew`, `black`], [`sprint-quarter-zip`, `white`], [`velocity-long-sleeve-tee`, `burgundy`],
  [`front-runner-tee`, `pink`], [`power-on-tee`, `navy`], [`commerce-champion-tee`, `yellow`],
  [`shopify-moves-hat`, `black`], [`power-moves-duffel`, `white`], [`launch-pads`, `burgundy`],
]) {
  Dt[handle] = { ...Dt[`front-runner-tee`], model: `/c4c/models/c4c-crewneck-${color}.glb`, diffuse: `/c4c/tee-texture-${color}.png`, ao: null, normal: null, tiling: 1, roughStrength: 1, fresnelStrength: 0.12, fresnelInject: 0, fresnelPower: 3 };
}
var Ot = `
            uniform vec2 u_resolution;
            uniform float u_time;
            uniform sampler2D u_texture;
            uniform bool u_hover;
            uniform float u_hoverProgress;
            varying vec2 vUv;
            #define PI 3.14159265359
            #define TWO_PI (PI * 2.0)
            #define R u_resolution
            #define ratio (R.x / R.y)
            float random(float x) {
              return fract(sin(x) * 1e4);
            }
            float random(vec2 st) {
              return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
            }
            float box(vec2 p, vec2 size, float radius) {
              vec2 q = abs(p) - size + radius;
              return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
            }
            float ease(float t, float power) {
              if (t < 0.5) {
                return 0.5 * pow(2.0 * t, power);
              } else {
                return 1.0 - 0.5 * pow(2.0 * (1.0 - t), power);
              }
            }
            const vec3 green = vec3(0.000, 0.478, 0.365);
            const vec3 beige = vec3(0.933, 0.925, 0.886);
            vec3 palette(float x) {
              return mix(green, beige, x);
            }
            vec3 irri(float x) {
              vec3 a = vec3(0.5);
              vec3 b = vec3(0.5);
              vec3 c = vec3(1.0);
              vec3 d = vec3(0.0, 0.334, 0.667);
              return a + b * cos(6.28318 * (c * x + d));
            }
            vec3 fakeReflection(vec2 uv, vec2 size, float time) {
              vec2 reflPos = uv * 1.0;
              float loop = time * PI * 2.0 * 0.1;
              float moveX = loop * R.x * 0.001;
              float moveY = loop * R.y * 0.001;
              float sweep = sin(reflPos.x - reflPos.y + moveX + moveY + loop) * 0.5 + 0.5;
              float refl = pow(sweep, 6.0) * 0.25;
              return refl * mix(beige, vec3(0.75), sweep);
            }
            void main(void) {
              vec2 uv = mix(vec2(vUv.x, 1.0 - vUv.y), vUv, float(gl_FrontFacing));
              vec2 coords = uv - 0.5;
              coords.x *= ratio;
              float alpha = 0.0;
              vec2 halfSize = vec2(0.5 * ratio, 0.5);
              float d = box(coords, halfSize, 0.025);
              float ddxy = fwidth(d);
              alpha = smoothstep(0.0, ddxy, d);
              vec3 color = gl_FrontFacing
                ? 1.0 - mix(beige, green, min(u_hoverProgress * (2.0 + (1.0 - uv.x)), 1.0))
                : mix(
                    green,
                    vec3(0.2) + random(gl_FragCoord.xy) * 0.1 * (1.0 - length(coords)),
                    min(u_hoverProgress * (2.0 + (1.0 - uv.x)), 1.0)
                  );
              vec4 text = texture2D(u_texture, uv);
              color = mix(color, text.rgb, text.a);
              vec3 reflection = fakeReflection(coords, halfSize, u_time) * 2.5;
              if (!gl_FrontFacing) {
                color += reflection;
                float glowWidth = 0.02;
                float glow = 1.0 - smoothstep(0.0, glowWidth, abs(d));
                glow *= 1.8;
                vec3 glowColor = glow * palette(sin(PI * 4.0 + u_time * 0.5 + uv.x + uv.y * 2.0) * 0.5 + 0.5);
                color += glowColor;
                // alpha += glow;
              }
              vec4 front = vec4(color, 1.0 - alpha);
              vec4 back = vec4(1.0 - color, 1.0 - alpha);
              vec4 render = mix(back, front, u_hoverProgress);
              gl_FragColor = render;
            }`,
  kt = `
            varying vec2 vUv;
            uniform float u_hoverProgress;
            uniform vec2 u_resolution;
            #define PI ${Math.PI}
            mat4 rotationX(float angle) {
              return mat4(
                1.0, 0, 0, 0,
                0, cos(angle), -sin(angle), 0,
                0, sin(angle),  cos(angle), 0,
                0, 0, 0, 1
              );
            }
            void main() {
              vUv = uv;
              vec4 pos = vec4(position, 1.0);
              float twistProgress = clamp((u_hoverProgress * 2.0 - uv.x), 0.0, 1.0);
              pos *= rotationX(twistProgress * PI * 1.0);
              gl_Position = projectionMatrix * modelViewMatrix * pos;
            }`,
  At = `
            uniform vec2 uMouse;
            uniform vec2 uMeshSize;
            uniform vec2 uTextureSize;
            uniform bool uIsOver;
            uniform float uScrollVelocity;
            uniform float uSlices;
            uniform sampler2D uTexture;
            varying vec2 vUv;
            vec2 coords(vec2 uv, vec2 size, vec2 resolution) {
              vec2 ratio = vec2(
                min((resolution.x / resolution.y) / (size.x / size.y), 1.0),
                min((resolution.y / resolution.x) / (size.y / size.x), 1.0)
              );
              return vec2(
                uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
                uv.y * ratio.y + (1.0 - ratio.y) * 0.5
              );
            }
            void main() {
              vec2 coords = coords(vUv, uTextureSize, uMeshSize);
              vec2 slices = vec2(16.,1.);
              float angle = .65;
              float chevronY = fract(coords.y*slices.y);
              float o = mix(0.,angle,(mod(coords.y*slices.y,1.)>0.5f)?chevronY:1.-chevronY);
              float d = -floor((coords.x  - (o * .5))*slices.x)/slices.x * 2.;
              float scroll = abs(uScrollVelocity) * .5;
              // vec3 c = vec3(d);
              vec3 color = texture2D(uTexture, vec2(coords.x + d * scroll,coords.y)).rgb;
              gl_FragColor = vec4(color, 1.0);
            }`;
function jt({
  mobile: e,
  lenisRef: t,
  contentRef: n,
  shopAllButtonRef: r,
  scrollProgressRef: i,
  hasWebGL2: a,
}) {
  let { isModalOpen: o } = u(),
    s = (0, L.useRef)(!1),
    c = (0, L.useRef)(0),
    l = (0, L.useRef)({ x: 0, y: 0, pressed: !1 }),
    d = (0, L.useRef)(null),
    f = (0, L.useRef)(o),
    p = new N(),
    m = (0, L.useRef)(!1),
    g = (0, L.useRef)(``),
    _ = (0, L.useRef)(``),
    v = (0, L.useRef)(0),
    y = (0, L.useRef)(null),
    b = (0, L.useRef)(null);
  (0, L.useEffect)(() => {
    f.current = o;
  }, [o]);
  let x = {
    targetFPS: 60,
    rootBoneName: `Bone`,
    camera: { FOV: 70, near: 0.2, far: 2 },
    dracoPath: `https://www.unpkg.com/three@0.157.0/examples/jsm/libs/draco/`,
    viewportMargins: { mobile: 200, desktop: 400 },
    lerpAlpha: { mobile: 0.4, desktop: 0.6 },
  };
  (0, L.useEffect)(() => {
    if (!a) {
      let e;
      function n(r) {
        (t.current?.raf(r), (e = requestAnimationFrame(n)));
      }
      return (
        (e = requestAnimationFrame(n)),
        () => {
          cancelAnimationFrame(e);
        }
      );
    }
    let o = window.innerWidth,
      u = window.innerHeight,
      S = 1e3 / x.targetFPS,
      C = Ue(),
      w = [],
      T = [],
      D = window.devicePixelRatio || 2,
      A = new _e(),
      N = new ae(x.camera.FOV, o / u, C * x.camera.near, C * x.camera.far);
    ((N.position.z = C), (y.current ||= new ne()), (b.current ||= new j()));
    let P = new me({
      antialias: !0,
      alpha: !0,
      powerPreference: `high-performance`,
    });
    (P.setSize(window.innerWidth, window.innerHeight),
      P.setPixelRatio(D),
      (P.toneMapping = 4),
      (P.toneMappingExposure = 1.05),
      (P.outputColorSpace = E),
      (P.domElement.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 50;
    `),
      document.body.appendChild(P.domElement));
    let F = new be();
    F.setDecoderPath(x.dracoPath);
    let I = new ye(p);
    I.setDRACOLoader(F);
    let ve = new ce(),
      xe = new ue(16777215, 0.55);
    A.add(xe);
    let L = new te(16777215, 4473924, 0.7);
    (L.position.set(0, 0, 0), A.add(L));
    let R = new oe(16777215, 1.05);
    (R.position.set(3, 5, 2), A.add(R));
    let z = new oe(16777215, 0.55);
    (z.position.set(3, 3, -2),
      A.add(z),
      (p.onProgress = (e, t, n) => {
        (t / n) * 100 == 100 &&
          (console.log(`Loading completed`), (m.current = !0), Se());
      }));
    function Se() {
      n.current &&
        [
          ...n.current.querySelectorAll(`.performance-pack__shoppable-picture`),
        ].forEach((t) => {
          let n = new Image();
          if (e || o < h.SIZE_SM) {
            let e = t.querySelector(`img`);
            e && (n.src = e.src);
          } else {
            let e = t.querySelector(`source`);
            e && (n.src = e.srcset);
          }
        });
    }
    let Ce = [...n.current.querySelectorAll(`.model-placeholder`)],
      B = [],
      we = x.rootBoneName;
    function Te() {
      return Promise.all(Ce.map((e) => Ee(e)));
    }
    function Ee(e) {
      let t = e.dataset.modelHandle;
      if (!t) return Promise.resolve(null);
      let n = Dt[t];
      if (!n || !n.model) return Promise.resolve(null);
      let r = n.model,
        i = n.wiggleVelocity;
      return new Promise((n, a) => {
        let o = e.getBoundingClientRect();
        I.load(
          r,
          (r) => {
            let a = De(r, t);
            return n(
              a
                ? {
                    name: t,
                    placeholder: e,
                    mesh: a,
                    originalMeshSize: new O(0, 0, 0),
                    bounds: {
                      top: o.top,
                      left: o.left,
                      width: o.width,
                      height: o.height,
                    },
                    wiggle: { rootBone: null, bones: [], velocity: i },
                    visible: !0,
                  }
                : null,
            );
          },
          void 0,
          (e) => a(e),
        );
      });
    }
    function De(e, t) {
      let n = Dt[t];
      if (!n) return;
      let r = e.scene,
        i = new ce(),
        a = n.diffuse ? i.load(n.diffuse) : null;
      a && ((a.colorSpace = E), (a.flipY = !1));
      let o = n.normal ? i.load(n.normal) : null;
      if (o) {
        ((o.flipY = !1), (o.wrapS = ie), (o.wrapT = ie), (o.needsUpdate = !0));
        let e = n.tiling ?? 1;
        o.repeat.set(e, e);
      }
      let s = n.ao ? i.load(n.ao) : null;
      return (
        s && (s.flipY = !1),
        r.traverse((e) => {
          if (!(e instanceof M)) return;
          let t = e;
          t.renderOrder = 1;
          let r = a || null,
            i = o || null,
            c = s || null,
            l = n.roughStrength ?? 1,
            u = n.normalStrength ?? 1,
            d = n.aoStrength ?? 1,
            f = n.fresnelStrength ?? 1,
            p = n.fresnelInject ?? 0,
            m = n.fresnelPower ?? 4,
            h = new pe({
              map: r,
              normalMap: i,
              aoMap: c,
              aoMapIntensity: d,
              roughness: l,
              metalness: 0,
              envMapIntensity: 0,
              transparent: !1,
              side: 2,
            });
          ((h.onBeforeCompile = (e) => {
            ((e.uniforms.uHover = { value: 0 }),
              (e.uniforms.uFresnelPower = { value: m }),
              (e.uniforms.uFresnelIntensity = { value: f }),
              (e.uniforms.uFresnelInjection = { value: p }),
              (e.uniforms.uFresnelColor = { value: new ge(1, 0.937, 0.804) }),
              (e.uniforms.uHoverProgress = { value: 0 }),
              (h.userData.shaderUniforms = e.uniforms),
              (e.fragmentShader = e.fragmentShader.replace(
                `#include <common>`,
                `#include <common>
uniform float uHover;
uniform float uHoverProgress;
uniform float uFresnelPower;
uniform float uFresnelIntensity;
uniform float uFresnelInjection;
uniform vec3 uFresnelColor;`,
              )),
              (e.fragmentShader = e.fragmentShader.replace(
                `#include <lights_fragment_end>`,
                `#include <lights_fragment_end>
#if 1
{
  vec3 viewDir = normalize(-vViewPosition);
  float ndotv = abs(dot(normalize(normal), viewDir));
  float fresnelShape = pow(1.0 - ndotv, uFresnelPower) * uFresnelIntensity;
  float fresnelStrength = clamp(uFresnelInjection + uHoverProgress, 0.0, 1.0);
  totalEmissiveRadiance += uFresnelColor * fresnelShape * fresnelStrength;
}
#endif`,
              )));
          }),
            h.normalMap && (h.normalScale = new j(u, u)),
            (t.material = h),
            (t.material.needsUpdate = !0));
        }),
        r
      );
    }
    function V(e) {
      _.current !== e &&
        ((_.current = e || ``),
        B.forEach((e) => {
          let t = e.name === _.current;
          e.mesh &&
            e.mesh.traverse((e) => {
              !(e instanceof M) ||
                !e.material ||
                (Array.isArray(e.material) ? e.material : [e.material]).forEach(
                  (e) => {
                    let n = e?.userData?.shaderUniforms;
                    n && n.uHover && (n.uHover.value = +!!t);
                  },
                );
            });
        }));
    }
    function Oe(e) {
      let t = 4 * e,
        n = 6 * e;
      B.forEach((e) => {
        if (!e.mesh || !e.visible) return;
        let r = e.name === _.current;
        e.mesh.traverse((e) => {
          !(e instanceof M) ||
            !e.material ||
            (Array.isArray(e.material) ? e.material : [e.material]).forEach(
              (e) => {
                let i = e?.userData?.shaderUniforms;
                if (i && i.uHoverProgress) {
                  let e = i.uHoverProgress.value + (r ? t : -n);
                  i.uHoverProgress.value = Math.max(0, Math.min(1, e));
                }
              },
            );
        });
      });
    }
    function ke() {
      try {
        let e = [];
        (B.forEach((t) => {
          let n = t.mesh,
            r = {
              mesh: n,
              visible: n.visible,
              frustumCulled: n.frustumCulled,
              materials: [],
            };
          (n.traverse((e) => {
            if (e instanceof M && e.material)
              if (Array.isArray(e.material))
                e.material.forEach((e) => {
                  (r.materials.push({
                    mat: e,
                    colorWrite: e.colorWrite,
                    depthWrite: e.depthWrite,
                  }),
                    (e.colorWrite = !1),
                    (e.depthWrite = !1));
                });
              else {
                let t = e.material;
                (r.materials.push({
                  mat: t,
                  colorWrite: t.colorWrite,
                  depthWrite: t.depthWrite,
                }),
                  (t.colorWrite = !1),
                  (t.depthWrite = !1));
              }
          }),
            (n.visible = !0),
            (n.frustumCulled = !1),
            e.push(r));
        }),
          B.forEach((e) => {
            e.mesh.traverse((e) => {
              let t = e;
              t.skeleton && t.skeleton.update();
            });
          }),
          P.compile(A, N),
          P.render(A, N),
          e.forEach((e) => {
            ((e.mesh.frustumCulled = e.frustumCulled),
              (e.mesh.visible = e.visible),
              e.materials.forEach(
                ({ mat: e, colorWrite: t, depthWrite: n }) => {
                  ((e.colorWrite = t), (e.depthWrite = n));
                },
              ));
          }),
          t.current && H(t.current.animatedScroll || 0),
          console.log(`warmupProductModels done`));
      } catch (e) {
        console.warn(`warmupProductModels failed:`, e);
      }
    }
    function Ae(e) {
      e.forEach((e, t) => {
        if (!e || !e.mesh) return;
        ((e.name = `model-group-${t + 1}`),
          (e.mesh.name = `model-group-${t + 1}`));
        let n = new de().setFromObject(e.mesh, !0),
          r = new O();
        (n.getSize(r), e.originalMeshSize.set(r.x, r.y, r.z));
        let i = e.bounds.width / Math.max(r.x, r.y, r.z);
        (e.mesh.scale.set(i, i, i),
          (e.mesh.rotation.y =
            t % 2 ? (-Math.PI / 20) * (t % 3) : (Math.PI / 20) * (t % 3)),
          e.mesh.position.set(
            e.bounds.left + e.bounds.width / 2 - o / 2,
            -e.bounds.top - e.bounds.height / 2 + u / 2,
            0,
          ),
          A.add(e.mesh),
          (e.mesh.visible = !0));
        let a = e.placeholder.querySelector(`img`);
        a &&
          ((a.style.opacity = `0`),
          (a.style.visibility = `hidden`),
          (a.style.pointerEvents = `none`));
        let s = e.placeholder.querySelector(`.skeleton-model-placeholder`);
        s &&
          ((s.style.opacity = `0`),
          (s.style.visibility = `hidden`),
          (s.style.pointerEvents = `none`));
        let c = null;
        e.mesh.traverse((e) => {
          e instanceof re && e.skeleton && (c = e.skeleton);
        });
        let l = c;
        (l &&
          ((e.wiggle.rootBone = e.mesh.getObjectByName(we) ?? null),
          l.bones.forEach((t) => {
            t.name !== we &&
              e.wiggle.bones.push(new Et(t, { velocity: e.wiggle.velocity }));
          })),
          B.push(e));
      });
    }
    function je(e, t) {
      let n = b.current,
        r = y.current;
      ((n.x = (e / window.innerWidth) * 2 - 1),
        (n.y = -(t / window.innerHeight) * 2 + 1),
        r.setFromCamera(n, N));
      let i = B.filter((e) => e.visible).map((e) => e.mesh),
        a = r.intersectObjects(i);
      if (a.length === 0) return ``;
      let o = a[0].object;
      if (o.name === `image-mesh`) return ``;
      for (; o.parent && !o.name.includes(`model-group`);) o = o.parent;
      return o?.name || ``;
    }
    function H(t) {
      let n = e ? x.viewportMargins.mobile : x.viewportMargins.desktop,
        r = t - n,
        i = t + o + n;
      B.forEach((e) => {
        let t = e.bounds.left,
          n = e.bounds.left + e.bounds.width > r && t < i;
        n !== e.visible && ((e.visible = n), e.mesh && (e.mesh.visible = n));
      });
    }
    let U = () => {
      t.current && H(t.current.animatedScroll || 0);
    };
    function Me() {
      t.current &&
        B.forEach((n) => {
          n.visible &&
            n.mesh.position.lerp(
              new O(
                -t.current.animatedScroll +
                  n.bounds.left +
                  n.bounds.width / 2 -
                  o / 2,
                -n.bounds.top - n.bounds.height / 2 + u / 2,
                0,
              ),
              e ? x.lerpAlpha.mobile : x.lerpAlpha.desktop,
            );
        });
    }
    function Ne() {
      let t = o / 2,
        n = k.degToRad(75),
        r = e ? x.lerpAlpha.mobile : x.lerpAlpha.desktop;
      B.forEach((e) => {
        if (!e.mesh || !e.visible) return;
        let i = k.clamp(e.mesh.position.x / t, -1, 1) * n;
        e.mesh.rotation.y = k.lerp(e.mesh.rotation.y, i, r);
      });
    }
    function Pe() {
      B.forEach((e) => {
        let n = e.placeholder.getBoundingClientRect();
        ((e.bounds.top = n.top),
          (e.bounds.left = n.left),
          (e.bounds.width = n.width),
          (e.bounds.height = n.height));
        let r =
          e.bounds.width /
          Math.max(
            e.originalMeshSize.x,
            e.originalMeshSize.y,
            e.originalMeshSize.z,
          );
        (e.mesh.scale.set(r, r, r),
          (e.mesh.position.x =
            -(t.current?.animatedScroll ?? 0) +
            e.bounds.left +
            e.bounds.width / 2 -
            o / 2),
          (e.mesh.position.y = -e.bounds.top - e.bounds.height / 2 + u / 2));
      });
    }
    let W = [...n.current.querySelectorAll(`.image-placeholder`)],
      Fe = new Map(),
      G = null,
      K = [...n.current.querySelectorAll(`.button-placeholder`)];
    function q() {
      w = W.map((e) => {
        let t = e.querySelector(`img`);
        if (!t) return null;
        let n = ve.load(t.src),
          r = t.getBoundingClientRect(),
          i = r.width,
          a = r.height,
          o = new he(1, 1, 1, 1),
          s = Math.floor(r.height / 6),
          c = new M(
            o,
            new ee({
              uniforms: {
                uMouse: { value: new j(0.5, 0.5) },
                uMeshSize: { value: new j(i, a) },
                uTextureSize: { value: new j(t.naturalWidth, t.naturalHeight) },
                uIsOver: { value: !1 },
                uSlices: { value: s },
                uScrollVelocity: { value: 0 },
                uTexture: { value: n },
              },
              vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
              fragmentShader: At,
              transparent: !0,
            }),
          );
        return (
          c.scale.set(r.width, r.height, 1),
          (c.name = `image-mesh`),
          A.add(c),
          (t.style.pointerEvents = `none`),
          (t.style.opacity = `0`),
          {
            img: t,
            mesh: c,
            bounds: {
              top: r.top,
              left: r.left,
              width: r.width,
              height: r.height,
            },
            baseSlices: s,
            visible: !0,
          }
        );
      }).filter((e) => e !== null);
    }
    function Ie() {
      let t = e ? x.viewportMargins.mobile : x.viewportMargins.desktop;
      ((G = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            let t = Fe.get(e.target);
            if (!t) return;
            let n = e.isIntersecting;
            ((t.visible = n), t.mesh && (t.mesh.visible = n));
          });
        },
        { root: null, rootMargin: `0px ${t}px 0px ${t}px`, threshold: 0 },
      )),
        W.forEach((e) => {
          G.observe(e);
        }));
    }
    function J() {
      G &&= (G.disconnect(), null);
    }
    function Le() {
      t.current &&
        w.forEach((e) => {
          if (!e.visible) return;
          let n = t.current.actualScroll + t.current.velocity;
          ((e.mesh.position.x =
            -n + e.bounds.left + e.bounds.width / 2 - o / 2),
            (e.mesh.position.y = -e.bounds.top - e.bounds.height / 2 + u / 2));
        });
    }
    let Y = new WeakMap();
    function Re() {
      if (!t.current) return;
      let e = t.current.velocity;
      Math.abs(e) < 0.001 ||
        w.forEach((t) => {
          if (!t.visible) return;
          Y.has(t) || Y.set(t, 0);
          let n = Math.abs(e) < 0.001 ? 0 : e / 100,
            r = Y.get(t) ?? 0,
            i = r + (n - r) * 0.15;
          ((t.mesh.material.uniforms.uScrollVelocity.value = i), Y.set(t, i));
        });
    }
    async function X() {
      await Promise.all([
        document.fonts.load(`16px "Fraktion"`),
        document.fonts.ready,
      ]);
      let e = K[0].getBoundingClientRect(),
        t = window.devicePixelRatio || 2,
        n = document.createElement(`canvas`);
      ((n.width = Math.max(1, Math.round(e.width * t))),
        (n.height = Math.max(1, Math.round(e.height * t))));
      let r = n.getContext(`2d`);
      if (!r) return;
      (r.clearRect(0, 0, n.width, n.height),
        r.translate(n.width / 2, n.height / 2),
        r.scale(t, t),
        (r.font = `16px Fraktion`),
        (r.textAlign = `center`),
        (r.textBaseline = `middle`),
        (r.fillStyle = `#FFF`),
        r.fillText(`QUICK VIEW`, 0, 0));
      let i = new fe(n);
      ((i.needsUpdate = !0),
        (i.minFilter = se),
        (i.magFilter = se),
        (i.generateMipmaps = !1),
        (i.wrapS = le),
        (i.wrapT = le),
        (i.colorSpace = E),
        (T = K.map((e) => {
          let t = e.getBoundingClientRect(),
            n = new M(
              new he(t.width, t.height, 64, 1),
              new ee({
                uniforms: {
                  u_hover: { value: !1 },
                  u_hoverProgress: { value: 0 },
                  u_texture: { value: i },
                  u_time: { value: 0 },
                  u_resolution: { value: new j(t.width, t.height) },
                },
                vertexShader: kt,
                fragmentShader: Ot,
                transparent: !0,
                depthTest: !1,
                depthWrite: !1,
                side: 2,
              }),
            );
          return (
            n.position.set(
              t.left + t.width / 2 - o / 2,
              -t.top - t.height / 2 + u / 2,
              0,
            ),
            A.add(n),
            (e.style.opacity = `0`),
            {
              button: e,
              mesh: n,
              bounds: {
                top: t.top,
                left: t.left,
                width: t.width,
                height: t.height,
              },
            }
          );
        })));
    }
    function ze() {
      t.current &&
        T.forEach((e) => {
          e.mesh.position.set(
            -t.current.animatedScroll +
              e.bounds.left +
              e.bounds.width / 2 -
              o / 2,
            -e.bounds.top - e.bounds.height / 2 + u / 2,
            0,
          );
        });
    }
    function Be(e) {
      let t = e * 3;
      T.forEach((e) => {
        let { button: n, mesh: r } = e,
          { material: i } = r,
          { u_time: a, u_hover: o, u_hoverProgress: s } = i.uniforms,
          c = n.matches(`:hover`);
        i &&
          i.uniforms &&
          ((a.value += t),
          (o.value = c),
          (s.value = Math.max(0, Math.min(1, s.value + (c ? 0.05 : -0.05)))));
      });
    }
    function Ve() {
      (w.forEach((e) => {
        let t = e.img.getBoundingClientRect();
        ((e.bounds.top = t.top),
          (e.bounds.left = t.left),
          (e.bounds.width = t.width),
          (e.bounds.height = t.height),
          e.mesh.scale.set(t.width, t.height, 1));
      }),
        T.forEach((e) => {
          let t = e.button.getBoundingClientRect();
          ((e.bounds.top = t.top),
            (e.bounds.left = t.left),
            (e.bounds.width = t.width),
            (e.bounds.height = t.height));
        }));
    }
    async function He() {
      console.log(`start to load models`);
      try {
        (console.log(`Loading product models...`),
          Ae(await Te()),
          ke(),
          !e && o > h.SIZE_MD && (q(), Ie(), X()));
      } catch (e) {
        (console.error(`Error loading one or more models:`, e),
          console.error(`Error details:`, e instanceof Error ? e.message : e));
      }
    }
    function Ue() {
      return o < h.SIZE_MD ? h.SIZE_LG : h.SIZE_XL;
    }
    function We() {
      ((o = window.innerWidth),
        (u = window.innerHeight),
        (C = Ue()),
        P.setSize(o, u));
      let e = D;
      (P.getPixelRatio() !== e && P.setPixelRatio(e),
        (N.aspect = o / u),
        (N.fov = 2 * Math.atan(u / 2 / C) * (180 / Math.PI)),
        (N.near = C * x.camera.near),
        (N.far = C * x.camera.far),
        N.updateProjectionMatrix());
    }
    function Ge() {
      (t.current?.scrollTo(0, { immediate: !0 }), Pe(), Ve());
    }
    function Z(n) {
      let a = n - v.current;
      if (a < S) {
        requestAnimationFrame(Z);
        return;
      }
      let s = Math.min(a, S * 2);
      if (((v.current = n - (a % S)), t.current?.raf(n), m.current)) {
        let n = Math.min(s / 1e3, 1 / x.targetFPS);
        (f.current ||
          (Me(),
          Ne(),
          Oe(n),
          !e && o > h.SIZE_MD && (Le(), Re(), ze(), Be(n)),
          B.forEach((e) => {
            e.visible && e.wiggle.bones.forEach((e) => e.update());
          })),
          r.current &&
            o > h.SIZE_MD &&
            t.current &&
            (r.current.style.transform = `rotate(${t.current.animatedScroll / 10}deg)`),
          i.current &&
            t.current &&
            (i.current.style.width = `${t.current.progress * 100}%`));
        let a = D;
        P.getPixelRatio() !== a && P.setPixelRatio(a);
      }
      (P.render(A, N), requestAnimationFrame(Z));
    }
    function Ke() {
      (A.traverse((e) => {
        e instanceof M &&
          (e.geometry.dispose(),
          Array.isArray(e.material)
            ? e.material.forEach((e) => e.dispose())
            : e.material.dispose());
      }),
        P.dispose());
    }
    let qe = (e) => {
        s.current && e.preventDefault();
      },
      Je = (e) => {
        if (f.current) return;
        let t = je(e.clientX, e.clientY);
        if (!t) return;
        ((g.current = t), V(t));
        let n = B.find((e) => e.name === t && e.name !== `model-group-3`);
        (n &&
          n.wiggle &&
          n.wiggle.bones &&
          n.wiggle.bones.forEach((e) =>
            e.updateVelocity(n.wiggle.velocity - 0.4),
          ),
          (s.current = !0),
          (c.current = e.clientX),
          document.addEventListener(`touchmove`, qe, { passive: !1 }));
      },
      Ye = () => {
        if (!f.current) {
          if (s.current && g.current) {
            let e = B.find(
              (e) => e.name === g.current && e.name !== `model-group-3`,
            );
            e &&
              e.wiggle &&
              e.wiggle.bones &&
              e.wiggle.bones.forEach((t) =>
                t.updateVelocity(e.wiggle.velocity),
              );
          }
          ((s.current = !1), document.removeEventListener(`touchmove`, qe));
        }
      },
      Xe = (t) => {
        if (!f.current) {
          if (
            ((l.current.x = t.clientX), (l.current.y = t.clientY), s.current)
          ) {
            let n =
                ((t.clientX - c.current) / o) * (e ? Math.PI * 2 : Math.PI * 4),
              r = B.find((e) => e.name === g.current);
            (r && r.wiggle.rootBone && (r.wiggle.rootBone.rotation.z -= n),
              (c.current = t.clientX),
              V(g.current));
            return;
          }
          V(je(t.clientX, t.clientY));
        }
      },
      Ze = () => {
        (We(), Ge());
      };
    function Qe() {
      (window.addEventListener(`pointerdown`, Je),
        window.addEventListener(`pointerup`, Ye),
        window.addEventListener(`pointermove`, Xe),
        window.addEventListener(`resize`, Ze),
        t.current &&
          typeof t.current.on == `function` &&
          t.current.on(`scroll`, U));
    }
    function $e() {
      (window.removeEventListener(`pointerdown`, Je),
        window.removeEventListener(`pointerup`, Ye),
        window.removeEventListener(`pointermove`, Xe),
        window.removeEventListener(`resize`, Ze),
        t.current &&
          typeof t.current.off == `function` &&
          t.current.off(`scroll`, U));
    }
    return (
      We(),
      He(),
      Qe(),
      (d.current = requestAnimationFrame(Z)),
      () => {
        (Ke(),
          J(),
          $e(),
          document.body.removeChild(P.domElement),
          d.current !== null && cancelAnimationFrame(d.current));
      }
    );
  }, [e, a]);
}
var Mt = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/noise-Q6CzNatq.png`,
  Nt = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/stripe-DqAckz6F.webp`;
function Pt(e, t, n) {
  y.registerPlugin(P);
  let { width: r } = d(),
    i = (0, L.useRef)(null);
  ((0, L.useEffect)(() => {
    let r = t.current,
      a = n.current,
      o = e.current;
    if (!a || !o || !r) return;
    let s = () => {
      let e = o.animatedScroll || 0;
      a.style.backgroundPosition = `${-e * 0.4}px 50%`;
    };
    (s(), o.on(`scroll`, s));
    let c = y.context(() => {
      let e = y.timeline({
        delay: 1,
        repeat: -1,
        repeatDelay: 5,
        defaults: { ease: `expo.inOut` },
        yoyo: !0,
      });
      (e
        .to(`.r1`, { left: `142%`, duration: 1.75, delay: 1 })
        .to(`.r2`, { top: `142%`, duration: 1.75 }, `>5`)
        .to(`.r3`, { left: `142%`, duration: 1.75 }, `>5`),
        (i.current = e));
    }, r);
    return () => {
      (o.off(`scroll`, s), c.revert(), (i.current = null));
    };
  }, []),
    (0, L.useEffect)(() => {
      let n = e?.current,
        i = t.current;
      if (!n || !i) return;
      let a = i.querySelectorAll(`.performance-pack__shoppable-image`),
        o = [],
        s = () => P.update();
      if (
        (n.on(`scroll`, s),
        a.forEach((e) => {
          let t =
            e.getBoundingClientRect().left > window.innerWidth / 2 ? -18 : 18;
          y.set(e, { xPercent: t, scale: 1 });
          let n = y.to(e, {
            xPercent: -t * 0.8,
            scale: 1.2,
            scrollTrigger: {
              trigger: e,
              scroller: i,
              start: () => `left+=${e.offsetWidth * 0.25} right`,
              end: () =>
                `right+=${e.offsetWidth * 0.5} left-=${e.offsetWidth * 0.5}`,
              horizontal: !0,
              scrub: !0,
              invalidateOnRefresh: !0,
            },
          });
          o.push(n);
        }),
        !r || r < h.SIZE_MD)
      )
        return;
      let c = i.querySelectorAll(`.performance-pack__ticker-container`),
        l = [],
        u = 0;
      c.forEach((e) => {
        let t = e.querySelector(
            `.performance-pack__ticker-content`,
          ).clientWidth,
          i = y.utils.wrap(-t, 0),
          a = y.quickTo(e, `x`, {
            duration: 1,
            ease: `power3`,
            modifiers: { x: y.utils.unitize(i) },
          });
        (y.ticker.add(o), l.push(o));
        function o(e, t) {
          ((u -= (n.velocity / 10 + t / 50) * (r / 3e3)), a(u));
        }
      });
      let d = Array.from(
        i.querySelectorAll(`.performance-pack__product-name-and-price`),
      );
      if (!d.length) return;
      let f = new WeakMap(),
        p = [],
        m = (e) => {
          let t = f.get(e)?.tl;
          if (t) return t;
          let n = e.querySelector(`.performance-pack__product-name`);
          n && Ft(n);
          let r = e.querySelectorAll(`.performance-pack__product-name-letter`);
          ((t = y
            .timeline({
              paused: !0,
              defaults: { duration: 0.5, ease: `power2.inOut` },
            })
            .to(r, { yPercent: 100, stagger: { each: 0.03, from: `random` } })),
            p.push(t));
          let i = f.get(e) || {};
          return (f.set(e, { ...i, tl: t }), t);
        },
        g = (e) => {
          e.forEach((e) => {
            if (e.isIntersecting && !f.get(e.target)?.active) {
              let t = m(e.target);
              t && t.play();
              let n = f.get(e.target) || {};
              f.set(e.target, { ...n, active: !0 });
            }
          });
        },
        _ = (e) => {
          e.forEach((e) => {
            let t = !!f.get(e.target)?.active;
            if (!e.isIntersecting && t) {
              let t = m(e.target);
              t && t.reverse();
              let n = f.get(e.target) || {};
              f.set(e.target, { ...n, active: !1 });
            }
          });
        },
        v = new IntersectionObserver(g, {
          root: i,
          rootMargin: `0px -45% 0px -45%`,
          threshold: 0,
        }),
        b = new IntersectionObserver(_, {
          root: i,
          rootMargin: `0px 20% 0px 20%`,
          threshold: 0,
        });
      return (
        d.forEach((e) => {
          (v.observe(e), b.observe(e));
        }),
        () => {
          (n.off(`scroll`, s),
            o.forEach((e) => {
              (e.scrollTrigger && e.scrollTrigger.kill(), e.kill());
            }),
            l.forEach((e) => y.ticker.remove(e)),
            v.disconnect(),
            b.disconnect(),
            p.forEach((e) => e.revert()));
        }
      );
    }, [r]));
}
function Ft(e) {
  let t = e.dataset.productName ?? ``;
  e.innerHTML = ``;
  for (let n of t)
    if (n === ` `) {
      let t = document.createElement(`span`);
      ((t.innerHTML = `&nbsp;`), e.appendChild(t));
    } else {
      let t = document.createElement(`span`);
      t.className = `performance-pack__product-name-letter inline-block relative`;
      let r = document.createElement(`span`);
      r.textContent = n;
      let i = document.createElement(`span`);
      ((i.textContent = n),
        (i.className = `absolute bottom-[100%] left-0`),
        t.appendChild(r),
        t.appendChild(i),
        e.appendChild(t));
    }
}
var It = () => [
    {
      rel: `stylesheet`,
      href: `/__external/unpkg.com/lenis@1.3.1/dist/lenis.css`,
    },
    { rel: `stylesheet`, href: F },
    { rel: `stylesheet`, href: xe },
  ],
  Lt = () => {
    let e = `Performance Pack`,
      t = `/__shopify/s/files/1/0458/4836/3030/files/Perfomance-Pack_Social-Image.jpg`,
      n = g(e, null, t, null),
      r = v(e, null, t);
    return [{ title: e }, { name: `description`, content: p }, ...n, ...r];
  },
  Rt = () => {
    try {
      let e = document.createElement(`canvas`).getContext(`webgl2`),
        t = !!e;
      if (e) {
        let t = e.getExtension(`WEBGL_lose_context`);
        t && t.loseContext();
      }
      return t;
    } catch {
      return !1;
    }
  },
  zt = t(function () {
    let { products: e } = i();
    const [c4cReady, setC4cReady] = (0, L.useState)(!1);
    (0, L.useEffect)(() => setC4cReady(!0), []);
    const c4cProducts = [
      [`C4C Club Tee — Black`, `/c4c/black.png`], [`C4C Club Tee — White`, `/c4c/white.png`],
      [`C4C Club Tee — Burgundy`, `/c4c/burgundy.png`], [`C4C Club Tee — Pink`, `/c4c/pink.png`],
      [`C4C Club Tee — Navy`, `/c4c/navy.png`], [`C4C Club Tee — Yellow`, `/c4c/yellow.png`],
    ];
    if (c4cReady) e = e.map((product, index) => {
      const [title, imageUrl] = c4cProducts[index % c4cProducts.length];
      const image = { url: imageUrl, altText: title, width: 1536, height: 1024 };
      return { ...product, title, description: `C4C Club shirt, ${title.split(`—`)[1].trim()} color.`, availableForSale: true, featuredImage: image, images: { nodes: [image] }, variants: { ...product.variants, nodes: product.variants.nodes.map((variant) => ({ ...variant, availableForSale: true, image })) } };
    });
    let { device: t } = a(`root`) ?? {},
      n = _(t),
      r = st(e, c4cReady),
      o = (0, L.useRef)(null),
      s = (0, L.useRef)(null),
      c = (0, L.useRef)(null),
      l = (0, L.useRef)(null),
      u = (0, L.useRef)(null),
      d = (0, L.useRef)(null),
      f = (0, L.useRef)(null),
      [p, m] = (0, L.useState)(!0);
    return (
      (0, L.useEffect)(() => {
        m(Rt());
      }, []),
      St({ lenisRef: l, containerRef: o, contentRef: s }),
      jt({
        mobile: n,
        lenisRef: l,
        contentRef: s,
        shopAllButtonRef: u,
        scrollProgressRef: d,
        hasWebGL2: p,
      }),
      Pt(l, o, f),
      (0, H.jsx)(H.Fragment, {
        children: (0, H.jsxs)(`div`, {
          className: `relative font-fraktion bg-black text-dark-theme-white w-screen h-[calc(100dvh-var(--top-nav-height-mobile))] md:h-[calc(100dvh-var(--top-nav-height))] backface-hidden translate-z-0 after:top-0 after:left-0 after:w-full after:h-full after:pointer-events-none after:absolute after:bg-[image:var(--noise-bg)] after:bg-repeat`,
          style: { "--noise-bg": `url(${Mt})` },
          children: [
            (0, H.jsx)(`div`, {
              ref: f,
              className: `absolute inset-0 z-0 bg-[image:var(--stripe-bg)] bg-size-[auto_75%] bg-position-[0%_50%] bg-repeat-x pointer-events-none`,
              style: { "--stripe-bg": `url(${Nt})` },
            }),
            (0, H.jsx)(Me, {
              lenisRef: l,
              containerRef: o,
              contentRef: s,
              paddingRef: c,
              shopAllButtonRef: u,
              mobile: n,
            }),
            (0, H.jsxs)(`div`, {
              className: `relative w-screen h-full overflow-auto touch-pan-x z-10`,
              ref: o,
              children: [
                (0, H.jsx)(`div`, {
                  className: `fixed top-0 left-0 h-[1px] bg-[#6FC992] shadow-[0_3px_5px_rgba(193,251,212,0.5)] z-10`,
                  ref: d,
                }),
                (0, H.jsxs)(`div`, {
                  className: `flex w-max h-full overflow-y-hidden will-change-transform transition-transform`,
                  ref: s,
                  children: [
                    (0, H.jsx)(`div`, {
                      className: `w-[150vw] sm:w-[112vw] lg:w-[120vw] xl:w-[110vw] h-full performance-pack__hero-padding opacity-0`,
                      ref: c,
                    }),
                    e.map((t, i) => {
                      switch (i % 3) {
                        case 0:
                          return (0, H.jsx)(
                            Le,
                            {
                              product: t,
                              shoppableImageData:
                                r.find((data) => data.products?.[0]?.product?.handle === t.handle) || null,
                              mobile: n,
                              tickerIndex: Math.floor(i / 3) || 0,
                            },
                            t.id,
                          );
                        case 1:
                          return (0, H.jsx)(
                            Y,
                            {
                              product: t,
                              shoppableImageData:
                                r.find((data) => data.products?.[0]?.product?.handle === t.handle) || null,
                              mobile: n,
                            },
                            t.id,
                          );
                        default:
                          return (0, H.jsx)(
                            Re,
                            {
                              product: t,
                              imageSrc: Ue[Math.floor(i / 3)] || ``,
                              shoppableImageData:
                                r.find((data) => data.products?.[0]?.product?.handle === t.handle) || null,
                              mobile: n,
                            },
                            t.id,
                          );
                      }
                    }),
                    (0, H.jsx)(Ve, {}),
                    (0, H.jsx)(Be, {}),
                  ],
                }),
                (0, H.jsx)(I, {
                  className: `fixed bottom-8 left-4 2xl:bottom-8 2xl:left-8`,
                  ref: u,
                }),
              ],
            }),
          ],
        }),
      })
    );
  });
export { zt as default, It as links, Lt as meta };
