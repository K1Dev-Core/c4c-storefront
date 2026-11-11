import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import {
  K as t,
  M as n,
  a as r,
  j as i,
  r as a,
  t as o,
  z as s,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as c } from "./chunk-S54KXAEJ-S7uV9aSd.js";
import { t as l } from "./jsx-runtime-DiK4U9sA.js";
import { n as u, t as d } from "./Icon-CCB7glW2.js";
import { i as f, t as p } from "./production-Nazhcks5.js";
import { D as m, E as h, a as g, o as _, y as v } from "./utils-Cq_W-JDE.js";
import { t as y } from "./MoneyPrice-C9TO9on7.js";
import { t as b } from "./SubscriptionForm-BdsyTg8W.js";
import {
  _ as ee,
  a as x,
  c as S,
  h as C,
  i as w,
  l as T,
  m as E,
  n as D,
  p as O,
  r as k,
  s as A,
  v as j,
} from "./pagination-1XEOw5j4.js";
import { t as M } from "./navigation-D07nVawM.js";
import { n as N, t as P } from "./BackToTop-CGasyBsH.js";
import { t as F } from "./Button-C8XvwiMm.js";
import { t as te } from "./skeleton-CB2boD5Y.js";
import { n as ne } from "./fragments-t-7L4uIP.js";
function I({ swiper: e, extendParams: t, on: n, emit: r }) {
  let i = j();
  (t({
    mousewheel: {
      enabled: !1,
      releaseOnEdges: !1,
      invert: !1,
      forceToAxis: !1,
      sensitivity: 1,
      eventsTarget: `container`,
      thresholdDelta: null,
      thresholdTime: null,
      noMousewheelClass: `swiper-no-mousewheel`,
    },
  }),
    (e.mousewheel = { enabled: !1 }));
  let a,
    o = C(),
    s,
    c = [];
  function l(e) {
    let t = 0,
      n = 0,
      r = 0,
      i = 0;
    return (
      `detail` in e && (n = e.detail),
      `wheelDelta` in e && (n = -e.wheelDelta / 120),
      `wheelDeltaY` in e && (n = -e.wheelDeltaY / 120),
      `wheelDeltaX` in e && (t = -e.wheelDeltaX / 120),
      `axis` in e && e.axis === e.HORIZONTAL_AXIS && ((t = n), (n = 0)),
      (r = t * 10),
      (i = n * 10),
      `deltaY` in e && (i = e.deltaY),
      `deltaX` in e && (r = e.deltaX),
      e.shiftKey && !r && ((r = i), (i = 0)),
      (r || i) &&
        e.deltaMode &&
        (e.deltaMode === 1 ? ((r *= 40), (i *= 40)) : ((r *= 800), (i *= 800))),
      r && !t && (t = r < 1 ? -1 : 1),
      i && !n && (n = i < 1 ? -1 : 1),
      { spinX: t, spinY: n, pixelX: r, pixelY: i }
    );
  }
  function u() {
    e.enabled && (e.mouseEntered = !0);
  }
  function d() {
    e.enabled && (e.mouseEntered = !1);
  }
  function f(t) {
    return (e.params.mousewheel.thresholdDelta &&
      t.delta < e.params.mousewheel.thresholdDelta) ||
      (e.params.mousewheel.thresholdTime &&
        C() - o < e.params.mousewheel.thresholdTime)
      ? !1
      : t.delta >= 6 && C() - o < 60
        ? !0
        : (t.direction < 0
            ? (!e.isEnd || e.params.loop) &&
              !e.animating &&
              (e.slideNext(), r(`scroll`, t.raw))
            : (!e.isBeginning || e.params.loop) &&
              !e.animating &&
              (e.slidePrev(), r(`scroll`, t.raw)),
          (o = new i.Date().getTime()),
          !1);
  }
  function p(t) {
    let n = e.params.mousewheel;
    if (t.direction < 0) {
      if (e.isEnd && !e.params.loop && n.releaseOnEdges) return !0;
    } else if (e.isBeginning && !e.params.loop && n.releaseOnEdges) return !0;
    return !1;
  }
  function m(t) {
    let n = t,
      i = !0;
    if (
      !e.enabled ||
      t.target.closest(`.${e.params.mousewheel.noMousewheelClass}`)
    )
      return;
    let o = e.params.mousewheel;
    e.params.cssMode && n.preventDefault();
    let u = e.el;
    e.params.mousewheel.eventsTarget !== `container` &&
      (u = document.querySelector(e.params.mousewheel.eventsTarget));
    let d = u && u.contains(n.target);
    if (!e.mouseEntered && !d && !o.releaseOnEdges) return !0;
    n.originalEvent && (n = n.originalEvent);
    let m = 0,
      h = e.rtlTranslate ? -1 : 1,
      g = l(n);
    if (o.forceToAxis)
      if (e.isHorizontal())
        if (Math.abs(g.pixelX) > Math.abs(g.pixelY)) m = -g.pixelX * h;
        else return !0;
      else if (Math.abs(g.pixelY) > Math.abs(g.pixelX)) m = -g.pixelY;
      else return !0;
    else
      m = Math.abs(g.pixelX) > Math.abs(g.pixelY) ? -g.pixelX * h : -g.pixelY;
    if (m === 0) return !0;
    o.invert && (m = -m);
    let _ = e.getTranslate() + m * o.sensitivity;
    if (
      (_ >= e.minTranslate() && (_ = e.minTranslate()),
      _ <= e.maxTranslate() && (_ = e.maxTranslate()),
      (i = e.params.loop
        ? !0
        : !(_ === e.minTranslate() || _ === e.maxTranslate())),
      i && e.params.nested && n.stopPropagation(),
      !e.params.freeMode || !e.params.freeMode.enabled)
    ) {
      let e = {
        time: C(),
        delta: Math.abs(m),
        direction: Math.sign(m),
        raw: t,
      };
      c.length >= 2 && c.shift();
      let n = c.length ? c[c.length - 1] : void 0;
      if (
        (c.push(e),
        n
          ? (e.direction !== n.direction ||
              e.delta > n.delta ||
              e.time > n.time + 150) &&
            f(e)
          : f(e),
        p(e))
      )
        return !0;
    } else {
      let t = { time: C(), delta: Math.abs(m), direction: Math.sign(m) },
        i =
          s &&
          t.time < s.time + 500 &&
          t.delta <= s.delta &&
          t.direction === s.direction;
      if (!i) {
        s = void 0;
        let l = e.getTranslate() + m * o.sensitivity,
          u = e.isBeginning,
          d = e.isEnd;
        if (
          (l >= e.minTranslate() && (l = e.minTranslate()),
          l <= e.maxTranslate() && (l = e.maxTranslate()),
          e.setTransition(0),
          e.setTranslate(l),
          e.updateProgress(),
          e.updateActiveIndex(),
          e.updateSlidesClasses(),
          ((!u && e.isBeginning) || (!d && e.isEnd)) && e.updateSlidesClasses(),
          e.params.loop &&
            e.loopFix({
              direction: t.direction < 0 ? `next` : `prev`,
              byMousewheel: !0,
            }),
          e.params.freeMode.sticky)
        ) {
          (clearTimeout(a), (a = void 0), c.length >= 15 && c.shift());
          let n = c.length ? c[c.length - 1] : void 0,
            r = c[0];
          if (
            (c.push(t), n && (t.delta > n.delta || t.direction !== n.direction))
          )
            c.splice(0);
          else if (
            c.length >= 15 &&
            t.time - r.time < 500 &&
            r.delta - t.delta >= 1 &&
            t.delta <= 6
          ) {
            let n = m > 0 ? 0.8 : 0.2;
            ((s = t),
              c.splice(0),
              (a = E(() => {
                e.destroyed ||
                  !e.params ||
                  e.slideToClosest(e.params.speed, !0, void 0, n);
              }, 0)));
          }
          a ||= E(() => {
            e.destroyed ||
              !e.params ||
              ((s = t),
              c.splice(0),
              e.slideToClosest(e.params.speed, !0, void 0, 0.5));
          }, 500);
        }
        if (
          (i || r(`scroll`, n),
          e.params.autoplay &&
            e.params.autoplay.disableOnInteraction &&
            e.autoplay.stop(),
          o.releaseOnEdges &&
            (l === e.minTranslate() || l === e.maxTranslate()))
        )
          return !0;
      }
    }
    return (n.preventDefault ? n.preventDefault() : (n.returnValue = !1), !1);
  }
  function h(t) {
    let n = e.el;
    (e.params.mousewheel.eventsTarget !== `container` &&
      (n = document.querySelector(e.params.mousewheel.eventsTarget)),
      n[t](`mouseenter`, u),
      n[t](`mouseleave`, d),
      n[t](`wheel`, m));
  }
  function g() {
    return e.params.cssMode
      ? (e.wrapperEl.removeEventListener(`wheel`, m), !0)
      : e.mousewheel.enabled
        ? !1
        : (h(`addEventListener`), (e.mousewheel.enabled = !0), !0);
  }
  function _() {
    return e.params.cssMode
      ? (e.wrapperEl.addEventListener(event, m), !0)
      : e.mousewheel.enabled
        ? (h(`removeEventListener`), (e.mousewheel.enabled = !1), !0)
        : !1;
  }
  (n(`init`, () => {
    (!e.params.mousewheel.enabled && e.params.cssMode && _(),
      e.params.mousewheel.enabled && g());
  }),
    n(`destroy`, () => {
      (e.params.cssMode && g(), e.mousewheel.enabled && _());
    }),
    Object.assign(e.mousewheel, { enable: g, disable: _ }));
}
function L({ swiper: e, extendParams: t, on: n, emit: r }) {
  let i = ee(),
    a = !1,
    o = null,
    s = null,
    c,
    l,
    u,
    d;
  (t({
    scrollbar: {
      el: null,
      dragSize: `auto`,
      hide: !1,
      draggable: !1,
      snapOnRelease: !0,
      lockClass: `swiper-scrollbar-lock`,
      dragClass: `swiper-scrollbar-drag`,
      scrollbarDisabledClass: `swiper-scrollbar-disabled`,
      horizontalClass: `swiper-scrollbar-horizontal`,
      verticalClass: `swiper-scrollbar-vertical`,
    },
  }),
    (e.scrollbar = { el: null, dragEl: null }));
  function f() {
    if (!e.params.scrollbar.el || !e.scrollbar.el) return;
    let { scrollbar: t, rtlTranslate: n } = e,
      { dragEl: r, el: i } = t,
      a = e.params.scrollbar,
      s = e.params.loop ? e.progressLoop : e.progress,
      c = l,
      d = (u - l) * s;
    (n
      ? ((d = -d), d > 0 ? ((c = l - d), (d = 0)) : -d + l > u && (c = u + d))
      : d < 0
        ? ((c = l + d), (d = 0))
        : d + l > u && (c = u - d),
      e.isHorizontal()
        ? ((r.style.transform = `translate3d(${d}px, 0, 0)`),
          (r.style.width = `${c}px`))
        : ((r.style.transform = `translate3d(0px, ${d}px, 0)`),
          (r.style.height = `${c}px`)),
      a.hide &&
        (clearTimeout(o),
        (i.style.opacity = 1),
        (o = setTimeout(() => {
          ((i.style.opacity = 0), (i.style.transitionDuration = `400ms`));
        }, 1e3))));
  }
  function p(t) {
    !e.params.scrollbar.el ||
      !e.scrollbar.el ||
      (e.scrollbar.dragEl.style.transitionDuration = `${t}ms`);
  }
  function m() {
    if (!e.params.scrollbar.el || !e.scrollbar.el) return;
    let { scrollbar: t } = e,
      { dragEl: n, el: r } = t;
    ((n.style.width = ``),
      (n.style.height = ``),
      (u = e.isHorizontal() ? r.offsetWidth : r.offsetHeight),
      (d =
        e.size /
        (e.virtualSize +
          e.params.slidesOffsetBefore -
          (e.params.centeredSlides ? e.snapGrid[0] : 0))),
      (l =
        e.params.scrollbar.dragSize === `auto`
          ? u * d
          : parseInt(e.params.scrollbar.dragSize, 10)),
      e.isHorizontal()
        ? (n.style.width = `${l}px`)
        : (n.style.height = `${l}px`),
      d >= 1 ? (r.style.display = `none`) : (r.style.display = ``),
      e.params.scrollbar.hide && (r.style.opacity = 0),
      e.params.watchOverflow &&
        e.enabled &&
        t.el.classList[e.isLocked ? `add` : `remove`](
          e.params.scrollbar.lockClass,
        ));
  }
  function h(t) {
    return e.isHorizontal() ? t.clientX : t.clientY;
  }
  function g(t) {
    let { scrollbar: n, rtlTranslate: r } = e,
      { el: i } = n,
      a;
    ((a =
      (h(t) -
        T(i)[e.isHorizontal() ? `left` : `top`] -
        (c === null ? l / 2 : c)) /
      (u - l)),
      (a = Math.max(Math.min(a, 1), 0)),
      r && (a = 1 - a));
    let o = e.minTranslate() + (e.maxTranslate() - e.minTranslate()) * a;
    (e.updateProgress(o),
      e.setTranslate(o),
      e.updateActiveIndex(),
      e.updateSlidesClasses());
  }
  function _(t) {
    let n = e.params.scrollbar,
      { scrollbar: i, wrapperEl: o } = e,
      { el: l, dragEl: u } = i;
    ((a = !0),
      (c =
        t.target === u
          ? h(t) -
            t.target.getBoundingClientRect()[e.isHorizontal() ? `left` : `top`]
          : null),
      t.preventDefault(),
      t.stopPropagation(),
      (o.style.transitionDuration = `100ms`),
      (u.style.transitionDuration = `100ms`),
      g(t),
      clearTimeout(s),
      (l.style.transitionDuration = `0ms`),
      n.hide && (l.style.opacity = 1),
      e.params.cssMode && (e.wrapperEl.style[`scroll-snap-type`] = `none`),
      r(`scrollbarDragStart`, t));
  }
  function v(t) {
    let { scrollbar: n, wrapperEl: i } = e,
      { el: o, dragEl: s } = n;
    a &&
      (t.preventDefault && t.cancelable
        ? t.preventDefault()
        : (t.returnValue = !1),
      g(t),
      (i.style.transitionDuration = `0ms`),
      (o.style.transitionDuration = `0ms`),
      (s.style.transitionDuration = `0ms`),
      r(`scrollbarDragMove`, t));
  }
  function y(t) {
    let n = e.params.scrollbar,
      { scrollbar: i, wrapperEl: o } = e,
      { el: c } = i;
    a &&
      ((a = !1),
      e.params.cssMode &&
        ((e.wrapperEl.style[`scroll-snap-type`] = ``),
        (o.style.transitionDuration = ``)),
      n.hide &&
        (clearTimeout(s),
        (s = E(() => {
          ((c.style.opacity = 0), (c.style.transitionDuration = `400ms`));
        }, 1e3))),
      r(`scrollbarDragEnd`, t),
      n.snapOnRelease && e.slideToClosest());
  }
  function b(t) {
    let { scrollbar: n, params: r } = e,
      a = n.el;
    if (!a) return;
    let o = a,
      s = r.passiveListeners ? { passive: !1, capture: !1 } : !1,
      c = r.passiveListeners ? { passive: !0, capture: !1 } : !1;
    if (!o) return;
    let l = t === `on` ? `addEventListener` : `removeEventListener`;
    (o[l](`pointerdown`, _, s),
      i[l](`pointermove`, v, s),
      i[l](`pointerup`, y, c));
  }
  function x() {
    !e.params.scrollbar.el || !e.scrollbar.el || b(`on`);
  }
  function C() {
    !e.params.scrollbar.el || !e.scrollbar.el || b(`off`);
  }
  function w() {
    let { scrollbar: t, el: n } = e;
    e.params.scrollbar = k(e, e.originalParams.scrollbar, e.params.scrollbar, {
      el: `swiper-scrollbar`,
    });
    let r = e.params.scrollbar;
    if (!r.el) return;
    let a;
    if (
      (typeof r.el == `string` && e.isElement && (a = e.el.querySelector(r.el)),
      !a && typeof r.el == `string`)
    ) {
      if (((a = i.querySelectorAll(r.el)), !a.length)) return;
    } else a ||= r.el;
    (e.params.uniqueNavElements &&
      typeof r.el == `string` &&
      a.length > 1 &&
      n.querySelectorAll(r.el).length === 1 &&
      (a = n.querySelector(r.el)),
      a.length > 0 && (a = a[0]),
      a.classList.add(e.isHorizontal() ? r.horizontalClass : r.verticalClass));
    let o;
    (a &&
      ((o = a.querySelector(D(e.params.scrollbar.dragClass))),
      o || ((o = S(`div`, e.params.scrollbar.dragClass)), a.append(o))),
      Object.assign(t, { el: a, dragEl: o }),
      r.draggable && x(),
      a &&
        a.classList[e.enabled ? `remove` : `add`](
          ...A(e.params.scrollbar.lockClass),
        ));
  }
  function j() {
    let t = e.params.scrollbar,
      n = e.scrollbar.el;
    (n &&
      n.classList.remove(
        ...A(e.isHorizontal() ? t.horizontalClass : t.verticalClass),
      ),
      C());
  }
  (n(`changeDirection`, () => {
    if (!e.scrollbar || !e.scrollbar.el) return;
    let t = e.params.scrollbar,
      { el: n } = e.scrollbar;
    ((n = O(n)),
      n.forEach((n) => {
        (n.classList.remove(t.horizontalClass, t.verticalClass),
          n.classList.add(
            e.isHorizontal() ? t.horizontalClass : t.verticalClass,
          ));
      }));
  }),
    n(`init`, () => {
      e.params.scrollbar.enabled === !1 ? N() : (w(), m(), f());
    }),
    n(`update resize observerUpdate lock unlock changeDirection`, () => {
      m();
    }),
    n(`setTranslate`, () => {
      f();
    }),
    n(`setTransition`, (e, t) => {
      p(t);
    }),
    n(`enable disable`, () => {
      let { el: t } = e.scrollbar;
      t &&
        t.classList[e.enabled ? `remove` : `add`](
          ...A(e.params.scrollbar.lockClass),
        );
    }),
    n(`destroy`, () => {
      j();
    }));
  let M = () => {
      (e.el.classList.remove(...A(e.params.scrollbar.scrollbarDisabledClass)),
        e.scrollbar.el &&
          e.scrollbar.el.classList.remove(
            ...A(e.params.scrollbar.scrollbarDisabledClass),
          ),
        w(),
        m(),
        f());
    },
    N = () => {
      (e.el.classList.add(...A(e.params.scrollbar.scrollbarDisabledClass)),
        e.scrollbar.el &&
          e.scrollbar.el.classList.add(
            ...A(e.params.scrollbar.scrollbarDisabledClass),
          ),
        j());
    };
  Object.assign(e.scrollbar, {
    enable: M,
    disable: N,
    updateSize: m,
    setTranslate: f,
    init: w,
    destroy: j,
  });
}
var R = e(t(), 1),
  z = l();
