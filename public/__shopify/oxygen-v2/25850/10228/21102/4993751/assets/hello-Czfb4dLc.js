import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import {
  H as t,
  K as n,
  a as r,
  j as i,
  t as a,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as o } from "./jsx-runtime-DiK4U9sA.js";
import { n as s, t as c } from "./Icon-CCB7glW2.js";
import { d as l, t as u } from "./production-Nazhcks5.js";
import { t as d } from "./useWindowSize-BZOzxiQx.js";
import {
  D as f,
  O as p,
  T as m,
  a as h,
  o as g,
  y as _,
} from "./utils-Cq_W-JDE.js";
import { t as v } from "./gsap-Bi_c5vh2.js";
import { a as y, i as b, t as x } from "./pagination-1XEOw5j4.js";
import { t as S } from "./navigation-D07nVawM.js";
import { n as C, t as w } from "./BackToTop-CGasyBsH.js";
import { t as ee } from "./Button-C8XvwiMm.js";
import { t as T } from "./CarouselButton-B4PYUwjG.js";
import { t as E } from "./LazyRiveComponent-B2RaG8FW.js";
import { n as D } from "./ProductCard-B9RljQzd.js";
import { t as O } from "./useScrollTrigger-BIVdmfT-.js";
import { t as k } from "./DefaultCollectionBanner-D4X_hM3l.js";
import { t as A } from "./dist-EiSFboGF.js";
import { t as j } from "./hero-desktop-DDO6ieAY.js";
var M = e(n(), 1),
  te = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/supply-hello-desktop-DkmsmpNU.riv`,
  N = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/supply-hello-mobile-Bd528t6r.riv`,
  P = o();
