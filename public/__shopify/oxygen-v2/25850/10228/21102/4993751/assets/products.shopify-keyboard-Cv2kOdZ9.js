import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { H as t, K as n, j as r } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as i } from "./jsx-runtime-DiK4U9sA.js";
import { n as a, t as o } from "./Icon-CCB7glW2.js";
import { d as s, t as c } from "./production-Nazhcks5.js";
import {
  a as l,
  c as u,
  i as ee,
  l as te,
  o as ne,
  r as d,
  s as f,
  t as p,
  u as m,
} from "./photoswipe-8KskOTK-.js";
import { t as h } from "./useWindowSize-BZOzxiQx.js";
import { t as g } from "./ExternalLink-wWXKRR-_.js";
import { O as _, T as v, a as y, o as re, p as b } from "./utils-Cq_W-JDE.js";
import { t as x } from "./gsap-Bi_c5vh2.js";
import { t as ie } from "./MoneyPrice-C9TO9on7.js";
import { t as ae } from "./Ticker-BM1EiqMg.js";
import { n as S } from "./ColorSelector-IUmcWWMc.js";
import { t as C } from "./Button-C8XvwiMm.js";
import { t as w } from "./ScrollTrigger-BTGKJApg.js";
import { t as T } from "./useScrollTrigger-BIVdmfT-.js";
import { t as E } from "./hero-desktop-DDO6ieAY.js";
import { t as D } from "./Accordion-69VwOflb.js";
var O = e(n(), 1),
  k = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-C_SUb0gk.mp4`,
  A = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-logo-AfN2DFcq.svg`,
  j = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/line-divider-CMvP6XQP.svg`,
  M = i();
function N() {
  let e = (0, O.useRef)(null),
    t = (0, O.useRef)(null),
    [n, r] = (0, O.useState)(!1),
    { width: i } = h();
  return (
    (0, O.useEffect)(() => {
      if (i && e.current.src === ``) {
        let t = e.current;
        (i > v.SIZE_MD ? (t.src = E) : (t.src = k),
          (t.onloadedmetadata = function () {
            (t.play(),
              setTimeout(() => {
                r(!0);
              }, 2500));
          }));
      }
    }, [i]),
    (0, M.jsx)(`div`, {
      className: `bg-black`,
      children: (0, M.jsxs)(`div`, {
        className: `relative w-screen max-w-(--breakpoint-2xl) mx-auto h-[calc(100vh_-_60px)] md:h-[calc(100vh_-_70px)]`,
        children: [
          (0, M.jsx)(`h1`, {
            className: `sr-only`,
            children: `Shopify Keyboard K3 Max - Ctrl + alt + build`,
          }),
          (0, M.jsx)(`video`, {
            preload: `auto`,
            muted: !0,
            playsInline: !0,
            tabIndex: `-1`,
            src: void 0,
            className: `w-full h-full object-cover`,
            ref: e,
          }),
          (0, M.jsxs)(`div`, {
            className: `absolute bottom-[43%] xl:bottom-[45%] left-1/2 -translate-x-1/2 translate-y-[15%] sm:-translate-y-[10%] xl:-translate-y-[20%] w-[70%] sm:w-[80%] lg:w-[50%] max-w-[900px] ${n ? `opacity-100` : `opacity-0`} transition-opacity duration-1000`,
            children: [
              (0, M.jsx)(`img`, {
                src: A,
                alt: `Shopify Keyboard K3 Max Logo`,
                className: `block w-[90%] sm:w-[60%] lg:w-1/2 max-w-[414px] mx-auto mb-[40px]`,
              }),
              i &&
                (0, M.jsx)(`img`, {
                  src:
                    i >= v.SIZE_SM
                      ? `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-title-desktop-DnBBluIB.svg`
                      : `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-title-mobile-hbtKot3u.svg`,
                  alt: `Ctrl + alt + build`,
                  className: `w-full`,
                }),
            ],
          }),
          (0, M.jsxs)(`div`, {
            className: `absolute bottom-[130px] sm:bottom-[80px] md:bottom-[50px] text-white animate-float w-full text-center ${n ? `opacity-100` : `opacity-0`} delay-500 transition-opacity duration-1000`,
            ref: t,
            children: [
              (0, M.jsx)(`img`, {
                src: j,
                alt: ``,
                className: `block mx-auto`,
              }),
              (0, M.jsx)(`span`, {
                className: `inline-block text-body-sm mt-4 tracking-widest`,
                children: `SCROLL`,
              }),
            ],
          }),
        ],
      }),
    })
  );
}
var P = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/shopify-keyboard-logo-small-SYbFnc7j.svg`,
  F = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/shopify-keyboard-logo-large-DuUF5H2Y.svg`;
function I({ product: e, className: t }) {
  return (0, M.jsx)(L, { product: e, className: t });
}
function L({ product: e, className: t }) {
  let n = e.variants.nodes[0],
    r = !n?.availableForSale,
    { width: i } = h(),
    a = { merchandiseId: n.id, selectedVariant: n };
  return (0, M.jsx)(`aside`, {
    className: `bg-black sticky top-[60px] md:top-[70px] z-50 transition-all -mb-[60px] md:-mb-[66px] ${t} ${r ? `hidden` : ``}`,
    children: (0, M.jsxs)(`div`, {
      className: `wrapper flex items-center flex-wrap gap-y-2 text-white py-3`,
      children: [
        (0, M.jsxs)(`picture`, {
          className: `pr-3 mr-auto`,
          children: [
            (0, M.jsx)(`source`, { srcSet: F, media: `(min-width: 900px)` }),
            (0, M.jsx)(`img`, { src: P, alt: `Shopify Keyboard K3 Pro` }),
          ],
        }),
        i >= v.SIZE_MD &&
          (0, M.jsx)(ie, { money: n.price, className: `text-h5 mr-6` }),
        (0, M.jsx)(S, {
          lines: [a],
          children: (0, M.jsx)(C, {
            type: `submit`,
            appearance: `custom`,
            className: `bg-aloe text-black font-medium text-sm md:text-base px-5 py-2 md:px-9 md:bg-black md:border md:border-white md:text-white lg:enabled:hover:text-black lg:enabled:transition-colors lg:enabled:hover:bg-orchid lg:enabled:active:bg-[#ecceff] lg:enabled:hover:border-transparent lg:enabled:active:border-transparent`,
            disabled: r,
            children: b(e) ? `Pre-order` : `Add to cart`,
          }),
        }),
      ],
    }),
  });
}
var R = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/close-BcIBEO1y.svg`,
  z = { green: `bg-lime`, purple: `bg-[#ECCEFF]` },
  B = { dark: `bg-black border-white`, light: `bg-white border-black` };
function V({
  navbar: e = `green`,
  theme: t = `light`,
  smallNavbar: n = !1,
  offsetLayer: r = !1,
  className: i = ``,
  children: a,
}) {
  return (0, M.jsxs)(`div`, {
    className: `relative ${i}`,
    children: [
      r &&
        (0, M.jsx)(`div`, {
          className: `w-full h-full border ${B[t] || B.light} absolute top-0 left-0 -translate-x-[8px] translate-y-[8px] -z-10`,
        }),
      (0, M.jsxs)(`div`, {
        className: `border p-2 h-full flex flex-col ${B[t] || B.light}`,
        children: [
          (0, M.jsx)(`div`, {
            className: `border border-inherit ${z[e] || z.green} mb-2 p-1 flex justify-end`,
            children: (0, M.jsx)(`span`, {
              className: `p-1 border border-black bg-white`,
              children: (0, M.jsx)(`img`, {
                src: R,
                width: n ? 8 : 16,
                height: n ? 8 : 16,
                alt: ``,
              }),
            }),
          }),
          (0, M.jsx)(`div`, {
            className: `border border-inherit overflow-scroll grow grid place-items-center`,
            children: (0, M.jsx)(`div`, { className: `w-full`, children: a }),
          }),
        ],
      }),
    ],
  });
}
var H = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/value-prop-1-COt3YC4Y.webm`,
  U = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/value-prop-1-h265-DzgfjI3E.mov`,
  W = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/value-prop-2-DwExKIfE.webm`,
  G = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/value-prop-2-h265-o8E0z3Zl.mov`,
  K = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/value-prop-3-B2iWIrgp.webm`,
  q = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/value-prop-3-h265-WZc91FfB.mov`,
  J = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/play-button-BppIpgPM.svg`,
  oe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/pause-button-ChCS4DUj.svg`,
  se = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/gear-BEZM5kTM.svg`,
  ce = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/bluetooth-DbPneXtc.svg`,
  le = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/decor-1-ChIbSwdl.svg`,
  ue = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/decor-2-DCyENKjy.svg`,
  de = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/decor-3-v6SdF_it.svg`,
  Y = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/decor-4-DQubDQqc.svg`,
  fe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/decor-5-CZh1FBaJ.svg`,
  pe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/typing-sound-WRNyAHv4.mp3`;
function me() {
  let [e, t] = (0, O.useState)(!1),
    n = (0, O.useRef)(null);
  return (0, M.jsxs)(`div`, {
    className: ``,
    children: [
      (0, M.jsxs)(`div`, {
        className: `keyboard__background-grid`,
        children: [
          (0, M.jsx)(`div`, {
            className: `w-full h-full absolute top-0 left-0 z-0 keyboard__value-prop-gradient`,
          }),
          (0, M.jsx)(X, {
            webM: H,
            h264: U,
            children: (0, M.jsxs)(`div`, {
              className: `relative w-full sm:w-[70%] mx-auto md:mx-0 md:w-[90%] xl:w-[80%]`,
              children: [
                (0, M.jsx)(`img`, {
                  src: le,
                  alt: ``,
                  className: `hidden sm:block absolute top-1/2 right-0 translate-x-[400%]`,
                }),
                (0, M.jsx)(`img`, {
                  src: ue,
                  alt: ``,
                  className: `hidden sm:block absolute bottom-0 left-1/2 -translate-y-[250%]`,
                }),
                (0, M.jsx)(V, {
                  children: (0, M.jsxs)(`div`, {
                    className: `mx-3 lg:mx-6 my-6 text-lg`,
                    children: [
                      (0, M.jsx)(`h2`, {
                        className: `text-h3 font-mondwest mb-4`,
                        children: `Type at lightning speed`,
                      }),
                      (0, M.jsx)(`p`, {
                        className: `mb-5`,
                        children: `Build faster than ever with the Shopify Keyboard thanks to its ultra-slim design, featuring low-profile switches (0.2 ms latency). These switches are 31% thinner than those found on average mechanical keyboards, allowing you to type, work, and play faster.`,
                      }),
                      (0, M.jsx)(`p`, {
                        children: `Listen to the smooth sound of the Gatreon low-profile red switch.`,
                      }),
                    ],
                  }),
                }),
                (0, M.jsx)(V, {
                  navbar: `purple`,
                  smallNavbar: !0,
                  offsetLayer: !0,
                  className: `w-[180px] ml-auto -translate-x-[10%] -translate-y-[15%] sm:translate-x-[30%] sm:-translate-y-[25%]`,
                  children: (0, M.jsxs)(`div`, {
                    className: `bg-black text-center py-5`,
                    children: [
                      (0, M.jsxs)(`button`, {
                        "aria-label": e ? `Pause audio` : `Play audio`,
                        className: `relative active:scale-90`,
                        onClick: () => {
                          let e = n.current;
                          e.paused ? (e.play(), t(!0)) : (e.pause(), t(!1));
                        },
                        children: [
                          (0, M.jsx)(`img`, {
                            src: oe,
                            alt: `Pause button`,
                            className: `inline-block ${e ? `opacity-100` : `opacity-0`} absolute top-0 left-0`,
                          }),
                          (0, M.jsx)(`img`, {
                            src: J,
                            alt: `Play button`,
                            className: `inline-block`,
                          }),
                        ],
                      }),
                      (0, M.jsx)(`audio`, {
                        className: `hidden`,
                        src: pe,
                        ref: n,
                        loop: !0,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `bg-black relative`,
        children: [
          (0, M.jsx)(`div`, {
            className: `hidden md:block w-1/2 h-[48px] bg-white absolute top-0 left-0 z-0`,
          }),
          (0, M.jsx)(`div`, {
            className: `hidden md:block w-1/2 h-[48px] bg-white absolute bottom-0 right-0 z-0`,
          }),
          (0, M.jsx)(X, {
            webM: W,
            h264: G,
            reverseColumn: !0,
            children: (0, M.jsxs)(`div`, {
              className: `relative w-full sm:w-[70%] mx-auto md:mx-0 md:w-[80%] xl:w-[75%]`,
              children: [
                (0, M.jsx)(`img`, {
                  src: de,
                  alt: ``,
                  className: `hidden sm:block absolute top-1/3 right-0 translate-x-[200%]`,
                }),
                (0, M.jsx)(`img`, {
                  src: Y,
                  alt: ``,
                  className: `hidden sm:block absolute bottom-[20%] left-[40%]`,
                }),
                (0, M.jsx)(V, {
                  navbar: `purple`,
                  theme: `dark`,
                  children: (0, M.jsxs)(`div`, {
                    className: `mx-3 lg:mx-6 my-6 text-white text-lg`,
                    children: [
                      (0, M.jsx)(`h2`, {
                        className: `text-h3 font-mondwest mb-4`,
                        children: `Illuminate your work station`,
                      }),
                      (0, M.jsx)(`p`, {
                        children: `Pair your keyboard’s backlights with your preferences. Whether you’re coding, gaming, or creating—adjust the hue, saturation, and brightness of your backlight using a range of over 22 dynamic RGB settings.`,
                      }),
                    ],
                  }),
                }),
                (0, M.jsx)(V, {
                  theme: `dark`,
                  smallNavbar: !0,
                  offsetLayer: !0,
                  className: `w-[200px] ml-auto -translate-x-[10%] -translate-y-[15%] sm:translate-x-[30%]`,
                  children: (0, M.jsxs)(`div`, {
                    className: `bg-white text-center p-2`,
                    children: [
                      (0, M.jsx)(`div`, {
                        className: `w-[48px] aspect-square rounded-full bg-black flex items-center justify-center mx-auto mb-2`,
                        children: (0, M.jsx)(`img`, {
                          src: se,
                          alt: `Gear icon`,
                          className: `inline-block`,
                        }),
                      }),
                      (0, M.jsx)(`p`, {
                        children: `22 types of backlight settings`,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `keyboard__background-grid`,
        children: [
          (0, M.jsx)(`div`, {
            className: `w-full h-full absolute top-0 left-0 z-0 keyboard__value-prop-gradient`,
          }),
          (0, M.jsx)(X, {
            webM: K,
            h264: q,
            children: (0, M.jsxs)(`div`, {
              className: `relative w-full sm:w-[70%] mx-auto md:mx-0 md:w-[90%] xl:w-[80%]`,
              children: [
                (0, M.jsx)(`img`, {
                  src: Y,
                  alt: ``,
                  className: `hidden sm:block absolute top-1/3 right-0 translate-x-[400%]`,
                }),
                (0, M.jsx)(`img`, {
                  src: fe,
                  alt: ``,
                  className: `hidden sm:block absolute bottom-[20%] left-[40%]`,
                }),
                (0, M.jsx)(V, {
                  children: (0, M.jsxs)(`div`, {
                    className: `mx-3 lg:mx-6 my-6 text-lg`,
                    children: [
                      (0, M.jsx)(`h2`, {
                        className: `text-h3 font-mondwest mb-4`,
                        children: `Connect your way`,
                      }),
                      (0, M.jsx)(`p`, {
                        className: `mb-5`,
                        children: `Whether you're updating inventory on your laptop or shipping code on your desktop, seamlessly transition between platforms. The Shopify Keyboard supports a 2.4 GHz connection with a 1000 Hz polling rate, up to 3 Bluetooth devices, and connects via cable with a simple toggle.`,
                      }),
                    ],
                  }),
                }),
                (0, M.jsx)(V, {
                  navbar: `purple`,
                  smallNavbar: !0,
                  offsetLayer: !0,
                  className: `w-[200px] ml-auto -translate-x-[10%] -translate-y-[15%] sm:translate-x-[30%] sm:-translate-y-[20%]`,
                  children: (0, M.jsxs)(`div`, {
                    className: `bg-black text-white text-center p-2`,
                    children: [
                      (0, M.jsx)(`div`, {
                        className: `w-[48px] aspect-square rounded-full bg-lime flex items-center justify-center mx-auto mb-2`,
                        children: (0, M.jsx)(`img`, {
                          src: ce,
                          alt: `Bluetooth icon`,
                          className: `inline-block`,
                        }),
                      }),
                      (0, M.jsx)(`p`, {
                        children: `Pair with up to 3 devices`,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function X({
  webM: e,
  h264: t,
  reverseColumn: n = !1,
  className: r,
  children: i,
}) {
  let a = (0, O.useRef)(null),
    o = (0, O.useRef)(null),
    [s, c] = (0, O.useState)(!1);
  return (
    T(),
    (0, O.useEffect)(() => {
      let e = o.current,
        t = a.current;
      w.create({
        trigger: t,
        start: `top 60%`,
        end: `bottom 60%`,
        onEnter: () => e.play(),
        onEnterBack: () => e.play(),
      });
    }, []),
    (0, O.useEffect)(() => {
      let e = a.current;
      w.create({
        trigger: e,
        start: `top 70%`,
        end: `90% top`,
        once: !0,
        onEnter: () => c(!0),
      });
    }, []),
    (0, M.jsxs)(`div`, {
      className: `wrapper flex flex-col ${n ? `md:flex-row-reverse` : `md:flex-row`} justify-between items-center md:py-20 lg:py-0 lg:h-[85vh] lg:max-h-[800px] relative z-1 ${r}`,
      ref: a,
      children: [
        (0, M.jsx)(`div`, {
          className: `w-full md:w-[50%] lg:w-[45%]`,
          children: (0, M.jsxs)(`video`, {
            className: `w-full sm:w-[70%] md:w-full mx-auto aspect-square`,
            playsInline: !0,
            preload: `auto`,
            muted: !0,
            ref: o,
            children: [
              (0, M.jsx)(`source`, {
                src: `${t}#t=0.1`,
                type: `video/mp4; codecs="hvc1"`,
              }),
              (0, M.jsx)(`source`, { src: e, type: `video/webm` }),
            ],
          }),
        }),
        (0, M.jsx)(`div`, {
          className: `w-full mb-10 md:mb-0 md:w-[50%] lg:w-[45%] ${s ? `opacity-100 translate-y-0 visible` : `opacity-0 translate-y-[5vh] invisible`} transition-all duration-[1500ms]`,
          children: i,
        }),
      ],
    })
  );
}
function he({ product: e }) {
  let t = e.variants.nodes[0];
  return (0, M.jsxs)(`div`, {
    className: `lg:mb-10`,
    children: [
      (0, M.jsx)(ge, { product: e, selectedVariant: t, media: s(e.media) }),
      (0, M.jsxs)(`div`, {
        className: `wrapper lg:max-w-[1000px]`,
        children: [
          (0, M.jsx)(f, { product: e, theme: `keyboard`, shipping: !1 }),
          (0, M.jsx)(ne, { title: e.title }),
        ],
      }),
    ],
  });
}
function ge({ product: e, selectedVariant: t, media: n }) {
  return (0, M.jsxs)(M.Fragment, {
    children: [
      (0, M.jsxs)(`div`, {
        className: `flex flex-col-reverse lg:flex-col`,
        children: [
          (0, M.jsx)(`div`, {
            className: `lg:hidden`,
            children: (0, M.jsxs)(`header`, {
              className: `grid my-8 wrapper lg:my-10 grid-columns-1 lg:grid-cols-12 gap-x-4`,
              children: [
                (0, M.jsx)(`h2`, {
                  className: `col-span-1 lg:col-span-7 text-h2 lg:font-[550] mb-3 lg:mb-0`,
                  children: e.title,
                }),
                (0, M.jsx)(d, { product: e }),
              ],
            }),
          }),
          (0, M.jsx)(te, { media: n, selectedVariant: t }),
        ],
      }),
      (0, M.jsx)(`div`, {
        className: `wrapper flex pb-8 lg:pb-0 lg:border-y lg:border-dashed lg:border-black lg:my-8 lg:justify-center`,
        children: (0, M.jsx)(_e, { product: e }),
      }),
    ],
  });
}
function _e({ product: e }) {
  let [t, n] = (0, O.useState)(1),
    r = e.variants.nodes[0],
    i = !r?.availableForSale,
    a = { merchandiseId: r.id, quantity: t, selectedVariant: r };
  return (
    (0, O.useEffect)(() => {
      n(1);
    }, [e]),
    (0, M.jsx)(M.Fragment, {
      children: i
        ? (0, M.jsx)(`div`, {
            className: `w-full lg:py-6`,
            children: (0, M.jsx)(`div`, {
              className: `w-full mr-auto sm:w-[400px] lg:w-[600px] lg:mx-auto lg:text-center`,
              children: (0, M.jsx)(ee, { theme: `pdp`, product: e }),
            }),
          })
        : (0, M.jsx)(`div`, {
            className: `w-full sm:w-auto lg:py-6`,
            children: (0, M.jsxs)(`div`, {
              className: `flex flex-col sm:flex-row gap-3 sm:gap-6`,
              children: [
                (0, M.jsx)(u, {
                  className: `w-full md:w-1/3`,
                  value: t,
                  onChange: n,
                  disabled: !1,
                }),
                (0, M.jsx)(`div`, {
                  className: `w-full md:w-2/3 h-full`,
                  children: (0, M.jsx)(S, {
                    lines: [a],
                    children: b(e)
                      ? (0, M.jsx)(C, {
                          type: `submit`,
                          className: `w-full text-lg! py-3!`,
                          children: `Pre-order`,
                        })
                      : (0, M.jsx)(l, {
                          type: `submit`,
                          className: `w-full lg:w-[350px]`,
                          children: `Add to cart`,
                        }),
                  }),
                }),
              ],
            }),
          }),
    })
  );
}
var ve = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/keycap-zvRmSyHj.webp`;
function ye() {
  return (0, M.jsxs)(`div`, {
    className: `relative bg-black py-12 md:pt-20 md:pb-18`,
    children: [
      (0, M.jsx)(`div`, {
        className: `hidden md:block w-[40vw] md:w-[50vw] h-[50px] md:h-[60px] bg-white absolute top-0 right-0`,
      }),
      (0, M.jsx)(`div`, {
        className: `hidden md:block w-[40vw] md:w-[50vw]  h-[50px] md:h-[60px] bg-white absolute bottom-0 left-0`,
      }),
      (0, M.jsxs)(`div`, {
        className: `relative wrapper`,
        children: [
          (0, M.jsxs)(`div`, {
            className: `w-full md:w-1/2 text-[#f2f2f2] md:mb-10 lg:mb-20`,
            children: [
              (0, M.jsx)(`p`, {
                className: `text-h5 mb-4`,
                children: `Shopify Keycap`,
              }),
              (0, M.jsxs)(`h2`, {
                className: `text-h2 mb-8 text-white`,
                children: [
                  `Ctrl + Alt + `,
                  (0, M.jsx)(`span`, {
                    className: `text-lime`,
                    children: `Customize`,
                  }),
                ],
              }),
              (0, M.jsx)(`p`, {
                className: `text-h5 mb-4 text-[#f2f2f2]`,
                children: `Customize your keyboard with Shopify Keycap, a sleek keycap with a smooth finish. This artisan keycap elevates your keyboard’s aesthetics.`,
              }),
              (0, M.jsx)(`p`, {
                className: `text-middle-gray mb-4`,
                children: `Compatible with standard or low-profile keyboards.`,
              }),
            ],
          }),
          (0, M.jsx)(`img`, {
            src: ve,
            alt: `keycap`,
            className: `w-[90%] block mx-auto sm:w-[450px] md:w-[450px] lg:w-[500px] md:absolute md:top-0 md:right-0 md:-translate-y-[30%]`,
          }),
        ],
      }),
    ],
  });
}
var be = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/folder-qmkvia-support-BBCOpUIO.svg`,
  xe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/folder-compatibility-C-O6WZeH.svg`,
  Se = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/folder-swappable-keycaps-wXARuxqg.svg`,
  Ce = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/folder-battery-life-CA8_6S8g.svg`,
  we = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/qmkvia-support-BIHCIb9I.svg`,
  Te = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/compatibility-BvJQG2q4.svg`,
  Ee = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/swappable-keycaps-e5JTIZFB.svg`,
  De = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/battery-life-hC9jWpj_.svg`,
  Z = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/pixelated-shopify-bag-BW78umo-.webp`;
function Oe() {
  return (0, M.jsxs)(`section`, {
    className: `overflow-hidden`,
    children: [
      (0, M.jsx)(`div`, {
        className: `wrapper pt-12 pb-6 md:pt-0 md:pb-16`,
        children: (0, M.jsx)(`h2`, {
          className: `text-h2 max-w-[20ch]`,
          children: `Features designed for peak\xA0productivity`,
        }),
      }),
      (0, M.jsxs)(`ul`, {
        className: `max-w-(--breakpoint-xl) mx-auto text-center grid grid-cols-2 md:grid-cols-4`,
        children: [
          (0, M.jsxs)(`li`, {
            className: `h-[280px] md:h-[360px] grid place-items-center border border-black border-dashed md:border-b-0 relative`,
            children: [
              (0, M.jsx)(Q, {
                heading: `QMK/VIA support`,
                icon: we,
                folderIcon: be,
                content: `The Shopify Keyboard by Keychron was built for builders—customize virtually every aspect of your keyboard using QMK/VIA
              capabilities by dragging and dropping your preferred keys or macro
              commands.`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-10`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 z-10`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2`,
              }),
            ],
          }),
          (0, M.jsxs)(`li`, {
            className: `h-[280px] md:h-[360px] grid place-items-center border border-black border-dashed border-l-0 md:border-b-0 relative`,
            children: [
              (0, M.jsx)(Q, {
                heading: `Mac & Windows compatible`,
                icon: Te,
                folderIcon: xe,
                content: `The Shopify Keyboard comes with keycaps for both macOS and Windows. You can also create custom keymaps for each OS using VIA\xA0software.`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-10`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 z-10`,
              }),
            ],
          }),
          (0, M.jsxs)(`li`, {
            className: `h-[280px] md:h-[360px] grid place-items-center border border-black border-dashed border-t-0 border-b-0 md:border-l-0 md:border-t relative`,
            children: [
              (0, M.jsx)(Q, {
                heading: `Double-shot PBT keycaps`,
                icon: Ee,
                folderIcon: Se,
                content: `Designed for a smooth, premium typing experience, the K3 Max comes with unique double-shot PBT keycaps made of durable, oil-resistant PBT material that won’t fade.`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 z-10`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 hidden md:block z-10`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 md:hidden`,
              }),
            ],
          }),
          (0, M.jsxs)(`li`, {
            className: `h-[280px] md:h-[360px] grid place-items-center border border-black border-dashed border-l-0 border-b-0 border-t-0 md:border-t relative`,
            children: [
              (0, M.jsx)(Q, {
                heading: `2 weeks of battery life*`,
                icon: De,
                folderIcon: Ce,
                content: `With a 1550mAH battery capacity, your keyboard can stay charged for up to 2 weeks (*with the backlight off).`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 hidden md:block`,
              }),
              (0, M.jsx)(`div`, {
                className: `keyboard__block-decoration absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2`,
              }),
            ],
          }),
        ],
      }),
      (0, M.jsx)(`div`, {
        className: `border-t border-b border-black border-dashed bg-black md:bg-white text-white md:text-black`,
        children: (0, M.jsx)(ae, {
          tickerStyle: `py-2.5 md:py-4`,
          buttonStyle: `text-white md:text-black md:fill-white`,
          children: [...Array(8)].map((e, t) =>
            (0, M.jsxs)(
              `div`,
              {
                className: `flex items-center shrink-0`,
                children: [
                  (0, M.jsx)(`span`, {
                    className: `inline-block mx-4 md:mx-8 whitespace-nowrap relative font-mondwest text-4xl md:text-[42px]`,
                    children: `Builders are our type`,
                  }),
                  (0, M.jsx)(`img`, { src: Z, alt: ``, width: 24, height: 29 }),
                ],
              },
              t,
            ),
          ),
        }),
      }),
    ],
  });
}
function Q({ heading: e, folderIcon: t, icon: n, content: r }) {
  let [i, o] = (0, O.useState)(!1),
    { width: s } = h();
  return (0, M.jsxs)(`div`, {
    onMouseEnter: () => o(!0),
    onMouseLeave: () => o(!1),
    className: `w-full h-full`,
    children: [
      (0, M.jsxs)(`div`, {
        className: `px-7 pt-20 md:pt-32`,
        children: [
          (0, M.jsx)(`img`, { src: t, alt: ``, className: `mx-auto mb-3` }),
          (0, M.jsx)(`h3`, { className: `text-h5`, children: e }),
        ],
      }),
      (0, M.jsx)(V, {
        className: a(
          `absolute! left-0 top-0 right-0 bottom-0 scale-[1.005] transition-opacity`,
          s < v.SIZE_MD && `invisible`,
          !i && `opacity-0`,
        ),
        children: (0, M.jsxs)(`div`, {
          className: `py-6 px-5 h-full flex flex-col justify-center`,
          children: [
            (0, M.jsx)(`img`, { src: n, alt: ``, className: `mx-auto mb-3` }),
            (0, M.jsx)(`h3`, {
              className: `text-h5 mb-3 font-mondwest text-[26px] leading-[30px]`,
              children: e,
            }),
            (0, M.jsx)(`p`, { children: r }),
          ],
        }),
      }),
    ],
  });
}
var ke = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/keyboard-reveal-B-rxXS5y.jpg`,
  Ae = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hand-DRqZ02la.svg`,
  je = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/collaboration-C7aZcrqL.svg`;
function Me() {
  let e = (0, O.useRef)(null);
  return (
    (0, O.useEffect)(() => {
      let t = x.context(() => {
        x.timeline({
          scrollTrigger: {
            trigger: e.current,
            start: `top bottom-=30%`,
            end: `bottom bottom-=50%`,
            scrub: !0,
          },
        }).to(e.current.querySelectorAll(`span`), {
          visibility: `hidden`,
          stagger: { amount: 1, from: `center`, grid: [18, 36] },
        });
      });
      return () => t.revert();
    }, []),
    (0, M.jsx)(`section`, {
      className: `overflow-hidden keyboard__background-grid before:absolute before:bottom-0 before:left-0 before:w-full before:h-[20%] md:before:h-[25%] lg:before:h-[35%] before:bg-[linear-gradient(to_top,white_45%,transparent)]`,
      children: (0, M.jsxs)(`div`, {
        className: `wrapper pt-20 pb-10 sm:py-20 lg:pt-24 lg:pb-48 text-center`,
        children: [
          (0, M.jsx)(`div`, {
            className: `flex justify-center mb-28 lg:mb-40`,
            children: (0, M.jsxs)(`div`, {
              className: `relative inline-block max-w-full z-10`,
              children: [
                (0, M.jsx)(V, {
                  className: `max-w-3xl`,
                  children: (0, M.jsxs)(`div`, {
                    className: `py-6 px-5`,
                    children: [
                      (0, M.jsx)(`img`, {
                        src: je,
                        width: 300,
                        height: 35,
                        className: `mb-3 mx-auto max-w-full w-[230px] sm:w-auto`,
                        alt: `Shopify and Keychron collaboration logo`,
                      }),
                      (0, M.jsx)(`p`, {
                        className: `text-h5`,
                        children: `At Shopify, building is in our DNA. From custom keyboards to commerce tools, our products power builders. That’s why we partnered with Keychron to develop a keyboard that elevates productivity and improves the way you build. Build even more with the Shopify Keyboard.`,
                      }),
                    ],
                  }),
                }),
                (0, M.jsx)(`img`, {
                  src: Ae,
                  width: 122,
                  height: 122,
                  className: `absolute bottom-0 right-0 translate-y-[70%] lg:-translate-y-[20%] lg:translate-x-[120%]`,
                  alt: ``,
                }),
              ],
            }),
          }),
          (0, M.jsxs)(`div`, {
            className: `hidden sm:inline-flex justify-center relative before:absolute before:bg-center before:aspect-square before:h-[120%] md:before:h-auto md:before:w-[150%] before:-translate-x-1/2 before:-translate-y-1/2 before:left-1/2 before:top-1/2 before:[background:radial-gradient(white_40%,transparent)]`,
            children: [
              (0, M.jsx)(`img`, {
                src: ke,
                alt: `Shopify and Keychron collaboration keyboard`,
                className: `max-w-full relative`,
                width: 1258,
                height: 629,
              }),
              (0, M.jsx)(`div`, {
                className: a(
                  `grid grid-flow-dense left-0 top-0 right-0 bottom-0 absolute auto-rows-min`,
                  `grid-cols-[repeat(36,1fr)]`,
                  !1,
                  `grid-rows-[repeat(18,1fr)]`,
                ),
                ref: e,
                children: [...Array(648).keys()].map((e, t) =>
                  (0, M.jsx)(Ne, { rows: 18, columns: 36, index: t }, `${e}36`),
                ),
              }),
            ],
          }),
        ],
      }),
    })
  );
}
function Ne({ rows: e, columns: t, index: n }) {
  let [r, i] = (0, O.useState)(null),
    a = (n % t) + 1,
    o = Math.floor(n / t) + 1,
    s = a > t / 3 && a < (t * 2) / 3 && o > e / 3 && o < (e * 2) / 3,
    c = o >= e - 1;
  return (
    (0, O.useEffect)(() => {
      Math.random() > 0.9 && !s && !c && i(Math.ceil(Math.random() * t));
    }, [a, t, r, s, c]),
    (0, M.jsx)(`span`, {
      style: { gridColumn: r },
      className: `bg-white visible`,
    })
  );
}
function Pe({ product: e }) {
  let t = s(e.variants),
    n = t[0].id,
    r = !t[0].availableForSale;
  return (0, M.jsx)(`section`, {
    className: `bg-black relative before:bg-white before:absolute before:left-0 before:bottom-0 before:h-8 before:w-[50%] md:before:w-[44%] after:bg-black after:absolute after:right-0 after:-bottom-4 after:h-4 after:w-[50%] md:after:w-[56%]`,
    children: (0, M.jsx)(`div`, {
      className: `wrapper`,
      children: (0, M.jsxs)(`div`, {
        className: `text-white pt-32 pb-40 md:pt-24 text-center bg-[url('~/assets/images/keyboard/buy-now-flairs-top-right.webp'),url('~/assets/images/keyboard/buy-now-flairs-bottom-left.webp')]
        [background-position:right_5%,left_85%] [background-size:154px_auto,134px_auto] bg-no-repeat md:bg-[url('~/assets/images/keyboard/buy-now-flairs-desktop-right.webp'),url('~/assets/images/keyboard/buy-now-flairs-desktop-left.webp')]
        md:[background-position:right,left] md:[background-size:min(50%,646px),min(50%,666px)]`,
        children: [
          (0, M.jsx)(`img`, {
            src: Z,
            alt: ``,
            width: 48,
            height: 58,
            className: `mx-auto mb-8`,
          }),
          (0, M.jsxs)(`h2`, {
            className: `font-mondwest -tracking-[0.02em] leading-[1.125] text-[42px] md:text-[64px] mb-8`,
            children: [
              `Ctrl your productivity,`,
              (0, M.jsx)(`br`, {}),
              `Alt your work game.`,
            ],
          }),
          (0, M.jsx)(S, {
            lines: [{ merchandiseId: n }],
            children: (0, M.jsx)(C, {
              className: `px-16! py-3! border border-white lg:enabled:hover:border-transparent lg:enabled:active:border-transparent`,
              disabled: r,
              children: r ? `Sold out` : b(e) ? `Pre-order now` : `Buy now`,
            }),
          }),
        ],
      }),
    }),
  });
}
function $() {
  let [e, t] = (0, O.useState)(!1);
  return (0, M.jsxs)(`section`, {
    className: `wrapper pb-20 pt-20 -mt-20`,
    id: `FAQs`,
    children: [
      (0, M.jsx)(`div`, {
        className: `underline-links`,
        children: Fe.map((e) =>
          (0, M.jsx)(
            D,
            {
              title: e.title,
              items: e.items,
              theme: `keyboard`,
              openFirstItem: null,
              isFaq: `section`,
            },
            e.title,
          ),
        ),
      }),
      (0, M.jsx)(`div`, {
        className: `text-center`,
        children: (0, M.jsx)(C, {
          className: a(
            `bg-white text-black! mt-6 border border-black px-12! py-3!`,
            e && `hidden`,
          ),
          onClick: () => t(!0),
          children: `See more`,
        }),
      }),
      e &&
        (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsx)(`div`, {
              className: `underline-links`,
              children: Ie.map((e) =>
                (0, M.jsx)(
                  D,
                  {
                    title: e.title,
                    items: e.items,
                    theme: `keyboard`,
                    openFirstItem: null,
                    isFaq: `section`,
                  },
                  e.title,
                ),
              ),
            }),
            (0, M.jsx)(`div`, {
              className: `max-w-(--breakpoint-md) mx-auto`,
              children: (0, M.jsx)(`div`, {
                className: `relative sm:border-b sm:border-black sm:border-dashed py-6 md:py-8 keyboard__block-dashed-border keyboard__block-decoration--faq`,
                children: (0, M.jsxs)(g, {
                  to: `mailto:supply@shopify.com`,
                  className: `group w-full flex justify-between items-center leading-5 accordion-link-out`,
                  children: [
                    (0, M.jsxs)(`h3`, {
                      className: `text-left text-h4 group-hover:text-dark-gray pr-8 null`,
                      children: [
                        (0, M.jsx)(`b`, { children: `Need more help?` }),
                        ` Get in touch.`,
                      ],
                    }),
                    (0, M.jsx)(o, {
                      name: `link-out-arrow`,
                      className: `shrink-0`,
                    }),
                  ],
                }),
              }),
            }),
          ],
        }),
    ],
  });
}
var Fe = [
    {
      title: `FAQs`,
      items: [
        {
          title: `How big is the Shopify Keyboard?`,
          description: [
            `The Shopify Keyboard is a 75% mechanical keyboard. It is 12.04” x 4.56” and weighs 1.16 lbs.`,
          ],
        },
        {
          title: `What is the difference between a standard keyboard and a low-profile keyboard?`,
          description: [
            `Low-profile keyboards are more compact and sleeker than standard keyboards, thanks to their shorter switches, keycaps, and casing. Beyond aesthetics, they offer a feather-light typing experience that will elevate your productivity. The star of the show is the switch, the pivotal element that sets them apart. Discover a whole new level of comfort and efficiency with low-profile mechanical keyboards.`,
          ],
        },
        {
          title: `Can I return my Shopify Keyboard?`,
          description: [
            `All products are final sale. We do not offer returns or refunds.`,
          ],
        },
      ],
    },
  ],
  Ie = [
    {
      title: `Getting started`,
      items: [
        {
          title: `I’ve just received my keyboard, what should I do now?`,
          description: [
            `To get your Shopify Keyboard set up, refer to the user guide included in your box. It contains detailed instructions on installing keycaps, connecting your device, and modifying its settings.`,
          ],
        },
        {
          title: `How do I troubleshoot issues with my keyboard?`,
          description: [
            `If you encounter any difficulties during the setup process, visit [Keychron’s K3 Max user guide hub](https://www.keychron.com/pages/keychron-k3-max-user-guide) for step-by-step troubleshooting instructions. For additional support, you can reach out to <support@keychron.com>.`,
          ],
        },
        {
          title: `How do I remap my keyboard?`,
          description: [
            `Connect your device to your computer, and then visit the VIA website to connect to the online [VIA app](https://usevia.app/#/) and remap your keyboard.`,
          ],
        },
      ],
    },
    {
      title: `Shipping and returns`,
      items: [
        {
          title: `Where do you ship the Shopify Keyboard?`,
          description: [
            ` Please visit our [Shipping and returns](/shipping-and-returns) page to learn more.`,
          ],
        },
      ],
    },
    {
      title: `Payments`,
      items: [
        {
          title: `Can I pay for my Keyboard in installments?`,
          description: [
            `You can buy your Shopify Keyboard now and pay later by using Shop Pay Installments (U.S. only), which will split your purchase into 4 equal payments with no interest or fees. If you need help using Shop Pay Installments, check out the [Shop Pay Installments Help Center](https://shoppay.affirm.com/help/s/article/about-sp) for more information.`,
          ],
        },
        {
          title: `Will I be charged duties for my Keyboard?`,
          description: [
            `We ship your order from the United States. Most duties, customs fees, and taxes are calculated and collected right at checkout, so there are no surprises. Still, occasionally, some countries may add extra charges when your package arrives. If that happens, the local carrier will notify you, and you’ll be responsible for paying those fees to complete delivery.`,
          ],
        },
      ],
    },
    {
      title: `Tech specs`,
      items: [
        {
          title: `What’s the Shopify Keyboard’s battery-life?`,
          description: [
            `The Shopify Keyboard comes with a 1550 mAh rechargeable li-polymer battery. It can last up to 500 hours with the backlight\xA0off.`,
          ],
        },
        {
          title: `Is the Shopify Keyboard compatible with standard keycaps?`,
          description: [
            `The Shopify Keyboard is compatible with  standard keycaps. However, a standard keycap will sit higher.`,
          ],
        },
        {
          title: `What if my Shopify Keyboard stops working?`,
          description: [
            `Keychron’s warranty covers the replacement of faulty keyboard parts, not the entire keyboard. If you encounter any defects, contact <support@keychron.com>.`,
          ],
        },
      ],
    },
  ],
  Le = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/footer-desktop-BDXnyU23.svg`,
  Re = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/footer-mobile-jETYlqbI.svg`;
function ze() {
  let { width: e } = h();
  return (0, M.jsx)(`div`, {
    className: `w-full max-w-(--breakpoint-2xl) mx-auto overflow-hidden`,
    children: (0, M.jsx)(`img`, {
      src: e && e >= v.SIZE_MD ? Le : Re,
      alt: ``,
      className: `w-screen-2xl max-w-none`,
    }),
  });
}
var Be = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/keyboard-BIbp3oXL.css`,
  Ve = ({ data: e, location: t }) => {
    let n = e?.keyboard;
    if (n) {
      let e;
      e = n?.socialShareImage?.reference?.image?.originalSrc
        ? n.socialShareImage?.reference.image.originalSrc
        : s(n.media).find((e) => e.__typename === `MediaImage`)?.image?.url;
      let r = n.seo?.title ?? n.title,
        i = n.seo?.description ?? n.title,
        a = e,
        o = y(r, i, a, `${_}${t.pathname}`),
        c = re(r, i, a);
      return [
        { title: r },
        { name: `description`, content: i },
        ...o,
        ...c,
        ...(n.seoHidden?.value === `1`
          ? [{ name: `robots`, content: `noindex` }]
          : []),
      ];
    }
  },
  He = () => [
    {
      rel: `stylesheet`,
      href: `/__external/cdnjs.cloudflare.com/ajax/libs/Swiper/8.0.7/swiper-bundle.css`,
    },
    { rel: `stylesheet`, href: p },
    { rel: `stylesheet`, href: Be },
  ],
  Ue = t(function () {
    let { keyboard: e } = r();
    (T(), m(e));
    let t = `invisible opacity-0`,
      n = (0, O.useRef)(null),
      [i, a] = (0, O.useState)(t),
      { width: o } = h();
    return (
      (0, O.useEffect)(() => {
        let e = n.current;
        function r() {
          return x.timeline({
            scrollTrigger: {
              trigger: e,
              start: `top ${o && o >= v.SIZE_MD ? `70px` : `60px`}`,
              onEnter: () => {
                a(`visible opacity-100`);
              },
              onLeaveBack: () => {
                a(t);
              },
            },
          });
        }
        let i = x.timeline();
        return (
          i.add(r()),
          () => {
            (i?.kill(), (i = null));
          }
        );
      }, [o]),
      (0, M.jsxs)(M.Fragment, {
        children: [
          (0, M.jsx)(N, {}),
          (0, M.jsxs)(`div`, {
            ref: n,
            children: [
              (0, M.jsx)(I, { product: e, className: i }),
              (0, M.jsx)(me, {}),
              (0, M.jsx)(he, { product: e }),
              (0, M.jsx)(ye, {}),
              (0, M.jsx)(Oe, {}),
              (0, M.jsx)(Me, {}),
              (0, M.jsx)(Pe, { product: e }),
              (0, M.jsx)($, {}),
              (0, M.jsx)(ze, {}),
            ],
          }),
          (0, M.jsx)(c.ProductView, {
            data: {
              products: [
                {
                  id: e.id,
                  title: e.title,
                  price: e.selectedVariant?.price.amount || `0`,
                  vendor: e.vendor,
                  variantId: e.selectedVariant?.id || ``,
                  variantTitle: e.selectedVariant?.title || ``,
                  quantity: 1,
                },
              ],
            },
          }),
        ],
      })
    );
  });
export { Ue as default, He as links, Ve as meta };
