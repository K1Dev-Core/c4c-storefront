import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import {
  H as t,
  K as n,
  M as r,
  N as i,
  O as a,
  R as o,
  U as s,
  a as c,
  f as l,
  l as u,
  o as d,
  p as f,
  s as p,
  t as m,
  w as h,
  z as g,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as _ } from "./react-dom-b5Xf25lR.js";
import { t as v } from "./jsx-runtime-DiK4U9sA.js";
import { n as y, t as b } from "./Icon-CCB7glW2.js";
import {
  a as x,
  c as S,
  d as C,
  i as w,
  l as T,
  n as E,
  s as D,
  t as O,
} from "./production-Nazhcks5.js";
import {
  i as k,
  n as A,
  o as ee,
  r as te,
  t as j,
} from "./LayoutProvider-2809Hy-E.js";
import { t as M } from "./useWindowSize-BZOzxiQx.js";
import { t as N } from "./ExternalLink-wWXKRR-_.js";
import {
  C as ne,
  D as P,
  O as re,
  S as F,
  T as ie,
  c as ae,
  d as oe,
  f as se,
  h as ce,
  n as le,
  p as ue,
  v as de,
} from "./utils-Cq_W-JDE.js";
import { t as I } from "./gsap-Bi_c5vh2.js";
import { t as fe } from "./src-BuyXfkzM.js";
import {
  A as pe,
  B as me,
  C as he,
  D as L,
  F as ge,
  I as R,
  L as _e,
  M as ve,
  O as ye,
  P as z,
  S as be,
  T as B,
  _ as xe,
  a as Se,
  b as Ce,
  c as we,
  d as V,
  i as Te,
  j as Ee,
  k as De,
  l as Oe,
  m as ke,
  n as H,
  o as Ae,
  r as je,
  t as Me,
  w as Ne,
  z as Pe,
} from "./open-closed-B5aNRfSZ.js";
import {
  a as Fe,
  c as Ie,
  i as Le,
  n as Re,
  o as ze,
  r as Be,
  s as Ve,
  t as He,
} from "./menu-CtxpFbCK.js";
import {
  a as Ue,
  c as We,
  i as Ge,
  n as Ke,
  o as qe,
  r as Je,
  s as Ye,
  t as Xe,
} from "./use-tab-direction-DsdLskGE.js";
import {
  A as Ze,
  D as Qe,
  E as $e,
  M as et,
  O as U,
  P as tt,
  a as nt,
  b as rt,
  g as it,
  h as at,
  i as ot,
  j as st,
  n as ct,
  o as lt,
  p as ut,
  r as dt,
  t as ft,
  y as pt,
} from "./portal-62MvJ7OQ.js";
import { n as mt, r as ht, t as gt } from "./disclosure-BUXb1dTU.js";
import { t as _t } from "./MoneyPrice-C9TO9on7.js";
import { t as vt } from "./useClientOnly-B-OmisBs.js";
import { t as yt } from "./SocialLink-ClDCGTZP.js";
import { t as bt } from "./useCollectionTheme-C4iixQuY.js";
import { t as xt } from "./ErrorMessage-CoTG8Sjn.js";
import { t as St } from "./SubscriptionForm-BdsyTg8W.js";
import { t as Ct } from "./Ticker-BM1EiqMg.js";
import {
  i as wt,
  n as Tt,
  r as Et,
  t as Dt,
} from "./OptionSelector-BKtUQswr.js";
import { a as Ot, i as kt, t as At } from "./pagination-1XEOw5j4.js";
import { t as jt } from "./navigation-D07nVawM.js";
import { n as Mt, t as Nt } from "./ColorSelector-IUmcWWMc.js";
import { t as Pt } from "./Button-C8XvwiMm.js";
import { t as Ft } from "./CarouselButton-B4PYUwjG.js";
import { t as It } from "./Toggle-B0x1nkPj.js";
var W = v();
function Rt({
  data: e,
  as: t,
  withoutCurrency: n,
  withoutTrailingZeros: r,
  measurement: i,
  measurementSeparator: a = `/`,
  ...o
}) {
  if (!zt(e))
    throw Error(
      `<Money/> needs a valid 'data' prop that has 'amount' and 'currencyCode'`,
    );
  let s = ee(e),
    c = t ?? `div`,
    l = s.localizedString;
  return (
    (n || r) &&
      (l =
        n && !r
          ? s.amount
          : !n && r
            ? s.withoutTrailingZeros
            : s.withoutTrailingZerosAndCurrency),
    (0, W.jsxs)(c, {
      ...o,
      children: [
        l,
        i &&
          i.referenceUnit &&
          (0, W.jsxs)(W.Fragment, { children: [a, i.referenceUnit] }),
      ],
    })
  );
}
function zt(e) {
  return (
    typeof e.amount == `string` &&
    !!e.amount &&
    typeof e.currencyCode == `string` &&
    !!e.currencyCode
  );
}
var G = e(n(), 1),
  Bt = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/swiper-BA4vQqbK.css`,
  Vt = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/app-euU8TNsx.css`,
  Ht = (0, G.createContext)(null);
function Ut({ children: e }) {
  let [t, n] = (0, G.useState)(!1),
    r = (0, G.useCallback)(() => {
      n(!0);
    }, [n]),
    i = (0, G.useCallback)(() => {
      n(!1);
    }, [n]),
    a = (0, G.useMemo)(
      () => ({ isCartOpen: t, openCart: r, closeCart: i }),
      [t, r, i],
    );
  return (0, W.jsx)(Ht, { value: a, children: e });
}
function Wt() {
  let e = (0, G.useContext)(Ht);
  if (e === null)
    throw Error(`useCartContext must be used within a CartProvider`);
  return e;
}
var Gt = [
  { text: ` C4C 2026 COMING SOON `, separator: `✦` },
];
function Kt(e) {
  let { text: t, links: n = [], separator: r, suffix: i, hideSeparator: a } = e,
    o = t.split(/(\[[^\]]+\])/g),
    s = 0;
  return (0, W.jsxs)(`div`, {
    "aria-hidden": i === !0 ? `false` : `true`,
    className: `inline-block ${r ? `` : `pl-1 pr-1`} text-white text-xs text-center text-nowrap whitespace-nowrap`,
    children: [
      r &&
        !a &&
        (0, W.jsx)(`p`, { className: `ml-2 mr-2 inline-block`, children: r }),
      o.map((e, t) => {
        let r = e.match(/^\[(.+)\]$/);
        if (r) {
          let e = r[1],
            i = n[s++];
          if (!i?.url) return (0, W.jsx)(`span`, { children: e }, t);
          let { url: a, external: o, arrow: l } = i;
          return (0, W.jsxs)(
            o ? N : c,
            {
              to: a,
              className: o ? `text-aloe` : ``,
              children: [
                (0, W.jsx)(`span`, { className: `underline`, children: e }),
                l &&
                  (0, W.jsx)(b, {
                    name: `banner-arrow`,
                    className: `inline-block ml-[2px] mr-[2px] -translate-y-[2px]`,
                  }),
              ],
            },
            t,
          );
        }
        return (0, W.jsx)(`span`, { children: e }, t);
      }),
      r &&
        i &&
        !a &&
        (0, W.jsx)(`p`, { className: `ml-2 mr-2 inline-block`, children: r }),
    ],
  });
}
function qt(e) {
  let { inputs: t } = e,
    { width: n } = M(),
    r = (0, G.useRef)(null),
    [i, a] = (0, G.useState)(1),
    { device: o } = g(`root`) ?? {},
    s = oe(o),
    c = t.reduce((e, t) => e + t.text.length, 0),
    l = s && c > 60;
  (0, G.useEffect)(() => {
    if (r.current && n) {
      let e = r.current.offsetWidth,
        t = n < e * 1.6 ? 1 : Math.floor(n / e) + 1;
      a(Math.max(1, t));
    }
  }, [n, t]);
  let u = [];
  if (i === 1) u.push(t[0]);
  else
    for (let e = 0; e < i; e++) for (let e = 0; e < t.length; e++) u.push(t[e]);
  return (0, W.jsx)(W.Fragment, {
    children: (0, W.jsxs)(`div`, {
      className: `c4c-marquee-viewport flex flex-nowrap`,
      children: [
        (0, W.jsx)(`div`, {
          ref: r,
          className: `absolute invisible`,
          children: t.map((e, t) =>
            (0, W.jsx)(
              Kt,
              {
                text: e.text,
                links: e.links,
                separator: e.separator ?? ``,
                hideSeparator: l,
              },
              `measure-${t}`,
            ),
          ),
        }),
        (0, W.jsx)(`div`, {
          className: `c4c-marquee-track`,
          children: [
            ...u.map((e, t) =>
              (0, W.jsx)(Kt, {
                text: e.text,
                links: e.links,
                suffix: t === u.length - 1,
                separator: e.separator ?? ``,
                hideSeparator: l,
              }, `primary-${t}`),
            ),
            ...u.map((e, t) =>
              (0, W.jsx)(Kt, {
                text: e.text,
                links: e.links,
                suffix: !1,
                separator: e.separator ?? ``,
                hideSeparator: l,
              }, `duplicate-${t}`),
            ),
          ],
        }),
      ],
    }),
  });
}
function Jt() {
  return (0, W.jsx)(`div`, {
    className: `sticky flex justify-center overflow-hidden py-1 wrapper__wide z-60 bg-black c4c-announcement`,
    children: (0, W.jsx)(qt, { inputs: Gt }),
  });
}
function Yt() {
  let e = g(`root`)?.cart;
  return (0, W.jsx)(G.Suspense, {
    fallback: (0, W.jsx)(Xt, {}),
    children: (0, W.jsx)(m, {
      resolve: e,
      children: (e) =>
        (0, W.jsxs)(`div`, {
          className: `relative md:flex md:items-center`,
          "aria-label": `ตะกร้าสินค้า`,
          children: [
            (0, W.jsx)(b, { name: `cart`, className: `lg:hidden` }),
            (0, W.jsx)(`span`, {
              className: `hidden lg:block text-h6`,
              children: `ตะกร้าสินค้า`,
            }),
            (0, W.jsx)(`div`, {
              className: `bg-aloe rounded-full text-[11px] font-bold text-black leading-[1.3] flex items-center justify-center max-md:absolute max-md:top-0 max-md:right-0 max-md:translate-x-[50%] max-md:translate-y-[-35%] md:ml-1 transition-all ${e?.totalQuantity > 0 ? `h-5 w-5` : `h-0 w-0 overflow-hidden`}`,
              children: e?.totalQuantity > 0 ? e?.totalQuantity : 0,
            }),
          ],
        }),
    }),
  });
}
function Xt() {
  return (0, W.jsxs)(`div`, {
    className: `relative md:flex md:items-center`,
    children: [
      (0, W.jsx)(b, { name: `cart`, className: `lg:hidden` }),
      (0, W.jsx)(`span`, {
        className: `hidden lg:block text-h6`,
        children: `ตะกร้าสินค้า`,
      }),
      (0, W.jsx)(`div`, {
        className: `bg-aloe rounded-full tag text-black leading-none flex items-center justify-center max-md:absolute max-md:top-0 max-md:right-0 max-md:translate-x-[50%] max-md:translate-y-[-35%] md:ml-1 transition-all h-0 w-0 overflow-hidden`,
        children: `0`,
      }),
    ],
  });
}
var Zt = `(hover: hover) and (pointer: fine)`;
function Qt() {
  let [e, t] = (0, G.useState)(!1);
  return (
    (0, G.useEffect)(() => {
      let e = window.matchMedia(Zt);
      t(e.matches);
      let n = (e) => t(e.matches);
      return (
        e.addEventListener(`change`, n),
        () => e.removeEventListener(`change`, n)
      );
    }, []),
    e
  );
}
function $t(e, t) {
  let n = (0, G.useRef)([]),
    r = z(e);
  (0, G.useEffect)(() => {
    let e = [...n.current];
    for (let [i, a] of t.entries())
      if (n.current[i] !== a) {
        let i = r(t, e);
        return ((n.current = t), i);
      }
  }, [r, ...t]);
}
function en(e) {
  function t() {
    document.readyState !== `loading` &&
      (e(), document.removeEventListener(`DOMContentLoaded`, t));
  }
  typeof window < `u` &&
    typeof document < `u` &&
    (document.addEventListener(`DOMContentLoaded`, t), t());
}
var tn = [];
en(() => {
  function e(e) {
    if (!ke(e.target) || e.target === document.body || tn[0] === e.target)
      return;
    let t = e.target;
    ((t = t.closest(rt)),
      tn.unshift(t ?? e.target),
      (tn = tn.filter((e) => e != null && e.isConnected)),
      tn.splice(10));
  }
  (window.addEventListener(`click`, e, { capture: !0 }),
    window.addEventListener(`mousedown`, e, { capture: !0 }),
    window.addEventListener(`focus`, e, { capture: !0 }),
    document.body.addEventListener(`click`, e, { capture: !0 }),
    document.body.addEventListener(`mousedown`, e, { capture: !0 }),
    document.body.addEventListener(`focus`, e, { capture: !0 }));
});
function nn(e, t = typeof document < `u` ? document.defaultView : null, n) {
  let r = st(e, `escape`);
  qe(t, `keydown`, (e) => {
    r && (e.defaultPrevented || (e.key === Oe.Escape && n(e)));
  });
}
function rn() {
  let [e] = (0, G.useState)(() =>
      typeof window < `u` && typeof window.matchMedia == `function`
        ? window.matchMedia(`(pointer: coarse)`)
        : null,
    ),
    [t, n] = (0, G.useState)(e?.matches ?? !1);
  return (
    R(() => {
      if (!e) return;
      function t(e) {
        n(e.matches);
      }
      return (
        e.addEventListener(`change`, t),
        () => e.removeEventListener(`change`, t)
      );
    }, [e]),
    t
  );
}
function an() {
  let e = (0, G.useRef)(!1);
  return (
    R(
      () => (
        (e.current = !0),
        () => {
          e.current = !1;
        }
      ),
      [],
    ),
    e
  );
}
function on(e) {
  if (!e) return new Set();
  if (typeof e == `function`) return new Set(e());
  let t = new Set();
  for (let n of e.current) Ce(n.current) && t.add(n.current);
  return t;
}
var sn = `div`,
  cn = ((e) => (
    (e[(e.None = 0)] = `None`),
    (e[(e.InitialFocus = 1)] = `InitialFocus`),
    (e[(e.TabLock = 2)] = `TabLock`),
    (e[(e.FocusLock = 4)] = `FocusLock`),
    (e[(e.RestoreFocus = 8)] = `RestoreFocus`),
    (e[(e.AutoFocus = 16)] = `AutoFocus`),
    e
  ))(cn || {});
function ln(e, t) {
  let n = (0, G.useRef)(null),
    r = V(n, t),
    {
      initialFocus: i,
      initialFocusFallback: a,
      containers: o,
      features: s = 15,
      ...c
    } = e;
  nt() || (s = 0);
  let l = at(n.current);
  pn(s, { ownerDocument: l });
  let u = mn(s, {
    ownerDocument: l,
    container: n,
    initialFocus: i,
    initialFocusFallback: a,
  });
  hn(s, {
    ownerDocument: l,
    container: n,
    containers: o,
    previousActiveElement: u,
  });
  let d = Ke(),
    f = z((e) => {
      if (!xe(n.current)) return;
      let t = n.current;
      ((e) => e())(() => {
        pe(d.current, {
          [Xe.Forwards]: () => {
            Qe(t, $e.First, { skipElements: [e.relatedTarget, a] });
          },
          [Xe.Backwards]: () => {
            Qe(t, $e.Last, { skipElements: [e.relatedTarget, a] });
          },
        });
      });
    }),
    p = st(!!(s & 2), `focus-trap#tab-lock`),
    m = _e(),
    h = (0, G.useRef)(!1),
    g = {
      ref: r,
      onKeyDown(e) {
        e.key == `Tab` &&
          ((h.current = !0),
          m.requestAnimationFrame(() => {
            h.current = !1;
          }));
      },
      onBlur(e) {
        if (!(s & 4)) return;
        let t = on(o);
        xe(n.current) && t.add(n.current);
        let r = e.relatedTarget;
        ke(r) &&
          r.dataset.headlessuiFocusGuard !== `true` &&
          (gn(t, r) ||
            (h.current
              ? Qe(
                  n.current,
                  pe(d.current, {
                    [Xe.Forwards]: () => $e.Next,
                    [Xe.Backwards]: () => $e.Previous,
                  }) | $e.WrapAround,
                  { relativeTo: e.target },
                )
              : ke(e.target) && U(e.target)));
      },
    },
    _ = B();
  return G.createElement(
    G.Fragment,
    null,
    p &&
      G.createElement(Ye, {
        as: `button`,
        type: `button`,
        "data-headlessui-focus-guard": !0,
        onFocus: f,
        features: We.Focusable,
      }),
    _({ ourProps: g, theirProps: c, defaultTag: sn, name: `FocusTrap` }),
    p &&
      G.createElement(Ye, {
        as: `button`,
        type: `button`,
        "data-headlessui-focus-guard": !0,
        onFocus: f,
        features: We.Focusable,
      }),
  );
}
var un = L(ln),
  dn = Object.assign(un, { features: cn });
function fn(e = !0) {
  let t = (0, G.useRef)(tn.slice());
  return (
    $t(
      ([e], [n]) => {
        (n === !0 &&
          e === !1 &&
          Pe(() => {
            t.current.splice(0);
          }),
          n === !1 && e === !0 && (t.current = tn.slice()));
      },
      [e, tn, t],
    ),
    z(() => t.current.find((e) => e != null && e.isConnected) ?? null)
  );
}
function pn(e, { ownerDocument: t }) {
  let n = !!(e & 8),
    r = fn(n);
  ($t(() => {
    n || (me(t?.body) && U(r()));
  }, [n]),
    lt(() => {
      n && U(r());
    }));
}
function mn(
  e,
  { ownerDocument: t, container: n, initialFocus: r, initialFocusFallback: i },
) {
  let a = (0, G.useRef)(null),
    o = st(!!(e & 1), `focus-trap#initial-focus`),
    s = an();
  return (
    $t(() => {
      if (e === 0) return;
      if (!o) {
        i != null && i.current && U(i.current);
        return;
      }
      let c = n.current;
      c &&
        Pe(() => {
          if (!s.current) return;
          let n = t?.activeElement;
          if (r != null && r.current) {
            if (r?.current === n) {
              a.current = n;
              return;
            }
          } else if (c.contains(n)) {
            a.current = n;
            return;
          }
          if (r != null && r.current) U(r.current);
          else {
            if (e & 16) {
              if (Qe(c, $e.First | $e.AutoFocus) !== pt.Error) return;
            } else if (Qe(c, $e.First) !== pt.Error) return;
            if (
              i != null &&
              i.current &&
              (U(i.current), t?.activeElement === i.current)
            )
              return;
            console.warn(
              `There are no focusable elements inside the <FocusTrap />`,
            );
          }
          a.current = t?.activeElement;
        });
    }, [i, o, e]),
    a
  );
}
function hn(
  e,
  { ownerDocument: t, container: n, containers: r, previousActiveElement: i },
) {
  let a = an(),
    o = !!(e & 4);
  qe(
    t?.defaultView,
    `focus`,
    (e) => {
      if (!o || !a.current) return;
      let t = on(r);
      xe(n.current) && t.add(n.current);
      let s = i.current;
      if (!s) return;
      let c = e.target;
      xe(c)
        ? gn(t, c)
          ? ((i.current = c), U(c))
          : (e.preventDefault(), e.stopPropagation(), U(s))
        : U(i.current);
    },
    !0,
  );
}
function gn(e, t) {
  for (let n of e) if (n.contains(t)) return !0;
  return !1;
}
function _n(e) {
  return (
    !!(
      e.enter ||
      e.enterFrom ||
      e.enterTo ||
      e.leave ||
      e.leaveFrom ||
      e.leaveTo
    ) ||
    !ye(e.as ?? Tn) ||
    G.Children.count(e.children) === 1
  );
}
var vn = (0, G.createContext)(null);
vn.displayName = `TransitionContext`;
var yn = ((e) => ((e.Visible = `visible`), (e.Hidden = `hidden`), e))(yn || {});
function bn() {
  let e = (0, G.useContext)(vn);
  if (e === null)
    throw Error(
      `A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.`,
    );
  return e;
}
function xn() {
  let e = (0, G.useContext)(Sn);
  if (e === null)
    throw Error(
      `A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.`,
    );
  return e;
}
var Sn = (0, G.createContext)(null);
Sn.displayName = `NestingContext`;
function Cn(e) {
  return `children` in e
    ? Cn(e.children)
    : e.current
        .filter(({ el: e }) => e.current !== null)
        .filter(({ state: e }) => e === `visible`).length > 0;
}
function wn(e, t) {
  let n = ge(e),
    r = (0, G.useRef)([]),
    i = an(),
    a = _e(),
    o = z((e, t = Ne.Hidden) => {
      let o = r.current.findIndex(({ el: t }) => t === e);
      o !== -1 &&
        (pe(t, {
          [Ne.Unmount]() {
            r.current.splice(o, 1);
          },
          [Ne.Hidden]() {
            r.current[o].state = `hidden`;
          },
        }),
        a.microTask(() => {
          var e;
          !Cn(r) && i.current && ((e = n.current) == null || e.call(n));
        }));
    }),
    s = z((e) => {
      let t = r.current.find(({ el: t }) => t === e);
      return (
        t
          ? t.state !== `visible` && (t.state = `visible`)
          : r.current.push({ el: e, state: `visible` }),
        () => o(e, Ne.Unmount)
      );
    }),
    c = (0, G.useRef)([]),
    l = (0, G.useRef)(Promise.resolve()),
    u = (0, G.useRef)({ enter: [], leave: [] }),
    d = z((e, n, r) => {
      (c.current.splice(0),
        t &&
          (t.chains.current[n] = t.chains.current[n].filter(([t]) => t !== e)),
        t?.chains.current[n].push([
          e,
          new Promise((e) => {
            c.current.push(e);
          }),
        ]),
        t?.chains.current[n].push([
          e,
          new Promise((e) => {
            Promise.all(u.current[n].map(([e, t]) => t)).then(() => e());
          }),
        ]),
        n === `enter`
          ? (l.current = l.current.then(() => t?.wait.current).then(() => r(n)))
          : r(n));
    }),
    f = z((e, t, n) => {
      Promise.all(u.current[t].splice(0).map(([e, t]) => t))
        .then(() => {
          var e;
          (e = c.current.shift()) == null || e();
        })
        .then(() => n(t));
    });
  return (0, G.useMemo)(
    () => ({
      children: r,
      register: s,
      unregister: o,
      onStart: d,
      onStop: f,
      wait: l,
      chains: u,
    }),
    [s, o, r, d, f, u, l],
  );
}
var Tn = G.Fragment,
  En = he.RenderStrategy;
function Dn(e, t) {
  var n;
  let {
      transition: r = !0,
      beforeEnter: i,
      afterEnter: a,
      beforeLeave: o,
      afterLeave: s,
      enter: c,
      enterFrom: l,
      enterTo: u,
      entered: d,
      leave: f,
      leaveFrom: p,
      leaveTo: m,
      ...h
    } = e,
    [g, _] = (0, G.useState)(null),
    v = (0, G.useRef)(null),
    y = _n(e),
    b = V(...(y ? [v, t, _] : t === null ? [] : [t])),
    x = (n = h.unmount) == null || n ? Ne.Unmount : Ne.Hidden,
    { show: S, appear: C, initial: w } = bn(),
    [T, E] = (0, G.useState)(S ? `visible` : `hidden`),
    D = xn(),
    { register: O, unregister: k } = D;
  (R(() => O(v), [O, v]),
    R(() => {
      if (x === Ne.Hidden && v.current) {
        if (S && T !== `visible`) {
          E(`visible`);
          return;
        }
        return pe(T, { hidden: () => k(v), visible: () => O(v) });
      }
    }, [T, v, O, k, S, x]));
  let A = nt();
  R(() => {
    if (y && A && T === `visible` && v.current === null)
      throw Error(
        "Did you forget to passthrough the `ref` to the actual DOM node?",
      );
  }, [v, T, A, y]);
  let ee = w && !C,
    te = C && S && w,
    j = (0, G.useRef)(!1),
    M = wn(() => {
      j.current || (E(`hidden`), k(v));
    }, D),
    N = z((e) => {
      j.current = !0;
      let t = e ? `enter` : `leave`;
      M.onStart(v, t, (e) => {
        e === `enter` ? i?.() : e === `leave` && o?.();
      });
    }),
    ne = z((e) => {
      let t = e ? `enter` : `leave`;
      ((j.current = !1),
        M.onStop(v, t, (e) => {
          e === `enter` ? a?.() : e === `leave` && s?.();
        }),
        t === `leave` && !Cn(M) && (E(`hidden`), k(v)));
    });
  (0, G.useEffect)(() => {
    (y && r) || (N(S), ne(S));
  }, [S, y, r]);
  let [, P] = Se(!(!r || !y || !A || ee), g, S, { start: N, end: ne }),
    re = De({
      ref: b,
      className:
        Ee(
          h.className,
          te && c,
          te && l,
          P.enter && c,
          P.enter && P.closed && l,
          P.enter && !P.closed && u,
          P.leave && f,
          P.leave && !P.closed && p,
          P.leave && P.closed && m,
          !P.transition && S && d,
        )?.trim() || void 0,
      ...Ae(P),
    }),
    F = 0;
  (T === `visible` && (F |= H.Open),
    T === `hidden` && (F |= H.Closed),
    S && T === `hidden` && (F |= H.Opening),
    !S && T === `visible` && (F |= H.Closing));
  let ie = B();
  return G.createElement(
    Sn.Provider,
    { value: M },
    G.createElement(
      Me,
      { value: F },
      ie({
        ourProps: re,
        theirProps: h,
        defaultTag: Tn,
        features: En,
        visible: T === `visible`,
        name: `Transition.Child`,
      }),
    ),
  );
}
function On(e, t) {
  let { show: n, appear: r = !1, unmount: i = !0, ...a } = e,
    o = (0, G.useRef)(null),
    s = V(...(_n(e) ? [o, t] : t === null ? [] : [t]));
  nt();
  let c = Te();
  if (
    (n === void 0 && c !== null && (n = (c & H.Open) === H.Open), n === void 0)
  )
    throw Error(
      "A <Transition /> is used but it is missing a `show={true | false}` prop.",
    );
  let [l, u] = (0, G.useState)(n ? `visible` : `hidden`),
    d = wn(() => {
      n || u(`hidden`);
    }),
    [f, p] = (0, G.useState)(!0),
    m = (0, G.useRef)([n]);
  R(() => {
    f !== !1 &&
      m.current[m.current.length - 1] !== n &&
      (m.current.push(n), p(!1));
  }, [m, n]);
  let h = (0, G.useMemo)(() => ({ show: n, appear: r, initial: f }), [n, r, f]);
  R(() => {
    n ? u(`visible`) : !Cn(d) && o.current !== null && u(`hidden`);
  }, [n, d]);
  let g = { unmount: i },
    _ = z(() => {
      var t;
      (f && p(!1), (t = e.beforeEnter) == null || t.call(e));
    }),
    v = z(() => {
      var t;
      (f && p(!1), (t = e.beforeLeave) == null || t.call(e));
    }),
    y = B();
  return G.createElement(
    Sn.Provider,
    { value: d },
    G.createElement(
      vn.Provider,
      { value: h },
      y({
        ourProps: {
          ...g,
          as: G.Fragment,
          children: G.createElement(jn, {
            ref: s,
            ...g,
            ...a,
            beforeEnter: _,
            beforeLeave: v,
          }),
        },
        theirProps: {},
        defaultTag: G.Fragment,
        features: En,
        visible: l === `visible`,
        name: `Transition`,
      }),
    ),
  );
}
function kn(e, t) {
  let n = (0, G.useContext)(vn) !== null,
    r = Te() !== null;
  return G.createElement(
    G.Fragment,
    null,
    !n && r
      ? G.createElement(An, { ref: t, ...e })
      : G.createElement(jn, { ref: t, ...e }),
  );
}
var An = L(On),
  jn = L(Dn),
  K = L(kn),
  Mn = Object.assign(An, { Child: K, Root: An }),
  Nn = ((e) => ((e[(e.Open = 0)] = `Open`), (e[(e.Closed = 1)] = `Closed`), e))(
    Nn || {},
  ),
  Pn = ((e) => ((e[(e.SetTitleId = 0)] = `SetTitleId`), e))(Pn || {}),
  Fn = {
    0(e, t) {
      return e.titleId === t.id ? e : { ...e, titleId: t.id };
    },
  },
  In = (0, G.createContext)(null);