function F() {
  let { width: e } = d(),
    { ref: t, inView: n } = A({ threshold: 0.7 });
  return (0, P.jsx)(`section`, {
    className: `w-full bg-gradient-to-b from-[#E7BEFF] to-[#DDA4FF]`,
    ref: t,
    children: (0, P.jsx)(`div`, {
      className: `relative w-[90%] sm:w-full max-w-[1600px] mx-auto aspect-[390/355] sm:aspect-[960/175]`,
      children:
        e && (e > m.SIZE_SM ? (0, P.jsx)(I, {}) : (0, P.jsx)(L, { inView: n })),
    }),
  });
}
function I() {
  return (0, P.jsx)(E, {
    src: te,
    stateMachines: `State Machine - Desktop`,
    autoplay: !0,
    options: { fitCanvasToArtboardHeight: !0 },
    className: `w-full h-full opacity-0 animate-[fade-in_0.5s_ease-in_0.3s_forwards]`,
  });
}
function L() {
  return (0, P.jsx)(`div`, {
    className: `w-full h-full`,
    children: (0, P.jsx)(E, {
      src: N,
      stateMachines: `State Machine - Mobile`,
      autoplay: !0,
      options: { fitCanvasToArtboardHeight: !0 },
      className: `w-full h-full`,
    }),
  });
}
var R = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/eyes-token-D7qHhcam.webp`;
function z() {
  let e = (0, M.useRef)(null),
    t = (0, M.useRef)(null),
    n = (0, M.useRef)(null),
    { width: r } = d();
  function i(n) {
    r < m.SIZE_MD ||
      ((e.current.style.backgroundPosition = `${n.pageX}px ${n.pageY}px`),
      (t.current.style.backgroundPosition = `${n.pageX}px ${n.pageY}px`));
  }
  return (
    (0, M.useEffect)(() => {
      let e = v.context(() => {
        let e = v.timeline();
        (e.to(n.current, {
          scale: 1,
          duration: 1.3,
          delay: 0.4,
          ease: `expo.inOut`,
        }),
          e.fromTo(
            n.current,
            { y: `-6%` },
            { y: `6%`, duration: 4, yoyo: !0, repeat: -1, ease: `sine.inOut` },
          ));
      });
      return () => e.revert();
    }, []),
    (0, P.jsx)(`section`, {
      className: `w-full bg-black`,
      onMouseMove: i,
      children: (0, P.jsxs)(`div`, {
        className: `wrapper relative py-12 md:py-[74px]`,
        children: [
          (0, P.jsx)(`img`, {
            src: R,
            alt: `An icon of eyes`,
            className: `hidden md:block absolute w-[105px] lg:w-[140px] -top-[17%] right-[5%] lg:-top-[25%] lg:right-[8%] scale-0`,
            ref: n,
          }),
          (0, P.jsx)(`h2`, {
            className: `text-h1 mb-6 font-grtsk-bold-tera bg-[linear-gradient(90deg,#ffffff_0%,#978de7_100%)] bg-clip-text bg-repeat text-transparent bg-cover sm:bg-[linear-gradient(90deg,#ffffff_0%,#978de7_50%,#ffffff_100%)]`,
            ref: e,
            children: `We make merch less ordinary`,
          }),
          (0, P.jsx)(`h3`, {
            className: `font-normal text-h3 leading-8 lg:leading-10 max-w-[52ch] bg-[linear-gradient(90deg,#ffffff_0%,#978de7_100%)] bg-clip-text bg-repeat text-transparent bg-cover sm:bg-[linear-gradient(90deg,#ffffff_0%,#978de7_50%,#ffffff_100%)]`,
            ref: t,
            children: `Explore curated products designed to ignite joy on your entrepreneurial journey. Uncover delightful digital experiences powered by Shopify's best-in-class tech.`,
          }),
        ],
      }),
    })
  );
}
var B = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/introduction-desktop-O6ZXpQ04.webp`,
  V = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/introduction-tablet-CnwQgJCr.webp`,
  H = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/introduction-mobile-CsqJPaGE.webp`;
function U({
  desktopImage: e,
  tabletImage: t,
  mobileImage: n,
  alt: r,
  children: i,
  aspectRatio:
    a = `aspect-[828/2060] sm:aspect-[1536/1898] md:aspect-[2880/1560]`,
  parallaxStart: o = `-18%`,
  parallaxEnd: s = `18%`,
}) {
  let c = (0, M.useRef)(null),
    l = (0, M.useRef)(null);
  return (
    O(),
    (0, M.useEffect)(() => {
      let e = v.context(() => {
        v.fromTo(
          l.current,
          { y: o },
          {
            scrollTrigger: {
              trigger: c.current,
              start: `top bottom`,
              end: `bottom top`,
              scrub: !0,
              invalidateOnRefresh: !0,
            },
            y: s,
            ease: `none`,
          },
        );
      });
      return () => e.revert();
    }, [o, s]),
    (0, P.jsx)(P.Fragment, {
      children: (0, P.jsxs)(`div`, {
        className: `relative w-full ${a} overflow-hidden bg-black`,
        ref: c,
        children: [
          (0, P.jsxs)(`picture`, {
            className: `w-full object-center block`,
            ref: l,
            children: [
              (0, P.jsx)(`source`, { media: `(min-width:900px)`, srcSet: e }),
              (0, P.jsx)(`source`, {
                media: `(min-width:640px)`,
                srcSet: t || e,
              }),
              (0, P.jsx)(`img`, {
                src: n || e,
                alt: r,
                className: `w-full h-auto`,
              }),
            ],
          }),
          i,
        ],
      }),
    })
  );
}
function W() {
  return (0, P.jsxs)(`section`, {
    className: `relative`,
    children: [
      (0, P.jsxs)(`div`, {
        className: `relative z-10 translate-y-[30%]`,
        children: [
          (0, P.jsx)(G, {
            className: `text-orchid rotate-[1.5deg] border-y-2 border-orchid relative z-10`,
            direction: !1,
          }),
          (0, P.jsx)(G, {
            className: `text-lime rotate-[-1deg] border-y-2 border-lime`,
          }),
        ],
      }),
      (0, P.jsx)(U, {
        desktopImage: B,
        tabletImage: V,
        mobileImage: H,
        alt: `A man wearing a Shopify T-shirt sitting in front of a couch`,
        children: (0, P.jsx)(`div`, {
          className: `absolute w-full bottom-[5%] mb-10`,
          children: (0, P.jsx)(`h3`, {
            className: `wrapper text-h1 text-white font-grtsk-bold-tera text-4xl md:text-5xl lg:text-6xl xl:text-7xl !leading-[1.2]`,
            children: `Designed for the commerce community by the world's leading commerce platform.`,
          }),
        }),
      }),
    ],
  });
}
function G({ className: e, direction: t = !0 }) {
  let n = (0, M.useRef)(null);
  return (
    O(),
    (0, M.useEffect)(() => {
      let e = v.context(() => {
        v.to(n.current, {
          scrollTrigger: {
            trigger: n.current,
            start: `top bottom`,
            end: `bottom -10%`,
            scrub: 0.5,
          },
          x: t ? `0%` : `-30%`,
          ease: `none`,
        });
      });
      return () => e.revert();
    }, []),
    (0, P.jsx)(`div`, {
      className: `bg-black ${e}`,
      children: (0, P.jsx)(`div`, {
        className: `font-grtsk-bold-tera text-h4 sm:text-h3 lg:text-4xl py-2 sm:py-4 flex flex-nowrap ${t ? `-translate-x-[30%]` : `translate-x-[0%]`}`,
        ref: n,
        children: [...Array(8)].map((e, t) =>
          (0, P.jsxs)(
            `span`,
            {
              className: `flex items-center`,
              children: [
                (0, P.jsx)(`span`, { children: `SHOPIFY` }),
                (0, P.jsx)(c, {
                  name: `ticker-arrow`,
                  className: `inline-block mx-3 sm:mx-5 lg:mx-8 w-[15px] sm:w-[20px] md:w-[27px]`,
                }),
                (0, P.jsx)(`span`, { children: `SUPPLY` }),
                (0, P.jsx)(c, {
                  name: `ticker-arrow`,
                  className: `inline-block mx-3 sm:mx-5 lg:mx-8 w-[15px] sm:w-[20px] md:w-[27px]`,
                }),
              ],
            },
            t,
          ),
        ),
      }),
    })
  );
}
function K({
  title: e,
  subtitle: t,
  customTheme: n,
  collectionHref: i,
  videoSrc: a,
  reversed: o,
}) {
  return (0, P.jsxs)(`section`, {
    className: `flex divide-y md:divide-y-0 md:divide-x divide-solid divide-black
        ${o ? `flex-col md:flex-row-reverse` : `flex-col md:flex-row`}`,
    children: [
      (0, P.jsx)(`div`, {
        className: `relative w-full md:w-1/2 md:h-full aspect-square overflow-hidden`,
        children: (0, P.jsxs)(r, {
          to: i,
          children: [
            (0, P.jsx)(k, {
              title: e,
              className: `h-full! flex justify-center items-center`,
              titleFontSize: `text-[calc(8vw+10px)] md:text-[47px]`,
              customTheme: n,
            }),
            (0, P.jsxs)(`div`, {
              className: `absolute bottom-4 left-1/2 -translate-x-1/2 md:left-4 md:translate-x-0 w-full flex flex-col items-center md:block`,
              children: [
                (0, P.jsx)(`h3`, {
                  className: `text-h3 md:pl-8 md:text-h4 lg:text-h3 text-white`,
                  children: t,
                }),
                (0, P.jsx)(ee, {
                  appearance: `arrow`,
                  className: `text-white text-lg py-3 md:px-8`,
                  children: `Shop Collection`,
                }),
              ],
            }),
          ],
        }),
      }),
      (0, P.jsx)(`div`, {
        className: `w-full md:w-1/2 h-fit aspect-square`,
        children: (0, P.jsx)(`video`, {
          src: a,
          className: `w-full h-full object-cover`,
          muted: !0,
          autoPlay: !0,
          loop: !0,
          playsInline: !0,
        }),
      }),
    ],
  });
}
var q = { LEARN: `learn`, DISCOVER: `discover` },
  J = { codeIcon: `code`, shopifyIcon: `shopify`, truckIcon: `truck` },
  Y = [
    {
      color: `aloe`,
      icon: `shopifyIcon`,
      title: `Commerce merch by the top commerce platform`,
      description: `We partner with Shopify merchants to create merch that celebrates the innovation, diversity, and passion of the commerce community.`,
    },
    {
      color: `orchid`,
      icon: `truckIcon`,
      title: `Free shipping worldwide,\xA0always`,
      description: `Enjoy free shipping on us, and track your package’s journey easily with the Shop app.`,
    },
    {
      color: `lime`,
      icon: `codeIcon`,
      title: `Joyful and functional products`,
      description: `We craft products that seamlessly blend joy, functionality, and versatility. Shop at Supply for both work and play.`,
    },
  ],
  X = [
    {
      title: `We celebrate your\xA0journey`,
      description: `Merch designed to make your work day better—whether you’re a developer or entrepreneur.`,
    },
    {
      title: `We sweat the small\xA0stuff`,
      description: `We obsess over the feel of each keystroke on the Shopify Keyboard, the sound of new orders from the Shopify Counter, and the shine of our stickers.`,
    },
    {
      title: `We support small businesses`,
      description: `Wherever possible, we source and manufacture in partnership with Shopify merchants.`,
    },
  ];