function B() {
  let e = n(),
    t = `${e.pathname}${e.search}${e.hash}`,
    [r, i] = (0, R.useState)(!1);
  return (0, z.jsxs)(`div`, {
    className: `fixed bottom-0 sm:right-4 sm:bottom-4 w-full max-w-[450px] sm:w-[350px] h-[325px] bg-[radial-gradient(ellipse_at_center,#ECCEFF,#DA9DFF)] text-black rounded-tl-[200px] z-50 p-4 animate-fade-in`,
    children: [
      (0, z.jsx)(`div`, {
        className: `flex justify-end items-center`,
        children: (0, z.jsxs)(a, {
          method: `post`,
          children: [
            (0, z.jsx)(`input`, {
              type: `hidden`,
              name: `popUpVisibility`,
              value: `hidden`,
            }),
            (0, z.jsx)(`input`, {
              type: `hidden`,
              name: `currentPageURL`,
              value: t,
            }),
            (0, z.jsxs)(`button`, {
              type: `submit`,
              className: `flex w-[24px] h-[24px]`,
              children: [
                (0, z.jsx)(`span`, {
                  className: `sr-only`,
                  children: `Dismiss`,
                }),
                (0, z.jsx)(d, {
                  name: `close`,
                  className: `w-full h-full`,
                  color: `black`,
                  "aria-hidden": `true`,
                }),
              ],
            }),
          ],
        }),
      }),
      r
        ? (0, z.jsx)(`div`, {
            className: `absolute top-0 left-0 w-full h-full bg-[url('~/assets/images/home/popup-bg.webp')] bg-cover z-[-1]`,
            children: (0, z.jsxs)(`div`, {
              className: `mt-24 mx-4`,
              children: [
                (0, z.jsx)(`p`, {
                  className: `relative text-[32px] font-bold max-w-[9ch] leading-[1.2] mt-20 mb-4 text-right ml-auto`,
                  children: `You're subscribed!`,
                }),
                (0, z.jsx)(`p`, {
                  className: `text-lg font-medium text-right w-[80%] ml-auto`,
                  children: `Now you'll be the first to know about our upcoming drops.`,
                }),
              ],
            }),
          })
        : (0, z.jsxs)(`div`, {
            className: `mt-10`,
            children: [
              (0, z.jsx)(`p`, {
                className: `text-[32px] font-bold mb-3 text-right`,
                children: `Want 15% off?`,
              }),
              (0, z.jsx)(`p`, {
                className: `text-lg font-medium mb-6 text-right`,
                children: `Join our community and save.`,
              }),
              (0, z.jsx)(b, { setFormSubmitted: i, theme: `popup` }),
            ],
          }),
    ],
  });
}
var V = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-desktop-rWVtRZ8X.webp`,
  H = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-tablet-background-AtSot7uy.webp`,
  U = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/hero-mobile-background-Cf6veq3r.webp`;
function W() {
  return (0, z.jsxs)(`section`, {
    className: `relative w-screen bg-black overflow-clip h-[calc(100vh-80px)] min-h-125 lg:h-[62vh] lg:min-h-100 lg:max-h-175`,
    children: [
      (0, z.jsxs)(`picture`, {
        children: [
          (0, z.jsx)(`source`, { media: `(min-width: 1024px)`, srcSet: V }),
          (0, z.jsx)(`source`, { media: `(min-width: 768px)`, srcSet: H }),
          (0, z.jsx)(`img`, {
            src: U,
            alt: `A model wearing a navy jacket with 'Entrepreneur' embroidered across the back.`,
            fetchPriority: `high`,
            className: `absolute h-full w-full object-cover object-center md:object-top lg:object-center`,
          }),
        ],
      }),
      (0, z.jsx)(`div`, {
        "aria-hidden": !0,
        className: `absolute inset-x-0 bottom-0 h-2/5 lg:h-[35%] bg-linear-to-b from-transparent to-black/60`,
      }),
      (0, z.jsx)(`div`, {
        className: `absolute inset-x-0 bottom-0 pb-[10vh] md:pb-16 lg:pb-12 text-white`,
        children: (0, z.jsxs)(`div`, {
          className: `wrapper flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10`,
          children: [
            (0, z.jsx)(`p`, {
              className: `max-w-[29ch] sm:max-w-[42ch] lg:max-w-[40ch] text-base md:text-lg text-pretty`,
              children: `The Entrepreneur Collection is open for business. Dress like you answer to no one—except yourself.`,
            }),
            (0, z.jsx)(F, {
              href: `/collections/entrepreneur`,
              prefetch: `intent`,
              appearance: `custom`,
              className: `self-start shrink-0 bg-lime px-8 py-3 text-lg font-medium text-black hover:bg-lime-light transition-colors duration-150`,
              children: `Shop now`,
            }),
          ],
        }),
      }),
    ],
  });
}
var G = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/spotlight-900-BS0pxaBo.webp`,
  K = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/spotlight-1920-Chv0evLP.webp`,
  q = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/spotlight-mobile-CRlfpEA9.webp`,
  J = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/spotlight-tablet-B9f4L3me.webp`,
  Y = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/spotlight-background-BTnFL9iY.webp`,
  X = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/spotlight-2560-C8ZvbXI7.webp`;
function re() {
  return (0, z.jsxs)(`section`, {
    className: `relative w-full bg-[#CAB28C] overflow-clip aspect-835/1700 min-h-210 min-[640px]:aspect-1309/1500 min-[900px]:aspect-3840/1842 min-[900px]:min-h-0 min-[1920px]:aspect-auto min-[1920px]:h-230.25`,
    children: [
      (0, z.jsx)(`div`, {
        "aria-hidden": !0,
        style: { backgroundImage: `url(${Y})` },
        className: `pointer-events-none absolute inset-0 hidden bg-center bg-repeat-x bg-size-[auto_100%] 2xl:block`,
      }),
      (0, z.jsxs)(`picture`, {
        children: [
          (0, z.jsx)(`source`, { media: `(min-width: 2561px)`, srcSet: X }),
          (0, z.jsx)(`source`, { media: `(min-width: 1920px)`, srcSet: K }),
          (0, z.jsx)(`source`, { media: `(min-width: 900px)`, srcSet: G }),
          (0, z.jsx)(`source`, { media: `(min-width: 640px)`, srcSet: J }),
          (0, z.jsx)(`img`, {
            src: q,
            alt: `Six entrepreneurs from the Entrepreneur Collection posing together in a studio.`,
            className: `absolute inset-0 h-full w-full object-cover object-top md:object-center min-[1920px]:left-1/2 min-[1920px]:right-auto min-[1920px]:w-640 min-[1920px]:max-w-none min-[1920px]:-translate-x-1/2 min-[2560px]:w-745.5 min-[2560px]:mask-x-from-90% min-[2560px]:mask-x-to-100%`,
          }),
        ],
      }),
      (0, z.jsx)(`div`, {
        "aria-hidden": !0,
        className: `pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-b from-transparent to-[#CAB28C]/80 md:hidden`,
      }),
      (0, z.jsx)(`div`, {
        className: `absolute inset-0 flex items-end text-black`,
        children: (0, z.jsx)(`div`, {
          className: `wrapper w-full pb-10 lg:pb-20`,
          children: (0, z.jsxs)(`div`, {
            className: `flex flex-col gap-8 md:max-w-[42%] xl:max-w-[38%]`,
            children: [
              (0, z.jsxs)(`div`, {
                className: `flex flex-col gap-3 md:gap-4`,
                children: [
                  (0, z.jsx)(`h2`, {
                    className: `text-h1 text-balance leading-tight max-w-[18ch] md:max-w-none`,
                    children: `Real people, real businesses`,
                  }),
                  (0, z.jsx)(`p`, {
                    className: `text-pretty sm:max-w-[40ch] md:max-w-[42ch]`,
                    children: `Entrepreneur Collection is worn by six founders and entrepreneurs who bet on themselves to build something beautiful.`,
                  }),
                  (0, z.jsx)(`p`, {
                    className: `text-pretty text-sm sm:max-w-[40ch] md:max-w-[42ch]`,
                    children: `From left to right: Dylan Kwacz, Leandro Baldassarre, Nicole Kim, Owen Walker, Sarra Tang, Jenn Harper`,
                  }),
                ],
              }),
              (0, z.jsx)(F, {
                href: `/collections/entrepreneur`,
                prefetch: `intent`,
                appearance: `custom`,
                className: `self-start shrink-0 bg-lime px-8 py-3 text-lg font-medium text-black hover:bg-lime-light transition-colors duration-150`,
                children: `Shop now`,
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
function Z(e) {
  (0, R.useEffect)(() => {
    let t = e.current;
    if (!t) return;
    let n = [document.documentElement, document.body],
      r = [],
      i = () => {
        ((r = n.map((e) => e.style.overscrollBehaviorX)),
          n.forEach((e) => {
            e.style.overscrollBehaviorX = `none`;
          }));
      },
      a = () => {
        n.forEach((e, t) => {
          e.style.overscrollBehaviorX = r[t] ?? ``;
        });
      };
    return (
      t.addEventListener(`mouseenter`, i),
      t.addEventListener(`mouseleave`, a),
      () => {
        (t.removeEventListener(`mouseenter`, i),
          t.removeEventListener(`mouseleave`, a),
          a());
      }
    );
  }, [e]);
}
var ie = {
    "entrepreneurial-athletic-club-crew": `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneurial-athletic-club-crew-CovqqemJ.webp`,
    "entrepreneur-backpack": `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-backpack-ZWl4oyIS.webp`,
    "ceo-tee": `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/ceo-tee-Di5cAmlR.webp`,
    "employee-of-the-month-chore-coat": `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/employee-of-the-month-chore-coat-DcdCklS1.webp`,
    "builder-hat": `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/builder-hat-BmNoNqxB.webp`,
    "24-7-tee": `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/24-7-tee-DU4ZZS4J.webp`,
    "always-shipping-dept-tee": `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/always-shipping-dept-tee-WMUt1alT.webp`,
  },
  ae = {
    "builder-hat": `Worn by Leandro from Famiglia Baldassarre`,
    "entrepreneur-backpack": `Arrangement by Dylan from Ballooms`,
    "ceo-tee": `Worn by Nicole from Gaptooth Soda`,
    "employee-of-the-month-chore-coat": `Worn by Sarra from Hoi Bo`,
    "24-7-tee": `Worn by Leandro from Famiglia Baldassarre`,
    "entrepreneurial-athletic-club-crew": `Worn by Owen from Gaptooth Soda`,
    "always-shipping-dept-tee": `Worn by Dylan from Ballooms`,
  };
function oe({ product: e, className: t }) {
  let { handle: n, title: i, priceRange: a } = e,
    o = ie[n],
    s = ae[n];
  return (0, z.jsxs)(r, {
    to: `/products/${n}`,
    className: u(`group block text-black`, t),
    children: [
      (0, z.jsxs)(`div`, {
        className: `relative aspect-3/5 w-full overflow-hidden bg-black/5`,
        children: [
          o
            ? (0, z.jsx)(`img`, {
                src: o,
                alt: i,
                loading: `eager`,
                draggable: !1,
                className: `h-full w-full object-cover transition-transform duration-300 group-hover:scale-105`,
              })
            : (0, z.jsx)(`div`, {
                "aria-hidden": !0,
                className: `h-full w-full bg-black/5`,
              }),
          s
            ? (0, z.jsxs)(`div`, {
                className: `pointer-events-none absolute inset-x-0 bottom-0 flex items-end px-3 h-1/5`,
                children: [
                  (0, z.jsx)(`div`, {
                    "aria-hidden": !0,
                    className: `absolute inset-x-0 bottom-0 h-full bg-linear-to-b from-transparent to-black/60`,
                  }),
                  (0, z.jsx)(`p`, {
                    className: `relative text-sm font-medium text-white mb-3`,
                    children: s,
                  }),
                ],
              })
            : null,
        ],
      }),
      (0, z.jsx)(`div`, {
        className: `mt-6 flex flex-col`,
        children: (0, z.jsxs)(`div`, {
          className: `flex flex-col`,
          children: [
            (0, z.jsx)(`h3`, {
              className: `text-lg font-medium mb-1`,
              children: i,
            }),
            (0, z.jsx)(y, { money: a.minVariantPrice, className: `text-base` }),
          ],
        }),
      }),
    ],
  });
}
var Q = [
    `builder-hat`,
    `entrepreneur-backpack`,
    `ceo-tee`,
    `employee-of-the-month-chore-coat`,
    `24-7-tee`,
    `entrepreneurial-athletic-club-crew`,
    `always-shipping-dept-tee`,
  ],
  $ = (e) => {
    let t = Q.indexOf(e);
    return t === -1 ? Q.length : t;
  };
function se({ products: e, eyebrow: t = `Explore Collection` }) {
  let n = (0, R.useRef)(null);
  if ((Z(n), !e?.length)) return null;
  let r = [...e].sort((e, t) => $(e.handle) - $(t.handle));
  return (0, z.jsxs)(`section`, {
    className: `bg-[#f2f0e2] pt-16 pb-12 lg:pb-16`,
    children: [
      (0, z.jsx)(`div`, {
        className: `wrapper mb-8`,
        children: (0, z.jsx)(`p`, {
          className: `font-fraktion uppercase text-black`,
          children: t,
        }),
      }),
      (0, z.jsx)(`div`, {
        ref: n,
        children: (0, z.jsx)(w, {
          modules: [M, L, I],
          grabCursor: !0,
          mousewheel: { forceToAxis: !0 },
          touchEventsTarget: `container`,
          spaceBetween: 16,
          breakpoints: {
            900: { spaceBetween: 48 },
            1600: { spaceBetween: 60 },
          },
          slidesPerView: `auto`,
          watchOverflow: !1,
          navigation: {
            prevEl: `#entrepreneur-prev`,
            nextEl: `#entrepreneur-next`,
          },
          scrollbar: { el: `.entrepreneur-scrollbar`, draggable: !0 },
          className: `entrepreneur-carousel w-full select-none overflow-x-clip!`,
          children: r.map((e) =>
            (0, z.jsx)(
              x,
              {
                className: `h-auto! w-[calc(80vw-25.6px)]! sm:w-[44vw]! md:w-[40vw]! lg:w-82.5! xl:w-95!`,
                children: (0, z.jsx)(oe, { product: e }),
              },
              e.handle,
            ),
          ),
        }),
      }),
      (0, z.jsxs)(`div`, {
        className: `wrapper mt-8 flex items-center gap-8`,
        children: [
          (0, z.jsxs)(`div`, {
            className: `hidden items-center gap-4 text-black sm:flex`,
            children: [
              (0, z.jsx)(`button`, {
                id: `entrepreneur-prev`,
                type: `button`,
                "aria-label": `Previous products`,
                className: `transition-opacity hover:opacity-60 [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-30`,
                children: (0, z.jsx)(d, {
                  name: `arrow`,
                  className: `w-6 rotate-180`,
                }),
              }),
              (0, z.jsx)(`button`, {
                id: `entrepreneur-next`,
                type: `button`,
                "aria-label": `Next products`,
                className: `transition-opacity hover:opacity-60 [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-30`,
                children: (0, z.jsx)(d, { name: `arrow`, className: `w-6` }),
              }),
            ],
          }),
          (0, z.jsx)(`div`, {
            className: `entrepreneur-scrollbar swiper-scrollbar max-w-90`,
          }),
        ],
      }),
    ],
  });
}
var ce = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-fIKitlg5.svg`;
function le() {
  return (0, z.jsxs)(`section`, {
    className: `relative flex min-h-45 w-full items-center justify-center overflow-hidden bg-[#f2f0e2] py-12 sm:py-0`,
    children: [
      (0, z.jsx)(`img`, {
        src: ce,
        alt: ``,
        "aria-hidden": !0,
        draggable: !1,
        className: `pointer-events-none w-full max-w-640 select-none`,
      }),
      (0, z.jsx)(`div`, {
        className: `absolute inset-0 flex items-center justify-center px-6`,
        children: (0, z.jsxs)(`p`, {
          className: `text-center text-h6 sm:max-w-[35ch] lg:text-5xl lg:max-w-[25ch] lg:font-normal not-italic leading-[1.3] lg:leading-[1.1] tracking-[-0.02em] text-black`,
          children: [
            `A new daily uniform for`,
            ` `,
            (0, z.jsx)(`br`, { className: `sm:hidden` }),
            `the builders, doers and dreamers turning`,
            ` `,
            (0, z.jsx)(`br`, { className: `sm:hidden` }),
            (0, z.jsx)(`span`, { className: `italic`, children: `what if` }),
            ` into`,
            ` `,
            (0, z.jsx)(`span`, {
              className: `italic`,
              children: `what’s next`,
            }),
            `.`,
          ],
        }),
      }),
    ],
  });
}
var ue = [
  {
    title: `Dev Mode`,
    image: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-_B2S0cpL.webp`,
    url: `/collections/dev-mode`,
  },
  {
    title: `Shopify Exclusives`,
    image: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/exclusives-B3rOWwXG.webp`,
    url: `/collections/shopify-exclusives`,
  },
  {
    title: `Apparel`,
    image: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/apparel-BLFGdgqX.webp`,
    url: `/categories/apparel`,
  },
  {
    title: `Best Sellers`,
    image: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/best-sellers-bHD6_NBn.webp`,
    url: `/collections/best-sellers`,
  },
];
function de({ sectionRef: e }) {
  let t = (0, R.useRef)(null);
  return (
    Z(t),
    (0, z.jsxs)(`div`, {
      ref: e,
      className: `bg-black border-t border-[#3D3F40] pt-16 pb-12 lg:pb-16`,
      children: [
        (0, z.jsxs)(`div`, {
          className: `wrapper mb-8`,
          children: [
            (0, z.jsx)(`p`, {
              className: `mb-2 md:mb-3 text-white font-fraktion uppercase leading-none`,
              children: `Collections`,
            }),
            (0, z.jsx)(`h2`, {
              className: `text-h2 text-white`,
              children: `Stock up on your Supply`,
            }),
          ],
        }),
        (0, z.jsx)(`div`, {
          ref: t,
          children: (0, z.jsx)(w, {
            modules: [M, L, I],
            grabCursor: !0,
            mousewheel: { forceToAxis: !0 },
            touchEventsTarget: `container`,
            spaceBetween: 16,
            slidesPerView: `auto`,
            navigation: {
              prevEl: `#collections-prev`,
              nextEl: `#collections-next`,
            },
            scrollbar: { el: `.collections-scrollbar`, draggable: !0 },
            className: `collections-carousel w-full select-none overflow-x-clip!`,
            children: ue.map((e) =>
              (0, z.jsx)(
                x,
                {
                  className: `h-auto! w-[calc(80vw-25.6px)]! sm:w-[calc((100%-16px)/2)]! lg:w-[calc((100%-48px)/4)]!`,
                  children: (0, z.jsxs)(`a`, {
                    href: e.url,
                    className: `group block`,
                    children: [
                      (0, z.jsx)(`div`, {
                        className: `w-full aspect-square overflow-hidden bg-gray-800`,
                        children: (0, z.jsx)(`img`, {
                          src: e.image,
                          alt: e.title,
                          className: `w-full h-full object-cover transition-transform duration-300 group-hover:scale-110`,
                        }),
                      }),
                      (0, z.jsx)(`h3`, {
                        className: `text-h5 text-center md:text-left text-white mt-4`,
                        children: e.title,
                      }),
                    ],
                  }),
                },
                e.title,
              ),
            ),
          }),
        }),
        (0, z.jsxs)(`div`, {
          className: `wrapper mt-8 flex items-center gap-8 lg:hidden`,
          children: [
            (0, z.jsxs)(`div`, {
              className: `hidden items-center gap-4 text-white sm:flex`,
              children: [
                (0, z.jsx)(`button`, {
                  id: `collections-prev`,
                  type: `button`,
                  "aria-label": `Previous collections`,
                  className: `transition-opacity hover:opacity-60 [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-30`,
                  children: (0, z.jsx)(d, {
                    name: `arrow`,
                    className: `w-6 rotate-180`,
                  }),
                }),
                (0, z.jsx)(`button`, {
                  id: `collections-next`,
                  type: `button`,
                  "aria-label": `Next collections`,
                  className: `transition-opacity hover:opacity-60 [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-30`,
                  children: (0, z.jsx)(d, { name: `arrow`, className: `w-6` }),
                }),
              ],
            }),
            (0, z.jsx)(`div`, {
              className: `collections-scrollbar swiper-scrollbar max-w-90`,
            }),
          ],
        }),
      ],
    })
  );
}
(c(`user-prefs`, { maxAge: 2592e3 }), `${ne}`);
var fe = () => [{ rel: `stylesheet`, href: te }],
  pe = ({ matches: e }) => {
    let t = v(e);
    return [
      { title: m },
      { name: `description`, content: h },
      ...g(null, null, t),
      ..._(null, null, t),
    ];
  };
function me(e, t) {
  let [n, r] = (0, R.useState)(!1),
    { canTrack: i } = f();
  return (
    (0, R.useEffect)(() => {
      if (!t || n || !e.current) return;
      let a = new IntersectionObserver(
        (e) => {
          e[0].isIntersecting && i() && r(!0);
        },
        { threshold: 0.1, rootMargin: `0px` },
      );
      return (a.observe(e.current), () => a.disconnect());
    }, [n, t, i, e]),
    n
  );
}
function he({ collection: e }) {
  return !e?.products?.nodes || e.products.nodes.length === 0
    ? null
    : (0, z.jsx)(N, {
        subtitle: `Selling fast`,
        title: `Shop these popular picks`,
        products: e.products.nodes,
      });
}
function ge() {
  let { bestSellersCollection: e, entrepreneurCollection: t } = i(),
    n = s(`root`)?.cookie,
    r = (0, R.useRef)(null),
    a = me(r, n?.showPopUp);
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(`h1`, { className: `sr-only`, children: `Shopify Supply` }),
      (0, z.jsx)(W, {}),
      (0, z.jsx)(se, { products: t?.collection?.products?.nodes ?? [] }),
      (0, z.jsx)(re, {}),
      (0, z.jsx)(le, {}),
      (0, z.jsx)(de, { sectionRef: r }),
      (0, z.jsx)(R.Suspense, {
        fallback: null,
        children: (0, z.jsx)(o, {
          resolve: e,
          children: ({ collection: e }) => (0, z.jsx)(he, { collection: e }),
        }),
      }),
      (0, z.jsx)(`div`, { className: `bg-black`, children: (0, z.jsx)(P, {}) }),
      a && n?.showPopUp && (0, z.jsx)(B, {}),
      (0, z.jsx)(p.CustomView, {
        type: `custom_page_viewed`,
        data: { pageName: `homepage` },
      }),
    ],
  });
}
export { ge as default, fe as links, pe as meta };