In.displayName = `DialogContext`;
function Ln(e) {
  let t = (0, G.useContext)(In);
  if (t === null) {
    let t = Error(`<${e} /> is missing a parent <Dialog /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(t, Ln), t);
  }
  return t;
}
function Rn(e, t) {
  return pe(t.type, Fn, e, t);
}
var zn = L(function (e, t) {
    let n = (0, be.useId)(),
      {
        id: r = `headlessui-dialog-${n}`,
        open: i,
        onClose: a,
        initialFocus: o,
        role: s = `dialog`,
        autoFocus: c = !0,
        __demoMode: l = !1,
        unmount: u = !1,
        ...d
      } = e,
      f = (0, G.useRef)(!1);
    s = (function () {
      return s === `dialog` || s === `alertdialog`
        ? s
        : (f.current ||
            ((f.current = !0),
            console.warn(
              `Invalid role [${s}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`,
            )),
          `dialog`);
    })();
    let p = Te();
    i === void 0 && p !== null && (i = (p & H.Open) === H.Open);
    let m = (0, G.useRef)(null),
      h = V(m, t),
      g = at(m.current),
      _ = +!i,
      [v, y] = (0, G.useReducer)(Rn, {
        titleId: null,
        descriptionId: null,
        panelRef: (0, G.createRef)(),
      }),
      b = z(() => a(!1)),
      x = z((e) => y({ type: 0, id: e })),
      S = nt() ? _ === 0 : !1,
      [C, w] = dt(),
      T = {
        get current() {
          return v.panelRef.current ?? m.current;
        },
      },
      E = Ue(),
      { resolveContainers: D } = Je({
        mainTreeNode: E,
        portals: C,
        defaultContainers: [T],
      }),
      O = p !== null && (p & H.Closing) === H.Closing;
    ze(l || O ? !1 : S, {
      allowed: z(() => [
        m.current?.closest(`[data-headlessui-portal]`) ?? null,
      ]),
      disallowed: z(() => [
        E?.closest(`body > *:not(#headlessui-portal-root)`) ?? null,
      ]),
    });
    let k = tt.get(null);
    R(() => {
      if (S) return (k.actions.push(r), () => k.actions.pop(r));
    }, [k, r, S]);
    let A = et(
      k,
      (0, G.useCallback)((e) => k.selectors.isTop(e, r), [k, r]),
    );
    (it(A, D, (e) => {
      (e.preventDefault(), b());
    }),
      nn(A, g?.defaultView, (e) => {
        (e.preventDefault(),
          e.stopPropagation(),
          document.activeElement &&
            `blur` in document.activeElement &&
            typeof document.activeElement.blur == `function` &&
            document.activeElement.blur(),
          b());
      }),
      ut(l || O ? !1 : S, g, D),
      Ze(S, m, b));
    let [ee, te] = Ve(),
      j = (0, G.useMemo)(
        () => [{ dialogState: _, close: b, setTitleId: x, unmount: u }, v],
        [_, b, x, u, v],
      ),
      M = ve({ open: _ === 0 }),
      N = {
        ref: h,
        id: r,
        role: s,
        tabIndex: -1,
        "aria-modal": l ? void 0 : _ === 0 || void 0,
        "aria-labelledby": v.titleId,
        "aria-describedby": ee,
        unmount: u,
      },
      ne = !rn(),
      P = cn.None;
    S &&
      !l &&
      ((P |= cn.RestoreFocus),
      (P |= cn.TabLock),
      c && (P |= cn.AutoFocus),
      ne && (P |= cn.InitialFocus));
    let re = B();
    return G.createElement(
      je,
      null,
      G.createElement(
        ot,
        { force: !0 },
        G.createElement(
          ct,
          null,
          G.createElement(
            In.Provider,
            { value: j },
            G.createElement(
              ft,
              { target: m },
              G.createElement(
                ot,
                { force: !1 },
                G.createElement(
                  te,
                  { slot: M },
                  G.createElement(
                    w,
                    null,
                    G.createElement(
                      dn,
                      {
                        initialFocus: o,
                        initialFocusFallback: m,
                        containers: D,
                        features: P,
                      },
                      G.createElement(
                        we,
                        { value: b },
                        re({
                          ourProps: N,
                          theirProps: d,
                          slot: M,
                          defaultTag: Bn,
                          features: Vn,
                          visible: _ === 0,
                          name: `Dialog`,
                        }),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }),
  Bn = `div`,
  Vn = he.RenderStrategy | he.Static;
function Hn(e, t) {
  let { transition: n = !1, open: r, ...i } = e,
    a = Te(),
    o = e.hasOwnProperty(`open`) || a !== null,
    s = e.hasOwnProperty(`onClose`);
  if (!o && !s)
    throw Error(
      "You have to provide an `open` and an `onClose` prop to the `Dialog` component.",
    );
  if (!o)
    throw Error(
      "You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.",
    );
  if (!s)
    throw Error(
      "You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.",
    );
  if (!a && typeof e.open != `boolean`)
    throw Error(
      `You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${e.open}`,
    );
  if (typeof e.onClose != `function`)
    throw Error(
      `You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${e.onClose}`,
    );
  return (r !== void 0 || n) && !i.static
    ? G.createElement(
        Ge,
        null,
        G.createElement(
          Mn,
          { show: r, transition: n, unmount: i.unmount },
          G.createElement(zn, { ref: t, ...i }),
        ),
      )
    : G.createElement(Ge, null, G.createElement(zn, { ref: t, open: r, ...i }));
}
var Un = `div`;
function Wn(e, t) {
  let n = (0, be.useId)(),
    { id: r = `headlessui-dialog-panel-${n}`, transition: i = !1, ...a } = e,
    [{ dialogState: o, unmount: s }, c] = Ln(`Dialog.Panel`),
    l = V(t, c.panelRef),
    u = ve({ open: o === 0 }),
    d = {
      ref: l,
      id: r,
      onClick: z((e) => {
        e.stopPropagation();
      }),
    },
    f = i ? K : G.Fragment,
    p = i ? { unmount: s } : {},
    m = B();
  return G.createElement(
    f,
    { ...p },
    m({
      ourProps: d,
      theirProps: a,
      slot: u,
      defaultTag: Un,
      name: `Dialog.Panel`,
    }),
  );
}
var Gn = `div`;
function Kn(e, t) {
  let { transition: n = !1, ...r } = e,
    [{ dialogState: i, unmount: a }] = Ln(`Dialog.Backdrop`),
    o = ve({ open: i === 0 }),
    s = { ref: t, "aria-hidden": !0 },
    c = n ? K : G.Fragment,
    l = n ? { unmount: a } : {},
    u = B();
  return G.createElement(
    c,
    { ...l },
    u({
      ourProps: s,
      theirProps: r,
      slot: o,
      defaultTag: Gn,
      name: `Dialog.Backdrop`,
    }),
  );
}
var qn = `h2`;
function Jn(e, t) {
  let n = (0, be.useId)(),
    { id: r = `headlessui-dialog-title-${n}`, ...i } = e,
    [{ dialogState: a, setTitleId: o }] = Ln(`Dialog.Title`),
    s = V(t);
  (0, G.useEffect)(() => (o(r), () => o(null)), [r, o]);
  let c = ve({ open: a === 0 }),
    l = { ref: s, id: r };
  return B()({
    ourProps: l,
    theirProps: i,
    slot: c,
    defaultTag: qn,
    name: `Dialog.Title`,
  });
}
var Yn = L(Hn),
  Xn = L(Wn),
  Zn = L(Kn),
  Qn = L(Jn),
  $n = Object.assign(Yn, { Panel: Xn, Title: Qn, Description: Ie }),
  er = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-default-left-Ck2ZUo7m.webp`,
  tr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-default-right-B-OFJ5Tv.webp`,
  nr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-tech-01-D6tv7vUZ.webp`,
  rr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-tech-02-DeHOAhNO.webp`,
  ir = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-apparel-01-CYdKXCwo.webp`,
  ar = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-apparel-02-DTbR6XYB.webp`,
  or = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-supply-essentials-01-D3hLwPKl.webp`,
  sr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-supply-essentials-02-ZHkVgqPJ.webp`,
  cr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-else-01-D7Q-1cXq.webp`,
  lr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-else-02-C24pm0r8.webp`,
  ur = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-best-sellers-01-BUSIhAEG.webp`,
  dr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-best-sellers-02-Tnqom-r8.webp`,
  fr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-entrepreneur-edit-01-oqRxPJX_.webp`,
  pr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-entrepreneur-edit-02-DzlRwhf9.webp`,
  mr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-dev-mode-01-BbRWqKC4.webp`,
  hr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-dev-mode-02-DXArpotR.webp`,
  gr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-shopify-exclusives-01-DsEjqwS1.webp`,
  _r = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-shopify-exclusives-02-DJZSfQyP.webp`,
  vr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-performance-pack-01-DFYSwzHt.webp`,
  yr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-performance-pack-02-RDyM57i-.webp`,
  br = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-warehouse-sale-01-BEk1Owxi.webp`,
  xr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/menu-warehouse-sale-02-PBnymrN8.webp`,
  Sr = Be,
  Cr = {
    devmode: [
      { href: `/products/logiks-cube`, ariaLabel: `Get the Logiks Cube` },
      { href: `/products/iterate-hoodie`, ariaLabel: `Get the Iterate Hoodie` },
    ],
    shopifyexclusives: [
      {
        href: `/products/shopify-nik-bentel-studio-bag-charm`,
        ariaLabel: `Get the Shopify × Nik Bentel Studio Charm`,
      },
      {
        href: `/products/dad-gang-hat`,
        ariaLabel: `Get the Shopify × Dad Gang | Build It All Hat`,
      },
    ],
    apparel: [
      null,
      {
        href: `/products/spring-editions-hat`,
        ariaLabel: `Get the Shopify Everywhere Cap`,
      },
    ],
    supplyessentials: [
      {
        href: `/products/deploying-lightbox`,
        ariaLabel: `Get the Deploying Lightbox`,
      },
      {
        href: `/products/liquid-stack-mug-set`,
        ariaLabel: `Get the Liquid Stack Mug Set`,
      },
    ],
    entrepreneur: [
      {
        href: `/products/ceo-tee`,
        ariaLabel: `Shop the Entrepreneur Collection`,
      },
      {
        href: `/products/builder-hat`,
        ariaLabel: `Shop the Entrepreneur Collection`,
      },
    ],
  },
  wr = {
    tech: [
      { type: `image`, src: nr },
      { type: `image`, src: rr },
    ],
    apparel: [
      { type: `image`, src: ir },
      { type: `image`, src: ar },
    ],
    everythingelse: [
      { type: `image`, src: cr },
      { type: `image`, src: lr },
    ],
    bestsellers: [
      { type: `image`, src: ur },
      { type: `image`, src: dr },
    ],
    performancepack: [
      { type: `image`, src: vr },
      { type: `image`, src: yr },
    ],
    shopifyexclusives: [
      { type: `image`, src: gr },
      { type: `image`, src: _r },
    ],
    entrepreneur: [
      {
        type: `image`,
        src: fr,
        tag: { label: `ใหม่`, className: `mega-menu__product-tag-new` },
      },
      {
        type: `image`,
        src: pr,
        tag: { label: `ใหม่`, className: `mega-menu__product-tag-new` },
      },
    ],
    devmode: [
      {
        type: `image`,
        src: mr,
        tag: { label: `ใหม่`, className: `mega-menu__product-tag-new` },
      },
      {
        type: `image`,
        src: hr,
        tag: { label: `ใหม่`, className: `mega-menu__product-tag-new` },
      },
    ],
    warehousesale: [
      { type: `image`, src: br },
      { type: `image`, src: xr },
    ],
    supplyessentials: [
      {
        type: `image`,
        src: or,
        tag: { label: `ใหม่`, className: `mega-menu__product-tag-new` },
      },
      { type: `image`, src: sr },
    ],
  };
function Tr({ darkMode: e }) {
  I.registerPlugin(fe);
  let t = g(`root`)?.menu,
    n = (0, G.useRef)(null),
    r = (0, G.useRef)([]),
    [i, a] = (0, G.useState)([]),
    [o, s] = (0, G.useState)([]),
    [l, u] = (0, G.useState)(!1);
  (0, G.useEffect)(() => {
    if (t) {
      let e = t.items.find((e) => e.title === `คอลเลกชัน`);
      if (e) {
        let t = e.items.filter((e) => e.title !== `Shop all` && e.url);
        a(t);
      }
      let n = t.items.find((e) => e.title === `เลือกซื้อ`);
      if (n) {
        let e = n.items.filter((e) => e.title !== `Shop all` && e.url);
        s(e);
      }
    }
  }, [t]);
  let { contextSafe: d } = fe({ scope: n }),
    f = d((e) => {
      let t = e.toLowerCase().replaceAll(` `, ``);
      r.current.forEach((e, n) => {
        if (!e) return;
        let r = Cr[t]?.[n] ?? null,
          i = document.createElement(r ? `a` : `div`);
        (i.classList.add(`mega-menu__media-wrapper`),
          r &&
            (i.setAttribute(`href`, r.href),
            i.setAttribute(`aria-label`, r.ariaLabel)));
        let a = wr[t]?.[n];
        if (!a) return;
        let o;
        if (
          (a.type === `video`
            ? ((o = document.createElement(`video`)),
              o.classList.add(`mega-menu__media`),
              (o.src = a.src),
              (o.autoplay = !1),
              (o.muted = !0),
              (o.loop = !0),
              (o.playsInline = !0),
              a.delay
                ? setTimeout(() => {
                    o.play();
                  }, a.delay)
                : o.play())
            : ((o = document.createElement(`img`)),
              o.classList.add(`mega-menu__media`),
              (o.src = a.src)),
          i.appendChild(o),
          a.tag)
        ) {
          let e = document.createElement(`span`);
          (e.classList.add(a.tag.className),
            (e.textContent = a.tag.label),
            i.appendChild(e));
        }
        (e.appendChild(i),
          I.to([i, o], { x: 0, duration: 0.6, ease: `expo.inOut` }),
          e.children.length &&
            e.children.length > 10 &&
            e.children[0].remove());
      });
    });
  return (0, W.jsx)(Le, {
    as: `div`,
    ref: n,
    className: `hidden md:inline-block`,
    children: ({ open: t }) => (
      (0, G.useEffect)(
        () => (
          t ? le() : de(),
          () => {
            de();
          }
        ),
        [t],
      ),
      (0, W.jsxs)(W.Fragment, {
        children: [
          (0, W.jsxs)(Re, {
            className: `text-h6 md:inline-flex md:items-center gap-2 data-open:[&_svg]:rotate-180 focus:outline-none`,
            onClick: () => {
              if (!l) {
                for (let e in wr) Er(wr[e]);
                u(!0);
              }
            },
            children: [
              `เลือกซื้อ`,
              (0, W.jsx)(b, {
                name: `chevron`,
                className: `w-3.5 transition-transform duration-300`,
              }),
            ],
          }),
          (0, W.jsx)(Fe, {
            anchor: `bottom`,
            transition: !0,
            className: `z-[70] w-full border-b translate-y-[20px] md:translate-y-[23px] xl:translate-y-[22px] opacity-100 transition-opacity duration-400 ease-[cubic-bezier(0.41,0,0.06,1)] data-[closed]:opacity-0 ${e ? `bg-black text-dark-theme-white border-dark-gray` : `bg-white text-black border-black`} focus:outline-none`,
            children: (0, W.jsx)(`div`, {
              className: `relative wrapper my-10`,
              children: (0, W.jsx)(`div`, {
                className: `flex justify-between`,
                children: (0, W.jsxs)(Mn, {
                  show: t,
                  appear: !0,
                  children: [
                    (0, W.jsxs)(`div`, {
                      className: `flex gap-15 lg:gap-20`,
                      children: [
                        (0, W.jsx)(K, {
                          children: (0, W.jsxs)(He, {
                            className: `transition duration-250 data-[closed]:opacity-0 data-[closed]:translate-y-[15px] data-[leave]:translate-y-0 ease-in-out`,
                            children: [
                              (0, W.jsx)(Sr, {
                                className: `inline-block text-h5 mb-4`,
                                children: (0, W.jsx)(c, {
                                  to: `/categories/shop-all`,
                                  children: `สินค้าทั้งหมด`,
                                }),
                              }),
                              o.length > 0 &&
                                o.map((e) =>
                                  (0, W.jsx)(
                                    Sr,
                                    {
                                      className: `text-h6 py-[10px] mega-menu__link`,
                                      onMouseEnter: () => f(e.title),
                                      children: (0, W.jsx)(c, {
                                        to: new URL(e.url).pathname,
                                        children: e.title,
                                      }),
                                    },
                                    e.title,
                                  ),
                                ),
                            ],
                          }),
                        }),
                        (0, W.jsx)(K, {
                          children: (0, W.jsxs)(He, {
                            className: `transition duration-250 data-[closed]:opacity-0 data-[closed]:translate-y-[15px] data-[leave]:translate-y-0 ease-in-out delay-50`,
                            children: [
                              (0, W.jsx)(Sr, {
                                className: `inline-block text-h5 mb-4`,
                                children: (0, W.jsx)(c, {
                                  to: `/collections/shop-all`,
                                  children: `คอลเลกชัน`,
                                }),
                              }),
                              i.length > 0 &&
                                i.map((e) =>
                                  (0, W.jsx)(
                                    Sr,
                                    {
                                      className: `text-h6 py-[10px] mega-menu__link ${e.title === `Warehouse Sale` ? `text-[#FB533D]` : ``}`,
                                      onMouseEnter: () => f(e.title),
                                      children: (0, W.jsx)(c, {
                                        to: new URL(e.url).pathname,
                                        className: `items-center flex gap-1.5`,
                                        children: e.title,
                                      }),
                                    },
                                    e.title,
                                  ),
                                ),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, W.jsx)(K, {
                      children: (0, W.jsxs)(He, {
                        className: `flex gap-6 transition duration-250 data-[closed]:opacity-0 data-[closed]:translate-y-[15px] data-[leave]:translate-y-0 ease-in-out delay-100`,
                        children: [
                          (0, W.jsx)(Sr, {
                            children: (0, W.jsx)(`div`, {
                              className: `relative bg-light-gray w-[20vw] aspect-square max-w-[300px] self-start rounded-sm sm:rounded-md overflow-hidden`,
                              ref: (e) => {
                                r.current[0] = e;
                              },
                              children: (0, W.jsx)(`img`, {
                                src: er,
                                alt: `shopify supply`,
                                className: `w-full h-full object-cover`,
                              }),
                            }),
                          }),
                          (0, W.jsx)(Sr, {
                            children: (0, W.jsx)(`div`, {
                              className: `relative bg-light-gray w-[20vw] aspect-square max-w-[300px] self-start rounded-sm sm:rounded-md overflow-hidden`,
                              ref: (e) => {
                                r.current[1] = e;
                              },
                              children: (0, W.jsx)(`img`, {
                                src: tr,
                                alt: `shopify supply`,
                                className: `w-full h-full object-cover`,
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
            }),
          }),
        ],
      })
    ),
  });
}
function Er(e) {
  e.forEach((e) => {
    if (e.type === `video`) {
      let t = document.createElement(`video`);
      ((t.src = e.src), (t.preload = `metadata`));
    } else {
      let t = new Image();
      t.src = e.src;
    }
  });
}
function Dr({ product: e, className: t = ``, darkMode: n = !1, ...r }) {
  let i = e.variants.nodes[0];
  return i == null
    ? null
    : (0, W.jsxs)(c, {
        prefetch: `intent`,
        to: `/products/${e.handle}`,
        className: t,
        ...r,
        children: [
          (0, W.jsx)(`div`, {
            className: `w-full mb-4`,
            children: i.image
              ? (0, W.jsx)(`div`, {
                  className: y(
                    `w-full aspect-square rounded-sm sm:rounded-md overflow-hidden`,
                    n ? `bg-black sm:bg-off-black` : `bg-[#f6f6f6]`,
                  ),
                  children: (0, W.jsx)(k, {
                    className: `w-full h-full object-cover`,
                    data: i.image,
                    sizes: `(max-width: 900px) 30vw, 20vw`,
                  }),
                })
              : (0, W.jsx)(`div`, {
                  className: y(
                    `w-full aspect-square rounded-md`,
                    n ? `bg-black sm:bg-off-black` : `bg-[#f6f6f6]`,
                  ),
                }),
          }),
          (0, W.jsxs)(`div`, {
            className: `w-full sm:font-medium text-xs md:text-sm lg:text-base flex flex-col md:flex-row md:justify-between md:items-start md:gap-8`,
            children: [
              (0, W.jsx)(`div`, {
                className: ` mb-1 md:mb-0`,
                children: e.title,
              }),
              (0, W.jsx)(_t, { money: i.price, showCurrencyCode: !1 }),
            ],
          }),
        ],
      });
}
function Or({ className: e, darkMode: t = !1 }) {
  let [n, r] = (0, G.useState)(!1),
    i = vt();
  return (0, W.jsxs)(`div`, {
    className: e,
    children: [
      (0, W.jsxs)(`button`, {
        type: `button`,
        "aria-label": `ค้นหา`,
        onClick: () => r(!0),
        className: `focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2`,
        children: [
          (0, W.jsx)(b, { name: `search`, className: `lg:hidden` }),
          (0, W.jsx)(`span`, {
            className: `hidden lg:block text-h6`,
            children: `ค้นหา`,
          }),
        ],
      }),
      i && (0, W.jsx)(kr, { darkMode: t, isOpen: n, close: () => r(!1) }),
    ],
  });
}
function kr({ darkMode: e, isOpen: t, close: n }) {
  let r = (0, G.useRef)(null),
    o = (0, G.useRef)(null),
    s = (0, G.useRef)(null),
    l = a(),
    u = i(),
    [d, f] = (0, G.useState)(``),
    [p, m] = (0, G.useState)([]),
    h = (0, G.useDeferredValue)(d),
    { width: g } = M(),
    [_, v] = (0, G.useState)(null),
    x = (e, t) => {
      (e.preventDefault(), v(t), n());
    };
  return (
    I.registerPlugin(fe),
    fe(
      () => {
        p.length > 0 &&
          I.timeline().to(`.search-product-card`, {
            duration: 0.25,
            ease: `power2.inOut`,
            y: 0,
            opacity: 1,
            stagger: 0.05,
          });
      },
      { scope: o, dependencies: [p] },
    ),
    (0, G.useEffect)(() => {
      h && l.load(`/api/search?q=${h}`);
    }, [h]),
    (0, G.useEffect)(() => {
      if (l.state === `idle` && l.data) {
        let { products: e } = l.data;
        m(e?.nodes || []);
      }
    }, [l.state, l.data]),
    (0, W.jsx)(Mn, {
      appear: !0,
      show: t,
      as: G.Fragment,
      children: (0, W.jsxs)($n, {
        as: `div`,
        className: `relative z-[90]`,
        onClose: n,
        initialFocus: r,
        children: [
          (0, W.jsx)(Zn, {
            className: `fixed inset-0 bg-transparent`,
            "aria-hidden": `true`,
          }),
          (0, W.jsx)(`div`, {
            className: `fixed inset-0`,
            children: (0, W.jsx)(K, {
              as: G.Fragment,
              enter: `ease-out duration-300`,
              enterFrom: `opacity-0`,
              enterTo: `opacity-100`,
              leave: `ease-in duration-200`,
              leaveFrom: `opacity-100`,
              leaveTo: `opacity-0`,
              beforeEnter: () => {
                let e = document.getElementById(`header`);
                if (!e || !s.current) return;
                let t = e.getBoundingClientRect().bottom;
                s.current.style.top = `${t - 1}px`;
              },
              afterLeave: () => {
                (_ && (u(_), v(null)), m([]), f(``));
              },
              children: (0, W.jsx)(Xn, {
                className: y(
                  `relative w-full border-b`,
                  e
                    ? `bg-black border-dark-gray text-dark-theme-white`
                    : `bg-white border-black text-black`,
                ),
                ref: s,
                children: (0, W.jsxs)(`div`, {
                  className: y(`w-full`, e ? `bg-black` : `bg-white`),
                  children: [
                    (0, W.jsxs)(`form`, {
                      method: `get`,
                      action: `/search`,
                      className: `relative wrapper pb-4 md:pb-6 md:pt-2 flex items-center gap-2`,
                      children: [
                        (0, W.jsx)(`input`, {
                          ref: r,
                          type: `search`,
                          maxLength: 20,
                          placeholder: `ค้นหาสินค้า`,
                          autoFocus: !0,
                          name: `q`,
                          className: y(
                            `appearance-none w-full text-h4 font-[450] focus:outline-none placeholder:text-h4 placeholder:font-[450]`,
                            e
                              ? `placeholder:text-[#686868]`
                              : `placeholder:text-[#cccccc]`,
                          ),
                          value: d,
                          onChange: (e) => f(e.target.value),
                          onKeyDown: (e) => {
                            if (e.key === `Enter`) {
                              let t = e.target.value;
                              x(e, `/search?q=${t}`);
                            }
                          },
                        }),
                        d &&
                          (0, W.jsx)(`button`, {
                            type: `submit`,
                            className: `absolute right-0 top-1/2 -translate-y-1/2`,
                            children:
                              g && g < ie.SIZE_LG
                                ? (0, W.jsx)(b, {
                                    name: `right-arrow`,
                                    className: `w-4 h-4`,
                                  })
                                : (0, W.jsx)(b, {
                                    name: `search`,
                                    className: `w-4 h-4`,
                                  }),
                          }),
                      ],
                    }),
                    p.length > 0 &&
                      (0, W.jsxs)(`div`, {
                        className: `wrapper flex sm:gap-[5%] mb-5 md:mb-10 justify-between items-center`,
                        ref: o,
                        children: [
                          (0, W.jsx)(`div`, {
                            className: `w-[70%] flex gap-[5%]`,
                            children: p.map((t) =>
                              (0, W.jsx)(
                                Dr,
                                {
                                  product: t,
                                  className: `w-[30%] opacity-0 translate-y-[15px] search-product-card cursor-pointer`,
                                  darkMode: e,
                                  onClick: (e) => x(e, `/products/${t.handle}`),
                                },
                                t.id,
                              ),
                            ),
                          }),
                          (0, W.jsxs)(c, {
                            prefetch: `intent`,
                            to: `/search?q=${d}`,
                            className: y(
                              `flex items-center justify-end gap-1.5 sm:gap-2 md:gap-4 w-[30%] text-sm sm:text-h4 font-[450] transition-colors duration-300 ease-in-out animate-fade-in`,
                              e
                                ? `text-[#686868] hover:text-dark-theme-white`
                                : `text-[#cccccc] hover:text-black`,
                            ),
                            onClick: (e) => x(e, `/search?q=${d}`),
                            children: [
                              (0, W.jsx)(`span`, { children: `ดูสินค้าทั้งหมด` }),
                              g && g < ie.SIZE_SM
                                ? (0, W.jsx)(b, {
                                    name: `right-arrow`,
                                    className: `w-3 h-3`,
                                  })
                                : (0, W.jsx)(b, {
                                    name: `large-right-arrow`,
                                    className: `w-5 h-5 md:w-6 md:h-6`,
                                  }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              }),
            }),
          }),
        ],
      }),
    })
  );
}
function Ar({ menu: e }) {
  let { openCart: t } = Wt(),
    { publish: n, shop: i, cart: a, prevCart: o } = w(),
    s = r(),
    { setCurrentModal: l, openModal: u, darkMode: d } = A();
  return (0, W.jsx)(`header`, {
    className: `sticky top-0 z-60 border-b ${d ? `bg-black border-dark-gray text-dark-theme-white` : `bg-white border-black text-black`}`,
    id: `header`,
    children: (0, W.jsx)(`div`, {
      className: `flex items-center wrapper h-[59px] md:h-[69px]`,
      children: (0, W.jsxs)(`div`, {
        className: `flex items-center justify-between w-full`,
        children: [
          (0, W.jsxs)(`div`, {
            className: `grow basis-0 flex items-center gap-7 md:gap-10`,
            children: [
              (0, W.jsx)(`button`, {
                type: `button`,
                className: `md:hidden`,
                "aria-label": `เมนู`,
                onClick: () => {
                  (l({
                    modalType: `MenuModal`,
                    modalProps: { menu: e, direction: `left` },
                  }),
                    u());
                },
                children: (0, W.jsx)(b, { name: `menu` }),
              }),
              (0, W.jsx)(Tr, { darkMode: d }),
              (0, W.jsx)(c, {
                to: `/about`,
                prefetch: `intent`,
                className: `text-h6 hidden md:inline-block`,
                children: `เกี่ยวกับเรา`,
              }),
            ],
          }),
          (0, W.jsx)(jr, { darkMode: d }),
          (0, W.jsxs)(`div`, {
            className: `flex items-center justify-end grow basis-0 gap-7 md:gap-10`,
            children: [
              (0, W.jsxs)(`a`, {
                href: `/account`,
                className: `text-h6`,
                "aria-label": `บัญชีผู้ใช้`,
                children: [
                  (0, W.jsx)(b, { name: `account`, className: `lg:hidden` }),
                  (0, W.jsx)(`span`, {
                    className: `hidden lg:block`,
                    children: `บัญชีผู้ใช้`,
                  }),
                ],
              }),
              (0, W.jsx)(`button`, {
                onClick: () => {
                  (t(),
                    n(`cart_viewed`, {
                      shop: i,
                      cart: a,
                      prevCart: o,
                      url: s.pathname || ``,
                    }));
                },
                children: (0, W.jsx)(Yt, {}),
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
function jr({ darkMode: e }) {
  let t = Qt(),
    [n, r] = (0, G.useState)(!1),
    i = (0, G.useRef)(null),
    a = (0, G.useRef)(null),
    o = (0, G.useRef)(null),
    s = (0, G.useRef)(null),
    l = (0, G.useRef)(null),
    u = [
      `founder-fits`,
      `fast-finds`,
      `entrepreneur-essentials`,
      `dev-mode`,
      `dev-ducks`,
      `general`,
    ],
    d = [
      `var(--color-aloe)`,
      `var(--color-sapphire)`,
      `var(--color-orchid)`,
      `var(--color-lime)`,
      `var(--color-royal)`,
    ],
    f = [
      `animate-rotate-and-bob`,
      `animate-spin-with-momentum`,
      `animate-spin`,
    ],
    p = i.current;
  return (0, W.jsx)(`div`, {
    className: `relative w-[160px] sm:w-[180px] md:w-[200px] aspect-4/1`,
    onMouseEnter: () => {
      if (t) {
        let e = Math.floor(Math.random() * u.length),
          t = Math.floor(Math.random() * d.length),
          n = Math.floor(Math.random() * f.length);
        ((o.current = u[e]), (i.current = d[t]), (a.current = f[n]), r(!0));
        let c = f[n];
        l.current = window.setTimeout(() => {
          s.current && s.current.classList.add(c);
        }, 300);
      }
    },
    onMouseLeave: () => {
      (r(!1), l.current && clearTimeout(l.current));
    },
    children: (0, W.jsxs)(c, {
      to: `/`,
      prefetch: `intent`,
      "aria-label": `C4C Store`,
      children: [
        (0, W.jsxs)(`span`, {
          className: `c4c-brand-mark inline-flex items-baseline whitespace-nowrap text-white italic`,
          style: { fontSize: `clamp(27px, 3vw, 42px)`, letterSpacing: `-0.065em`, lineHeight: 1 },
          children: [
            (0, W.jsx)(`span`, { className: `font-bold`, children: `C4C` }),
            (0, W.jsx)(`span`, { className: `font-light ml-2`, style: { fontWeight: 300 }, children: `Store` }),
          ],
        }),
        n &&
          o.current &&
          (0, W.jsx)(`div`, {
            ref: s,
            className: `absolute top-2 left-2 animate-bloop w-[32px] h-[32px]`,
            children: (0, W.jsx)(b, {
              name: o.current,
              className: `w-full h-full`,
              fill: p,
            }),
          }),
      ],
    }),
  });
}
function Mr({ collection: e }) {
  let t = g(`root`)?.url,
    n = bt(e);
  return (0, W.jsxs)(`div`, {
    className: `md:wrapper mr-0! md:mr-auto! flex flex-col md:flex-row`,
    children: [
      (0, W.jsx)(`div`, {
        className: `w-full md:w-1/2 border-middle-gray border-b md:border-b-0 md:border-r flex items-center`,
        children: (0, W.jsxs)(`div`, {
          className: `max-md:wrapper max-md:py-10 md:pr-8 md:py-16`,
          children: [
            (0, W.jsx)(c, {
              to: `/`,
              "aria-label": `C4C Store`,
              children: (0, W.jsx)(`img`, {
                src: `/c4c/c4c-logo-white.png`,
                alt: `C4C Store`,
                className: `mb-4 h-auto w-[200px] max-w-full`,
              }),
            }),
            (0, W.jsxs)(`div`, {
              className: `md:max-w-[58ch]`,
              children: [
                (0, W.jsx)(`h2`, {
                  className: `text-xl md:text-2xl font-semibold leading-tight`,
                  children: `เสื้อหนึ่งตัว อาจเป็นจุดเริ่มต้นของโอกาสอีกมากมาย`,
                }),
                (0, W.jsx)(`p`, {
                  className: `mt-4 text-base md:text-lg leading-relaxed text-white/80`,
                  children: `C4C 2026 ไม่ได้เป็นเพียงเสื้อค่าย แต่เป็นส่วนหนึ่งของการส่งต่อความรู้ด้านคอมพิวเตอร์จากพี่ ๆ นิสิตสู่น้อง ๆ ในชุมชน เพราะเราเชื่อว่าทุกการสนับสนุนสามารถสร้างการเปลี่ยนแปลงได้`,
                }),
              ],
            }),
          ],
        }),
      }),
      (0, W.jsxs)(`div`, {
        className: `w-full md:w-1/2`,
        children: [
          (0, W.jsx)(`div`, {
            className: `border-b border-middle-gray`,
            children: (0, W.jsxs)(`div`, {
              className: `max-md:wrapper md:pl-[10%] py-11`,
              children: [
                (0, W.jsx)(`p`, {
                  className: `md:max-w-[25ch] text-h5`,
                  children: `ติดตามและพูดคุยกับเราได้ที่โซเชียลมีเดีย`,
                }),
              ],
            }),
          }),
          (0, W.jsxs)(`ul`, {
            className: `flex border-t border-middle-gray`,
            children: [
              (0, W.jsx)(`li`, {
                className: `footer-social-link-wrapper`,
                children: (0, W.jsx)(yt, {
                  url: `https://www.instagram.com/C4CStore/`,
                  svg: `InstagramIcon`,
                  label: `Instagram C4C Store`,
                  color: `white`,
                  className: `footer-social-link`,
                }),
              }),
              (0, W.jsx)(`li`, {
                className: `footer-social-link-wrapper border-r-0`,
                children: (0, W.jsx)(yt, {
                  url: `https://www.facebook.com/C4CStore/`,
                  svg: `FacebookIcon`,
                  label: `Facebook C4C Store`,
                  color: `white`,
                  className: `footer-social-link`,
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Nr() {
  return (0, W.jsx)(`div`, {
    className: `xl:wrapper border-t border-middle-gray`,
    children: (0, W.jsxs)(`div`, {
      className: `wrapper pt-8 lg:pt-0 flex flex-col lg:flex-row lg:justify-between lg:items-center`,
      children: [
        (0, W.jsx)(c, {
          to: `/`,
          "aria-label": `C4C Store`,
          children: (0, W.jsx)(`img`, {
            src: `/c4c/c4c-logo-white.png`,
            alt: `C4C Store`,
            className: `max-md:w-[160px] w-[180px] my-8 h-auto`,
          }),
        }),
      ],
    }),
  });
}
function Pr() {
  let [e, t] = (0, G.useState)(!1);
  return (0, W.jsx)(`div`, {
    className: `wrapper flex flex-col md:flex-row justify-between items-start md:items-center py-10`,
    children: e
      ? (0, W.jsxs)(`div`, {
          className: `flex flex-col items-start md:flex-row md:items-center`,
          children: [
            (0, W.jsx)(b, {
              name: `form-success`,
              alt: `Success`,
              className: `max-md:w-[48px] max-md:h-[48px]`,
            }),
            (0, W.jsxs)(`div`, {
              className: `text-white mt-4 md:ml-8 md:mt-0`,
              children: [
                (0, W.jsx)(`p`, {
                  className: `mb-1 text-h4`,
                  children: `สมัครรับข่าวสารเรียบร้อยแล้ว!`,
                }),
                (0, W.jsx)(`p`, {
                  children: `คุณจะได้รับข่าวคอลเลกชันใหม่ก่อนใคร`,
                }),
              ],
            }),
          ],
        })
      : (0, W.jsxs)(W.Fragment, {
          children: [
            (0, W.jsxs)(`div`, {
              className: `md:w-[55%]`,
              children: [
                (0, W.jsx)(`h2`, {
                  className: `text-h2 mb-3`,
                  children: `อยากติดตาม C4C ต่อไหม?`,
                }),
                (0, W.jsx)(`p`, {
                  className: `text-white text-h5 mb-6 md:mr-10 md:mb-0 md:py-2`,
                  children: `เข้าร่วมชุมชน C4C รับส่วนลด 15% สำหรับคำสั่งซื้อถัดไป`,
                }),
              ],
            }),
            (0, W.jsx)(St, { setFormSubmitted: t }),
          ],
        }),
  });
}
function Fr({ collection: e }) {
  return (0, W.jsx)(`div`, {
    className: `${bt(e).tickerBackground}`,
    children: (0, W.jsx)(Ct, {
      tickerStyle: `py-2.5 md:py-4 font-grtsk-bold-tera text-ticker`,
      children: [...[, , , ,]].map((t, n) =>
        (0, W.jsx)(Ir, { collection: e }, n),
      ),
    }),
  });
}
function Ir({ collection: e }) {
  let t = bt(e),
    n = `MERCHANTS`;
  t.name === `dev-mode` && (n = `BUILDERS`);
  let r = t.name === `holiday-picks`;
  return (0, W.jsxs)(`div`, {
    className: `flex items-center ${t.tickerTextColor}`,
    children: [
      (0, W.jsxs)(`span`, {
        className: `inline-block mx-4 md:mx-8 whitespace-nowrap relative -top-[.05ex] ${r ? t.tickerTextColor : ``}`,
        children: [`FOR `, n],
      }),
      (0, W.jsx)(b, {
        name: t.name,
        className: `w-[30px] h-[31px] md:w-[31px] md:h-[32px] lg:w-[35px] lg:h-[36px]`,
      }),
      (0, W.jsxs)(`span`, {
        className: `inline-block mx-4 md:mx-8 whitespace-nowrap relative -top-[.05ex] ${r ? t.tickerTextColor : ``}`,
        children: [`BY `, n],
      }),
      (0, W.jsx)(b, {
        name: t.name,
        className: `w-[30px] h-[31px] md:w-[31px] md:h-[32px] lg:w-[35px] lg:h-[36px]`,
      }),
    ],
  });
}
function Lr({ collection: e }) {
  return (0, W.jsxs)(`footer`, {
    className: `bg-black text-white relative z-10`,
    ref: (0, G.useRef)(null),
    id: `footer`,
    children: [
      (0, W.jsx)(Pr, {}),
      (0, W.jsx)(Fr, { collection: e }),
      (0, W.jsxs)(`div`, {
        className: `relative`,
        children: [(0, W.jsx)(Mr, { collection: e }), (0, W.jsx)(Nr, {})],
      }),
    ],
  });
}
function Rr({ product: e }) {
  if (!e) return;
  let { closeCart: t } = Wt(),
    n = C(e.variants)[0]?.selectedOptions;
  return (0, W.jsxs)(`div`, {
    role: `row`,
    className: `w-full flex items-start py-4 gap-4 md:gap-6`,
    children: [
      (0, W.jsx)(`div`, {
        role: `cell`,
        className: `shrink-0`,
        children: (0, W.jsx)(c, {
          to: `/products/${e.handle}`,
          onClick: t,
          children: (0, W.jsx)(k, {
            sizes: `(max-width: 300px) 64px, 144px, 216px, 300px`,
            data: e.selectedVariant?.image || e.featuredImage || void 0,
            alt: e.title,
            className: `object-cover w-24 h-24 md:w-36 md:h-36 bg-off-white rounded-lg`,
          }),
        }),
      }),
      (0, W.jsxs)(`div`, {
        role: `cell`,
        className: `flex flex-col grow md:my-2 self-stretch justify-between gap-2 [overflow-wrap:anywhere]`,
        children: [
          (0, W.jsxs)(`div`, {
            children: [
              (0, W.jsx)(c, {
                to: `/products/${e.handle}`,
                className: `hover:underline`,
                onClick: t,
                children: (0, W.jsx)(`span`, {
                  className: `line-clamp-1`,
                  children: e.title,
                }),
              }),
              (0, W.jsx)(`ul`, {
                className: `text-xs mt-1 flex items-center gap-1`,
                children:
                  !ae(e) &&
                  n.map(({ name: e, value: t }, r) =>
                    (0, W.jsx)(
                      `li`,
                      {
                        className: y(
                          `text-middle-gray pr-1 border-r border-middle-gray`,
                          r === n.length - 1 && `pr-0 border-none`,
                        ),
                        children: t,
                      },
                      e,
                    ),
                  ),
              }),
            ],
          }),
          (0, W.jsx)(zr, { product: e }),
        ],
      }),
      (0, W.jsx)(`div`, {
        role: `cell`,
        className: `flex flex-col self-stretch items-end justify-between md:my-2`,
        children: (0, W.jsx)(Br, { product: e }),
      }),
    ],
  });
}
function zr({ product: e }) {
  let t = e.selectedVariant ?? e.variants.nodes[0];
  return (0, W.jsxs)(`div`, {
    children: [
      (0, W.jsx)(_t, { money: t.price, showCurrencyCode: !1 }),
      t.compareAtPrice &&
        (0, W.jsx)(Et, {
          className: `line-through text-middle-gray ml-1 text-sm relative -top-0.5`,
          money: t.compareAtPrice,
        }),
    ],
  });
}
function Br({ product: e }) {
  let t = e.variants.nodes[0],
    n = e.selectedVariant ?? t,
    r = !n?.availableForSale,
    i = { merchandiseId: n.id, quantity: 1, selectedVariant: n };
  return (0, W.jsx)(W.Fragment, {
    children: r
      ? (0, W.jsx)(`p`, { className: `text-middle-gray`, children: `สินค้าหมด` })
      : (0, W.jsx)(Mt, {
          lines: [i],
          playChaChingSound: !1,
          children: (0, W.jsx)(`button`, {
            className: `underline`,
            children: ue(e) ? `Pre-order` : `Add`,
          }),
        }),
  });
}
function Vr({ cart: e }) {
  let [t, n] = (0, G.useState)(``),
    [r, i] = (0, G.useState)(!1),
    a = e?.discountCodes || [],
    o = a.find((e) => e.applicable),
    s = a.find((e) => !e.applicable),
    c = Tt(S.ACTIONS.DiscountCodesUpdate).length > 0;
  return (0, W.jsxs)(`div`, {
    className: y(
      `border-t border-dark-gray grid grid-rows-[min-content_0fr] transition-all duration-300`,
      r && `grid-rows-[min-content_1fr]`,
    ),
    children: [
      (0, W.jsxs)(`button`, {
        onClick: () => i(!r),
        className: `flex justify-between items-center px-4 md:px-6 py-2`,
        "aria-expanded": r,
        children: [
          (0, W.jsx)(`span`, {
            className: `text-sm`,
            children: o ? `Discount applied` : `Add discount code`,
          }),
          (0, W.jsx)(`span`, {
            className: y(
              `transition-transform duration-300`,
              r && `rotate-180`,
            ),
            children: (0, W.jsx)(b, {
              name: `chevron`,
              className: `w-4 h-4 text-orchid`,
            }),
          }),
        ],
      }),
      (0, W.jsx)(`div`, {
        className: `overflow-hidden`,
        "aria-hidden": !r,
        children: (0, W.jsx)(`div`, {
          className: `px-4 md:px-6 pb-4 md:pb-3`,
          children: o
            ? (0, W.jsx)(`div`, {
                className: `flex flex-col gap-2`,
                children: (0, W.jsxs)(`div`, {
                  className: `flex items-center justify-between px-3 py-2 bg-off-black border border-orchid`,
                  children: [
                    (0, W.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [
                        (0, W.jsx)(b, {
                          name: `check-setup`,
                          className: `w-4 h-4 text-black`,
                        }),
                        (0, W.jsx)(`span`, {
                          className: `text-sm font-medium text-off-white`,
                          children: o?.code,
                        }),
                      ],
                    }),
                    (0, W.jsxs)(S, {
                      route: `/api/cart`,
                      action: S.ACTIONS.DiscountCodesUpdate,
                      children: [
                        (0, W.jsx)(`input`, {
                          type: `hidden`,
                          name: `discountCode`,
                          value: ``,
                        }),
                        (0, W.jsx)(`button`, {
                          type: `submit`,
                          className: `block p-1 group`,
                          "aria-label": `Remove discount code ${o.code}`,
                          children: (0, W.jsx)(b, {
                            name: `close`,
                            className: `w-4 h-4 text-middle-gray group-hover:text-off-white transition-colors`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              })
            : (0, W.jsxs)(S, {
                route: `/api/cart`,
                action: S.ACTIONS.DiscountCodesUpdate,
                children: [
                  (0, W.jsxs)(`div`, {
                    className: `flex gap-2`,
                    children: [
                      (0, W.jsx)(`input`, {
                        type: `text`,
                        name: `discountCode`,
                        value: t,
                        onChange: (e) => n(e.target.value),
                        disabled: c,
                        className: `grow px-3 py-2 bg-off-black border border-dark-gray text-off-white focus:outline-none focus:border-orchid transition-colors disabled:opacity-50 disabled:cursor-not-allowed`,
                        "aria-label": `Discount code`,
                      }),
                      (0, W.jsxs)(`button`, {
                        type: `submit`,
                        disabled: !t || c,
                        className: y(
                          `relative px-4 py-2 transition-all border border-orchid disabled:opacity-50 disabled:cursor-not-allowed`,
                          c
                            ? `bg-orchid border-orchid text-black`
                            : `disabled:text-light-gray disabled:border-light-gray text-orchid not-disabled:hover:bg-orchid not-disabled:hover:text-black`,
                        ),
                        children: [
                          (0, W.jsx)(`span`, {
                            className: y(c && `invisible`),
                            children: `ใช้โค้ด`,
                          }),
                          c &&
                            (0, W.jsx)(b, {
                              name: `spinner`,
                              className: `animate-spin h-4 w-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`,
                            }),
                        ],
                      }),
                    ],
                  }),
                  s &&
                    (0, W.jsxs)(`div`, {
                      className: `mt-2 flex items-center gap-1 text-sm text-red-400`,
                      role: `alert`,
                      children: [
                        (0, W.jsx)(b, {
                          name: `exclamation`,
                          className: `w-4 h-4`,
                        }),
                        (0, W.jsxs)(`span`, {
                          className: `overflow-hidden text-ellipsis`,
                          children: [`Discount code `, s.code, ` is not valid`],
                        }),
                      ],
                    }),
                ],
              }),
        }),
      }),
    ],
  });
}
var Hr = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/cart-suggested-products-arrow-D_jOCKmy.svg`,
  Ur = {
    title: `จัดส่งฟรี แต่อาจมีค่าภาษีศุลกากรเพิ่มเติม`,
    description: `เราจัดส่งฟรีทั่วโลก* โดยคำนวณและชำระอากร ภาษีศุลกากร และภาษีส่วนใหญ่ในขั้นตอนชำระเงิน อย่างไรก็ตาม บางประเทศอาจเรียกเก็บค่าธรรมเนียมเพิ่มเติมโดยผู้ให้บริการขนส่งเมื่อสินค้าถึงปลายทาง <br/><br/>*ดูข้อยกเว้นในการจัดส่งเพิ่มเติมได้ที่ <a href="/faqs#shipping-and-returns" target="_blank" rel="noopener noreferrer" class="underline hover:no-underline">คำถามที่พบบ่อย</a>`,
  },
  Wr = {
    title: ` ไม่สามารถเปลี่ยนหรือคืนสินค้าได้`,
    description: `สินค้าทุกชิ้นไม่สามารถเปลี่ยน คืน หรือขอเงินคืนได้`,
  },
  Gr = {
    title: `มีสินค้าพรีออเดอร์อยู่ในตะกร้า`,
    description: `เมื่อกดสั่งจอง คุณกำลังสั่งซื้อสินค้าพรีออเดอร์ที่ยังไม่มีในสต็อก ดูรายละเอียดเพิ่มเติมได้ที่คำถามที่พบบ่อย`,
  },
  Kr = {
    title: `ดูแลเสื้อ C4C อย่างถูกวิธี เพื่อให้ใส่ได้นาน`,
    description: `สินค้า C4C ผลิตจากผ้าฝ้าย 100% เพื่อป้องกันผ้าหด ควรซักด้วยน้ำเย็นและตากลมให้แห้งเท่านั้น`,
  };
function qr(e) {
  let t = e.some((e) => ue(e.merchandise.product)),
    n = e.some((e) => se(e.merchandise.product)),
    r = [Ur, Wr];
  return (n && r.push(Kr), t && r.push(Gr), r);
}
function Jr({ cart: e }) {
  if (!e || e?.totalQuantity === 0) return (0, W.jsx)(ci, {});
  let t = D(e);
  return (0, W.jsxs)(W.Fragment, {
    children: [
      qr(C(t.lines || [])).map((e) => (0, W.jsx)(Yr, { ...e }, e.title)),
      (0, W.jsx)(Xr, { cart: t }),
      (0, W.jsx)(ai, { cart: t }),
    ],
  });
}
function Yr({ title: e, description: t }) {
  return (0, W.jsx)(mt, {
    as: `div`,
    className: `py-1.5 bg-off-black text-orchid border-b border-black`,
    children: ({ open: n }) =>
      (0, W.jsxs)(W.Fragment, {
        children: [
          (0, W.jsxs)(ht, {
            className: `font-medium text-sm w-full px-6 text-left flex justify-between items-center gap-4 data-open:[&_svg]:rotate-180`,
            children: [
              (0, W.jsx)(`div`, { children: e }),
              (0, W.jsx)(b, {
                name: `chevron`,
                className: `w-4 transition-rotate duration-300 text-orchid`,
              }),
            ],
          }),
          (0, W.jsx)(Mn, {
            show: n,
            enter: `transition duration-200 ease-out transform`,
            enterFrom: `-translate-y-2 opacity-0`,
            enterTo: `translate-y-0 opacity-200`,
            leave: `transition duration-75 ease-out transform`,
            leaveFrom: `-translate-y-2 opacity-200`,
            leaveTo: `translate-y-0 opacity-0`,
            children: (0, W.jsx)(gt, {
              className: `py-1.5 px-6 text-sm`,
              children: (0, W.jsx)(`p`, {
                dangerouslySetInnerHTML: { __html: t },
              }),
            }),
          }),
        ],
      }),
  });
}
function Xr({ cart: e }) {
  return (0, W.jsxs)(`div`, {
    className: `lg:border lg:border-black w-full flex flex-col overflow-y-scroll grow px-4 md:px-6 py-4 divide-y md:divide-y-0 divide-off-black`,
    role: `table`,
    "aria-label": `Shopping cart`,
    children: [
      (0, W.jsx)(Zr, { lines: e.lines }),
      (0, W.jsx)(ii, { lines: e.lines }),
    ],
  });
}
function Zr({ lines: e }) {
  return (e ? C(e) : []).map((e) => (0, W.jsx)(Qr, { line: e }, e.id));
}
function Qr({ line: e }) {
  if (!e?.id) return null;
  let {
      id: t,
      attributes: n,
      quantity: r,
      isOptimistic: i,
      merchandise: a,
    } = e,
    { closeCart: o } = Wt(),
    { product: s, title: l, image: u, selectedOptions: d } = a,
    f = s.tags.includes(`bundle`),
    p = parseInt(s.purchaseQuantityLimit?.value || `1000`);
  return (0, W.jsxs)(`div`, {
    role: `row`,
    className: `flex items-start py-4 gap-4 md:gap-6 border-black`,
    children: [
      (0, W.jsx)(`div`, {
        role: `cell`,
        className: `shrink-0`,
        children: (0, W.jsx)(c, {
          to: `/products/${s.handle}`,
          onClick: o,
          children: (0, W.jsx)(k, {
            sizes: `(max-width: 300px) 64px, 144px, 216px, 300px`,
            data: u || void 0,
            alt: l,
            className: `object-cover w-24 h-24 md:w-36 md:h-36 bg-off-white rounded-lg`,
          }),
        }),
      }),
      (0, W.jsxs)(`div`, {
        role: `cell`,
        className: `flex flex-col grow md:my-2 self-stretch justify-between gap-2 [overflow-wrap:anywhere]`,
        children: [
          (0, W.jsxs)(`div`, {
            children: [
              (0, W.jsx)(c, {
                to: `/products/${s.handle}`,
                className: `hover:underline`,
                onClick: o,
                children: (0, W.jsx)(`span`, {
                  className: `line-clamp-1`,
                  children: s.title,
                }),
              }),
              (0, W.jsx)(`ul`, {
                className: y(`text-xs mt-1`, !f && `flex items-center gap-1`),
                children:
                  !ae(s) &&
                  d.map(({ name: e, value: t }, n) =>
                    (0, W.jsxs)(
                      `li`,
                      {
                        className: y(
                          `text-middle-gray pr-1 border-r border-middle-gray`,
                          n === d.length - 1 && `pr-0 border-none`,
                        ),
                        children: [
                          f &&
                            (0, W.jsx)(`span`, {
                              className: `pr-1 border-r border-middle-gray mr-1`,
                              children: e,
                            }),
                          t,
                        ],
                      },
                      e,
                    ),
                  ),
              }),
              n &&
                (0, W.jsx)(`ul`, {
                  className: `text-xs mt-1`,
                  children: n.map(
                    ({ key: e, value: t }) =>
                      e !== F.key &&
                      JSON.stringify(F).includes(e) &&
                      (0, W.jsxs)(
                        `li`,
                        {
                          className: y(`text-light-gray`),
                          children: [
                            (0, W.jsxs)(`b`, { children: [e, `:`] }),
                            ` `,
                            t,
                          ],
                        },
                        e,
                      ),
                  ),
                }),
            ],
          }),
          r > p &&
            (0, W.jsx)(xt, {
              text: `Max. ${p} units per order. Please update your cart.`,
              className: `text-sm`,
            }),
          (0, W.jsx)(ei, { line: e, isOptimistic: i }),
        ],
      }),
      (0, W.jsxs)(`div`, {
        role: `cell`,
        className: `flex flex-col self-stretch items-end justify-between md:my-2`,
        children: [
          (0, W.jsx)(ni, { line: e }),
          (0, W.jsx)($r, { lineId: t, isOptimistic: i }),
        ],
      }),
    ],
  });
}
function $r({ lineId: e, isOptimistic: t }) {
  return (0, W.jsx)(S, {
    route: `/api/cart`,
    action: S.ACTIONS.LinesRemove,
    inputs: { lineIds: [e] },
    children: (0, W.jsxs)(`button`, {
      className: `-mr-2 p-2 pointer-cursor disabled:pointer-events-all disabled:cursor-not-allowed`,
      type: `submit`,
      disabled: t,
      children: [
        (0, W.jsx)(`span`, { className: `sr-only`, children: `นำออก` }),
        (0, W.jsx)(b, {
          name: `trash`,
          className: `fill-middle-gray hover:fill-white transition`,
        }),
      ],
    }),
  });
}
function ei({ line: e, isOptimistic: t }) {
  if (!e || e?.quantity === void 0) return null;
  let { id: n, attributes: r, merchandise: i, quantity: a } = e,
    o = Number(Math.max(0, a - 1).toFixed(0)),
    s = Number((a + 1).toFixed(0)),
    c = parseInt(i.product.purchaseQuantityLimit?.value || `1000`);
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsxs)(`label`, {
        htmlFor: `quantity-${n}`,
        className: `sr-only`,
        children: [`Quantity, `, a],
      }),
      (0, W.jsxs)(`div`, {
        className: `flex items-center grow-0 self-start overflow-auto border border-dark-gray`,
        children: [
          (0, W.jsx)(ti, {
            lines: [
              {
                id: n,
                quantity: o,
                attributes: r?.map((e) => ({
                  key: e.key,
                  value: e.value ?? ``,
                })),
              },
            ],
            children: (0, W.jsx)(`button`, {
              name: `decrease-quantity`,
              "aria-label": `Decrease quantity`,
              className: `p-2 text-off-white disabled:text-dark-gray disabled:pointer-events-all disabled:cursor-not-allowed`,
              value: o,
              disabled: a <= 1 || t,
              children: (0, W.jsx)(b, { name: `minus`, className: `w-5 h-5` }),
            }),
          }),
          (0, W.jsx)(`div`, {
            className: `p-2 text-xs text-center text-off-white`,
            children: a,
          }),
          (0, W.jsx)(ti, {
            lines: [
              {
                id: n,
                quantity: s,
                attributes: r?.map((e) => ({
                  key: e.key,
                  value: e.value ?? ``,
                })),
              },
            ],
            children: (0, W.jsx)(`button`, {
              className: `p-2 text-off-white disabled:text-dark-gray disabled:pointer-events-all disabled:cursor-not-allowed`,
              name: `increase-quantity`,
              value: s,
              disabled: a >= c || t,
              "aria-label": `Increase quantity`,
              children: (0, W.jsx)(b, { name: `plus`, className: `w-5 h-5` }),
            }),
          }),
        ],
      }),
    ],
  });
}
function ti({ children: e, lines: t }) {
  return (0, W.jsx)(S, {
    route: `/api/cart`,
    action: S.ACTIONS.LinesUpdate,
    inputs: { lines: t },
    children: e,
  });
}
function ni({ line: e, ...t }) {
  let n = e.cost?.totalAmount,
    r = ri({ line: e });
  return n == null
    ? (0, W.jsx)(`div`, {})
    : (0, W.jsxs)(`div`, {
        children: [
          r &&
            (0, W.jsx)(Rt, {
              className: `line-through text-middle-gray text-sm text-right`,
              data: r,
              ...t,
            }),
          (0, W.jsx)(Rt, { ...t, data: n }),
        ],
      });
}
function ri({ line: e }) {
  let { quantity: t, cost: n, discountAllocations: r } = e;
  if (!n?.amountPerQuantity) return null;
  let i = n.amountPerQuantity ? Number(n.amountPerQuantity.amount) * t : 0,
    a =
      i -
      (r || []).reduce((e, t) => {
        let n = t?.discountedAmount?.amount;
        return n ? e + Number(n) : e;
      }, 0),
    o = n.compareAtAmountPerQuantity
      ? Number(n.compareAtAmountPerQuantity.amount) * t
      : 0,
    s = Math.max(a, i, o);
  return s > a ? { ...n.totalAmount, amount: s.toFixed(2) } : null;
}
function ii({ lines: e }) {
  let t = (0, G.useRef)(null);
  if (!e || e.nodes?.length === 0) return;
  let n = C(e || []),
    r = new Set(n.map((e) => e.merchandise.product.handle)),
    i = new Set(),
    a = n
      .filter(
        (e) =>
          e.merchandise.product.complementaryProducts &&
          C(e.merchandise.product.complementaryProducts?.references).length > 0,
      )
      .map((e) => C(e.merchandise.product.complementaryProducts?.references)[0])
      .filter((e) =>
        i.has(e.handle) || r.has(e.handle) ? !1 : (i.add(e.handle), !0),
      );
  return a.length === 0
    ? null
    : (0, W.jsxs)(`div`, {
        className: `mt-auto`,
        children: [
          (0, W.jsx)(`h4`, {
            className: `text-h5 mb-4`,
            children: `คุณอาจชอบ`,
          }),
          (0, W.jsxs)(kt, {
            spaceBetween: 16,
            modules: [At, jt],
            slidesPerView: 1,
            pagination: !0,
            navigation: {
              enabled: !0,
              prevEl: `#suggested-product-prev`,
              nextEl: `#suggested-product-next`,
            },
            preventInteractionOnTransition: !0,
            className: `w-full group cart-suggested-products-swiper`,
            ref: t,
            children: [
              (0, W.jsx)(`button`, {
                id: `suggested-product-prev`,
                className: `hidden disabled:hidden md:flex lg:opacity-0 lg:group-hover:opacity-100 lg:transition-opacity absolute top-1/2 -translate-y-1/2 z-10 left-1 right-auto items-center justify-center w-6 h-6 rounded-full bg-white border border-black backdrop-blur-xs shadow-general`,
                onClick: () => {
                  t.current?.swiper.slidePrev();
                },
                "aria-label": `Previous`,
                children: (0, W.jsx)(`img`, {
                  src: Hr,
                  className: `rotate-180 w-[60%]`,
                  alt: `Prev arrow`,
                }),
              }),
              (0, W.jsx)(`button`, {
                id: `suggested-product-next`,
                className: `hidden disabled:hidden md:flex lg:opacity-0 lg:group-hover:opacity-100 lg:transition-opacity absolute top-1/2 -translate-y-1/2 z-10 right-1 left-auto items-center justify-center w-6 h-6 rounded-full bg-white border border-black backdrop-blur-xs shadow-general`,
                onClick: () => t.current?.swiper.slideNext(),
                "aria-label": `Next`,
                children: (0, W.jsx)(`img`, {
                  src: Hr,
                  className: `w-[60%]`,
                  alt: `Next arrow`,
                }),
              }),
              a?.map((e) =>
                (0, W.jsx)(
                  Ot,
                  { children: (0, W.jsx)(Rr, { product: e }) },
                  e.handle,
                ),
              ),
            ],
          }),
        ],
      });
}
function ai({ cart: e }) {
  let t = si({ cart: e }),
    n = t?.subtotalAfterDiscountAmount,
    r = t?.discountAmount,
    i = (0, G.useMemo)(
      () => (e.lines ? C(e.lines).every((e) => !li(e)) : !1),
      [e],
    ),
    a = (0, G.useMemo)(
      () =>
        e.lines
          ? C(e.lines).flatMap((e) =>
              Array.from({ length: e.quantity }, () => e.merchandise.id),
            )
          : [],
      [e.lines],
    ),
    o = (0, G.useMemo)(
      () =>
        e.lines
          ? C(e.lines).some((e) => e.attributes && e.attributes.length > 0)
          : !1,
      [e.lines],
    ),
    s = a.length > 0 && !o;
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(Vr, { cart: e }),
      (0, W.jsxs)(`div`, {
        className: `grow-0 flex flex-col w-full border-y border-dark-gray py-3 px-4 md:px-6 bg-black md:border-b-0`,
        children: [
          (0, W.jsxs)(`div`, {
            role: `table`,
            "aria-label": `Cost summary`,
            children: [
              (0, W.jsxs)(`div`, {
                role: `row`,
                className: `flex justify-between`,
                children: [
                  (0, W.jsx)(`span`, {
                    className: `text-h5`,
                    role: `rowheader`,
                    children: `ยอดรวม`,
                  }),
                  (0, W.jsx)(`div`, {
                    role: `cell`,
                    className: `text-right flex`,
                    children: n?.amount
                      ? (0, W.jsx)(Rt, { data: n, className: `text-h5` })
                      : `-`,
                  }),
                ],
              }),
              r &&
                (0, W.jsxs)(`div`, {
                  role: `row`,
                  className: `flex text-sm text-aloe mt-0.5`,
                  children: [
                    (0, W.jsx)(b, { name: `discount`, className: `w-5 h-5` }),
                    (0, W.jsx)(`span`, {
                      role: `rowheader`,
                      className: `ml-1.5`,
                      children: `ส่วนลด`,
                    }),
                    (0, W.jsxs)(`div`, {
                      role: `cell`,
                      className: `flex ml-1`,
                      children: [
                        (0, W.jsx)(`span`, {
                          "aria-hidden": `true`,
                          children: `−`,
                        }),
                        (0, W.jsx)(Rt, { data: r }),
                      ],
                    }),
                  ],
                }),
            ],
          }),
          (0, W.jsx)(`div`, {
            className: `text-right text-middle-gray`,
            children: (0, W.jsx)(`span`, {
              children: `คำนวณภาษีในขั้นตอนชำระเงิน`,
            }),
          }),
        ],
      }),
      i
        ? (0, W.jsxs)(`div`, {
            className: `flex flex-col gap-3 mb-7 md:mb-0 px-4 py-4 md:px-6 md:py-3`,
            children: [
              (0, W.jsx)(oi, {
                checkoutUrl: e.checkoutUrl,
                children: `ชำระเงิน`,
              }),
              s &&
                (0, W.jsx)(wt, {
                  width: `100%`,
                  variantIds: a,
                  className: `w-full`,
                }),
            ],
          })
        : (0, W.jsx)(`div`, {
            className: `mb-7 md:mb-0 px-4 py-4 md:px-6 md:py-3`,
            children: (0, W.jsx)(Pt, {
              appearance: `purple`,
              disabled: !0,
              className: `w-full`,
              children: `ชำระเงิน`,
            }),
          }),
    ],
  });
}
function oi({ children: e, checkoutUrl: t }) {
  return t
    ? (0, W.jsx)(`a`, {
        href: t,
        target: `_self`,
        className: `w-full block`,
        children: (0, W.jsx)(Pt, {
          className: `w-full`,
          appearance: `purple`,
          children: e,
        }),
      })
    : null;
}
function si({ cart: e }) {
  if (!e?.cost?.subtotalAmount) return null;
  let t = Number(e.cost.subtotalAmount.amount),
    n = (e.discountAllocations || []).reduce((e, t) => {
      let n = t?.discountedAmount?.amount;
      return n ? e + Number(n) : e;
    }, 0),
    r = t - n;
  return {
    subtotalAfterDiscountAmount: {
      ...e.cost.subtotalAmount,
      amount: Math.max(0, r).toFixed(2),
    },
    discountAmount:
      n > 0
        ? {
            amount: n.toFixed(2),
            currencyCode: e.cost.subtotalAmount.currencyCode,
          }
        : null,
  };
}
function ci() {
  let { closeCart: e } = Wt();
  function t() {
    e();
  }
  return (0, W.jsxs)(`div`, {
    className: `flex flex-col justify-center items-center h-full gap-y-8`,
    children: [
      (0, W.jsxs)(`div`, {
        children: [
          (0, W.jsx)(`h3`, {
            className: `text-h3 mb-2`,
            children: `ยังไม่มีสินค้าในตะกร้า`,
          }),
          (0, W.jsx)(`p`, {
            className: `text-center`,
            children: `ยังเลือกไม่ถูกใช่ไหม?`,
          }),
        ],
      }),
      (0, W.jsx)(Pt, {
        appearance: `purple`,
        onClick: t,
        children: `เลือกซื้อสินค้าต่อ`,
      }),
    ],
  });
}
function li(e) {
  let t =
    e.merchandise.product.purchaseQuantityLimit &&
    parseInt(e.merchandise.product.purchaseQuantityLimit.value);
  return !(!t || !e.quantity || t >= e.quantity);
}
function ui({
  isOpen: e,
  onClose: t,
  title: n,
  openFrom: r = `right`,
  children: i,
}) {
  let a = { right: `translate-x-full`, left: `-translate-x-full` };
  return (0, W.jsx)(Mn, {
    appear: !0,
    show: e,
    as: G.Fragment,
    children: (0, W.jsxs)($n, {
      as: `div`,
      onClose: t,
      className: `fixed inset-0 z-100 flex items-end justify-center sm:items-center sm:justify-end`,
      children: [
        (0, W.jsx)(Mn.Child, {
          as: G.Fragment,
          enter: `ease-out duration-300`,
          enterFrom: `opacity-0 left-0`,
          enterTo: `opacity-100`,
          leave: `ease-in duration-200`,
          leaveFrom: `opacity-100`,
          leaveTo: `opacity-0`,
          children: (0, W.jsx)(`div`, {
            className: `fixed inset-0 bg-black/50 backdrop-blur-[20px]`,
          }),
        }),
        (0, W.jsx)(Mn.Child, {
          as: G.Fragment,
          enter: `transform transition ease-in-out duration-300`,
          enterFrom: a[r],
          enterTo: `translate-x-0`,
          leave: `transform transition ease-in-out duration-300`,
          leaveFrom: `translate-x-0`,
          leaveTo: a[r],
          children: (0, W.jsxs)($n.Panel, {
            className: `flex flex-col fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-black text-off-white h-full`,
            children: [
              (0, W.jsxs)(`header`, {
                className: `shrink-0 h-[60px] md:h-[70px] px-6 flex justify-between items-center border-b border-dark-gray`,
                children: [
                  n !== null &&
                    (0, W.jsx)($n.Title, {
                      children: (0, W.jsx)(`span`, {
                        className: `text-h6`,
                        children: n,
                      }),
                    }),
                  (0, W.jsxs)(`button`, {
                    className: `text-off-white hover:text-gray-300`,
                    onClick: t,
                    children: [
                      (0, W.jsx)(`span`, {
                        className: `sr-only`,
                        children: `ปิด`,
                      }),
                      (0, W.jsx)(b, { name: `close`, className: `w-4` }),
                    ],
                  }),
                ],
              }),
              i,
            ],
          }),
        }),
      ],
    }),
  });
}
function di({ isModalOpen: e, closeModal: t, children: n, darkMode: r }) {
  return (0, W.jsx)(Mn, {
    appear: !0,
    show: e,
    as: G.Fragment,
    children: (0, W.jsxs)($n, {
      as: `div`,
      className: `relative z-100`,
      onClose: t,
      children: [
        (0, W.jsx)(K, {
          children: (0, W.jsx)(`div`, {
            className: `fixed inset-0 bg-black/50 backdrop-blur-[20px] transition duration-300 ease-out data-closed:opacity-0`,
          }),
        }),
        (0, W.jsx)(`div`, {
          className: `fixed inset-0`,
          children: (0, W.jsx)(`div`, {
            className: `flex min-h-full justify-center items-center`,
            children: (0, W.jsx)(K, {
              children: (0, W.jsx)(Xn, {
                className: `modal relative w-full max-w-max rounded-xl overflow-visible transition duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0 ${r ? `text-off-white` : `text-black`}`,
                children: n,
              }),
            }),
          }),
        }),
      ],
    }),
  });
}
typeof window < `u` && window.document && window.document.createElement;
function fi(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (r) {
    if ((e?.(r), n === !1 || !r.defaultPrevented)) return t?.(r);
  };
}
function pi(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
function mi(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = pi(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : pi(e[t], null);
        }
      };
  };
}
function hi(...e) {
  return G.useCallback(mi(...e), e);
}
function gi(e, t) {
  let n = G.createContext(t),
    r = (e) => {
      let { children: t, ...r } = e,
        i = G.useMemo(() => r, Object.values(r));
      return (0, W.jsx)(n.Provider, { value: i, children: t });
    };
  r.displayName = e + `Provider`;
  function i(r) {
    let i = G.useContext(n);
    if (i) return i;
    if (t !== void 0) return t;
    throw Error(`\`${r}\` must be used within \`${e}\``);
  }
  return [r, i];
}
function _i(e, t = []) {
  let n = [];
  function r(t, r) {
    let i = G.createContext(r),
      a = n.length;
    n = [...n, r];
    let o = (t) => {
      let { scope: n, children: r, ...o } = t,
        s = n?.[e]?.[a] || i,
        c = G.useMemo(() => o, Object.values(o));
      return (0, W.jsx)(s.Provider, { value: c, children: r });
    };
    o.displayName = t + `Provider`;
    function s(n, o) {
      let s = o?.[e]?.[a] || i,
        c = G.useContext(s);
      if (c) return c;
      if (r !== void 0) return r;
      throw Error(`\`${n}\` must be used within \`${t}\``);
    }
    return [o, s];
  }
  let i = () => {
    let t = n.map((e) => G.createContext(e));
    return function (n) {
      let r = n?.[e] || t;
      return G.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: r } }), [n, r]);
    };
  };
  return ((i.scopeName = e), [r, vi(i, ...t)]);
}
function vi(...e) {
  let t = e[0];
  if (e.length === 1) return t;
  let n = () => {
    let n = e.map((e) => ({ useScope: e(), scopeName: e.scopeName }));
    return function (e) {
      let r = n.reduce((t, { useScope: n, scopeName: r }) => {
        let i = n(e)[`__scope${r}`];
        return { ...t, ...i };
      }, {});
      return G.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
    };
  };
  return ((n.scopeName = t.scopeName), n);
}
var yi = globalThis?.document ? G.useLayoutEffect : () => {},
  bi = G.useId || (() => void 0),
  xi = 0;
function Si(e) {
  let [t, n] = G.useState(bi());
  return (
    yi(() => {
      e || n((e) => e ?? String(xi++));
    }, [e]),
    e || (t ? `radix-${t}` : ``)
  );
}
var Ci = G.useInsertionEffect || yi;
function wi({ prop: e, defaultProp: t, onChange: n = () => {}, caller: r }) {
  let [i, a, o] = Ti({ defaultProp: t, onChange: n }),
    s = e !== void 0,
    c = s ? e : i;
  {
    let t = G.useRef(e !== void 0);
    G.useEffect(() => {
      let e = t.current;
      (e !== s &&
        console.warn(
          `${r} is changing from ${e ? `controlled` : `uncontrolled`} to ${s ? `controlled` : `uncontrolled`}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
        ),
        (t.current = s));
    }, [s, r]);
  }
  return [
    c,
    G.useCallback(
      (t) => {
        if (s) {
          let n = Ei(t) ? t(e) : t;
          n !== e && o.current?.(n);
        } else a(t);
      },
      [s, e, a, o],
    ),
  ];
}
function Ti({ defaultProp: e, onChange: t }) {
  let [n, r] = G.useState(e),
    i = G.useRef(n),
    a = G.useRef(t);
  return (
    Ci(() => {
      a.current = t;
    }, [t]),
    G.useEffect(() => {
      i.current !== n && (a.current?.(n), (i.current = n));
    }, [n, i]),
    [n, r, a]
  );
}
function Ei(e) {
  return typeof e == `function`;
}
var Di = e(_(), 1);
function Oi(e) {
  let t = ki(e),
    n = G.forwardRef((e, n) => {
      let { children: r, ...i } = e,
        a = G.Children.toArray(r),
        o = a.find(ji);
      if (o) {
        let e = o.props.children,
          r = a.map((t) =>
            t === o
              ? G.Children.count(e) > 1
                ? G.Children.only(null)
                : G.isValidElement(e)
                  ? e.props.children
                  : null
              : t,
          );
        return (0, W.jsx)(t, {
          ...i,
          ref: n,
          children: G.isValidElement(e) ? G.cloneElement(e, void 0, r) : null,
        });
      }
      return (0, W.jsx)(t, { ...i, ref: n, children: r });
    });
  return ((n.displayName = `${e}.Slot`), n);
}
function ki(e) {
  let t = G.forwardRef((e, t) => {
    let { children: n, ...r } = e;
    if (G.isValidElement(n)) {
      let e = Ni(n),
        i = Mi(r, n.props);
      return (
        n.type !== G.Fragment && (i.ref = t ? mi(t, e) : e),
        G.cloneElement(n, i)
      );
    }
    return G.Children.count(n) > 1 ? G.Children.only(null) : null;
  });
  return ((t.displayName = `${e}.SlotClone`), t);
}
var Ai = Symbol(`radix.slottable`);
function ji(e) {
  return (
    G.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === Ai
  );
}
function Mi(e, t) {
  let n = { ...t };
  for (let r in t) {
    let i = e[r],
      a = t[r];
    /^on[A-Z]/.test(r)
      ? i && a
        ? (n[r] = (...e) => {
            let t = a(...e);
            return (i(...e), t);
          })
        : i && (n[r] = i)
      : r === `style`
        ? (n[r] = { ...i, ...a })
        : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `));
  }
  return { ...e, ...n };
}
function Ni(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
var q = [
  `a`,
  `button`,
  `div`,
  `form`,
  `h2`,
  `h3`,
  `img`,
  `input`,
  `label`,
  `li`,
  `nav`,
  `ol`,
  `p`,
  `select`,
  `span`,
  `svg`,
  `ul`,
].reduce((e, t) => {
  let n = Oi(`Primitive.${t}`),
    r = G.forwardRef((e, r) => {
      let { asChild: i, ...a } = e,
        o = i ? n : t;
      return (
        typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0),
        (0, W.jsx)(o, { ...a, ref: r })
      );
    });
  return ((r.displayName = `Primitive.${t}`), { ...e, [t]: r });
}, {});
function Pi(e, t) {
  e && Di.flushSync(() => e.dispatchEvent(t));
}
function Fi(e) {
  let t = G.useRef(e);
  return (
    G.useEffect(() => {
      t.current = e;
    }),
    G.useMemo(
      () =>
        (...e) =>
          t.current?.(...e),
      [],
    )
  );
}
function Ii(e, t = globalThis?.document) {
  let n = Fi(e);
  G.useEffect(() => {
    let e = (e) => {
      e.key === `Escape` && n(e);
    };
    return (
      t.addEventListener(`keydown`, e, { capture: !0 }),
      () => t.removeEventListener(`keydown`, e, { capture: !0 })
    );
  }, [n, t]);
}
var Li = `DismissableLayer`,
  Ri = `dismissableLayer.update`,
  zi = `dismissableLayer.pointerDownOutside`,
  Bi = `dismissableLayer.focusOutside`,
  Vi,
  Hi = G.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  Ui = G.forwardRef((e, t) => {
    let {
        disableOutsidePointerEvents: n = !1,
        onEscapeKeyDown: r,
        onPointerDownOutside: i,
        onFocusOutside: a,
        onInteractOutside: o,
        onDismiss: s,
        ...c
      } = e,
      l = G.useContext(Hi),
      [u, d] = G.useState(null),
      f = u?.ownerDocument ?? globalThis?.document,
      [, p] = G.useState({}),
      m = hi(t, (e) => d(e)),
      h = Array.from(l.layers),
      [g] = [...l.layersWithOutsidePointerEventsDisabled].slice(-1),
      _ = h.indexOf(g),
      v = u ? h.indexOf(u) : -1,
      y = l.layersWithOutsidePointerEventsDisabled.size > 0,
      b = v >= _,
      x = Ki((e) => {
        let t = e.target,
          n = [...l.branches].some((e) => e.contains(t));
        !b || n || (i?.(e), o?.(e), e.defaultPrevented || s?.());
      }, f),
      S = qi((e) => {
        let t = e.target;
        [...l.branches].some((e) => e.contains(t)) ||
          (a?.(e), o?.(e), e.defaultPrevented || s?.());
      }, f);
    return (
      Ii((e) => {
        v === l.layers.size - 1 &&
          (r?.(e), !e.defaultPrevented && s && (e.preventDefault(), s()));
      }, f),
      G.useEffect(() => {
        if (u)
          return (
            n &&
              (l.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Vi = f.body.style.pointerEvents),
                (f.body.style.pointerEvents = `none`)),
              l.layersWithOutsidePointerEventsDisabled.add(u)),
            l.layers.add(u),
            Ji(),
            () => {
              n &&
                l.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (f.body.style.pointerEvents = Vi);
            }
          );
      }, [u, f, n, l]),
      G.useEffect(
        () => () => {
          u &&
            (l.layers.delete(u),
            l.layersWithOutsidePointerEventsDisabled.delete(u),
            Ji());
        },
        [u, l],
      ),
      G.useEffect(() => {
        let e = () => p({});
        return (
          document.addEventListener(Ri, e),
          () => document.removeEventListener(Ri, e)
        );
      }, []),
      (0, W.jsx)(q.div, {
        ...c,
        ref: m,
        style: {
          pointerEvents: y ? (b ? `auto` : `none`) : void 0,
          ...e.style,
        },
        onFocusCapture: fi(e.onFocusCapture, S.onFocusCapture),
        onBlurCapture: fi(e.onBlurCapture, S.onBlurCapture),
        onPointerDownCapture: fi(
          e.onPointerDownCapture,
          x.onPointerDownCapture,
        ),
      })
    );
  });
Ui.displayName = Li;
var Wi = `DismissableLayerBranch`,
  Gi = G.forwardRef((e, t) => {
    let n = G.useContext(Hi),
      r = G.useRef(null),
      i = hi(t, r);
    return (
      G.useEffect(() => {
        let e = r.current;
        if (e)
          return (
            n.branches.add(e),
            () => {
              n.branches.delete(e);
            }
          );
      }, [n.branches]),
      (0, W.jsx)(q.div, { ...e, ref: i })
    );
  });
Gi.displayName = Wi;
function Ki(e, t = globalThis?.document) {
  let n = Fi(e),
    r = G.useRef(!1),
    i = G.useRef(() => {});
  return (
    G.useEffect(() => {
      let e = (e) => {
          if (e.target && !r.current) {
            let r = function () {
                Yi(zi, n, a, { discrete: !0 });
              },
              a = { originalEvent: e };
            e.pointerType === `touch`
              ? (t.removeEventListener(`click`, i.current),
                (i.current = r),
                t.addEventListener(`click`, i.current, { once: !0 }))
              : r();
          } else t.removeEventListener(`click`, i.current);
          r.current = !1;
        },
        a = window.setTimeout(() => {
          t.addEventListener(`pointerdown`, e);
        }, 0);
      return () => {
        (window.clearTimeout(a),
          t.removeEventListener(`pointerdown`, e),
          t.removeEventListener(`click`, i.current));
      };
    }, [t, n]),
    { onPointerDownCapture: () => (r.current = !0) }
  );
}
function qi(e, t = globalThis?.document) {
  let n = Fi(e),
    r = G.useRef(!1);
  return (
    G.useEffect(() => {
      let e = (e) => {
        e.target &&
          !r.current &&
          Yi(Bi, n, { originalEvent: e }, { discrete: !1 });
      };
      return (
        t.addEventListener(`focusin`, e),
        () => t.removeEventListener(`focusin`, e)
      );
    }, [t, n]),
    {
      onFocusCapture: () => (r.current = !0),
      onBlurCapture: () => (r.current = !1),
    }
  );
}
function Ji() {
  let e = new CustomEvent(Ri);
  document.dispatchEvent(e);
}
function Yi(e, t, n, { discrete: r }) {
  let i = n.originalEvent.target,
    a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  (t && i.addEventListener(e, t, { once: !0 }),
    r ? Pi(i, a) : i.dispatchEvent(a));
}
var Xi = `focusScope.autoFocusOnMount`,
  Zi = `focusScope.autoFocusOnUnmount`,
  Qi = { bubbles: !1, cancelable: !0 },
  $i = `FocusScope`,
  ea = G.forwardRef((e, t) => {
    let {
        loop: n = !1,
        trapped: r = !1,
        onMountAutoFocus: i,
        onUnmountAutoFocus: a,
        ...o
      } = e,
      [s, c] = G.useState(null),
      l = Fi(i),
      u = Fi(a),
      d = G.useRef(null),
      f = hi(t, (e) => c(e)),
      p = G.useRef({
        paused: !1,
        pause() {
          this.paused = !0;
        },
        resume() {
          this.paused = !1;
        },
      }).current;
    (G.useEffect(() => {
      if (r) {
        let e = function (e) {
            if (p.paused || !s) return;
            let t = e.target;
            s.contains(t) ? (d.current = t) : J(d.current, { select: !0 });
          },
          t = function (e) {
            if (p.paused || !s) return;
            let t = e.relatedTarget;
            t !== null && (s.contains(t) || J(d.current, { select: !0 }));
          },
          n = function (e) {
            if (document.activeElement === document.body)
              for (let t of e) t.removedNodes.length > 0 && J(s);
          };
        (document.addEventListener(`focusin`, e),
          document.addEventListener(`focusout`, t));
        let r = new MutationObserver(n);
        return (
          s && r.observe(s, { childList: !0, subtree: !0 }),
          () => {
            (document.removeEventListener(`focusin`, e),
              document.removeEventListener(`focusout`, t),
              r.disconnect());
          }
        );
      }
    }, [r, s, p.paused]),
      G.useEffect(() => {
        if (s) {
          sa.add(p);
          let e = document.activeElement;
          if (!s.contains(e)) {
            let t = new CustomEvent(Xi, Qi);
            (s.addEventListener(Xi, l),
              s.dispatchEvent(t),
              t.defaultPrevented ||
                (ta(ua(ra(s)), { select: !0 }),
                document.activeElement === e && J(s)));
          }
          return () => {
            (s.removeEventListener(Xi, l),
              setTimeout(() => {
                let t = new CustomEvent(Zi, Qi);
                (s.addEventListener(Zi, u),
                  s.dispatchEvent(t),
                  t.defaultPrevented || J(e ?? document.body, { select: !0 }),
                  s.removeEventListener(Zi, u),
                  sa.remove(p));
              }, 0));
          };
        }
      }, [s, l, u, p]));
    let m = G.useCallback(
      (e) => {
        if ((!n && !r) || p.paused) return;
        let t = e.key === `Tab` && !e.altKey && !e.ctrlKey && !e.metaKey,
          i = document.activeElement;
        if (t && i) {
          let t = e.currentTarget,
            [r, a] = na(t);
          r && a
            ? !e.shiftKey && i === a
              ? (e.preventDefault(), n && J(r, { select: !0 }))
              : e.shiftKey &&
                i === r &&
                (e.preventDefault(), n && J(a, { select: !0 }))
            : i === t && e.preventDefault();
        }
      },
      [n, r, p.paused],
    );
    return (0, W.jsx)(q.div, { tabIndex: -1, ...o, ref: f, onKeyDown: m });
  });
ea.displayName = $i;
function ta(e, { select: t = !1 } = {}) {
  let n = document.activeElement;
  for (let r of e)
    if ((J(r, { select: t }), document.activeElement !== n)) return;
}
function na(e) {
  let t = ra(e);
  return [ia(t, e), ia(t.reverse(), e)];
}
function ra(e) {
  let t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (e) => {
        let t = e.tagName === `INPUT` && e.type === `hidden`;
        return e.disabled || e.hidden || t
          ? NodeFilter.FILTER_SKIP
          : e.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  for (; n.nextNode();) t.push(n.currentNode);
  return t;
}
function ia(e, t) {
  for (let n of e) if (!aa(n, { upTo: t })) return n;
}
function aa(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === `hidden`) return !0;
  for (; e;) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === `none`) return !0;
    e = e.parentElement;
  }
  return !1;
}
function oa(e) {
  return e instanceof HTMLInputElement && `select` in e;
}
function J(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    let n = document.activeElement;
    (e.focus({ preventScroll: !0 }), e !== n && oa(e) && t && e.select());
  }
}
var sa = ca();
function ca() {
  let e = [];
  return {
    add(t) {
      let n = e[0];
      (t !== n && n?.pause(), (e = la(e, t)), e.unshift(t));
    },
    remove(t) {
      ((e = la(e, t)), e[0]?.resume());
    },
  };
}
function la(e, t) {
  let n = [...e],
    r = n.indexOf(t);
  return (r !== -1 && n.splice(r, 1), n);
}
function ua(e) {
  return e.filter((e) => e.tagName !== `A`);
}
var da = `Portal`,
  fa = G.forwardRef((e, t) => {
    let { container: n, ...r } = e,
      [i, a] = G.useState(!1);
    yi(() => a(!0), []);
    let o = n || (i && globalThis?.document?.body);
    return o ? Di.createPortal((0, W.jsx)(q.div, { ...r, ref: t }), o) : null;
  });
fa.displayName = da;
function pa(e, t) {
  return G.useReducer((e, n) => t[e][n] ?? e, e);
}
var ma = (e) => {
  let { present: t, children: n } = e,
    r = ha(t),
    i =
      typeof n == `function` ? n({ present: r.isPresent }) : G.Children.only(n),
    a = hi(r.ref, _a(i));
  return typeof n == `function` || r.isPresent
    ? G.cloneElement(i, { ref: a })
    : null;
};
ma.displayName = `Presence`;
function ha(e) {
  let [t, n] = G.useState(),
    r = G.useRef(null),
    i = G.useRef(e),
    a = G.useRef(`none`),
    [o, s] = pa(e ? `mounted` : `unmounted`, {
      mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` },
      unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
      unmounted: { MOUNT: `mounted` },
    });
  return (
    G.useEffect(() => {
      let e = ga(r.current);
      a.current = o === `mounted` ? e : `none`;
    }, [o]),
    yi(() => {
      let t = r.current,
        n = i.current;
      if (n !== e) {
        let r = a.current,
          o = ga(t);
        (e
          ? s(`MOUNT`)
          : o === `none` || t?.display === `none`
            ? s(`UNMOUNT`)
            : s(n && r !== o ? `ANIMATION_OUT` : `UNMOUNT`),
          (i.current = e));
      }
    }, [e, s]),
    yi(() => {
      if (t) {
        let e,
          n = t.ownerDocument.defaultView ?? window,
          o = (a) => {
            let o = ga(r.current).includes(CSS.escape(a.animationName));
            if (a.target === t && o && (s(`ANIMATION_END`), !i.current)) {
              let r = t.style.animationFillMode;
              ((t.style.animationFillMode = `forwards`),
                (e = n.setTimeout(() => {
                  t.style.animationFillMode === `forwards` &&
                    (t.style.animationFillMode = r);
                })));
            }
          },
          c = (e) => {
            e.target === t && (a.current = ga(r.current));
          };
        return (
          t.addEventListener(`animationstart`, c),
          t.addEventListener(`animationcancel`, o),
          t.addEventListener(`animationend`, o),
          () => {
            (n.clearTimeout(e),
              t.removeEventListener(`animationstart`, c),
              t.removeEventListener(`animationcancel`, o),
              t.removeEventListener(`animationend`, o));
          }
        );
      } else s(`ANIMATION_END`);
    }, [t, s]),
    {
      isPresent: [`mounted`, `unmountSuspended`].includes(o),
      ref: G.useCallback((e) => {
        ((r.current = e ? getComputedStyle(e) : null), n(e));
      }, []),
    }
  );
}
function ga(e) {
  return e?.animationName || `none`;
}
function _a(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
var va = 0;
function ya() {
  G.useEffect(() => {
    let e = document.querySelectorAll(`[data-radix-focus-guard]`);
    return (
      document.body.insertAdjacentElement(`afterbegin`, e[0] ?? ba()),
      document.body.insertAdjacentElement(`beforeend`, e[1] ?? ba()),
      va++,
      () => {
        (va === 1 &&
          document
            .querySelectorAll(`[data-radix-focus-guard]`)
            .forEach((e) => e.remove()),
          va--);
      }
    );
  }, []);
}
function ba() {
  let e = document.createElement(`span`);
  return (
    e.setAttribute(`data-radix-focus-guard`, ``),
    (e.tabIndex = 0),
    (e.style.outline = `none`),
    (e.style.opacity = `0`),
    (e.style.position = `fixed`),
    (e.style.pointerEvents = `none`),
    e
  );
}
var Y = function () {
  return (
    (Y =
      Object.assign ||
      function (e) {
        for (var t, n = 1, r = arguments.length; n < r; n++)
          for (var i in ((t = arguments[n]), t))
            Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
        return e;
      }),
    Y.apply(this, arguments)
  );
};
function xa(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) &&
      t.indexOf(r) < 0 &&
      (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == `function`)
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
        (n[r[i]] = e[r[i]]);
  return n;
}
function Sa(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, i = t.length, a; r < i; r++)
      (a || !(r in t)) &&
        ((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
  return e.concat(a || Array.prototype.slice.call(t));
}
var Ca = `right-scroll-bar-position`,
  wa = `width-before-scroll-bar`,
  Ta = `with-scroll-bars-hidden`,
  Ea = `--removed-body-scroll-bar-size`;
function Da(e, t) {
  return (typeof e == `function` ? e(t) : e && (e.current = t), e);
}
function Oa(e, t) {
  var n = (0, G.useState)(function () {
    return {
      value: e,
      callback: t,
      facade: {
        get current() {
          return n.value;
        },
        set current(e) {
          var t = n.value;
          t !== e && ((n.value = e), n.callback(e, t));
        },
      },
    };
  })[0];
  return ((n.callback = t), n.facade);
}
var ka = typeof window < `u` ? G.useLayoutEffect : G.useEffect,
  Aa = new WeakMap();
function ja(e, t) {
  var n = Oa(t || null, function (t) {
    return e.forEach(function (e) {
      return Da(e, t);
    });
  });
  return (
    ka(
      function () {
        var t = Aa.get(n);
        if (t) {
          var r = new Set(t),
            i = new Set(e),
            a = n.current;
          (r.forEach(function (e) {
            i.has(e) || Da(e, null);
          }),
            i.forEach(function (e) {
              r.has(e) || Da(e, a);
            }));
        }
        Aa.set(n, e);
      },
      [e],
    ),
    n
  );
}
function Ma(e) {
  return e;
}
function Na(e, t) {
  t === void 0 && (t = Ma);
  var n = [],
    r = !1;
  return {
    read: function () {
      if (r)
        throw Error(
          "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
        );
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function (e) {
      var i = t(e, r);
      return (
        n.push(i),
        function () {
          n = n.filter(function (e) {
            return e !== i;
          });
        }
      );
    },
    assignSyncMedium: function (e) {
      for (r = !0; n.length;) {
        var t = n;
        ((n = []), t.forEach(e));
      }
      n = {
        push: function (t) {
          return e(t);
        },
        filter: function () {
          return n;
        },
      };
    },
    assignMedium: function (e) {
      r = !0;
      var t = [];
      if (n.length) {
        var i = n;
        ((n = []), i.forEach(e), (t = n));
      }
      var a = function () {
          var n = t;
          ((t = []), n.forEach(e));
        },
        o = function () {
          return Promise.resolve().then(a);
        };
      (o(),
        (n = {
          push: function (e) {
            (t.push(e), o());
          },
          filter: function (e) {
            return ((t = t.filter(e)), n);
          },
        }));
    },
  };
}
function Pa(e) {
  e === void 0 && (e = {});
  var t = Na(null);
  return ((t.options = Y({ async: !0, ssr: !1 }, e)), t);
}
var Fa = function (e) {
  var t = e.sideCar,
    n = xa(e, [`sideCar`]);
  if (!t)
    throw Error(
      "Sidecar: please provide `sideCar` property to import the right car",
    );
  var r = t.read();
  if (!r) throw Error(`Sidecar medium not found`);
  return G.createElement(r, Y({}, n));
};
Fa.isSideCarExport = !0;
function Ia(e, t) {
  return (e.useMedium(t), Fa);
}
var La = Pa(),
  Ra = function () {},
  za = G.forwardRef(function (e, t) {
    var n = G.useRef(null),
      r = G.useState({
        onScrollCapture: Ra,
        onWheelCapture: Ra,
        onTouchMoveCapture: Ra,
      }),
      i = r[0],
      a = r[1],
      o = e.forwardProps,
      s = e.children,
      c = e.className,
      l = e.removeScrollBar,
      u = e.enabled,
      d = e.shards,
      f = e.sideCar,
      p = e.noRelative,
      m = e.noIsolation,
      h = e.inert,
      g = e.allowPinchZoom,
      _ = e.as,
      v = _ === void 0 ? `div` : _,
      y = e.gapMode,
      b = xa(e, [
        `forwardProps`,
        `children`,
        `className`,
        `removeScrollBar`,
        `enabled`,
        `shards`,
        `sideCar`,
        `noRelative`,
        `noIsolation`,
        `inert`,
        `allowPinchZoom`,
        `as`,
        `gapMode`,
      ]),
      x = f,
      S = ja([n, t]),
      C = Y(Y({}, b), i);
    return G.createElement(
      G.Fragment,
      null,
      u &&
        G.createElement(x, {
          sideCar: La,
          removeScrollBar: l,
          shards: d,
          noRelative: p,
          noIsolation: m,
          inert: h,
          setCallbacks: a,
          allowPinchZoom: !!g,
          lockRef: n,
          gapMode: y,
        }),
      o
        ? G.cloneElement(G.Children.only(s), Y(Y({}, C), { ref: S }))
        : G.createElement(v, Y({}, C, { className: c, ref: S }), s),
    );
  });
((za.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }),
  (za.classNames = { fullWidth: wa, zeroRight: Ca }));
var Ba,
  Va = function () {
    if (Ba) return Ba;
    if (typeof __webpack_nonce__ < `u`) return __webpack_nonce__;
  };
function Ha() {
  if (!document) return null;
  var e = document.createElement(`style`);
  e.type = `text/css`;
  var t = Va();
  return (t && e.setAttribute(`nonce`, t), e);
}
function Ua(e, t) {
  e.styleSheet
    ? (e.styleSheet.cssText = t)
    : e.appendChild(document.createTextNode(t));
}
function Wa(e) {
  (document.head || document.getElementsByTagName(`head`)[0]).appendChild(e);
}
var Ga = function () {
    var e = 0,
      t = null;
    return {
      add: function (n) {
        (e == 0 && (t = Ha()) && (Ua(t, n), Wa(t)), e++);
      },
      remove: function () {
        (e--,
          !e && t && (t.parentNode && t.parentNode.removeChild(t), (t = null)));
      },
    };
  },
  Ka = function () {
    var e = Ga();
    return function (t, n) {
      G.useEffect(
        function () {
          return (
            e.add(t),
            function () {
              e.remove();
            }
          );
        },
        [t && n],
      );
    };
  },
  qa = function () {
    var e = Ka();
    return function (t) {
      var n = t.styles,
        r = t.dynamic;
      return (e(n, r), null);
    };
  },
  Ja = { left: 0, top: 0, right: 0, gap: 0 },
  Ya = function (e) {
    return parseInt(e || ``, 10) || 0;
  },
  Xa = function (e) {
    var t = window.getComputedStyle(document.body),
      n = t[e === `padding` ? `paddingLeft` : `marginLeft`],
      r = t[e === `padding` ? `paddingTop` : `marginTop`],
      i = t[e === `padding` ? `paddingRight` : `marginRight`];
    return [Ya(n), Ya(r), Ya(i)];
  },
  Za = function (e) {
    if ((e === void 0 && (e = `margin`), typeof window > `u`)) return Ja;
    var t = Xa(e),
      n = document.documentElement.clientWidth,
      r = window.innerWidth;
    return {
      left: t[0],
      top: t[1],
      right: t[2],
      gap: Math.max(0, r - n + t[2] - t[0]),
    };
  },
  Qa = qa(),
  $a = `data-scroll-locked`,
  eo = function (e, t, n, r) {
    var i = e.left,
      a = e.top,
      o = e.right,
      s = e.gap;
    return (
      n === void 0 && (n = `margin`),
      `
  .${Ta} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${$a}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
      t && `position: relative ${r};`,
      n === `margin` &&
        `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
      n === `padding` && `padding-right: ${s}px ${r};`,
    ]
      .filter(Boolean)
      .join(``)}
  }
  
  .${Ca} {
    right: ${s}px ${r};
  }
  
  .${wa} {
    margin-right: ${s}px ${r};
  }
  
  .${Ca} .${Ca} {
    right: 0 ${r};
  }
  
  .${wa} .${wa} {
    margin-right: 0 ${r};
  }
  
  body[${$a}] {
    ${Ea}: ${s}px;
  }
`
    );
  },
  to = function () {
    var e = parseInt(
      document.body.getAttribute(`data-scroll-locked`) || `0`,
      10,
    );
    return isFinite(e) ? e : 0;
  },
  no = function () {
    G.useEffect(function () {
      return (
        document.body.setAttribute($a, (to() + 1).toString()),
        function () {
          var e = to() - 1;
          e <= 0
            ? document.body.removeAttribute($a)
            : document.body.setAttribute($a, e.toString());
        }
      );
    }, []);
  },
  ro = function (e) {
    var t = e.noRelative,
      n = e.noImportant,
      r = e.gapMode,
      i = r === void 0 ? `margin` : r;
    no();
    var a = G.useMemo(
      function () {
        return Za(i);
      },
      [i],
    );
    return G.createElement(Qa, { styles: eo(a, !t, i, n ? `` : `!important`) });
  },
  io = !1;
if (typeof window < `u`)
  try {
    var ao = Object.defineProperty({}, "passive", {
      get: function () {
        return ((io = !0), !0);
      },
    });
    (window.addEventListener(`test`, ao, ao),
      window.removeEventListener(`test`, ao, ao));
  } catch {
    io = !1;
  }
var oo = io ? { passive: !1 } : !1,
  so = function (e) {
    return e.tagName === `TEXTAREA`;
  },
  co = function (e, t) {
    if (!(e instanceof Element)) return !1;
    var n = window.getComputedStyle(e);
    return (
      n[t] !== `hidden` &&
      !(n.overflowY === n.overflowX && !so(e) && n[t] === `visible`)
    );
  },
  lo = function (e) {
    return co(e, `overflowY`);
  },
  uo = function (e) {
    return co(e, `overflowX`);
  },
  fo = function (e, t) {
    var n = t.ownerDocument,
      r = t;
    do {
      if (
        (typeof ShadowRoot < `u` && r instanceof ShadowRoot && (r = r.host),
        ho(e, r))
      ) {
        var i = go(e, r);
        if (i[1] > i[2]) return !0;
      }
      r = r.parentNode;
    } while (r && r !== n.body);
    return !1;
  },
  po = function (e) {
    return [e.scrollTop, e.scrollHeight, e.clientHeight];
  },
  mo = function (e) {
    return [e.scrollLeft, e.scrollWidth, e.clientWidth];
  },
  ho = function (e, t) {
    return e === `v` ? lo(t) : uo(t);
  },
  go = function (e, t) {
    return e === `v` ? po(t) : mo(t);
  },
  _o = function (e, t) {
    return e === `h` && t === `rtl` ? -1 : 1;
  },
  vo = function (e, t, n, r, i) {
    var a = _o(e, window.getComputedStyle(t).direction),
      o = a * r,
      s = n.target,
      c = t.contains(s),
      l = !1,
      u = o > 0,
      d = 0,
      f = 0;
    do {
      if (!s) break;
      var p = go(e, s),
        m = p[0],
        h = p[1] - p[2] - a * m;
      (m || h) && ho(e, s) && ((d += h), (f += m));
      var g = s.parentNode;
      s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
    } while ((!c && s !== document.body) || (c && (t.contains(s) || t === s)));
    return (
      ((u && ((i && Math.abs(d) < 1) || (!i && o > d))) ||
        (!u && ((i && Math.abs(f) < 1) || (!i && -o > f)))) &&
        (l = !0),
      l
    );
  },
  yo = function (e) {
    return `changedTouches` in e
      ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
      : [0, 0];
  },
  bo = function (e) {
    return [e.deltaX, e.deltaY];
  },
  xo = function (e) {
    return e && `current` in e ? e.current : e;
  },
  So = function (e, t) {
    return e[0] === t[0] && e[1] === t[1];
  },
  Co = function (e) {
    return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
  },
  wo = 0,
  To = [];
function Eo(e) {
  var t = G.useRef([]),
    n = G.useRef([0, 0]),
    r = G.useRef(),
    i = G.useState(wo++)[0],
    a = G.useState(qa)[0],
    o = G.useRef(e);
  (G.useEffect(
    function () {
      o.current = e;
    },
    [e],
  ),
    G.useEffect(
      function () {
        if (e.inert) {
          document.body.classList.add(`block-interactivity-${i}`);
          var t = Sa([e.lockRef.current], (e.shards || []).map(xo), !0).filter(
            Boolean,
          );
          return (
            t.forEach(function (e) {
              return e.classList.add(`allow-interactivity-${i}`);
            }),
            function () {
              (document.body.classList.remove(`block-interactivity-${i}`),
                t.forEach(function (e) {
                  return e.classList.remove(`allow-interactivity-${i}`);
                }));
            }
          );
        }
      },
      [e.inert, e.lockRef.current, e.shards],
    ));
  var s = G.useCallback(function (e, t) {
      if (
        (`touches` in e && e.touches.length === 2) ||
        (e.type === `wheel` && e.ctrlKey)
      )
        return !o.current.allowPinchZoom;
      var i = yo(e),
        a = n.current,
        s = `deltaX` in e ? e.deltaX : a[0] - i[0],
        c = `deltaY` in e ? e.deltaY : a[1] - i[1],
        l,
        u = e.target,
        d = Math.abs(s) > Math.abs(c) ? `h` : `v`;
      if (`touches` in e && d === `h` && u.type === `range`) return !1;
      var f = window.getSelection(),
        p = f && f.anchorNode;
      if (p && (p === u || p.contains(u))) return !1;
      var m = fo(d, u);
      if (!m) return !0;
      if ((m ? (l = d) : ((l = d === `v` ? `h` : `v`), (m = fo(d, u))), !m))
        return !1;
      if (
        (!r.current && `changedTouches` in e && (s || c) && (r.current = l), !l)
      )
        return !0;
      var h = r.current || l;
      return vo(h, t, e, h === `h` ? s : c, !0);
    }, []),
    c = G.useCallback(function (e) {
      var n = e;
      if (!(!To.length || To[To.length - 1] !== a)) {
        var r = `deltaY` in n ? bo(n) : yo(n),
          i = t.current.filter(function (e) {
            return (
              e.name === n.type &&
              (e.target === n.target || n.target === e.shadowParent) &&
              So(e.delta, r)
            );
          })[0];
        if (i && i.should) {
          n.cancelable && n.preventDefault();
          return;
        }
        if (!i) {
          var c = (o.current.shards || [])
            .map(xo)
            .filter(Boolean)
            .filter(function (e) {
              return e.contains(n.target);
            });
          (c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) &&
            n.cancelable &&
            n.preventDefault();
        }
      }
    }, []),
    l = G.useCallback(function (e, n, r, i) {
      var a = { name: e, delta: n, target: r, should: i, shadowParent: Do(r) };
      (t.current.push(a),
        setTimeout(function () {
          t.current = t.current.filter(function (e) {
            return e !== a;
          });
        }, 1));
    }, []),
    u = G.useCallback(function (e) {
      ((n.current = yo(e)), (r.current = void 0));
    }, []),
    d = G.useCallback(function (t) {
      l(t.type, bo(t), t.target, s(t, e.lockRef.current));
    }, []),
    f = G.useCallback(function (t) {
      l(t.type, yo(t), t.target, s(t, e.lockRef.current));
    }, []);
  G.useEffect(function () {
    return (
      To.push(a),
      e.setCallbacks({
        onScrollCapture: d,
        onWheelCapture: d,
        onTouchMoveCapture: f,
      }),
      document.addEventListener(`wheel`, c, oo),
      document.addEventListener(`touchmove`, c, oo),
      document.addEventListener(`touchstart`, u, oo),
      function () {
        ((To = To.filter(function (e) {
          return e !== a;
        })),
          document.removeEventListener(`wheel`, c, oo),
          document.removeEventListener(`touchmove`, c, oo),
          document.removeEventListener(`touchstart`, u, oo));
      }
    );
  }, []);
  var p = e.removeScrollBar,
    m = e.inert;
  return G.createElement(
    G.Fragment,
    null,
    m ? G.createElement(a, { styles: Co(i) }) : null,
    p
      ? G.createElement(ro, { noRelative: e.noRelative, gapMode: e.gapMode })
      : null,
  );
}
function Do(e) {
  for (var t = null; e !== null;)
    (e instanceof ShadowRoot && ((t = e.host), (e = e.host)),
      (e = e.parentNode));
  return t;
}
var Oo = Ia(La, Eo),
  ko = G.forwardRef(function (e, t) {
    return G.createElement(za, Y({}, e, { ref: t, sideCar: Oo }));
  });
ko.classNames = za.classNames;
var Ao = function (e) {
    return typeof document > `u`
      ? null
      : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
  },
  jo = new WeakMap(),
  Mo = new WeakMap(),
  No = {},
  Po = 0,
  Fo = function (e) {
    return e && (e.host || Fo(e.parentNode));
  },
  Io = function (e, t) {
    return t
      .map(function (t) {
        if (e.contains(t)) return t;
        var n = Fo(t);
        return n && e.contains(n)
          ? n
          : (console.error(
              `aria-hidden`,
              t,
              `in not contained inside`,
              e,
              `. Doing nothing`,
            ),
            null);
      })
      .filter(function (e) {
        return !!e;
      });
  },
  Lo = function (e, t, n, r) {
    var i = Io(t, Array.isArray(e) ? e : [e]);
    No[n] || (No[n] = new WeakMap());
    var a = No[n],
      o = [],
      s = new Set(),
      c = new Set(i),
      l = function (e) {
        !e || s.has(e) || (s.add(e), l(e.parentNode));
      };
    i.forEach(l);
    var u = function (e) {
      !e ||
        c.has(e) ||
        Array.prototype.forEach.call(e.children, function (e) {
          if (s.has(e)) u(e);
          else
            try {
              var t = e.getAttribute(r),
                i = t !== null && t !== `false`,
                c = (jo.get(e) || 0) + 1,
                l = (a.get(e) || 0) + 1;
              (jo.set(e, c),
                a.set(e, l),
                o.push(e),
                c === 1 && i && Mo.set(e, !0),
                l === 1 && e.setAttribute(n, `true`),
                i || e.setAttribute(r, `true`));
            } catch (t) {
              console.error(`aria-hidden: cannot operate on `, e, t);
            }
        });
    };
    return (
      u(t),
      s.clear(),
      Po++,
      function () {
        (o.forEach(function (e) {
          var t = jo.get(e) - 1,
            i = a.get(e) - 1;
          (jo.set(e, t),
            a.set(e, i),
            t || (Mo.has(e) || e.removeAttribute(r), Mo.delete(e)),
            i || e.removeAttribute(n));
        }),
          Po--,
          Po ||
            ((jo = new WeakMap()),
            (jo = new WeakMap()),
            (Mo = new WeakMap()),
            (No = {})));
      }
    );
  },
  Ro = function (e, t, n) {
    n === void 0 && (n = `data-aria-hidden`);
    var r = Array.from(Array.isArray(e) ? e : [e]),
      i = t || Ao(e);
    return i
      ? (r.push.apply(r, Array.from(i.querySelectorAll(`[aria-live], script`))),
        Lo(r, i, n, `aria-hidden`))
      : function () {
          return null;
        };
  },
  zo = `Dialog`,
  [Bo, Vo] = _i(zo),
  [Ho, X] = Bo(zo),
  Uo = (e) => {
    let {
        __scopeDialog: t,
        children: n,
        open: r,
        defaultOpen: i,
        onOpenChange: a,
        modal: o = !0,
      } = e,
      s = G.useRef(null),
      c = G.useRef(null),
      [l, u] = wi({ prop: r, defaultProp: i ?? !1, onChange: a, caller: zo });
    return (0, W.jsx)(Ho, {
      scope: t,
      triggerRef: s,
      contentRef: c,
      contentId: Si(),
      titleId: Si(),
      descriptionId: Si(),
      open: l,
      onOpenChange: u,
      onOpenToggle: G.useCallback(() => u((e) => !e), [u]),
      modal: o,
      children: n,
    });
  };
Uo.displayName = zo;
var Wo = `DialogTrigger`,
  Go = G.forwardRef((e, t) => {
    let { __scopeDialog: n, ...r } = e,
      i = X(Wo, n),
      a = hi(t, i.triggerRef);
    return (0, W.jsx)(q.button, {
      type: `button`,
      "aria-haspopup": `dialog`,
      "aria-expanded": i.open,
      "aria-controls": i.contentId,
      "data-state": ds(i.open),
      ...r,
      ref: a,
      onClick: fi(e.onClick, i.onOpenToggle),
    });
  });
Go.displayName = Wo;
var Ko = `DialogPortal`,
  [qo, Jo] = Bo(Ko, { forceMount: void 0 }),
  Yo = (e) => {
    let { __scopeDialog: t, forceMount: n, children: r, container: i } = e,
      a = X(Ko, t);
    return (0, W.jsx)(qo, {
      scope: t,
      forceMount: n,
      children: G.Children.map(r, (e) =>
        (0, W.jsx)(ma, {
          present: n || a.open,
          children: (0, W.jsx)(fa, { asChild: !0, container: i, children: e }),
        }),
      ),
    });
  };
Yo.displayName = Ko;
var Xo = `DialogOverlay`,
  Zo = G.forwardRef((e, t) => {
    let n = Jo(Xo, e.__scopeDialog),
      { forceMount: r = n.forceMount, ...i } = e,
      a = X(Xo, e.__scopeDialog);
    return a.modal
      ? (0, W.jsx)(ma, {
          present: r || a.open,
          children: (0, W.jsx)($o, { ...i, ref: t }),
        })
      : null;
  });
Zo.displayName = Xo;
var Qo = Oi(`DialogOverlay.RemoveScroll`),
  $o = G.forwardRef((e, t) => {
    let { __scopeDialog: n, ...r } = e,
      i = X(Xo, n);
    return (0, W.jsx)(ko, {
      as: Qo,
      allowPinchZoom: !0,
      shards: [i.contentRef],
      children: (0, W.jsx)(q.div, {
        "data-state": ds(i.open),
        ...r,
        ref: t,
        style: { pointerEvents: `auto`, ...r.style },
      }),
    });
  }),
  es = `DialogContent`,
  ts = G.forwardRef((e, t) => {
    let n = Jo(es, e.__scopeDialog),
      { forceMount: r = n.forceMount, ...i } = e,
      a = X(es, e.__scopeDialog);
    return (0, W.jsx)(ma, {
      present: r || a.open,
      children: a.modal
        ? (0, W.jsx)(ns, { ...i, ref: t })
        : (0, W.jsx)(rs, { ...i, ref: t }),
    });
  });
ts.displayName = es;
var ns = G.forwardRef((e, t) => {
    let n = X(es, e.__scopeDialog),
      r = G.useRef(null),
      i = hi(t, n.contentRef, r);
    return (
      G.useEffect(() => {
        let e = r.current;
        if (e) return Ro(e);
      }, []),
      (0, W.jsx)(is, {
        ...e,
        ref: i,
        trapFocus: n.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: fi(e.onCloseAutoFocus, (e) => {
          (e.preventDefault(), n.triggerRef.current?.focus());
        }),
        onPointerDownOutside: fi(e.onPointerDownOutside, (e) => {
          let t = e.detail.originalEvent,
            n = t.button === 0 && t.ctrlKey === !0;
          (t.button === 2 || n) && e.preventDefault();
        }),
        onFocusOutside: fi(e.onFocusOutside, (e) => e.preventDefault()),
      })
    );
  }),
  rs = G.forwardRef((e, t) => {
    let n = X(es, e.__scopeDialog),
      r = G.useRef(!1),
      i = G.useRef(!1);
    return (0, W.jsx)(is, {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: (t) => {
        (e.onCloseAutoFocus?.(t),
          t.defaultPrevented ||
            (r.current || n.triggerRef.current?.focus(), t.preventDefault()),
          (r.current = !1),
          (i.current = !1));
      },
      onInteractOutside: (t) => {
        (e.onInteractOutside?.(t),
          t.defaultPrevented ||
            ((r.current = !0),
            t.detail.originalEvent.type === `pointerdown` && (i.current = !0)));
        let a = t.target;
        (n.triggerRef.current?.contains(a) && t.preventDefault(),
          t.detail.originalEvent.type === `focusin` &&
            i.current &&
            t.preventDefault());
      },
    });
  }),
  is = G.forwardRef((e, t) => {
    let {
        __scopeDialog: n,
        trapFocus: r,
        onOpenAutoFocus: i,
        onCloseAutoFocus: a,
        ...o
      } = e,
      s = X(es, n),
      c = G.useRef(null),
      l = hi(t, c);
    return (
      ya(),
      (0, W.jsxs)(W.Fragment, {
        children: [
          (0, W.jsx)(ea, {
            asChild: !0,
            loop: !0,
            trapped: r,
            onMountAutoFocus: i,
            onUnmountAutoFocus: a,
            children: (0, W.jsx)(Ui, {
              role: `dialog`,
              id: s.contentId,
              "aria-describedby": s.descriptionId,
              "aria-labelledby": s.titleId,
              "data-state": ds(s.open),
              ...o,
              ref: l,
              onDismiss: () => s.onOpenChange(!1),
            }),
          }),
          (0, W.jsxs)(W.Fragment, {
            children: [
              (0, W.jsx)(hs, { titleId: s.titleId }),
              (0, W.jsx)(_s, { contentRef: c, descriptionId: s.descriptionId }),
            ],
          }),
        ],
      })
    );
  }),
  as = `DialogTitle`,
  os = G.forwardRef((e, t) => {
    let { __scopeDialog: n, ...r } = e,
      i = X(as, n);
    return (0, W.jsx)(q.h2, { id: i.titleId, ...r, ref: t });
  });
os.displayName = as;
var ss = `DialogDescription`,
  cs = G.forwardRef((e, t) => {
    let { __scopeDialog: n, ...r } = e,
      i = X(ss, n);
    return (0, W.jsx)(q.p, { id: i.descriptionId, ...r, ref: t });
  });
cs.displayName = ss;
var ls = `DialogClose`,
  us = G.forwardRef((e, t) => {
    let { __scopeDialog: n, ...r } = e,
      i = X(ls, n);
    return (0, W.jsx)(q.button, {
      type: `button`,
      ...r,
      ref: t,
      onClick: fi(e.onClick, () => i.onOpenChange(!1)),
    });
  });
us.displayName = ls;
function ds(e) {
  return e ? `open` : `closed`;
}
var fs = `DialogTitleWarning`,
  [ps, ms] = gi(fs, { contentName: es, titleName: as, docsSlug: `dialog` }),
  hs = ({ titleId: e }) => {
    let t = ms(fs),
      n = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
    return (
      G.useEffect(() => {
        e && (document.getElementById(e) || console.error(n));
      }, [n, e]),
      null
    );
  },
  gs = `DialogDescriptionWarning`,
  _s = ({ contentRef: e, descriptionId: t }) => {
    let n = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${ms(gs).contentName}}.`;
    return (
      G.useEffect(() => {
        let r = e.current?.getAttribute(`aria-describedby`);
        t && r && (document.getElementById(t) || console.warn(n));
      }, [n, e, t]),
      null
    );
  },
  vs = Uo,
  ys = Go,
  bs = Yo,
  xs = Zo,
  Ss = ts,
  Cs = os,
  ws = cs,
  Ts = us;
function Es(e) {
  if (!e || typeof document > `u`) return;
  let t = document.head || document.getElementsByTagName(`head`)[0],
    n = document.createElement(`style`);
  ((n.type = `text/css`),
    t.appendChild(n),
    n.styleSheet
      ? (n.styleSheet.cssText = e)
      : n.appendChild(document.createTextNode(e)));
}
var Ds = G.createContext({
    drawerRef: { current: null },
    overlayRef: { current: null },
    onPress: () => {},
    onRelease: () => {},
    onDrag: () => {},
    onNestedDrag: () => {},
    onNestedOpenChange: () => {},
    onNestedRelease: () => {},
    openProp: void 0,
    dismissible: !1,
    isOpen: !1,
    isDragging: !1,
    keyboardIsOpen: { current: !1 },
    snapPointsOffset: null,
    snapPoints: null,
    handleOnly: !1,
    modal: !1,
    shouldFade: !1,
    activeSnapPoint: null,
    onOpenChange: () => {},
    setActiveSnapPoint: () => {},
    closeDrawer: () => {},
    direction: `bottom`,
    shouldAnimate: { current: !0 },
    shouldScaleBackground: !1,
    setBackgroundColorOnScale: !0,
    noBodyStyles: !1,
    container: null,
    autoFocus: !1,
  }),
  Os = () => {
    let e = G.useContext(Ds);
    if (!e) throw Error(`useDrawerContext must be used within a Drawer.Root`);
    return e;
  };
Es(`[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32, .72, 0, 1);animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--initial-transform,100%),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--initial-transform,100%),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-animate=false]{animation:none!important}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32, .72, 0, 1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true])::after{content:'';position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]::after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]::after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]::after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]::after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not(
[data-state=closed]
){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:active,[data-vaul-handle]:hover{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover:hover) and (pointer:fine){[data-vaul-drawer]{user-select:none}}@media (pointer:fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{from{transform:translate3d(0,var(--initial-transform,100%),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToBottom{to{transform:translate3d(0,var(--initial-transform,100%),0)}}@keyframes slideFromTop{from{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToTop{to{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}}@keyframes slideFromLeft{from{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToLeft{to{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}}@keyframes slideFromRight{from{transform:translate3d(var(--initial-transform,100%),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToRight{to{transform:translate3d(var(--initial-transform,100%),0,0)}}`);
function ks() {
  let e = navigator.userAgent;
  return (
    typeof window < `u` &&
    ((/Firefox/.test(e) && /Mobile/.test(e)) || /FxiOS/.test(e))
  );
}
function As() {
  return Fs(/^Mac/);
}
function js() {
  return Fs(/^iPhone/);
}
function Ms() {
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function Ns() {
  return Fs(/^iPad/) || (As() && navigator.maxTouchPoints > 1);
}
function Ps() {
  return js() || Ns();
}
function Fs(e) {
  return typeof window < `u` && window.navigator != null
    ? e.test(window.navigator.platform)
    : void 0;
}
var Is = 24,
  Ls = typeof window < `u` ? G.useLayoutEffect : G.useEffect;
function Rs(...e) {
  return (...t) => {
    for (let n of e) typeof n == `function` && n(...t);
  };
}
var zs = typeof document < `u` && window.visualViewport;
function Bs(e) {
  let t = window.getComputedStyle(e);
  return /(auto|scroll)/.test(t.overflow + t.overflowX + t.overflowY);
}
function Vs(e) {
  for (Bs(e) && (e = e.parentElement); e && !Bs(e);) e = e.parentElement;
  return e || document.scrollingElement || document.documentElement;
}
var Hs = new Set([
    `checkbox`,
    `radio`,
    `range`,
    `color`,
    `file`,
    `image`,
    `button`,
    `submit`,
    `reset`,
  ]),
  Us = 0,
  Ws;
function Gs(e = {}) {
  let { isDisabled: t } = e;
  Ls(() => {
    if (!t)
      return (
        Us++,
        Us === 1 && Ps() && (Ws = Ks()),
        () => {
          (Us--, Us === 0 && Ws?.());
        }
      );
  }, [t]);
}
function Ks() {
  let e,
    t = 0,
    n = (n) => {
      ((e = Vs(n.target)),
        !(e === document.documentElement && e === document.body) &&
          (t = n.changedTouches[0].pageY));
    },
    r = (n) => {
      if (!e || e === document.documentElement || e === document.body) {
        n.preventDefault();
        return;
      }
      let r = n.changedTouches[0].pageY,
        i = e.scrollTop,
        a = e.scrollHeight - e.clientHeight;
      a !== 0 &&
        (((i <= 0 && r > t) || (i >= a && r < t)) && n.preventDefault(),
        (t = r));
    },
    i = (e) => {
      let t = e.target;
      Xs(t) &&
        t !== document.activeElement &&
        (e.preventDefault(),
        (t.style.transform = `translateY(-2000px)`),
        t.focus(),
        requestAnimationFrame(() => {
          t.style.transform = ``;
        }));
    },
    a = (e) => {
      let t = e.target;
      Xs(t) &&
        ((t.style.transform = `translateY(-2000px)`),
        requestAnimationFrame(() => {
          ((t.style.transform = ``),
            zs &&
              (zs.height < window.innerHeight
                ? requestAnimationFrame(() => {
                    Ys(t);
                  })
                : zs.addEventListener(`resize`, () => Ys(t), { once: !0 })));
        }));
    },
    o = () => {
      window.scrollTo(0, 0);
    },
    s = window.pageXOffset,
    c = window.pageYOffset,
    l = Rs(
      qs(
        document.documentElement,
        `paddingRight`,
        `${window.innerWidth - document.documentElement.clientWidth}px`,
      ),
    );
  window.scrollTo(0, 0);
  let u = Rs(
    Js(document, `touchstart`, n, { passive: !1, capture: !0 }),
    Js(document, `touchmove`, r, { passive: !1, capture: !0 }),
    Js(document, `touchend`, i, { passive: !1, capture: !0 }),
    Js(document, `focus`, a, !0),
    Js(window, `scroll`, o),
  );
  return () => {
    (l(), u(), window.scrollTo(s, c));
  };
}
function qs(e, t, n) {
  let r = e.style[t];
  return (
    (e.style[t] = n),
    () => {
      e.style[t] = r;
    }
  );
}
function Js(e, t, n, r) {
  return (
    e.addEventListener(t, n, r),
    () => {
      e.removeEventListener(t, n, r);
    }
  );
}
function Ys(e) {
  let t = document.scrollingElement || document.documentElement;
  for (; e && e !== t;) {
    let t = Vs(e);
    if (t !== document.documentElement && t !== document.body && t !== e) {
      let n = t.getBoundingClientRect().top,
        r = e.getBoundingClientRect().top;
      e.getBoundingClientRect().bottom >
        t.getBoundingClientRect().bottom + Is && (t.scrollTop += r - n);
    }
    e = t.parentElement;
  }
}
function Xs(e) {
  return (
    (e instanceof HTMLInputElement && !Hs.has(e.type)) ||
    e instanceof HTMLTextAreaElement ||
    (e instanceof HTMLElement && e.isContentEditable)
  );
}
function Zs(e, t) {
  typeof e == `function` ? e(t) : e != null && (e.current = t);
}
function Qs(...e) {
  return (t) => e.forEach((e) => Zs(e, t));
}
function $s(...e) {
  return G.useCallback(Qs(...e), e);
}
var ec = new WeakMap();
function Z(e, t, n = !1) {
  if (!e || !(e instanceof HTMLElement)) return;
  let r = {};
  (Object.entries(t).forEach(([t, n]) => {
    if (t.startsWith(`--`)) {
      e.style.setProperty(t, n);
      return;
    }
    ((r[t] = e.style[t]), (e.style[t] = n));
  }),
    !n && ec.set(e, r));
}
function tc(e, t) {
  if (!e || !(e instanceof HTMLElement)) return;
  let n = ec.get(e);
  n && (e.style[t] = n[t]);
}
var Q = (e) => {
  switch (e) {
    case `top`:
    case `bottom`:
      return !0;
    case `left`:
    case `right`:
      return !1;
    default:
      return e;
  }
};
function nc(e, t) {
  if (!e) return null;
  let n = window.getComputedStyle(e),
    r = n.transform || n.webkitTransform || n.mozTransform,
    i = r.match(/^matrix3d\((.+)\)$/);
  return i
    ? parseFloat(i[1].split(`, `)[Q(t) ? 13 : 12])
    : ((i = r.match(/^matrix\((.+)\)$/)),
      i ? parseFloat(i[1].split(`, `)[Q(t) ? 5 : 4]) : null);
}
function rc(e) {
  return 8 * (Math.log(e + 1) - 2);
}
function ic(e, t) {
  if (!e) return () => {};
  let n = e.style.cssText;
  return (
    Object.assign(e.style, t),
    () => {
      e.style.cssText = n;
    }
  );
}
var $ = { DURATION: 0.5, EASE: [0.32, 0.72, 0, 1] },
  ac = 0.4,
  oc = 0.25,
  sc = 100,
  cc = 8,
  lc = 16,
  uc = 26,
  dc = `vaul-dragging`;
function fc(e) {
  let t = G.useRef(e);
  return (
    G.useEffect(() => {
      t.current = e;
    }),
    G.useMemo(
      () =>
        (...e) =>
          t.current == null ? void 0 : t.current.call(t, ...e),
      [],
    )
  );
}
function pc({ defaultProp: e, onChange: t }) {
  let n = G.useState(e),
    [r] = n,
    i = G.useRef(r),
    a = fc(t);
  return (
    G.useEffect(() => {
      i.current !== r && (a(r), (i.current = r));
    }, [r, i, a]),
    n
  );
}
function mc({ prop: e, defaultProp: t, onChange: n = () => {} }) {
  let [r, i] = pc({ defaultProp: t, onChange: n }),
    a = e !== void 0,
    o = a ? e : r,
    s = fc(n);
  return [
    o,
    G.useCallback(
      (t) => {
        if (a) {
          let n = typeof t == `function` ? t(e) : t;
          n !== e && s(n);
        } else i(t);
      },
      [a, e, i, s],
    ),
  ];
}
function hc({
  activeSnapPointProp: e,
  setActiveSnapPointProp: t,
  snapPoints: n,
  drawerRef: r,
  overlayRef: i,
  fadeFromIndex: a,
  onSnapPointChange: o,
  direction: s = `bottom`,
  container: c,
  snapToSequentialPoint: l,
}) {
  let [u, d] = mc({ prop: e, defaultProp: n?.[0], onChange: t }),
    [f, p] = G.useState(
      typeof window < `u`
        ? { innerWidth: window.innerWidth, innerHeight: window.innerHeight }
        : void 0,
    );
  G.useEffect(() => {
    function e() {
      p({ innerWidth: window.innerWidth, innerHeight: window.innerHeight });
    }
    return (
      window.addEventListener(`resize`, e),
      () => window.removeEventListener(`resize`, e)
    );
  }, []);
  let m = G.useMemo(() => u === n?.[n.length - 1] || null, [n, u]),
    h = G.useMemo(() => n?.findIndex((e) => e === u) ?? null, [n, u]),
    g =
      (n && n.length > 0 && (a || a === 0) && !Number.isNaN(a) && n[a] === u) ||
      !n,
    _ = G.useMemo(() => {
      let e = c
        ? {
            width: c.getBoundingClientRect().width,
            height: c.getBoundingClientRect().height,
          }
        : typeof window < `u`
          ? { width: window.innerWidth, height: window.innerHeight }
          : { width: 0, height: 0 };
      return (
        n?.map((t) => {
          let n = typeof t == `string`,
            r = 0;
          if ((n && (r = parseInt(t, 10)), Q(s))) {
            let i = n ? r : f ? t * e.height : 0;
            return f ? (s === `bottom` ? e.height - i : -e.height + i) : i;
          }
          let i = n ? r : f ? t * e.width : 0;
          return f ? (s === `right` ? e.width - i : -e.width + i) : i;
        }) ?? []
      );
    }, [n, f, c]),
    v = G.useMemo(() => (h === null ? null : _?.[h]), [_, h]),
    y = G.useCallback(
      (e) => {
        let t = _?.findIndex((t) => t === e) ?? null;
        (o(t),
          Z(r.current, {
            transition: `transform ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
            transform: Q(s)
              ? `translate3d(0, ${e}px, 0)`
              : `translate3d(${e}px, 0, 0)`,
          }),
          _ && t !== _.length - 1 && a !== void 0 && t !== a && t < a
            ? Z(i.current, {
                transition: `opacity ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
                opacity: `0`,
              })
            : Z(i.current, {
                transition: `opacity ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
                opacity: `1`,
              }),
          d(n?.[Math.max(t, 0)]));
      },
      [r.current, n, _, a, i, d],
    );
  G.useEffect(() => {
    if (u || e) {
      let t = n?.findIndex((t) => t === e || t === u) ?? -1;
      _ && t !== -1 && typeof _[t] == `number` && y(_[t]);
    }
  }, [u, e, n, _, y]);
  function b({
    draggedDistance: e,
    closeDrawer: t,
    velocity: r,
    dismissible: o,
  }) {
    if (a === void 0) return;
    let c = s === `bottom` || s === `right` ? (v ?? 0) - e : (v ?? 0) + e,
      u = h === a - 1,
      d = h === 0,
      f = e > 0;
    if (
      (u &&
        Z(i.current, {
          transition: `opacity ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
        }),
      !l && r > 2 && !f)
    ) {
      o ? t() : y(_[0]);
      return;
    }
    if (!l && r > 2 && f && _ && n) {
      y(_[n.length - 1]);
      return;
    }
    let p = _?.reduce((e, t) =>
        typeof e != `number` || typeof t != `number`
          ? e
          : Math.abs(t - c) < Math.abs(e - c)
            ? t
            : e,
      ),
      g = Q(s) ? window.innerHeight : window.innerWidth;
    if (r > ac && Math.abs(e) < g * 0.4) {
      let e = f ? 1 : -1;
      if (e > 0 && m && n) {
        y(_[n.length - 1]);
        return;
      }
      if ((d && e < 0 && o && t(), h === null)) return;
      y(_[h + e]);
      return;
    }
    y(p);
  }
  function x({ draggedDistance: e }) {
    if (v === null) return;
    let t = s === `bottom` || s === `right` ? v - e : v + e;
    ((s === `bottom` || s === `right`) && t < _[_.length - 1]) ||
      ((s === `top` || s === `left`) && t > _[_.length - 1]) ||
      Z(r.current, {
        transform: Q(s)
          ? `translate3d(0, ${t}px, 0)`
          : `translate3d(${t}px, 0, 0)`,
      });
  }
  function S(e, t) {
    if (!n || typeof h != `number` || !_ || a === void 0) return null;
    let r = h === a - 1;
    if (h >= a && t) return 0;
    if (r && !t) return 1;
    if (!g && !r) return null;
    let i = r ? h + 1 : h - 1,
      o = r ? _[i] - _[i - 1] : _[i + 1] - _[i],
      s = e / Math.abs(o);
    return r ? 1 - s : s;
  }
  return {
    isLastSnapPoint: m,
    activeSnapPoint: u,
    shouldFade: g,
    getPercentageDragged: S,
    setActiveSnapPoint: d,
    activeSnapPointIndex: h,
    onRelease: b,
    onDrag: x,
    snapPointsOffset: _,
  };
}
function gc() {
  let {
      direction: e,
      isOpen: t,
      shouldScaleBackground: n,
      setBackgroundColorOnScale: r,
      noBodyStyles: i,
    } = Os(),
    a = G.useRef(null),
    o = (0, G.useMemo)(() => document.body.style.backgroundColor, []);
  function s() {
    return (window.innerWidth - uc) / window.innerWidth;
  }
  G.useEffect(() => {
    if (t && n) {
      a.current && clearTimeout(a.current);
      let t =
        document.querySelector(`[data-vaul-drawer-wrapper]`) ||
        document.querySelector(`[vaul-drawer-wrapper]`);
      if (!t) return;
      (r && !i && ic(document.body, { background: `black` }),
        ic(t, {
          transformOrigin: Q(e) ? `top` : `left`,
          transitionProperty: `transform, border-radius`,
          transitionDuration: `${$.DURATION}s`,
          transitionTimingFunction: `cubic-bezier(${$.EASE.join(`,`)})`,
        }));
      let n = ic(t, {
        borderRadius: `${cc}px`,
        overflow: `hidden`,
        ...(Q(e)
          ? {
              transform: `scale(${s()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,
            }
          : {
              transform: `scale(${s()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,
            }),
      });
      return () => {
        (n(),
          (a.current = window.setTimeout(() => {
            o
              ? (document.body.style.background = o)
              : document.body.style.removeProperty(`background`);
          }, $.DURATION * 1e3)));
      };
    }
  }, [t, n, o]);
}
var _c = null;
function vc({
  isOpen: e,
  modal: t,
  nested: n,
  hasBeenOpened: r,
  preventScrollRestoration: i,
  noBodyStyles: a,
}) {
  let [o, s] = G.useState(() =>
      typeof window < `u` ? window.location.href : ``,
    ),
    c = G.useRef(0),
    l = G.useCallback(() => {
      if (Ms() && _c === null && e && !a) {
        _c = {
          position: document.body.style.position,
          top: document.body.style.top,
          left: document.body.style.left,
          height: document.body.style.height,
          right: `unset`,
        };
        let { scrollX: e, innerHeight: t } = window;
        (document.body.style.setProperty(`position`, `fixed`, `important`),
          Object.assign(document.body.style, {
            top: `${-c.current}px`,
            left: `${-e}px`,
            right: `0px`,
            height: `auto`,
          }),
          window.setTimeout(
            () =>
              window.requestAnimationFrame(() => {
                let e = t - window.innerHeight;
                e &&
                  c.current >= t &&
                  (document.body.style.top = `${-(c.current + e)}px`);
              }),
            300,
          ));
      }
    }, [e]),
    u = G.useCallback(() => {
      if (Ms() && _c !== null && !a) {
        let e = -parseInt(document.body.style.top, 10),
          t = -parseInt(document.body.style.left, 10);
        (Object.assign(document.body.style, _c),
          window.requestAnimationFrame(() => {
            if (i && o !== window.location.href) {
              s(window.location.href);
              return;
            }
            window.scrollTo(t, e);
          }),
          (_c = null));
      }
    }, [o]);
  return (
    G.useEffect(() => {
      function e() {
        c.current = window.scrollY;
      }
      return (
        e(),
        window.addEventListener(`scroll`, e),
        () => {
          window.removeEventListener(`scroll`, e);
        }
      );
    }, []),
    G.useEffect(() => {
      if (t)
        return () => {
          typeof document > `u` ||
            document.querySelector(`[data-vaul-drawer]`) ||
            u();
        };
    }, [t, u]),
    G.useEffect(() => {
      n ||
        !r ||
        (e
          ? (!window.matchMedia(`(display-mode: standalone)`).matches && l(),
            t ||
              window.setTimeout(() => {
                u();
              }, 500))
          : u());
    }, [e, r, o, t, n, l, u]),
    { restorePositionSetting: u }
  );
}
function yc({
  open: e,
  onOpenChange: t,
  children: n,
  onDrag: r,
  onRelease: i,
  snapPoints: a,
  shouldScaleBackground: o = !1,
  setBackgroundColorOnScale: s = !0,
  closeThreshold: c = oc,
  scrollLockTimeout: l = sc,
  dismissible: u = !0,
  handleOnly: d = !1,
  fadeFromIndex: f = a && a.length - 1,
  activeSnapPoint: p,
  setActiveSnapPoint: m,
  fixed: h,
  modal: g = !0,
  onClose: _,
  nested: v,
  noBodyStyles: y = !1,
  direction: b = `bottom`,
  defaultOpen: x = !1,
  disablePreventScroll: S = !0,
  snapToSequentialPoint: C = !1,
  preventScrollRestoration: w = !1,
  repositionInputs: T = !0,
  onAnimationEnd: E,
  container: D,
  autoFocus: O = !1,
}) {
  let [k = !1, A] = mc({
      defaultProp: x,
      prop: e,
      onChange: (e) => {
        (t?.(e),
          !e && !v && be(),
          setTimeout(() => {
            E?.(e);
          }, $.DURATION * 1e3),
          e &&
            !g &&
            typeof window < `u` &&
            window.requestAnimationFrame(() => {
              document.body.style.pointerEvents = `auto`;
            }),
          e || (document.body.style.pointerEvents = `auto`));
      },
    }),
    [ee, te] = G.useState(!1),
    [j, M] = G.useState(!1),
    [N, ne] = G.useState(!1),
    P = G.useRef(null),
    re = G.useRef(null),
    F = G.useRef(null),
    ie = G.useRef(null),
    ae = G.useRef(null),
    oe = G.useRef(!1),
    se = G.useRef(null),
    ce = G.useRef(0),
    le = G.useRef(!1),
    ue = G.useRef(!x),
    de = G.useRef(0),
    I = G.useRef(null),
    fe = G.useRef(I.current?.getBoundingClientRect().height || 0),
    pe = G.useRef(I.current?.getBoundingClientRect().width || 0),
    me = G.useRef(0),
    {
      activeSnapPoint: he,
      activeSnapPointIndex: L,
      setActiveSnapPoint: ge,
      onRelease: R,
      snapPointsOffset: _e,
      onDrag: ve,
      shouldFade: ye,
      getPercentageDragged: z,
    } = hc({
      snapPoints: a,
      activeSnapPointProp: p,
      setActiveSnapPointProp: m,
      drawerRef: I,
      fadeFromIndex: f,
      overlayRef: P,
      onSnapPointChange: G.useCallback((e) => {
        a && e === _e.length - 1 && (re.current = new Date());
      }, []),
      direction: b,
      container: D,
      snapToSequentialPoint: C,
    });
  Gs({ isDisabled: !k || j || !g || N || !ee || !T || !S });
  let { restorePositionSetting: be } = vc({
    isOpen: k,
    modal: g,
    nested: v ?? !1,
    hasBeenOpened: ee,
    preventScrollRestoration: w,
    noBodyStyles: y,
  });
  function B() {
    return (window.innerWidth - uc) / window.innerWidth;
  }
  function xe(e) {
    (!u && !a) ||
      (I.current && !I.current.contains(e.target)) ||
      ((fe.current = I.current?.getBoundingClientRect().height || 0),
      (pe.current = I.current?.getBoundingClientRect().width || 0),
      M(!0),
      (F.current = new Date()),
      Ps() &&
        window.addEventListener(`touchend`, () => (oe.current = !1), {
          once: !0,
        }),
      e.target.setPointerCapture(e.pointerId),
      (ce.current = Q(b) ? e.pageY : e.pageX));
  }
  function Se(e, t) {
    let n = e,
      r = window.getSelection()?.toString(),
      i = I.current ? nc(I.current, b) : null,
      a = new Date();
    if (
      n.tagName === `SELECT` ||
      n.hasAttribute(`data-vaul-no-drag`) ||
      n.closest(`[data-vaul-no-drag]`)
    )
      return !1;
    if (b === `right` || b === `left`) return !0;
    if (re.current && a.getTime() - re.current.getTime() < 500) return !1;
    if (i !== null && (b === `bottom` ? i > 0 : i < 0)) return !0;
    if (r && r.length > 0) return !1;
    if ((ae.current && a.getTime() - ae.current.getTime() < l && i === 0) || t)
      return ((ae.current = a), !1);
    for (; n;) {
      if (n.scrollHeight > n.clientHeight) {
        if (n.scrollTop !== 0) return ((ae.current = new Date()), !1);
        if (n.getAttribute(`role`) === `dialog`) return !0;
      }
      n = n.parentNode;
    }
    return !0;
  }
  function Ce(e) {
    if (I.current && j) {
      let t = b === `bottom` || b === `right` ? 1 : -1,
        n = (ce.current - (Q(b) ? e.pageY : e.pageX)) * t,
        i = n > 0,
        s = a && !u && !i;
      if (s && L === 0) return;
      let c = Math.abs(n),
        l = document.querySelector(`[data-vaul-drawer-wrapper]`),
        d = c / (b === `bottom` || b === `top` ? fe.current : pe.current),
        p = z(c, i);
      if (
        (p !== null && (d = p),
        (s && d >= 1) || (!oe.current && !Se(e.target, i)))
      )
        return;
      if (
        (I.current.classList.add(dc),
        (oe.current = !0),
        Z(I.current, { transition: `none` }),
        Z(P.current, { transition: `none` }),
        a && ve({ draggedDistance: n }),
        i && !a)
      ) {
        let e = rc(n),
          r = Math.min(e * -1, 0) * t;
        Z(I.current, {
          transform: Q(b)
            ? `translate3d(0, ${r}px, 0)`
            : `translate3d(${r}px, 0, 0)`,
        });
        return;
      }
      let m = 1 - d;
      if (
        ((ye || (f && L === f - 1)) &&
          (r?.(e, d),
          Z(P.current, { opacity: `${m}`, transition: `none` }, !0)),
        l && P.current && o)
      ) {
        let e = Math.min(B() + d * (1 - B()), 1),
          t = 8 - d * 8,
          n = Math.max(0, 14 - d * 14);
        Z(
          l,
          {
            borderRadius: `${t}px`,
            transform: Q(b)
              ? `scale(${e}) translate3d(0, ${n}px, 0)`
              : `scale(${e}) translate3d(${n}px, 0, 0)`,
            transition: `none`,
          },
          !0,
        );
      }
      if (!a) {
        let e = c * t;
        Z(I.current, {
          transform: Q(b)
            ? `translate3d(0, ${e}px, 0)`
            : `translate3d(${e}px, 0, 0)`,
        });
      }
    }
  }
  (G.useEffect(() => {
    window.requestAnimationFrame(() => {
      ue.current = !0;
    });
  }, []),
    G.useEffect(() => {
      var e;
      function t() {
        if (!I.current || !T) return;
        let e = document.activeElement;
        if (Xs(e) || le.current) {
          let e = window.visualViewport?.height || 0,
            t = window.innerHeight,
            n = t - e,
            r = I.current.getBoundingClientRect().height || 0,
            i = r > t * 0.8;
          me.current ||= r;
          let o = I.current.getBoundingClientRect().top;
          if (
            (Math.abs(de.current - n) > 60 && (le.current = !le.current),
            a && a.length > 0 && _e && L)
          ) {
            let e = _e[L] || 0;
            n += e;
          }
          if (((de.current = n), r > e || le.current)) {
            let t = I.current.getBoundingClientRect().height,
              r = t;
            (t > e && (r = e - (i ? o : uc)),
              h
                ? (I.current.style.height = `${t - Math.max(n, 0)}px`)
                : (I.current.style.height = `${Math.max(r, e - o)}px`));
          } else ks() || (I.current.style.height = `${me.current}px`);
          a && a.length > 0 && !le.current
            ? (I.current.style.bottom = `0px`)
            : (I.current.style.bottom = `${Math.max(n, 0)}px`);
        }
      }
      return (
        (e = window.visualViewport) == null || e.addEventListener(`resize`, t),
        () => window.visualViewport?.removeEventListener(`resize`, t)
      );
    }, [L, a, _e]));
  function we(e) {
    (Te(),
      _?.(),
      e || A(!1),
      setTimeout(() => {
        a && ge(a[0]);
      }, $.DURATION * 1e3));
  }
  function V() {
    if (!I.current) return;
    let e = document.querySelector(`[data-vaul-drawer-wrapper]`),
      t = nc(I.current, b);
    (Z(I.current, {
      transform: `translate3d(0, 0, 0)`,
      transition: `transform ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
    }),
      Z(P.current, {
        transition: `opacity ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
        opacity: `1`,
      }),
      o &&
        t &&
        t > 0 &&
        k &&
        Z(
          e,
          {
            borderRadius: `${cc}px`,
            overflow: `hidden`,
            ...(Q(b)
              ? {
                  transform: `scale(${B()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,
                  transformOrigin: `top`,
                }
              : {
                  transform: `scale(${B()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,
                  transformOrigin: `left`,
                }),
            transitionProperty: `transform, border-radius`,
            transitionDuration: `${$.DURATION}s`,
            transitionTimingFunction: `cubic-bezier(${$.EASE.join(`,`)})`,
          },
          !0,
        ));
  }
  function Te() {
    !j ||
      !I.current ||
      (I.current.classList.remove(dc),
      (oe.current = !1),
      M(!1),
      (ie.current = new Date()));
  }
  function Ee(e) {
    if (!j || !I.current) return;
    (I.current.classList.remove(dc),
      (oe.current = !1),
      M(!1),
      (ie.current = new Date()));
    let t = nc(I.current, b);
    if (!e || !Se(e.target, !1) || !t || Number.isNaN(t) || F.current === null)
      return;
    let n = ie.current.getTime() - F.current.getTime(),
      r = ce.current - (Q(b) ? e.pageY : e.pageX),
      o = Math.abs(r) / n;
    if (
      (o > 0.05 &&
        (ne(!0),
        setTimeout(() => {
          ne(!1);
        }, 200)),
      a)
    ) {
      (R({
        draggedDistance: r * (b === `bottom` || b === `right` ? 1 : -1),
        closeDrawer: we,
        velocity: o,
        dismissible: u,
      }),
        i?.(e, !0));
      return;
    }
    if (b === `bottom` || b === `right` ? r > 0 : r < 0) {
      (V(), i?.(e, !0));
      return;
    }
    if (o > ac) {
      (we(), i?.(e, !1));
      return;
    }
    let s = Math.min(
        I.current.getBoundingClientRect().height ?? 0,
        window.innerHeight,
      ),
      l = Math.min(
        I.current.getBoundingClientRect().width ?? 0,
        window.innerWidth,
      );
    if (Math.abs(t) >= (b === `left` || b === `right` ? l : s) * c) {
      (we(), i?.(e, !1));
      return;
    }
    (i?.(e, !0), V());
  }
  G.useEffect(
    () => (
      k &&
        (Z(document.documentElement, { scrollBehavior: `auto` }),
        (re.current = new Date())),
      () => {
        tc(document.documentElement, `scrollBehavior`);
      }
    ),
    [k],
  );
  function De(e) {
    let t = e ? (window.innerWidth - lc) / window.innerWidth : 1,
      n = e ? -16 : 0;
    (se.current && window.clearTimeout(se.current),
      Z(I.current, {
        transition: `transform ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
        transform: Q(b)
          ? `scale(${t}) translate3d(0, ${n}px, 0)`
          : `scale(${t}) translate3d(${n}px, 0, 0)`,
      }),
      !e &&
        I.current &&
        (se.current = setTimeout(() => {
          let e = nc(I.current, b);
          Z(I.current, {
            transition: `none`,
            transform: Q(b)
              ? `translate3d(0, ${e}px, 0)`
              : `translate3d(${e}px, 0, 0)`,
          });
        }, 500)));
  }
  function Oe(e, t) {
    if (t < 0) return;
    let n = (window.innerWidth - lc) / window.innerWidth,
      r = n + t * (1 - n),
      i = -16 + t * lc;
    Z(I.current, {
      transform: Q(b)
        ? `scale(${r}) translate3d(0, ${i}px, 0)`
        : `scale(${r}) translate3d(${i}px, 0, 0)`,
      transition: `none`,
    });
  }
  function ke(e, t) {
    let n = Q(b) ? window.innerHeight : window.innerWidth,
      r = t ? (n - lc) / n : 1,
      i = t ? -16 : 0;
    t &&
      Z(I.current, {
        transition: `transform ${$.DURATION}s cubic-bezier(${$.EASE.join(`,`)})`,
        transform: Q(b)
          ? `scale(${r}) translate3d(0, ${i}px, 0)`
          : `scale(${r}) translate3d(${i}px, 0, 0)`,
      });
  }
  return (
    G.useEffect(() => {
      g ||
        window.requestAnimationFrame(() => {
          document.body.style.pointerEvents = `auto`;
        });
    }, [g]),
    G.createElement(
      vs,
      {
        defaultOpen: x,
        onOpenChange: (e) => {
          (!u && !e) || (e ? te(!0) : we(!0), A(e));
        },
        open: k,
      },
      G.createElement(
        Ds.Provider,
        {
          value: {
            activeSnapPoint: he,
            snapPoints: a,
            setActiveSnapPoint: ge,
            drawerRef: I,
            overlayRef: P,
            onOpenChange: t,
            onPress: xe,
            onRelease: Ee,
            onDrag: Ce,
            dismissible: u,
            shouldAnimate: ue,
            handleOnly: d,
            isOpen: k,
            isDragging: j,
            shouldFade: ye,
            closeDrawer: we,
            onNestedDrag: Oe,
            onNestedOpenChange: De,
            onNestedRelease: ke,
            keyboardIsOpen: le,
            modal: g,
            snapPointsOffset: _e,
            activeSnapPointIndex: L,
            direction: b,
            shouldScaleBackground: o,
            setBackgroundColorOnScale: s,
            noBodyStyles: y,
            container: D,
            autoFocus: O,
          },
        },
        n,
      ),
    )
  );
}
var bc = G.forwardRef(function ({ ...e }, t) {
  let {
      overlayRef: n,
      snapPoints: r,
      onRelease: i,
      shouldFade: a,
      isOpen: o,
      modal: s,
      shouldAnimate: c,
    } = Os(),
    l = $s(t, n),
    u = r && r.length > 0;
  if (!s) return null;
  let d = G.useCallback((e) => i(e), [i]);
  return G.createElement(xs, {
    onMouseUp: d,
    ref: l,
    "data-vaul-overlay": ``,
    "data-vaul-snap-points": o && u ? `true` : `false`,
    "data-vaul-snap-points-overlay": o && a ? `true` : `false`,
    "data-vaul-animate": c?.current ? `true` : `false`,
    ...e,
  });
});
bc.displayName = `Drawer.Overlay`;
var xc = G.forwardRef(function (
  { onPointerDownOutside: e, style: t, onOpenAutoFocus: n, ...r },
  i,
) {
  let {
      drawerRef: a,
      onPress: o,
      onRelease: s,
      onDrag: c,
      keyboardIsOpen: l,
      snapPointsOffset: u,
      activeSnapPointIndex: d,
      modal: f,
      isOpen: p,
      direction: m,
      snapPoints: h,
      container: g,
      handleOnly: _,
      shouldAnimate: v,
      autoFocus: y,
    } = Os(),
    [b, x] = G.useState(!1),
    S = $s(i, a),
    C = G.useRef(null),
    w = G.useRef(null),
    T = G.useRef(!1),
    E = h && h.length > 0;
  gc();
  let D = (e, t, n = 0) => {
    if (T.current) return !0;
    let r = Math.abs(e.y),
      i = Math.abs(e.x),
      a = i > r,
      o = [`bottom`, `right`].includes(t) ? 1 : -1;
    if (t === `left` || t === `right`) {
      if (!(e.x * o < 0) && i >= 0 && i <= n) return a;
    } else if (!(e.y * o < 0) && r >= 0 && r <= n) return !a;
    return ((T.current = !0), !0);
  };
  G.useEffect(() => {
    E &&
      window.requestAnimationFrame(() => {
        x(!0);
      });
  }, []);
  function O(e) {
    ((C.current = null), (T.current = !1), s(e));
  }
  return G.createElement(Ss, {
    "data-vaul-drawer-direction": m,
    "data-vaul-drawer": ``,
    "data-vaul-delayed-snap-points": b ? `true` : `false`,
    "data-vaul-snap-points": p && E ? `true` : `false`,
    "data-vaul-custom-container": g ? `true` : `false`,
    "data-vaul-animate": v?.current ? `true` : `false`,
    ...r,
    ref: S,
    style:
      u && u.length > 0 ? { "--snap-point-height": `${u[d ?? 0]}px`, ...t } : t,
    onPointerDown: (e) => {
      _ ||
        (r.onPointerDown == null || r.onPointerDown.call(r, e),
        (C.current = { x: e.pageX, y: e.pageY }),
        o(e));
    },
    onOpenAutoFocus: (e) => {
      (n?.(e), y || e.preventDefault());
    },
    onPointerDownOutside: (t) => {
      if ((e?.(t), !f || t.defaultPrevented)) {
        t.preventDefault();
        return;
      }
      l.current &&= !1;
    },
    onFocusOutside: (e) => {
      if (!f) {
        e.preventDefault();
        return;
      }
    },
    onPointerMove: (e) => {
      if (
        ((w.current = e),
        _ ||
          (r.onPointerMove == null || r.onPointerMove.call(r, e), !C.current))
      )
        return;
      let t = e.pageY - C.current.y,
        n = e.pageX - C.current.x,
        i = e.pointerType === `touch` ? 10 : 2;
      D({ x: n, y: t }, m, i)
        ? c(e)
        : (Math.abs(n) > i || Math.abs(t) > i) && (C.current = null);
    },
    onPointerUp: (e) => {
      (r.onPointerUp == null || r.onPointerUp.call(r, e),
        (C.current = null),
        (T.current = !1),
        s(e));
    },
    onPointerOut: (e) => {
      (r.onPointerOut == null || r.onPointerOut.call(r, e), O(w.current));
    },
    onContextMenu: (e) => {
      (r.onContextMenu == null || r.onContextMenu.call(r, e),
        w.current && O(w.current));
    },
  });
});
xc.displayName = `Drawer.Content`;
var Sc = 250,
  Cc = 120,
  wc = G.forwardRef(function ({ preventCycle: e = !1, children: t, ...n }, r) {
    let {
        closeDrawer: i,
        isDragging: a,
        snapPoints: o,
        activeSnapPoint: s,
        setActiveSnapPoint: c,
        dismissible: l,
        handleOnly: u,
        isOpen: d,
        onPress: f,
        onDrag: p,
      } = Os(),
      m = G.useRef(null),
      h = G.useRef(!1);
    function g() {
      if (h.current) {
        y();
        return;
      }
      window.setTimeout(() => {
        _();
      }, Cc);
    }
    function _() {
      if (a || e || h.current) {
        y();
        return;
      }
      if ((y(), !o || o.length === 0)) {
        l || i();
        return;
      }
      if (s === o[o.length - 1] && l) {
        i();
        return;
      }
      let t = o.findIndex((e) => e === s);
      if (t === -1) return;
      let n = o[t + 1];
      c(n);
    }
    function v() {
      m.current = window.setTimeout(() => {
        h.current = !0;
      }, Sc);
    }
    function y() {
      (m.current && window.clearTimeout(m.current), (h.current = !1));
    }
    return G.createElement(
      `div`,
      {
        onClick: g,
        onPointerCancel: y,
        onPointerDown: (e) => {
          (u && f(e), v());
        },
        onPointerMove: (e) => {
          u && p(e);
        },
        ref: r,
        "data-vaul-drawer-visible": d ? `true` : `false`,
        "data-vaul-handle": ``,
        "aria-hidden": `true`,
        ...n,
      },
      G.createElement(
        `span`,
        { "data-vaul-handle-hitarea": ``, "aria-hidden": `true` },
        t,
      ),
    );
  });
wc.displayName = `Drawer.Handle`;
function Tc({ onDrag: e, onOpenChange: t, open: n, ...r }) {
  let { onNestedDrag: i, onNestedOpenChange: a, onNestedRelease: o } = Os();
  if (!i) throw Error(`Drawer.NestedRoot must be placed in another drawer`);
  return G.createElement(yc, {
    nested: !0,
    open: n,
    onClose: () => {
      a(!1);
    },
    onDrag: (t, n) => {
      (i(t, n), e?.(t, n));
    },
    onOpenChange: (e) => {
      (e && a(e), t?.(e));
    },
    onRelease: o,
    ...r,
  });
}
function Ec(e) {
  let t = Os(),
    { container: n = t.container, ...r } = e;
  return G.createElement(bs, { container: n, ...r });
}
var Dc = {
    Root: yc,
    NestedRoot: Tc,
    Content: xc,
    Overlay: bc,
    Trigger: ys,
    Portal: Ec,
    Handle: wc,
    Close: Ts,
    Title: Cs,
    Description: ws,
  },
  Oc = {
    bottom: `fixed bottom-0 rounded-t-lg`,
    top: `fixed top-0 rounded-b-lg`,
    left: `fixed top-0 left-0 rounded-r-lg`,
    right: `fixed top-0 right-0 rounded-l-lg`,
  };
function kc({
  isModalOpen: e,
  closeModal: t,
  darkMode: n,
  children: r,
  direction: i,
}) {
  return (0, W.jsx)(Dc.Root, {
    open: e,
    onOpenChange: t,
    direction: i || `bottom`,
    children: (0, W.jsxs)(Dc.Portal, {
      children: [
        (0, W.jsx)(Dc.Overlay, {
          className: `fixed inset-0 bg-black/50 backdrop-blur-[20px] z-[100]`,
        }),
        (0, W.jsxs)(Dc.Content, {
          className: y(
            n ? `bg-[#232323] text-off-white` : `bg-white text-black`,
            `h-fit! outline-none z-[100]`,
            Oc[i || `bottom`],
          ),
          children: [
            (0, W.jsx)(Dc.Title, { className: `sr-only`, children: `หน้าต่างรายละเอียดสินค้า` }),
            r,
          ],
        }),
      ],
    }),
  });
}
function Ac({ children: e, direction: t, darkMode: n = !1, isMobile: r = !1 }) {
  let { isModalOpen: i, closeModal: a } = A();
  return r
    ? (0, W.jsx)(kc, {
        isModalOpen: i,
        closeModal: a,
        darkMode: n,
        direction: t,
        children: e,
      })
    : (0, W.jsx)(di, {
        isModalOpen: i,
        closeModal: a,
        darkMode: n,
        children: e,
      });
}
var jc = G.createContext({}),
  Mc = !0;
function Nc({
  baseColor: e,
  highlightColor: t,
  width: n,
  height: r,
  borderRadius: i,
  circle: a,
  direction: o,
  duration: s,
  enableAnimation: c = Mc,
  customHighlightBackground: l,
}) {
  let u = {};
  return (
    o === `rtl` && (u[`--animation-direction`] = `reverse`),
    typeof s == `number` && (u[`--animation-duration`] = `${s}s`),
    c || (u[`--pseudo-element-display`] = `none`),
    (typeof n == `string` || typeof n == `number`) && (u.width = n),
    (typeof r == `string` || typeof r == `number`) && (u.height = r),
    (typeof i == `string` || typeof i == `number`) && (u.borderRadius = i),
    a && (u.borderRadius = `50%`),
    e !== void 0 && (u[`--base-color`] = e),
    t !== void 0 && (u[`--highlight-color`] = t),
    typeof l == `string` && (u[`--custom-highlight-background`] = l),
    u
  );
}
function Pc({
  count: e = 1,
  wrapper: t,
  className: n,
  containerClassName: r,
  containerTestId: i,
  circle: a = !1,
  style: o,
  ...s
}) {
  let c = G.useContext(jc),
    l = { ...s };
  for (let [e, t] of Object.entries(s)) t === void 0 && delete l[e];
  let u = { ...c, ...l, circle: a },
    d = { ...o, ...Nc(u) },
    f = `react-loading-skeleton`;
  n && (f += ` ${n}`);
  let p = u.inline ?? !1,
    m = [],
    h = Math.ceil(e);
  for (let t = 0; t < h; t++) {
    let n = d;
    if (h > e && t === h - 1) {
      let t = n.width ?? `100%`,
        r = e % 1,
        i = typeof t == `number` ? t * r : `calc(${t} * ${r})`;
      n = { ...n, width: i };
    }
    let r = G.createElement(`span`, { className: f, style: n, key: t }, `‌`);
    p
      ? m.push(r)
      : m.push(
          G.createElement(
            G.Fragment,
            { key: t },
            r,
            G.createElement(`br`, null),
          ),
        );
  }
  return G.createElement(
    `span`,
    {
      className: r,
      "data-testid": i,
      "aria-live": `polite`,
      "aria-busy": u.enableAnimation ?? Mc,
    },
    t ? m.map((e, n) => G.createElement(t, { key: n }, e)) : m,
  );
}
function Fc({ media: e, selectedVariant: t }) {
  let n = (0, G.useRef)(null),
    r = (0, G.useRef)(null);
  return (
    (0, G.useEffect)(() => {
      !t ||
        !t.image ||
        (t.image.url !== r.current &&
          (n.current?.swiper.slideTo(0, 0), (r.current = t.image.url)));
    }, [t?.image?.url]),
    !e.length || !t?.image
      ? null
      : (0, W.jsxs)(kt, {
          spaceBetween: 16,
          modules: [At, jt],
          slidesPerView: 1,
          pagination: {
            enabled: !0,
            type: `bullets`,
            horizontalClass: `modal-image-carousel__swiper-pagination-horizontal`,
            bulletClass: `swiper-pagination-bullet modal-image-carousel__swiper-pagination-bullet`,
            bulletActiveClass: `swiper-pagination-bullet-active modal-image-carousel__swiper-pagination-bullet-active`,
          },
          navigation: {
            enabled: !0,
            prevEl: `#modal-prev`,
            nextEl: `#modal-next`,
          },
          preventInteractionOnTransition: !0,
          loop: !0,
          className: `w-full`,
          ref: n,
          children: [
            (0, W.jsx)(Ft, {
              mini: !0,
              id: `modal-prev`,
              className: `hidden text-black md:block md:disabled:opacity-40 md:transition-opacity absolute top-1/2 -translate-y-1/2 z-10 left-3 right-auto`,
              onClick: () => {
                n.current?.swiper.slidePrev();
              },
            }),
            (0, W.jsx)(Ft, {
              mini: !0,
              id: `modal-next`,
              className: `hidden text-black md:block md:disabled:opacity-40 md:transition-opacity absolute top-1/2 -translate-y-1/2 z-10 right-3 left-auto`,
              onClick: () => {
                n.current?.swiper.slideNext();
              },
              directionLeft: !1,
            }),
            (0, W.jsx)(Ot, {
              children: (0, W.jsx)(
                k,
                {
                  data: t.image,
                  className: `object-contain w-full animate-[fade-in_0.25s_ease-in]`,
                  alt: t.image.altText ?? void 0,
                  aspectRatio: `1/1`,
                  loading: `eager`,
                  sizes: `((min-width: 0px) and (max-width: 640px)) 100vw, ((min-width: 640px) and (max-width: 1080px)) 800px, (min-width: 1080px) 30vw`,
                },
                t.image.url,
              ),
            }),
            e?.map((e, n) =>
              e.mediaContentType !== `IMAGE` ||
              !e.image?.url ||
              !t.image?.url ||
              e.image.url.includes(t.image.url.split(`?`)[0])
                ? null
                : (0, W.jsx)(
                    Ot,
                    {
                      children: (0, W.jsx)(
                        k,
                        {
                          tabIndex: 0,
                          className: `object-contain w-full animate-[fade-in_0.25s_ease-in]`,
                          data: e.image,
                          alt: e.alt ?? void 0,
                          loading: n < 3 ? `eager` : `lazy`,
                          aspectRatio: `1/1`,
                          sizes: `((min-width: 0px) and (max-width: 640px)) 100vw, ((min-width: 640px) 50vw`,
                        },
                        e.image.url,
                      ),
                    },
                    e.id || e.image.id,
                  ),
            ),
          ],
        })
  );
}
function normalizeC4cQuickViewProduct(product) {
  const c4cProducts = {
    "the-mvp-crew": [`สีดำ`, `/c4c/black.png`],
    "sprint-quarter-zip": [`สีขาว`, `/c4c/white.png`],
    "velocity-long-sleeve-tee": [`สีเลือดหมู`, `/c4c/burgundy.png`],
    "front-runner-tee": [`สีชมพู`, `/c4c/pink.png`],
    "power-on-tee": [`สีน้ำเงินกรมท่า`, `/c4c/navy.png`],
    "commerce-champion-tee": [`สีเหลือง`, `/c4c/yellow.png`],
    "shopify-moves-hat": [`สีดำ`, `/c4c/black.png`],
    "power-moves-duffel": [`สีขาว`, `/c4c/white.png`],
    "launch-pads": [`สีเลือดหมู`, `/c4c/burgundy.png`],
  };
  const c4c = c4cProducts[product.handle];
  if (!c4c) return product;
  const image = {
    id: `c4c-${product.handle}`,
    url: c4c[1],
    altText: `เสื้อยืด C4C Club — ${c4c[0]}`,
    width: 1536,
    height: 1024,
  };
  return {
    ...product,
    title: `เสื้อยืด C4C Club — ${c4c[0]}`,
    descriptionHtml: `<p>C4C MSU Computer Science Club T-shirt.</p>`,
    featuredImage: image,
    images: { nodes: [image] },
    media: { nodes: [{ id: image.id, mediaContentType: `IMAGE`, image, alt: image.altText }] },
    variants: {
      ...product.variants,
      nodes: product.variants.nodes.map((variant) => ({
        ...variant,
        image,
        availableForSale: true,
        id: `gid://shopify/ProductVariant/C4C-${product.handle}-${variant.id.split(`/`).pop()}`,
      })),
    },
  };
}
function Ic({
  productHandle: e,
  productData: h,
  darkMode: t = !1,
  isMobile: n = !1,
  imageCarousel: r = !1,
  newTab: i = !1,
  modalHandle: o,
}) {
  let s = a(),
    { closeModal: c } = A(),
    l = (0, G.useRef)({}),
    u = (0, G.useRef)(null),
    [d, f] = (0, G.useState)(null),
    [p, m] = (0, G.useState)(null);
  return (
    (0, G.useEffect)(() => {
      if (h) {
        const product = normalizeC4cQuickViewProduct(h);
        l.current = {};
        u.current = product.title;
        f(product);
        const selectedVariant = C(product.variants)[0] || product.variants.nodes[0];
        m(selectedVariant);
        selectedVariant?.selectedOptions?.forEach((option) => {
          l.current[option.name] = option.value;
        });
      } else if (e) {
        f(null);
        l.current = {};
        u.current = null;
        s.load(`/api/products/${e}`);
      }
    }, [e, h]),
    (0, G.useEffect)(() => {
      if (!h && s.state === `idle` && s.data) {
        let product = normalizeC4cQuickViewProduct(s.data.product);
        if (product.title !== u.current) {
          ((u.current = product.title), f(product));
          let selectedVariant = C(product.variants)[0];
          if (selectedVariant) {
            m(selectedVariant);
            selectedVariant.selectedOptions.forEach((option) => {
              l.current[option.name] = option.value;
            });
          }
        } else m(product.selectedVariant || product.variants.nodes[0]);
      }
    }, [s, h]),
    (0, W.jsxs)(Ac, {
      darkMode: t,
      isMobile: n,
      children: [
        o && n && (0, W.jsx)(`div`, {
          "aria-hidden": !0,
          className: `mx-auto mt-2 w-12 h-1.5 flex-shrink-0 rounded-full ${t ? `bg-black` : `bg-gray-300`}`,
        }),
        (0, W.jsx)(Lc, {
          product: d,
          selectedVariant: p,
          queryParametersRef: l,
          fetcher: s,
          closeModal: c,
          darkMode: t,
          imageCarousel: r,
          newTab: i,
          isMobile: n,
        }),
      ],
    })
  );
}
const C4C_QUICK_VIEW_PRODUCTS = {
  "the-mvp-crew": { color: "สีดำ", image: "/c4c/black.png", price: "45.00" },
  "sprint-quarter-zip": { color: "สีขาว", image: "/c4c/white.png", price: "50.00" },
  "velocity-long-sleeve-tee": { color: "สีเลือดหมู", image: "/c4c/burgundy.png", price: "30.00" },
  "front-runner-tee": { color: "สีชมพู", image: "/c4c/pink.png", price: "25.00" },
  "power-on-tee": { color: "สีน้ำเงินกรมท่า", image: "/c4c/navy.png", price: "25.00" },
  "commerce-champion-tee": { color: "สีเหลือง", image: "/c4c/yellow.png", price: "25.00" },
  "shopify-moves-hat": { color: "สีดำ", image: "/c4c/black.png", price: "20.00" },
  "power-moves-duffel": { color: "สีขาว", image: "/c4c/white.png", price: "40.00" },
  "launch-pads": { color: "สีเลือดหมู", image: "/c4c/burgundy.png", price: "10.00" },
};
function C4cQuickViewModal({ productHandle: e, productData: h, isMobile: t = !1 }) {
  const { closeModal: close } = A();
  const config = C4C_QUICK_VIEW_PRODUCTS[e] || C4C_QUICK_VIEW_PRODUCTS["the-mvp-crew"];
  const title = `เสื้อยืด C4C Club — ${config.color}`;
  const price = h?.variants?.nodes?.[0]?.price?.amount || config.price;
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const [selectedSize, setSelectedSize] = (0, G.useState)("M");
  return (0, W.jsx)(Ac, {
    darkMode: !0,
    isMobile: t,
    children: (0, W.jsxs)(`section`, {
      className: `relative grid w-[min(92vw,860px)] grid-cols-1 gap-5 bg-[#111] p-4 text-off-white sm:grid-cols-2 sm:gap-8 sm:p-8`,
      "aria-label": `ดูสินค้า ${title}`,
      children: [
        (0, W.jsx)(`button`, {
          type: `button`,
          className: `absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center border border-white/60 bg-black text-2xl text-white hover:bg-[#fc44a1] hover:text-black`,
          onClick: close,
          "aria-label": `ปิดหน้าต่างสินค้า`,
          children: `×`,
        }),
        (0, W.jsx)(`div`, {
          className: `aspect-square w-full overflow-hidden bg-black`,
          children: (0, W.jsx)(`img`, {
            src: config.image,
            alt: title,
            className: `h-full w-full object-contain`,
          }),
        }),
        (0, W.jsxs)(`div`, {
          className: `flex flex-col justify-center gap-5 pr-2 pt-8 sm:pt-0`,
          children: [
            (0, W.jsxs)(`div`, {
              children: [
                (0, W.jsx)(`p`, { className: `text-xl sm:text-2xl`, children: title }),
                (0, W.jsxs)(`p`, { className: `mt-2 text-lg`, children: [`USD $`, price] }),
              ],
            }),
            (0, W.jsxs)(`div`, {
              children: [
                (0, W.jsx)(`p`, { className: `mb-3 text-sm`, children: `เลือกไซซ์` }),
                (0, W.jsx)(`div`, {
                  className: `flex flex-wrap gap-2`,
                  role: `group`,
                  "aria-label": `เลือกไซซ์เสื้อ`,
                  children: sizes.map((size) => (0, W.jsx)(`button`, {
                    type: `button`,
                    className: `min-w-12 border px-4 py-2 ${selectedSize === size ? `border-[#fc44a1] bg-[#fc44a1] text-black` : `border-white/50 bg-transparent text-white hover:border-[#fc44a1]`}`,
                    "aria-pressed": selectedSize === size,
                    onClick: () => setSelectedSize(size),
                    children: size,
                  }, size)),
                }),
              ],
            }),
            (0, W.jsx)(`a`, {
              href: `/products/${e}`,
              className: `block w-full bg-[#eeece2] px-5 py-4 text-center font-medium text-black hover:bg-[#fc44a1]`,
              children: `ดูรายละเอียดสินค้า`,
            }),
          ],
        }),
      ],
    }),
  });
}
function Lc({
  product: e,
  selectedVariant: t,
  queryParametersRef: n,
  fetcher: r,
  closeModal: i,
  darkMode: a,
  imageCarousel: o,
  newTab: s,
  isMobile: c,
}) {
  return (0, W.jsxs)(`div`, {
    className: `relative font-fraktion w-screen sm:w-auto p-4 sm:p-8`,
    children: [
      (0, W.jsxs)(`button`, {
        type: `button`,
        className: `absolute top-0 right-0 translate-x-[150%] p-1.5 2xl:p-2 ${a ? `text-off-white border border-off-white` : `text-black border border-black`}`,
        onClick: i,
        children: [
          (0, W.jsx)(`span`, { className: `sr-only`, children: `ปิด` }),
          (0, W.jsx)(b, {
            name: `close`,
            className: `w-3 h-3 2xl:w-4 2xl:h-4 hover:brightness-95 active:brightness-90 transition-brightness`,
          }),
        ],
      }),
      (0, W.jsx)(`div`, {
        className: `flex justify-between mt-3 sm:mt-0 mb-3`,
        children: e
          ? (0, W.jsxs)(W.Fragment, {
              children: [
                (0, W.jsx)(`h3`, {
                  className: `text-lg 2xl:text-xl`,
                  children: e.title,
                }),
                t &&
                  (0, W.jsx)(Rt, {
                    data: t.price,
                    className: `text-lg 2xl:text-xl`,
                  }),
              ],
            })
          : (0, W.jsx)(Pc, {
              baseColor: a ? `#000000` : void 0,
              highlightColor: a ? `#1a1a1a` : void 0,
              height: 30,
              className: `mb-3`,
            }),
      }),
      (0, W.jsx)(`div`, {
        className: `w-full sm:w-[60vmin] xl:w-[65vmin] 2xl:w-[70vmin] aspect-square m-auto overflow-hidden ${a ? `bg-black` : `bg-[#fafafa]`}`,
        children: e
          ? o
            ? (0, W.jsx)(Fc, { media: e.media.nodes, selectedVariant: t })
            : (0, W.jsx)(k, { data: t?.image || e.featuredImage })
          : (0, W.jsx)(Pc, {
              height: `100%`,
              baseColor: a ? `#000000` : void 0,
              highlightColor: a ? `#1a1a1a` : void 0,
            }),
      }),
      (0, W.jsxs)(`div`, {
        className: `w-full mt-3`,
        children: [
          e
            ? (0, W.jsx)(zc, {
                product: e,
                selectedVariant: t,
                queryParametersRef: n,
                fetcher: r,
                darkMode: a,
              })
            : (0, W.jsx)(Pc, {
                baseColor: a ? `#000000` : void 0,
                highlightColor: a ? `#1a1a1a` : void 0,
                height: 50,
              }),
          e
            ? t?.availableForSale
              ? (0, W.jsx)(Mt, {
                  lines: [{ merchandiseId: t?.id, selectedVariant: t }],
                  closeModal: !0,
                  children: (0, W.jsx)(Rc, { preOrder: ue(e), state: r.state }),
                })
              : (0, W.jsx)(Pt, {
                  appearance: `custom`,
                  className: `w-full bg-dark-theme-white text-black py-3`,
                  disabled: !0,
                  children: `สินค้าหมด`,
                })
            : (0, W.jsx)(Pc, {
                baseColor: a ? `#000000` : void 0,
                highlightColor: a ? `#1a1a1a` : void 0,
                height: 50,
                className: `mt-2`,
              }),
          e
            ? (0, W.jsx)(Bc, {
                to: `/products/${e.handle}`,
                closeModal: i,
                darkMode: a,
                newTab: s,
                children: `ดูรายละเอียดสินค้าทั้งหมด`,
              })
            : (0, W.jsx)(Pc, {
                baseColor: a ? `#000000` : void 0,
                highlightColor: a ? `#1a1a1a` : void 0,
                height: c ? 15 : 25,
                className: `mt-2`,
              }),
        ],
      }),
    ],
  });
}
function Rc({ preOrder: e = !1, state: t }) {
  return (0, W.jsx)(Pt, {
    type: `submit`,
    className: `w-full bg-dark-theme-white text-black py-3`,
    appearance: `custom`,
    children:
      t === `idle` ? (e ? `PRE-ORDER` : `ADD TO CART`) : `ADDING TO CART...`,
  });
}
function zc({
  product: e,
  selectedVariant: t,
  queryParametersRef: n,
  fetcher: r,
  darkMode: i,
}) {
  return e.options.map((a) => {
    if (a.values.length <= 1) return;
    let o = t?.selectedOptions.find((e) => e.name === a.name)?.value;
    return a.name.toLowerCase() === `color`
      ? (0, W.jsx)(
          Nt,
          {
            product: e,
            name: a.name,
            values: a.values,
            selectedValue: o,
            darkMode: i,
            onClick: (t) => {
              let i = { [a.name]: t.currentTarget.value };
              n.current = { ...n.current, ...i };
              let o = `?`;
              for (let e in n.current) o += `${e}=${n.current[e]}&`;
              let s = `/api/products/${e.handle}${o}`;
              r.load(s);
            },
            className: `mb-3 md:mb-4`,
          },
          a.name,
        )
      : (0, W.jsx)(
          Dt,
          {
            name: a.name,
            values: a.values,
            selectedValue: o,
            onChange: (t) => {
              let i = { [a.name]: t.currentTarget.value };
              n.current = { ...n.current, ...i };
              let o = `?`;
              for (let e in n.current) o += `${e}=${n.current[e]}&`;
              let s = `/api/products/${e.handle}${o}`;
              r.load(s);
            },
            className: `mb-3 md:mb-4 rounded-none`,
            darkMode: i,
          },
          a.name,
        );
  });
}
function Bc({ to: e, children: t, closeModal: n, darkMode: r, newTab: a }) {
  let o = i();
  return (0, W.jsxs)(`a`, {
    href: e,
    onClick: (t) => {
      (t.preventDefault(),
        n(),
        setTimeout(() => {
          a ? window.open(e, `_blank`) : o(e);
        }, 300));
    },
    target: a ? `_blank` : `_self`,
    className: `ml-2 mb-2 sm:mb-0 mt-4 md:mt-6 flex gap-1.5 justify-center items-center group disabled:text-middle-gray ${r ? `text-white` : `text-black`}`,
    children: [
      t,
      (0, W.jsx)(b, {
        name: `arrow`,
        className: `w-4 translate-y-[1px] group-hover:translate-x-1 group-active:translate-x-1 transition-transform duration-200 ease-in-out`,
      }),
    ],
  });
}
function Vc() {
  return (0, W.jsx)(Ac, {
    children: (0, W.jsxs)(`div`, {
      className: `relative w-full h-full bg-white md:h-auto md:max-w-[750px] overflow-auto`,
      children: [
        (0, W.jsxs)(`div`, {
          className: `mt-16 text-center`,
          children: [
            (0, W.jsx)(b, {
              name: `shop-pay-color`,
              className: `inline-block`,
            }),
            (0, W.jsxs)(`div`, {
              className: `mx-8 mt-8 mb-12`,
              children: [
                (0, W.jsx)(`p`, {
                  className: `mb-2 text-h4`,
                  children: `ซื้อเลย แบ่งจ่ายได้`,
                }),
                (0, W.jsx)(`p`, {
                  className: `text-dark-gray`,
                  children: `แบ่งจ่าย 4 งวดเท่า ๆ กัน โดยไม่มีดอกเบี้ย`,
                }),
              ],
            }),
            (0, W.jsx)(`div`, {
              className: `mb-12`,
              children: (0, W.jsxs)(`div`, {
                className: `flex flex-col items-center gap-16 px-12 md:flex-row`,
                children: [
                  (0, W.jsxs)(`div`, {
                    className: `md:w-1/3`,
                    children: [
                      (0, W.jsx)(b, {
                        name: `quick-approval`,
                        className: `inline-block`,
                      }),
                      (0, W.jsx)(`p`, {
                        className: `mt-4 mb-2 text-link`,
                        children: `อนุมัติรวดเร็ว`,
                      }),
                      (0, W.jsx)(`p`, {
                        className: `text-dark-gray`,
                        children: `ทราบผลได้ทันที`,
                      }),
                    ],
                  }),
                  (0, W.jsxs)(`div`, {
                    className: `md:w-1/3`,
                    children: [
                      (0, W.jsx)(b, {
                        name: `easy-payments`,
                        className: `inline-block`,
                      }),
                      (0, W.jsx)(`p`, {
                        className: `mt-4 mb-2 text-link`,
                        children: `แบ่งจ่ายง่าย`,
                      }),
                      (0, W.jsx)(`p`, {
                        className: `text-dark-gray`,
                        children: `แบ่งชำระได้ 4 งวด`,
                      }),
                    ],
                  }),
                  (0, W.jsxs)(`div`, {
                    className: `md:w-1/3`,
                    children: [
                      (0, W.jsx)(b, {
                        name: `no-hidden-fees`,
                        className: `inline-block`,
                      }),
                      (0, W.jsx)(`p`, {
                        className: `mt-4 mb-2 text-link`,
                        children: `ไม่มีค่าธรรมเนียมแอบแฝง`,
                      }),
                      (0, W.jsx)(`p`, {
                        className: `text-dark-gray`,
                        children: `แบ่งจ่ายดอกเบี้ย 0% ไม่มีค่าใช้จ่ายแอบแฝง`,
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, W.jsx)(`a`, {
              href: `https://shoppay.affirm.com/help/s/`,
              target: `_blank`,
              rel: `noreferrer`,
              "aria-describedby": `NewWindowExternalSite`,
              className: `inline-block mb-10 button`,
              children: (0, W.jsx)(Pt, {
                appearance: `secondary`,
                className: `lg:enabled:hover:bg-orchid lg:enabled:active:bg-orchid`,
                children: `ดูเพิ่มเติม`,
              }),
            }),
          ],
        }),
        (0, W.jsx)(`div`, {
          className: `py-4 text-center bg-[#eceffd]`,
          children: `ให้บริการเฉพาะในสหรัฐอเมริกา`,
        }),
      ],
    }),
  });
}
function Hc({ darkMode: e = !1, isMobile: t = !1, ...n }) {
  let r = (0, G.useRef)(null),
    i = (0, G.useRef)(null),
    o = a(),
    [s, l] = (0, G.useState)(``),
    [u, d] = (0, G.useState)([]),
    f = (0, G.useDeferredValue)(s),
    { closeModal: p, isModalOpen: m } = A();
  return (
    I.registerPlugin(fe),
    fe(
      () => {
        u.length > 0 &&
          I.timeline().to(`.search-product-card`, {
            duration: 0.25,
            ease: `power2.inOut`,
            y: 0,
            opacity: 1,
            stagger: 0.05,
          });
      },
      { scope: i, dependencies: [u] },
    ),
    (0, G.useEffect)(() => {
      if (f) {
        let e = `/api/search?q=${f}`;
        o.load(e);
      }
    }, [f]),
    (0, G.useEffect)(() => {
      if (o.state === `idle` && o.data) {
        let { products: e } = o.data;
        d(e.nodes);
      }
    }, [o.state, o.data]),
    (0, G.useEffect)(() => {
      let e;
      return (
        m
          ? (e = requestAnimationFrame(() => {
              r.current?.focus();
            }))
          : (d([]), l(``), e !== void 0 && cancelAnimationFrame(e)),
        () => {
          e !== void 0 && cancelAnimationFrame(e);
        }
      );
    }, [m]),
    (0, W.jsx)(Ac, {
      darkMode: e,
      isMobile: t,
      ...n,
      children: (0, W.jsxs)(`div`, {
        className: `w-screen ${e ? `bg-off-black` : `bg-white`} my-6`,
        children: [
          (0, W.jsxs)(`form`, {
            method: `get`,
            action: `/search`,
            className: `relative wrapper flex items-center gap-2`,
            children: [
              (0, W.jsx)(`input`, {
                ref: r,
                type: `search`,
                autoFocus: !0,
                maxLength: 20,
                placeholder: `พิมพ์คำค้นหา`,
                name: `q`,
                className: y(
                  `appearance-none w-full text-h4 font-[450] focus:outline-none placeholder:text-h4 placeholder:font-[450]`,
                  e
                    ? `placeholder:text-[#686868]`
                    : `placeholder:text-[#cccccc]`,
                ),
                onChange: (e) => {
                  l(e.target.value);
                },
              }),
              s &&
                (0, W.jsx)(`button`, {
                  type: `submit`,
                  className: `absolute right-0 top-1/2 -translate-y-1/2`,
                  children: (0, W.jsx)(b, {
                    name: `search`,
                    className: `w-4 h-4`,
                  }),
                }),
            ],
          }),
          u.length > 0 &&
            (0, W.jsxs)(`div`, {
              className: `wrapper flex my-5 justify-between items-center`,
              ref: i,
              children: [
                (0, W.jsx)(`div`, {
                  className: `w-[70%] flex gap-[5%]`,
                  children: u.map((t) =>
                    (0, W.jsx)(
                      Dr,
                      {
                        product: t,
                        className: `w-[30%] opacity-0 translate-y-[15px] search-product-card`,
                        darkMode: e,
                        onClick: p,
                      },
                      t.id,
                    ),
                  ),
                }),
                (0, W.jsxs)(c, {
                  prefetch: `intent`,
                  to: `/search?q=${s}`,
                  className: y(
                    `flex items-center justify-end gap-1.5 w-[30%] text-sm transition-colors duration-300 ease-in-out animate-fade-in`,
                    e
                      ? `text-[#686868] hover:text-dark-theme-white`
                      : `text-[#cccccc] hover:text-black`,
                  ),
                  onClick: p,
                  children: [
                    (0, W.jsx)(`span`, { children: `ดูสินค้าทั้งหมด` }),
                    (0, W.jsx)(b, {
                      name: `right-arrow`,
                      className: `w-3 h-3`,
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
    })
  );
}
var Uc = [`bg-orchid`, `bg-royal`, `bg-aloe`];
function Wc({ menu: e, ...t }) {
  let { closeModal: n } = A(),
    r = (0, G.useRef)([]),
    i = (0, G.useRef)(null),
    a = (e) => {
      let t = r.current[e];
      if (t === i.current) {
        i.current = null;
        return;
      }
      (i.current?.getAttribute(`data-value`) === `true` && i.current?.click(),
        (i.current = t));
    };
  return (0, W.jsxs)(Ac, {
    darkMode: !0,
    isMobile: !0,
    ...t,
    children: [
      (0, W.jsx)(`div`, {
        className: `fixed top-0 left-0 bg-black w-full px-4 sm:px-7.5 py-4 z-10`,
        children: (0, W.jsx)(`button`, {
          type: `button`,
          onClick: n,
          "aria-label": `Close menu`,
          className: `text-white p-1.5`,
          children: (0, W.jsx)(b, { name: `close` }),
        }),
      }),
      (0, W.jsx)(`nav`, {
        className: `w-screen h-screen bg-black text-white overflow-auto backface-hidden translate-z-0`,
        children: (0, W.jsxs)(`div`, {
          className: `relative wrapper pt-20 pb-52 min-h-screen`,
          children: [
            e.items.map((e, t) =>
              (0, W.jsx)(
                mt,
                {
                  children: ({ open: i }) =>
                    (0, W.jsxs)(`div`, {
                      className: `grid ${i ? `grid-rows-[min-content_1fr]` : `grid-rows-[min-content_0fr]`} transition-all duration-300`,
                      children: [
                        (0, W.jsx)(ht, {
                          className: `w-full ${Uc[t % Uc.length]} my-2 p-4 text-black`,
                          "data-value": i,
                          ref: (e) => {
                            r.current[t] = e;
                          },
                          onClick: () => {
                            a(t);
                          },
                          children: (0, W.jsxs)(`div`, {
                            className: `flex items-center`,
                            children: [
                              (0, W.jsx)(It, {
                                open: i,
                                wrapperClassName: `w-[18px] h-[18px]`,
                                strokeClassName: `w-[18px] h-[2px] bg-black`,
                              }),
                              (0, W.jsx)(`span`, {
                                className: `ml-2 text-h3`,
                                children: e.title,
                              }),
                            ],
                          }),
                        }),
                        (0, W.jsx)(gt, {
                          static: !0,
                          className: `overflow-hidden`,
                          "aria-hidden": !i,
                          children: (0, W.jsx)(`ul`, {
                            children: e.items.map((e) =>
                              e.url
                                ? (0, W.jsx)(
                                    `li`,
                                    {
                                      className: `text-h5 my-4 px-12 ${e.title === `Warehouse Sale` ? `text-[#FB533D]` : ``}`,
                                      children: (0, W.jsx)(c, {
                                        to: new URL(e.url).pathname,
                                        onClick: n,
                                        className: `flex items-center gap-1.5`,
                                        prefetch: `intent`,
                                        children: e.title,
                                      }),
                                    },
                                    e.title,
                                  )
                                : null,
                            ),
                          }),
                        }),
                      ],
                    }),
                },
                e.title,
              ),
            ),
            (0, W.jsxs)(`div`, {
              className: `w-full absolute bottom-[80px] text-body-sm`,
              children: [
                (0, W.jsx)(`div`, {
                  className: `border-y border-dark-gray`,
                  children: (0, W.jsx)(`a`, {
                    href: `/account`,
                    onClick: n,
                    className: `text-h5 py-3 block`,
                    children: `บัญชีผู้ใช้`,
                  }),
                }),
                (0, W.jsx)(`div`, {
                  className: `flex flex-col justify-end items-start my-3.5`,
                  children: (0, W.jsxs)(`div`, {
                    children: [
                      (0, W.jsx)(`a`, {
                        target: `_blank`,
                        href: `mailto:supply@shopify.com`,
                        rel: `noreferrer`,
                        onClick: n,
                        className: `menu__footer-link `,
                        children: `ติดต่อเรา`,
                      }),
                      (0, W.jsx)(c, {
                        to: `/faqs`,
                        onClick: n,
                        className: `menu__footer-link `,
                        children: `คำถามที่พบบ่อย`,
                      }),
                      (0, W.jsx)(c, {
                        to: `/shipping-and-returns`,
                        onClick: n,
                        className: `menu__footer-link `,
                        children: `การจัดส่งและการคืนสินค้า`,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function Gc() {
  let { currentModal: e } = A();
  switch (e.modalType) {
    case `SearchModal`:
      return (0, W.jsx)(Hc, { ...e.modalProps });
    case `MenuModal`:
      return (0, W.jsx)(Wc, { ...e.modalProps });
    case `QuickViewModal`:
      return (0, W.jsx)(C4cQuickViewModal, { ...e.modalProps });
    case `ShopPayModal`:
      return (0, W.jsx)(Vc, {});
    default:
      return null;
  }
}
var Kc = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/cha-ching-DXzrnWBu.mp3`;
function qc() {
  let { isCartOpen: e } = Wt(),
    t = Tt(S.ACTIONS.LinesAdd),
    n = (0, G.useRef)(!1),
    r = (0, G.useRef)(!0),
    i = (0, G.useRef)(!1),
    [a, o] = (0, G.useState)(!1);
  return (
    (0, G.useEffect)(() => {
      if (!e)
        if (t.length) {
          let e = t[0].formData;
          if (e) {
            let t = S.getFormInput(e);
            ((r.current = t.inputs.playChaChingSound),
              (i.current = t.inputs.closeModal));
          }
          i.current ? (n.current = !0) : o(!0);
        } else n.current &&= (o(!0), !1);
    }, [e, t]),
    {
      done: a,
      setDone: o,
      needToPlaySound: r.current,
      needToCloseModal: i.current,
    }
  );
}
function Jc({ children: e, collection: t }) {
  let { isCartOpen: n, openCart: i, closeCart: a } = Wt(),
    { closeModal: o } = A(),
    s = g(`root`),
    c = s?.menu,
    l = s?.cart,
    u = (0, G.useRef)(null),
    d = r().pathname === `/collections/performance-pack`,
    { done: f, setDone: p, needToPlaySound: h, needToCloseModal: _ } = qc(),
    v = (0, G.useCallback)(() => {
      (i(), h && u.current && u.current.play());
    }, [i, h]);
  return (
    (0, G.useEffect)(() => {
      u.current = new Audio(Kc);
    }, []),
    (0, G.useEffect)(() => {
      f &&
        (_
          ? (o(),
            ce(200).then(() => {
              v();
            }))
          : v(),
        p(!1));
    }, [f, p, _, o, v]),
    (0, W.jsxs)(W.Fragment, {
      children: [
        (0, W.jsx)(`div`, {
          className: `absolute top-0 left-0`,
          children: (0, W.jsx)(`a`, {
            href: `#mainContent`,
            className: `p-4 sr-only focus:block focus:not-sr-only`,
            children: `ข้ามไปยังเนื้อหา`,
          }),
        }),
        (0, W.jsx)(Jt, {}),
        c && (0, W.jsx)(Ar, { menu: c }),
        (0, W.jsx)(G.Suspense, {
          fallback: (0, W.jsx)(`div`, {}),
          children: (0, W.jsx)(m, {
            resolve: l,
            children: (e) =>
              (0, W.jsx)(ui, {
                isOpen: n,
                onClose: a,
                title: `Your cart ${e?.totalQuantity > 0 ? (e?.totalQuantity > 1 ? `(${e?.totalQuantity} items)` : `(${e?.totalQuantity} item)`) : `is empty`}`,
                children: (0, W.jsx)(Jr, { cart: e }),
              }),
          }),
        }),
        (0, W.jsx)(Gc, {}),
        (0, W.jsx)(`main`, {
          role: `main`,
          id: `mainContent`,
          className: `relative overflow-x-clip`,
          children: e,
        }),
        !d && (0, W.jsx)(Lr, { collection: t }),
        (0, W.jsx)(`div`, {
          className: `hidden`,
          children: (0, W.jsx)(`span`, {
            id: `NewWindowExternalSite`,
            children: `เปิดเว็บไซต์ภายนอกในหน้าต่างใหม่`,
          }),
        }),
      ],
    })
  );
}
var Yc = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/favicon-DKMmwVMo.svg`,
  Xc = `/c4c/c4c-error-computer.gif`;
function Zc({ statusText: e, statusCode: t, heading: n, subheading: r }) {
  return (0, W.jsxs)(`div`, {
    className: `grid min-h-screen w-full place-items-center bg-[radial-gradient(75.74%_75.74%_at_center,#ECCEFF_0,#DA9DFF_100%)] max-w-[100vw] overflow-hidden`,
    children: [
      (0, W.jsx)(Ct, {
        tickerStyle: `py-4 text-dsp font-grtsk-bold-tera text-[#ecceff] whitespace-nowrap uppercase pointer-events-none`,
        button: !1,
        children: [...[, , , ,]].map((n, r) =>
          (0, W.jsxs)(
            `p`,
            {
              className: `mt-20 md:mt-16 text-[120px] md:text-[160px] lg:text-[200px] lg:leading-[0.7]`,
              children: [e, t && ` ${t}`, ` `],
            },
            r,
          ),
        ),
      }),
      (0, W.jsxs)(`div`, {
        className: `text-center wrapper max-w-[100vw]!`,
        children: [
          (0, W.jsx)(`div`, {
            className: `-mt-36 md:-mt-48 lg:-mt-64 relative h-[300px] w-[300px] md:h-[420px] md:w-[420px] lg:h-[540px] lg:w-[540px] max-w-full mx-auto`,
            children: (0, W.jsx)(`img`, {
              src: Xc,
              alt: `คอมพิวเตอร์ C4C กำลังเดิน`,
              className: `h-full w-full object-contain`,
            }),
          }),
          (0, W.jsx)(`p`, {
            className: `text-h4 -mt-8 md:-mt-12 mb-2 relative`,
            dangerouslySetInnerHTML: { __html: n },
          }),
          r && (0, W.jsx)(`p`, { children: r }),
          (0, W.jsx)(c, {
            to: `/`,
            className: `inline-block bg-black text-off-white lg:transition-colors lg:hover:bg-orchid lg:hover:text-black lg:active:bg-[#ecceff] lg:active:text-black focus-visible:outline-orchid focus-visible:outline-2 text-lg md:text-xl font-medium px-8 md:px-10 py-3 md:py-4 overflow-hidden rounded-full mb-16 mt-8`,
            children: `กลับหน้าแรก`,
          }),
        ],
      }),
    ],
  });
}
function Qc() {
  let e = {
    "@context": `https://schema.org`,
    "@type": `Organization`,
    name: P,
    url: re,
    logo:
      g(`root`)?.socialShareImage ||
      `/__shopify/s/files/1/0458/4836/3030/files/Supply-DevMode-Social-Image-1200x630_6a0e43db-1156-45e8-948e-8246725f7aba.jpg`,
  };
  return (0, W.jsx)(x, {
    type: `application/ld+json`,
    dangerouslySetInnerHTML: { __html: JSON.stringify(e) },
  });
}
var $c = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/inter-variable-BXwzHwyl.woff2`,
  el = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/fraktion-Dgrtzi66.woff2`;
function tl() {
  if (typeof window > `u`) return !1;
  let e = window.Shopify?.customerPrivacy,
    t = e?.currentVisitorConsent?.().analytics;
  return (
    (t === !0 || String(t) === `yes`) &&
    (e?.analyticsProcessingAllowed?.() ?? !1)
  );
}
var nl = ne;
function rl({ consent: e }) {
  let [t, n] = (0, G.useState)(!1),
    { privacyBanner: r = null } = E({
      storefrontAccessToken: e.storefrontAccessToken,
      checkoutDomain: e.checkoutDomain,
      onReady: () => {
        n(tl());
      },
      onVisitorConsentCollected: () => {
        n(tl());
      },
    });
  return (
    (0, G.useEffect)(() => {
      t || (r && r.loadBanner());
    }, [r, t]),
    t &&
      (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(il, {}), (0, W.jsx)(al, {})],
      })
  );
}
var il = () => {
    (0, G.useEffect)(() => {
      window.dataLayer ||
        (function (e, t, n, r, i) {
          ((e[r] = e[r] || []),
            e[r].push({ "gtm.start": new Date().getTime(), event: `gtm.js` }));
          var a = t.getElementsByTagName(n)[0],
            o = t.createElement(n),
            s = r == `dataLayer` ? `` : `&l=` + r;
          ((o.async = !0),
            (o.src = `https://www.googletagmanager.com/gtm.js?id=` + i + s));
          var c = t.querySelector(`[nonce]`);
          (c && o.setAttribute(`nonce`, c.nonce || c.getAttribute(`nonce`)),
            a.parentNode.insertBefore(o, a));
        })(window, document, `script`, `dataLayer`, `${nl}`);
    }, []);
  },
  al = () => {
    (0, G.useEffect)(() => {
      window._fs_namespace ||
        ((window._fs_host = `fullstory.com`),
        (window._fs_script = `edge.fullstory.com/s/fs.js`),
        (window._fs_org = `o-22S34D-na1`),
        (window._fs_namespace = `FS`),
        (function (e, t, n, r, i, a, o, s) {
          var c,
            l,
            u = (function (t) {
              return (
                !(t in e) ||
                (e.console &&
                  e.console.log &&
                  e.console.log(
                    `FullStory namespace conflict. Please set window["_fs_namespace"].`,
                  ),
                !1)
              );
            })(n);
          function d(e) {
            var t,
              n = [];
            function r() {
              t &&
                (n.forEach(function (e) {
                  var n;
                  try {
                    n = e[t[0]] && e[t[0]](t[1]);
                  } catch (t) {
                    e[3] && e[3](t);
                    return;
                  }
                  n && n.then ? n.then(e[2], e[3]) : e[2] && e[2](n);
                }),
                (n.length = 0));
            }
            function i(e) {
              return function (n) {
                t || ((t = [e, n]), r());
              };
            }
            return (
              e(i(0), i(1)),
              {
                then: function (e, t) {
                  return d(function (i, a) {
                    (n.push([e, t, i, a]), r());
                  });
                },
              }
            );
          }
          u &&
            ((o = e[n] =
              (function () {
                var e = function (e, n, r, i) {
                  function a(a, o) {
                    t(e, n, r, a, o, i);
                  }
                  i ||= 2;
                  var o,
                    s = /Async$/;
                  return s.test(e)
                    ? ((e = e.replace(s, ``)),
                      typeof Promise == `function` ? new Promise(a) : d(a))
                    : t(e, n, r, o, o, i);
                };
                function t(t, n, r, i, a, o) {
                  return e._api
                    ? e._api(t, n, r, i, a, o)
                    : (e.q && e.q.push([t, n, r, i, a, o]), null);
                }
                return ((e.q = []), e);
              })()),
            (s = function (e) {
              function t(t) {
                typeof t[4] == `function` && t[4](Error(e));
              }
              var n = o.q;
              if (n) {
                for (var r = 0; r < n.length; r++) t(n[r]);
                ((n.length = 0), (n.push = t));
              }
            }),
            (function () {
              (((a = t.createElement(r)).async = !0),
                (a.crossOrigin = `anonymous`),
                (a.src = `https://` + i),
                (a.onerror = function () {
                  s(`Error loading ` + i);
                }));
              var e = t.getElementsByTagName(r)[0];
              e && e.parentNode
                ? e.parentNode.insertBefore(a, e)
                : t.head.appendChild(a);
            })(),
            (function () {
              function e() {}
              function t(e, t, n) {
                o(e, t, n, 1);
              }
              function n(e, n, r) {
                t(`setProperties`, { type: e, properties: n }, r);
              }
              function r(e, t) {
                n(`user`, e, t);
              }
              function i(e, t, n) {
                (r({ uid: e }, n), t && r(t, n));
              }
              ((o.identify = i),
                (o.setUserVars = r),
                (o.identifyAccount = e),
                (o.clearUserCookie = e),
                (o.setVars = n),
                (o.event = function (e, n, r) {
                  t(`trackEvent`, { name: e, properties: n }, r);
                }),
                (o.anonymize = function () {
                  i(!1);
                }),
                (o.shutdown = function () {
                  t(`shutdown`);
                }),
                (o.restart = function () {
                  t(`restart`);
                }),
                (o.log = function (e, n) {
                  t(`log`, { level: e, msg: n });
                }),
                (o.consent = function (e) {
                  t(`setIdentity`, { consent: !arguments.length || e });
                }));
            })(),
            (c = `fetch`),
            (l = `XMLHttpRequest`),
            (o._w = {}),
            (o._w[l] = e[l]),
            (o._w[c] = e[c]),
            e[c] &&
              (e[c] = function () {
                return o._w[c].apply(this, arguments);
              }),
            (o._v = `2.0.0`));
        })(
          window,
          document,
          window._fs_namespace,
          `script`,
          window._fs_script,
        ));
    }, []);
  },
  ol = ({ formMethod: e, currentUrl: t, nextUrl: n }) =>
    !!((e && e !== `GET`) || t.toString() === n.toString()),
  sl = () => [
    { rel: `stylesheet`, href: Vt },
    {
      rel: `stylesheet`,
      href: `/__external/cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.5/swiper-bundle.min.css`,
    },
    { rel: `stylesheet`, href: Bt },
    { rel: `icon`, type: `image/svg+xml`, href: Yc },
    { rel: `preconnect`, href: `https://cdn.shopify.com` },
    { rel: `preconnect`, href: `https://shop.app` },
    { rel: `preconnect`, href: `https://supplystore2021.myshopify.com/` },
    {
      rel: `preload`,
      href: $c,
      as: `font`,
      type: `font/woff2`,
      crossOrigin: `anonymous`,
    },
    {
      rel: `preload`,
      href: el,
      as: `font`,
      type: `font/woff2`,
      crossOrigin: `anonymous`,
    },
  ];
function cl({ children: e, collection: t }) {
  let n = T(),
    i = g(`root`),
    a = te(),
    o = r();
  return i
    ? (0, W.jsxs)(`html`, {
        suppressHydrationWarning: !0,
        lang: `th`,
        className: y(
          a && `bg-black`,
          o.pathname === `/collections/dev-mode` &&
            `cursor-[url(~/assets/images/general/global/collection/dev-mode/dev-mode-shoppy-cursor.svg)_9.6_28.8,auto] [&_a:hover,&_button:hover]:cursor-[url(~/assets/images/general/global/collection/dev-mode/dev-mode-shoppy-cursor-link.svg)_9.6_28.8,auto]`,
        ),
        children: [
          (0, W.jsxs)(`head`, {
            children: [
              (0, W.jsx)(`meta`, { charSet: `utf-8` }),
              (0, W.jsx)(`meta`, {
                name: `viewport`,
                content: `width=device-width,initial-scale=1`,
              }),
              (0, W.jsx)(`meta`, {
                name: `google-site-verification`,
                content: `uexb6diTZjm0cFTH2YvbLEYlWlHEznar-7A_E_080Js`,
              }),
              (0, W.jsx)(`link`, {
                rel: `canonical`,
                href: `${re}${o.pathname}`,
              }),
              (0, W.jsx)(p, {}),
              (0, W.jsx)(d, {}),
              (0, W.jsx)(Qc, {}),
            ],
          }),
          (0, W.jsxs)(`body`, {
            children: [
              (0, W.jsx)(O.Provider, {
                canTrack: tl,
                cart: i.cart,
                shop: i.shop,
                consent: i.consent,
                children: (0, W.jsx)(Ut, {
                  children: (0, W.jsx)(j, {
                    children: (0, W.jsx)(Jc, { collection: t, children: e }),
                  }),
                }),
              }),
              (0, W.jsx)(rl, { consent: i.consent }),
              (0, W.jsx)(f, { nonce: n }),
              (0, W.jsx)(l, { nonce: n }),
            ],
          }),
        ],
      })
    : null;
}
var ll = t(function () {
    let [e, t] = (0, G.useState)(void 0),
      [n, r] = (0, G.useState)(!0);
    return (0, W.jsx)(cl, {
      collection: e,
      children: (0, W.jsx)(u, {
        context: {
          setCollection: t,
          playSuperheroVideo: n,
          setPlaySuperheroVideo: r,
        },
      }),
    });
  }),
  ul = s(function () {
    let e = g(`root`),
      t = T(),
      n = o(),
      r = `Server error`,
      i = 0,
      a = `It's not you, it's definitely us!`,
      s = `Please try again soon.`;
    return (
      h(n) &&
        ((r = n.data || n.statusText),
        (i = n.status),
        i >= 400 &&
          i < 500 &&
          ((a =
            i === 404
              ? `Nope. Nothing to see here!`
              : `Over here, just losing it,<br>the page you're looking for that is.`),
          (s = ``))),
      (0, W.jsxs)(`html`, {
        suppressHydrationWarning: !0,
        lang: `en`,
        children: [
          (0, W.jsxs)(`head`, {
            children: [
              (0, W.jsx)(`meta`, { charSet: `utf-8` }),
              (0, W.jsx)(`meta`, {
                name: `viewport`,
                content: `width=device-width,initial-scale=1`,
              }),
              (0, W.jsx)(`title`, { children: r }),
              (0, W.jsx)(p, {}),
              (0, W.jsx)(d, {}),
              (0, W.jsx)(Qc, {}),
            ],
          }),
          (0, W.jsxs)(`body`, {
            children: [
              (0, W.jsx)(Ut, {
                children: (0, W.jsx)(j, {
                  children: (0, W.jsx)(Jc, {
                    children: (0, W.jsx)(Zc, {
                      statusText: r,
                      statusCode: i,
                      heading: a,
                      subheading: s,
                    }),
                  }),
                }),
              }),
              e && (0, W.jsx)(rl, { consent: e.consent }),
              (0, W.jsx)(f, { nonce: t }),
              (0, W.jsx)(l, { nonce: t }),
            ],
          }),
        ],
      })
    );
  });
export {
  ul as ErrorBoundary,
  ll as default,
  sl as links,
  ol as shouldRevalidate,
};