function Z({ variant: e = q.DISCOVER }) {
  let [t, n] = (0, M.useState)(0),
    { width: r } = d();
  return (0, P.jsx)(`div`, {
    className: `max-w-screen-xl md:px-20 mx-auto border-b border-black border-solid md:border-none md:mt-20`,
    children:
      r >= m.SIZE_MD
        ? (0, P.jsxs)(`div`, {
            className: s(
              `mx-auto hidden md:flex justify-center items-center divide-x divide-black divide-solid border-solid border-black border-[1px]`,
              e === q.DISCOVER && `my - [120px]`,
            ),
            children: [
              e === q.DISCOVER &&
                Y.map((t) =>
                  (0, P.jsx)(
                    Q,
                    {
                      title: t.title,
                      description: t.description,
                      color: t?.color,
                      icon: t?.icon,
                      variant: e,
                    },
                    t.title,
                  ),
                ),
              e === q.LEARN &&
                X.map((t) =>
                  (0, P.jsx)(
                    Q,
                    { title: t.title, description: t.description, variant: e },
                    t.title,
                  ),
                ),
            ],
          })
        : (0, P.jsx)(`div`, {
            className: s(
              `wrapper p-6 pt-12`,
              e === q.DISCOVER &&
                {
                  aloe: { backgroundColor: `bg-white` },
                  orchid: { backgroundColor: `bg-orchid` },
                  lime: { backgroundColor: `bg-lime` },
                }[Y[t].color].backgroundColor,
            ),
            children: (0, P.jsxs)(b, {
              spaceBetween: 50,
              slidesPerView: 1,
              onSlideChange: (e) => n(e.activeIndex),
              modules: [x],
              pagination: { clickable: !0 },
              children: [
                e === q.DISCOVER &&
                  Y.map((t) =>
                    (0, P.jsx)(
                      y,
                      {
                        className: `pb-14`,
                        children: (0, P.jsx)(Q, {
                          title: t.title,
                          description: t.description,
                          color: t.color,
                          icon: t.icon,
                          variant: e,
                        }),
                      },
                      t.title,
                    ),
                  ),
                e === q.LEARN &&
                  X.map((t) =>
                    (0, P.jsx)(
                      y,
                      {
                        className: `pb-14`,
                        children: (0, P.jsx)(Q, {
                          title: t.title,
                          description: t.description,
                          variant: e,
                        }),
                      },
                      t.title,
                    ),
                  ),
              ],
            }),
          }),
  });
}
function Q({ title: e, description: t, icon: n, color: r, variant: i }) {
  let a = J[n],
    o = {
      aloe: {
        backgroundColor: `md:bg-aloe`,
        hoverBackgroundColor: `md:hover:bg-aloe`,
        iconColor: `text-white md:text-black md:group-hover:text-aloe`,
      },
      orchid: {
        backgroundColor: `md:bg-orchid`,
        hoverBackgroundColor: `md:hover:bg-orchid`,
        iconColor: `text-orchid md:text-black md:group-hover:text-orchid`,
      },
      lime: {
        backgroundColor: `md:bg-lime`,
        hoverBackgroundColor: `md:hover:bg-lime`,
        iconColor: `text-lime md:text-black md:group-hover:text-lime`,
      },
    };
  return (0, P.jsx)(`div`, {
    className: s(
      `flex flex-1 w-full h-full group min-h-[328px] md:bg-white transition-colors duration-300 ease-in`,
      i === q.DISCOVER &&
        `${o[r].backgroundColor} ${o[r].hoverBackgroundColor}`,
    ),
    children: (0, P.jsxs)(`div`, {
      className: s(
        `flex flex-1 flex-col gap-3 items-start p-5 md:py-8 justify-between overflow-hidden`,
        i === q.DISCOVER &&
          `bg-black md:bg-transparent rounded-lg text-white md:text-black md:group-hover:bg-black md:group-hover:text-off-white md:group-hover:scale-x-[93%] md:group-hover:scale-y-[90%] transition-all duration-300 ease-in-out`,
        i === q.LEARN &&
          `border-black border-solid border-[1px] md:border-none`,
      ),
      children: [
        i === q.DISCOVER &&
          (0, P.jsxs)(P.Fragment, {
            children: [
              a && (0, P.jsx)(c, { name: a, className: o[r].iconColor }),
              (0, P.jsxs)(`div`, {
                className: `flex flex-1 flex-col justify-between md:translate-y-[65%] md:group-hover:translate-y-[5%] transition-transform duration-[250ms] ease-in`,
                children: [
                  (0, P.jsx)(`h2`, {
                    className: `text-h3 md:text-h5 lg:text-2xl xl:text-3xl font-medium max-w-[340px]`,
                    children: e,
                  }),
                  (0, P.jsx)(`p`, {
                    className: `md:text-sm lg:text-base`,
                    children: t,
                  }),
                ],
              }),
            ],
          }),
        i === q.LEARN &&
          (0, P.jsxs)(P.Fragment, {
            children: [
              (0, P.jsx)(`h2`, {
                className: `text-3xl font-medium max-w-[320px]`,
                children: e,
              }),
              (0, P.jsx)(`p`, { className: `mt-auto`, children: t }),
            ],
          }),
      ],
    }),
  });
}
function ne({
  productName: e,
  collectionHandle: t,
  productLink: n,
  videoSrc: i,
  thumbnailSrc: a,
  isVisible: o = !1,
  index: s,
  playingIndex: c,
  setPlayingIndex: l,
  muted: u = !0,
  setMuted: d,
}) {
  let f = (0, M.useRef)(null),
    [p, m] = (0, M.useState)(!1),
    [h, g] = (0, M.useState)(!0);
  return (
    (0, M.useEffect)(() => {
      i && c !== s && f.current && !f.current.paused && m(!1);
    }, [c, i, s]),
    (0, M.useEffect)(() => {
      if (i && f.current) {
        let e = f.current;
        (p ? e.play() : e.pause(), u ? (e.muted = !0) : (e.muted = !1));
      }
    }, [p, u, i]),
    (0, M.useEffect)(() => {
      let e = sessionStorage.getItem(`UGCVideo`);
      s === 0 &&
        o === !0 &&
        !e &&
        (m(!0), g(!1), l(s), sessionStorage.setItem(`UGCVideo`, `done`));
    }, [o, s, l]),
    (0, P.jsxs)(`div`, {
      className: `relative flex justify-center items-center`,
      children: [
        (0, P.jsxs)(`div`, {
          className: `relative w-full peer group/ugc-card`,
          children: [
            i
              ? (0, P.jsxs)(`div`, {
                  className: `relative w-[90%] sm:w-[70%] xl:w-[80%] aspect-9/16 bg-light-gray mx-auto sm:mx-[15%] xl:mx-[10%] hover:cursor-pointer shadow-general group-hover/ugc-card:shadow-none`,
                  onClick: () => {
                    (m(!p), g(!1), l(s));
                  },
                  onKeyDown: () => {
                    (m(!p), g(!1), l(s));
                  },
                  role: `button`,
                  tabIndex: 0,
                  children: [
                    (0, P.jsx)(`video`, {
                      src: i,
                      playsInline: !0,
                      muted: !0,
                      loop: !0,
                      className: `w-full hover:cursor-pointer`,
                      preload: `none`,
                      poster: a,
                      ref: f,
                    }),
                    a &&
                      (0, P.jsx)(`img`, {
                        src: a,
                        alt: e,
                        className: `w-full h-full object-cover absolute top-0 left-0 ${h ? `block` : `hidden`}`,
                      }),
                    (0, P.jsx)(`button`, {
                      className: `w-[30%] aspect-square text-white text-h1 absolute left-1/2 bottom-1/2 -translate-x-[50%] translate-y-[50%]`,
                      "aria-label": `Play video`,
                      children: p
                        ? null
                        : (0, P.jsx)(`div`, {
                            className: `w-full h-full rounded-full bg-white/50 backdrop-blur-xs shadow-general lg:opacity-0 lg:group-hover/ugc-card:opacity-100 lg:transition-opacity flex justify-center items-center`,
                            children: (0, P.jsx)(ae, {
                              className: `w-[40%] h-[40%] translate-x-[9%]`,
                            }),
                          }),
                    }),
                    (0, P.jsx)(`button`, {
                      className: `${p ? `block` : `hidden`} z-10 text-white absolute bottom-4 right-4 w-[30px] h-[30px] rounded-full bg-white/50 backdrop-blur-xs flex justify-center items-center`,
                      onClick: (e) => {
                        (e.stopPropagation(), d(!u));
                      },
                      children: u ? (0, P.jsx)(re, {}) : (0, P.jsx)(ie, {}),
                    }),
                  ],
                })
              : (0, P.jsx)(`div`, {
                  className: `w-[90%] sm:w-[70%] xl:w-[80%] mx-auto sm:mx-[15%] xl:mx-[10%] aspect-9/16 bg-light-gray`,
                }),
            (0, P.jsxs)(`span`, {
              className: `flex items-center justify-center sm:ml-[5%] mt-6 sm:m-0 sm:absolute sm:top-0 sm:right-[10%] text-h5 sm:text-body-sm sm:rotate-[-90deg] sm:-translate-x-[2px] xl:translate-x-[15px] sm:-translate-y-[9px] sm:origin-right`,
              children: [
                (0, P.jsx)(D, {
                  collectionHandle: t,
                  className: `w-[14px] h-[14px] inline-block mr-2 translate-y-[1px] lg:group-hover/ugc-card:text-black lg:transition-colors lg:duration-[350ms] group-hover/ugc-card:md:brightness-0`,
                }),
                (0, P.jsx)(r, {
                  to: n,
                  className: `text-sm inline-block relative md:after:pointer-events-none md:after:absolute md:after:bottom-0 md:after:left-0 md:after:w-full md:after:h-[1px] md:after:bg-current md:after:scale-x-0 md:after:origin-left md:after:transition-scale md:after:duration-[400ms] md:after:ease-[cubic-bezier(0.19,1,0.22,1)] md:group-hover/ugc-card:after:scale-x-100`,
                  children: e,
                }),
              ],
            }),
          ],
        }),
        (0, P.jsx)(D, {
          collectionHandle: t,
          className: `hidden lg:block absolute w-[190%] max-w-none scale-0 rotate-0 peer-hover:scale-100 peer-hover:rotate-45 transition-transform ease-out duration-500 z-[-1]`,
        }),
      ],
    })
  );
}
function re() {
  return (0, P.jsxs)(`svg`, {
    width: `19`,
    height: `18`,
    viewBox: `0 0 19 18`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, P.jsx)(`path`, {
        d: `M11.9981 9.02066C11.9981 11.1164 12.0037 13.2121 11.9957 15.3078C11.9917 16.3231 11.2179 17.0852 10.2482 16.9923C9.93845 16.963 9.61043 16.8197 9.3469 16.6414C7.91382 15.6693 6.50064 14.667 5.07314 13.6859C4.9362 13.5915 4.7491 13.5337 4.5827 13.5288C3.94657 13.5109 3.30965 13.5231 2.67272 13.5215C1.65763 13.5182 1.00398 12.8604 1.00239 11.832C0.999204 9.95046 0.999204 8.06807 1.00239 6.18567C1.00398 5.1541 1.65603 4.49624 2.66954 4.4938C3.31602 4.49217 3.96329 4.50194 4.60898 4.48729C4.75627 4.48403 4.92346 4.43273 5.04527 4.34887C6.47198 3.36697 7.89471 2.37855 9.31108 1.38117C9.89386 0.970822 10.4989 0.859279 11.1327 1.20775C11.7537 1.54889 12.0021 2.11394 11.9997 2.82635C11.9917 4.89112 11.9965 6.95671 11.9965 9.02148L11.9981 9.02066ZM11.0435 9.00682C11.0435 6.95101 11.0403 4.89519 11.0467 2.83938C11.0475 2.51126 10.987 2.22955 10.6837 2.06346C10.3803 1.89655 10.1144 2.00077 9.85087 2.18559C8.46476 3.15772 7.07627 4.12579 5.6822 5.08652C5.51978 5.19888 5.46962 5.31775 5.46962 5.5099C5.47519 7.8401 5.47519 10.1711 5.46962 12.5013C5.46962 12.6926 5.51739 12.8131 5.6806 12.9255C7.07467 13.8854 8.46317 14.8543 9.84928 15.8256C10.1128 16.0104 10.3779 16.1155 10.6821 15.9502C10.9854 15.7849 11.0467 15.5024 11.0459 15.1743C11.0403 13.1185 11.0427 11.0626 11.0427 9.00682H11.0435ZM4.50866 5.47163C3.82476 5.47163 3.17032 5.45779 2.51668 5.47733C2.16955 5.48792 1.96016 5.75497 1.96016 6.14089C1.95698 8.05178 1.95618 9.96267 1.96016 11.8744C1.96096 12.2953 2.19583 12.5322 2.60903 12.542C2.96651 12.5502 3.32478 12.5436 3.68225 12.5445C3.95533 12.5445 4.22841 12.5445 4.50866 12.5445V5.47245V5.47163Z`,
        fill: `black`,
        stroke: `black`,
        strokeWidth: `0.5`,
      }),
      (0, P.jsx)(`path`, {
        d: `M14 7L18.293 11.293`,
        stroke: `black`,
        strokeLinecap: `round`,
      }),
      (0, P.jsx)(`path`, {
        d: `M18.293 7L14 11.293`,
        stroke: `black`,
        strokeLinecap: `round`,
      }),
    ],
  });
}
function ie() {
  return (0, P.jsxs)(`svg`, {
    width: `18`,
    height: `18`,
    viewBox: `0 0 18 18`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, P.jsx)(`path`, {
        d: `M11.9981 9.02066C11.9981 11.1164 12.0037 13.2121 11.9957 15.3078C11.9917 16.3231 11.2179 17.0852 10.2482 16.9923C9.93845 16.963 9.61043 16.8197 9.3469 16.6414C7.91382 15.6693 6.50064 14.667 5.07314 13.6859C4.9362 13.5915 4.7491 13.5337 4.5827 13.5288C3.94657 13.5109 3.30965 13.5231 2.67272 13.5215C1.65763 13.5182 1.00398 12.8604 1.00239 11.832C0.999204 9.95046 0.999204 8.06807 1.00239 6.18567C1.00398 5.1541 1.65603 4.49624 2.66954 4.4938C3.31602 4.49217 3.96329 4.50194 4.60898 4.48729C4.75627 4.48403 4.92346 4.43273 5.04527 4.34887C6.47198 3.36697 7.89471 2.37855 9.31108 1.38117C9.89386 0.970822 10.4989 0.859279 11.1327 1.20775C11.7537 1.54889 12.0021 2.11394 11.9997 2.82635C11.9917 4.89112 11.9965 6.95671 11.9965 9.02148L11.9981 9.02066ZM11.0435 9.00682C11.0435 6.95101 11.0403 4.89519 11.0467 2.83938C11.0475 2.51126 10.987 2.22955 10.6837 2.06346C10.3803 1.89655 10.1144 2.00077 9.85087 2.18559C8.46476 3.15772 7.07627 4.12579 5.6822 5.08652C5.51978 5.19888 5.46962 5.31775 5.46962 5.5099C5.47519 7.8401 5.47519 10.1711 5.46962 12.5013C5.46962 12.6926 5.51739 12.8131 5.6806 12.9255C7.07467 13.8854 8.46317 14.8543 9.84928 15.8256C10.1128 16.0104 10.3779 16.1155 10.6821 15.9502C10.9854 15.7849 11.0467 15.5024 11.0459 15.1743C11.0403 13.1185 11.0427 11.0626 11.0427 9.00682H11.0435ZM4.50866 5.47163C3.82476 5.47163 3.17032 5.45779 2.51668 5.47733C2.16955 5.48792 1.96016 5.75497 1.96016 6.14089C1.95698 8.05178 1.95618 9.96267 1.96016 11.8744C1.96096 12.2953 2.19583 12.5322 2.60903 12.542C2.96651 12.5502 3.32478 12.5436 3.68225 12.5445C3.95533 12.5445 4.22841 12.5445 4.50866 12.5445V5.47245V5.47163Z`,
        fill: `black`,
        stroke: `black`,
        strokeWidth: `0.5`,
      }),
      (0, P.jsx)(`path`, {
        d: `M17 8.9971C16.968 10.3356 16.6209 11.5728 15.8931 12.6959C15.8018 12.8365 15.6168 12.9673 15.4554 12.9975C15.3397 13.0194 15.1159 12.8932 15.0748 12.7836C15.0177 12.6325 15.0306 12.4019 15.1121 12.2629C15.4592 11.6718 15.7386 11.0581 15.8886 10.3893C16.2425 8.81042 16.0187 7.31925 15.1981 5.91952C15.1554 5.84621 15.1075 5.77517 15.0687 5.69959C14.9408 5.45245 14.9948 5.20908 15.2034 5.07682C15.4249 4.93549 15.6815 4.9899 15.8444 5.23402C16.3484 5.98981 16.6871 6.81589 16.8447 7.70848C16.9201 8.13399 16.9498 8.56781 17 8.99786V8.9971Z`,
        fill: `black`,
        stroke: `black`,
        strokeWidth: `0.2`,
      }),
      (0, P.jsx)(`path`, {
        d: `M15 8.99193C14.9991 9.96284 14.691 10.8629 14.0612 11.6877C13.8299 11.991 13.5399 12.0765 13.2507 11.9305C12.9634 11.7859 12.9237 11.5328 13.136 11.2318C14.1886 9.73855 14.1868 8.24604 13.127 6.75575C12.9173 6.46064 12.9697 6.20021 13.2661 6.06224C13.5534 5.92871 13.8299 6.01134 14.0531 6.29759C14.6702 7.08848 14.9973 8.02029 15 8.99193Z`,
        fill: `black`,
        stroke: `black`,
        strokeWidth: `0.2`,
      }),
    ],
  });
}
function ae({ className: e }) {
  return (0, P.jsx)(`svg`, {
    className: e,
    width: `17`,
    height: `23`,
    viewBox: `0 0 17 23`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: (0, P.jsx)(`path`, {
      d: `M15.4324 9.7218C16.4657 10.5225 16.4657 12.083 15.4324 12.8837L3.93296 21.7942C2.61872 22.8125 0.707951 21.8758 0.707951 20.2132L0.707952 2.39223C0.707952 0.729617 2.61872 -0.207059 3.93296 0.8113L15.4324 9.7218Z`,
      fill: `#1E1E1E`,
      fillOpacity: `0.5`,
    }),
  });
}
function oe(e = !1, t = !1) {
  let [n, r] = (0, M.useState)(!1),
    i = (0, M.useRef)(null);
  return (
    (0, M.useEffect)(() => {
      if (t) r(!0);
      else {
        let t = i.current;
        if (sessionStorage.getItem(`homepageAnimation`) === `done`) {
          r(!0);
          return;
        }
        let n = new IntersectionObserver(
          (t) => {
            t.forEach((t) => {
              t.isIntersecting &&
                (r(!0),
                e && sessionStorage.setItem(`homepageAnimation`, `done`));
            });
          },
          { threshold: 0.6 },
        );
        if (t)
          return (
            n.observe(t),
            () => {
              t && n.unobserve(t);
            }
          );
      }
    }, [e, t]),
    { isVisible: n, ref: i }
  );
}
var $ = [
  {
    productName: `Shopify Counter`,
    collectionHandle: `entrepreneur-essentials`,
    productLink: `/products/shopify-counter`,
    videoSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter5-B80Yv6Kn.mp4`,
    thumbnailSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter5-C_t83hUY.webp`,
  },
  {
    productName: `Shopify Counter`,
    collectionHandle: `entrepreneur-essentials`,
    productLink: `/products/shopify-counter`,
    videoSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter7-BAzla_kt.mp4`,
    thumbnailSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter7-Bfz9YXxn.webp`,
  },
  {
    productName: `Entrepreneur Crewneck`,
    collectionHandle: `founder-fits`,
    productLink: `/products/the-entrepreneur-crewneck`,
    videoSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/crewneck-B6LlNT-7.mp4`,
    thumbnailSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/crewneck-C78p8nR4.webp`,
  },
  {
    productName: `Shopify Dev Duck`,
    collectionHandle: `dev-mode`,
    productLink: `/products/rubber-duck`,
    videoSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/deskmat-RCnaTpYE.mp4`,
    thumbnailSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/deskmat-BrkIo3iY.webp`,
  },
  {
    productName: `Shopify Keyboard`,
    collectionHandle: `dev-mode`,
    productLink: `/products/shopify-keyboard`,
    videoSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/keyboard-DNUooXGk.mp4`,
    thumbnailSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/keyboard-DLkdOAh8.webp`,
  },
];
function se({ title: e, subtitle: t, disableObserver: n = !1 }) {
  let { isVisible: r, ref: i } = oe(!1, n),
    a = (0, M.useRef)(null),
    [o, s] = (0, M.useState)(0),
    [c, l] = (0, M.useState)(!0);
  return (0, P.jsx)(`section`, {
    className: `border-t border-black`,
    children: (0, P.jsxs)(`div`, {
      className: `pt-8 pb-16 sm:pb-20 md:pt-16 md:pb-32 2xl:pt-24 max-w-(--breakpoint-2xl) mx-auto`,
      ref: i,
      children: [
        (0, P.jsxs)(`div`, {
          className: `wrapper relative mb-8 md:mb-20 z-10`,
          children: [
            (0, P.jsx)(`p`, { className: `text-h5 mb-2 md:mb-3`, children: t }),
            (0, P.jsx)(`h2`, { className: `text-h2`, children: e }),
          ],
        }),
        (0, P.jsxs)(b, {
          spaceBetween: 30,
          modules: [x, S],
          loop: !0,
          slidesPerView: 1.2,
          pagination: !0,
          navigation: { enabled: !0, prevEl: `#ugc-prev`, nextEl: `#ugc-next` },
          preventInteractionOnTransition: !0,
          breakpoints: {
            640: { slidesPerView: 2.3 },
            900: { slidesPerView: 3.3 },
            1600: { slidesPerView: 4.3 },
            2300: { slidesPerView: 5 },
          },
          className: `w-full ugc-carousel group duration-1000 ease-out ${r ? `opacity-100 translate-y-0` : `opacity-0 translate-y-[20%]`}`,
          ref: a,
          children: [
            (0, P.jsx)(T, {
              id: `ugc-prev`,
              className: `hidden md:block md:opacity-0 md:group-hover:opacity-100 md:disabled:group-hover:opacity-50 md:transition-opacity absolute top-1/2 -translate-y-1/2 z-10 left-[24px] right-auto`,
              onClick: () => {
                a.current?.swiper.slidePrev();
              },
            }),
            (0, P.jsx)(T, {
              id: `ugc-next`,
              className: `hidden md:block md:opacity-0 md:group-hover:opacity-100 md:disabled:group-hover:opacity-50 md:transition-opacity absolute top-1/2 -translate-y-1/2 z-10 right-[24px] left-auto`,
              onClick: () => {
                a.current?.swiper.slideNext();
              },
              directionLeft: !1,
            }),
            $.map((e, t) =>
              (0, P.jsx)(
                y,
                {
                  children: (0, P.jsx)(ne, {
                    productName: e.productName,
                    collectionHandle: e.collectionHandle,
                    productLink: e.productLink,
                    videoSrc: e.videoSrc,
                    thumbnailSrc: e.thumbnailSrc,
                    isVisible: r,
                    index: t,
                    playingIndex: o,
                    setPlayingIndex: s,
                    muted: c,
                    setMuted: l,
                  }),
                },
                t,
              ),
            ),
          ],
        }),
      ],
    }),
  });
}
var ce = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-min-Dv5IfhLz.mp4`,
  le = ({ matches: e }) => {
    let t = `About ${f} | The Shopify merch store for entrepreneurs`,
      n = `${f} is a merch store for entrepreneurs designed in collaboration with Shopify merchants.`,
      r = _(e),
      i = h(t, n, r, `${p}/hello`),
      a = g(t, n, r);
    return [
      { title: t },
      { name: `description`, content: n },
      { name: `robots`, content: `noindex` },
      ...i,
      ...a,
    ];
  },
  ue = t(function () {
    let { bestSellersCollection: e } = i();
    return (0, P.jsxs)(P.Fragment, {
      children: [
        (0, P.jsx)(`h1`, {
          className: `sr-only`,
          children: `About Shopify Supply`,
        }),
        (0, P.jsx)(F, {}),
        (0, P.jsx)(z, {}),
        (0, P.jsx)(se, {
          title: `Products for work and play`,
          subtitle: `Discover`,
          disableObserver: !0,
        }),
        (0, P.jsx)(W, {}),
        (0, P.jsx)(`section`, {
          className: `md:py-12`,
          children: (0, P.jsx)(Z, {}),
        }),
        (0, P.jsxs)(`section`, {
          children: [
            (0, P.jsxs)(`div`, {
              className: `wrapper mt-20 mb-8 md:mt-16 md:mb-12`,
              children: [
                (0, P.jsx)(`p`, {
                  className: `text-h5 mb-2 md:mb-3`,
                  children: `Explore`,
                }),
                (0, P.jsx)(`h2`, {
                  className: `text-h2`,
                  children: `Our products`,
                }),
              ],
            }),
            (0, P.jsx)(`div`, {
              className: `max-w-screen-xl md:px-20 mx-auto`,
              children: (0, P.jsxs)(`div`, {
                className: `border-solid border-black border-x-0 border-y-[1px] md:border-x-[1px] md:divide-y divide-solid divide-black`,
                children: [
                  (0, P.jsx)(K, {
                    title: `Founder Fits`,
                    subtitle: `Apparel for entrepreneurs`,
                    collectionHref: `/collections/founder-fits`,
                    videoSrc: ce,
                    customTheme: {
                      bannerBackground: `bg-black`,
                      text: `text-[#DA9DFF]`,
                      tickerText: `text-[#DA9DFF]`,
                    },
                  }),
                  (0, P.jsx)(K, {
                    title: `DevMode`,
                    subtitle: `Build your full stack fit`,
                    collectionHref: `/collections/dev-mode`,
                    videoSrc: j,
                    reversed: !0,
                    customTheme: {
                      bannerBackground: `bg-black`,
                      text: `text-lime`,
                      tickerText: `text-black`,
                    },
                  }),
                ],
              }),
            }),
          ],
        }),
        (0, P.jsxs)(`section`, {
          className: `md:py-12 lg:py-16`,
          children: [
            (0, P.jsxs)(`div`, {
              className: `wrapper mt-20 -mb-4 md:mt-16 md:-mb-8`,
              children: [
                (0, P.jsx)(`p`, {
                  className: `text-h5 mb-2 md:mb-3`,
                  children: `Learn`,
                }),
                (0, P.jsx)(`h2`, {
                  className: `text-h2`,
                  children: `Why Supply`,
                }),
              ],
            }),
            (0, P.jsx)(Z, { variant: `learn` }),
          ],
        }),
        e &&
          (0, P.jsx)(M.Suspense, {
            children: (0, P.jsx)(a, {
              resolve: e,
              children: ({ collection: e }) =>
                e?.products?.nodes
                  ? (0, P.jsx)(C, {
                      subtitle: `Shop`,
                      title: `Best sellers`,
                      border: !1,
                      products: l(e.products),
                    })
                  : (0, P.jsx)(P.Fragment, {}),
            }),
          }),
        (0, P.jsx)(w, { className: `z-10` }),
        (0, P.jsx)(u.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `hello` },
        }),
      ],
    });
  });
export { ue as default, le as meta };
