const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/Preview-rbjowujZ.js",
      "assets/rolldown-runtime-CNC7AqOf.js",
      "assets/chunk-QUQL4437-88Fksy1x.js",
    ]),
) => i.map((i) => d[i]);
import { a as e, n as t, r as n, t as r } from "./rolldown-runtime-CNC7AqOf.js";
import {
  G as i,
  H as a,
  K as o,
  W as s,
  a as c,
  j as l,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as u } from "./jsx-runtime-DiK4U9sA.js";
import { t as d } from "./Icon-CCB7glW2.js";
import { d as f, t as p, u as m } from "./production-Nazhcks5.js";
import { t as h } from "./Model3DViewer-Ks8H2Hho.js";
import { t as g } from "./useWindowSize-BZOzxiQx.js";
import {
  D as _,
  O as v,
  T as y,
  _ as b,
  a as x,
  o as S,
} from "./utils-Cq_W-JDE.js";
import { t as C } from "./gsap-Bi_c5vh2.js";
import { n as w, r as T, t as E } from "./CounterLayout-6ddEUD0D.js";
import { t as D } from "./useClientOnly-B-OmisBs.js";
import { t as O } from "./Button-C8XvwiMm.js";
import { t as k } from "./useScrollTrigger-BIVdmfT-.js";
import { t as A } from "./dist-EiSFboGF.js";
var j = e(o(), 1),
  M = u();
function N({
  animated: e = !1,
  animationOrder: t = [],
  border: n = !0,
  gear: r = !0,
}) {
  let [i, a] = (0, j.useState)(!1),
    [o, s] = (0, j.useState)(0),
    [c, l] = (0, j.useState)(1);
  return (
    (0, j.useEffect)(() => {
      function n() {
        (o < t.length - 2 && (s(o + 1), a(!i)),
          c < t.length - 1 && (l(c + 1), a(!i)));
      }
      let r;
      return (
        e && (r = setInterval(n, 800)),
        () => {
          clearInterval(r);
        }
      );
    }, [e, o, c, i, t.length]),
    (0, M.jsxs)(`div`, {
      className: `relative w-full h-0 pb-[140%]`,
      children: [
        (0, M.jsxs)(`div`, {
          className: `counter__flap`,
          children: [
            (0, M.jsx)(`span`, {
              className: ` ${n && `counter__flap-border`} counter__flap-span counter__flap-top`,
              children: (0, M.jsx)(`img`, {
                src: t[c],
                alt: `Counter flap`,
                className: `counter__flap-image counter__flap-top-content`,
              }),
            }),
            (0, M.jsx)(`span`, {
              className: `${n && `counter__flap-border`} counter__flap-span counter__flap-bottom to bottom ${e ? (i ? `animate-counter__to-bottom-flap-n z-1 origin-top-left` : `animate-counter__to-bottom-flap z-1 origin-top-left`) : ``}`,
              children: (0, M.jsx)(`img`, {
                src: t[c],
                alt: `Counter flap`,
                className: `counter__flap-image counter__flap-bottom-content`,
              }),
            }),
            (0, M.jsx)(`span`, {
              className: `${n && `counter__flap-border`} counter__flap-span counter__flap-top from top ${e ? (i ? `animate-counter__from-top-flap-n z-1 origin-bottom-right` : `animate-counter__from-top-flap z-1 origin-bottom-right`) : ``}`,
              children: (0, M.jsx)(`img`, {
                src: t[o],
                alt: `Counter flap`,
                className: `counter__flap-image counter__flap-top-content`,
              }),
            }),
            (0, M.jsx)(`span`, {
              className: `${n && `counter__flap-border`} counter__flap-span counter__flap-bottom`,
              children: (0, M.jsx)(`img`, {
                src: t[o],
                alt: `Counter flap`,
                className: `counter__flap-image counter__flap-bottom-content`,
              }),
            }),
          ],
        }),
        r &&
          (0, M.jsxs)(M.Fragment, {
            children: [
              (0, M.jsx)(`div`, {
                className: `counter__gear counter__gear-left`,
                children: (0, M.jsx)(`span`, {
                  className: `counter__gear-span`,
                }),
              }),
              (0, M.jsx)(`div`, {
                className: `counter__gear counter__gear-right`,
                children: (0, M.jsx)(`span`, {
                  className: `counter__gear-span`,
                }),
              }),
            ],
          }),
      ],
    })
  );
}
var P = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/0-ycaZe1Cc.svg`,
  F = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/1-EG-Saqim.svg`,
  I = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/2-Du6J-MTA.svg`,
  L = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/3-C4uINXl0.svg`,
  R = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/5-iRQlwLoD.svg`,
  z = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/9--wyrwN-s.svg`;
function ee({ startAnimation: e = !1 }) {
  return (0, M.jsxs)(M.Fragment, {
    children: [
      (0, M.jsx)(`div`, {
        className: `relative lg:hidden`,
        children: (0, M.jsxs)(`div`, {
          className: `relative w-[90vmin] md:w-[75vmin] flex justify-center bg-off-black rounded-[12px] px-[2%] py-[3%]`,
          children: [
            (0, M.jsx)(`div`, {
              className: `w-[18%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [R, R] }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[18%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [L, L] }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[18%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [F, I], animated: e }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[18%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [z, P], animated: e }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[18%] mx-[1%]`,
              children: (0, M.jsx)(N, {
                animationOrder: [z, P, F],
                animated: e,
              }),
            }),
          ],
        }),
      }),
      (0, M.jsx)(`div`, {
        className: `relative hidden lg:block`,
        children: (0, M.jsxs)(`div`, {
          className: `relative w-[100vmin] flex justify-center bg-off-black rounded-[16px] px-[1%] py-[2%]`,
          children: [
            (0, M.jsx)(`div`, {
              className: `w-[12%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [P, P] }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[12%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [L, L] }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[12%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [R, R] }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[12%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [F, I], animated: e }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[12%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [z, P], animated: e }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[12%] mx-[1%]`,
              children: (0, M.jsx)(N, { animationOrder: [z, P], animated: e }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-[12%] mx-[1%]`,
              children: (0, M.jsx)(N, {
                animationOrder: [z, P, F],
                animated: e,
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
var te = 1;
function ne() {
  let { setCurrentSectionIndex: e } = T(),
    t = (0, j.useRef)(null),
    n = (0, j.useRef)(null),
    r = (0, j.useRef)(null),
    [i, a] = (0, j.useState)(!1);
  return (
    (0, j.useEffect)(() => {
      e(te);
    }, [e]),
    (0, j.useEffect)(() => {
      let e = t.current,
        i = n.current,
        o = r.current;
      (C.set(e, { autoAlpha: 0, y: `10%` }),
        C.set(i, { autoAlpha: 0, scale: 0.99, y: `5%` }));
      function s() {
        let t = C.timeline({
          onComplete: () => {
            a(!0);
          },
        });
        return (
          t.to(e, { autoAlpha: 1, y: 0, duration: 1 }, 0.5),
          t.to(
            i,
            { scale: 1, autoAlpha: 1, y: 0, ease: `power2.out`, duration: 1 },
            `-=0.5`,
          ),
          t
        );
      }
      function c() {
        let e = C.timeline({});
        return (
          e.to(`.counter__hero-subtitle-text`, {
            duration: 1,
            ease: `power4.out`,
            transform: `translateY(0%) skewY(0deg)`,
            stagger: 0.15,
          }),
          e.to(o, {
            duration: 1,
            ease: `power4.out`,
            clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%)`,
          }),
          e
        );
      }
      let l = C.timeline();
      return (
        l.add(s()).add(c()),
        () => {
          (l.kill(), (l = null));
        }
      );
    }, []),
    (0, M.jsx)(`div`, {
      className: `bg-black`,
      children: (0, M.jsxs)(`div`, {
        className: `wrapper h-[calc(100vh_-_117px)] md:h-[calc(100vh_-_127px)] flex flex-col justify-around items-center pt-16 lg:pt-8 2xl:pt-24 pb-16 lg:pb-8 2xl:pb-24`,
        children: [
          (0, M.jsx)(`div`, {
            className: `w-full max-w-[70vw] sm:max-w-[55vw] md:max-w-[50vmin] 2xl:max-w-[40vmin] mx-auto invisible`,
            ref: t,
            children: (0, M.jsx)(`img`, {
              src: w,
              alt: `Shopify counter`,
              className: `block w-full mx-auto mb-4`,
            }),
          }),
          (0, M.jsx)(`div`, {
            ref: n,
            className: `invisible`,
            children: (0, M.jsx)(ee, { startAnimation: i }),
          }),
          (0, M.jsxs)(`div`, {
            children: [
              (0, M.jsxs)(`div`, {
                className: `w-full max-w-[23ch] mx-auto lg:mt-4 text-h4 text-white flex flex-wrap items-center justify-center whitespace-pre-wrap`,
                children: [
                  (0, M.jsx)(`p`, {
                    className: `sr-only`,
                    children: `Easy to use. Hard for your business to live without.`,
                  }),
                  `Easy to use. Hard for your business to live without.`
                    .split(` `)
                    .map((e) => e + ` `)
                    .map((e, t) =>
                      (0, M.jsx)(
                        `div`,
                        {
                          className: `overflow-hidden`,
                          children: (0, M.jsx)(`span`, {
                            className: `counter__hero-subtitle-text counter__animated-word`,
                            children: e,
                          }),
                        },
                        t,
                      ),
                    ),
                ],
              }),
              (0, M.jsx)(`div`, {
                className: `mt-[7vmin] h-[5vh] [clip-path:polygon(0_0,100%_0,100%_0,0_0)] md:mt-[5vmin]`,
                ref: r,
                children: (0, M.jsx)(`span`, {
                  className: `block relative w-[2px] h-full mx-auto bg-white/30 overflow-hidden before:block before:w-full before:h-full before:bg-white before:absolute before:top-0 before:left-0 before:animate-counter__vertical-line`,
                }),
              }),
            ],
          }),
        ],
      }),
    })
  );
}
var re = r((e, t) => {
    var n = function (e) {
      return r(e) && !i(e);
    };
    function r(e) {
      return !!e && typeof e == `object`;
    }
    function i(e) {
      var t = Object.prototype.toString.call(e);
      return t === `[object RegExp]` || t === `[object Date]` || o(e);
    }
    var a =
      typeof Symbol == `function` && Symbol.for
        ? Symbol.for(`react.element`)
        : 60103;
    function o(e) {
      return e.$$typeof === a;
    }
    function s(e) {
      return Array.isArray(e) ? [] : {};
    }
    function c(e, t) {
      return t.clone !== !1 && t.isMergeableObject(e) ? g(s(e), e, t) : e;
    }
    function l(e, t, n) {
      return e.concat(t).map(function (e) {
        return c(e, n);
      });
    }
    function u(e, t) {
      if (!t.customMerge) return g;
      var n = t.customMerge(e);
      return typeof n == `function` ? n : g;
    }
    function d(e) {
      return Object.getOwnPropertySymbols
        ? Object.getOwnPropertySymbols(e).filter(function (t) {
            return Object.propertyIsEnumerable.call(e, t);
          })
        : [];
    }
    function f(e) {
      return Object.keys(e).concat(d(e));
    }
    function p(e, t) {
      try {
        return t in e;
      } catch {
        return !1;
      }
    }
    function m(e, t) {
      return (
        p(e, t) &&
        !(
          Object.hasOwnProperty.call(e, t) &&
          Object.propertyIsEnumerable.call(e, t)
        )
      );
    }
    function h(e, t, n) {
      var r = {};
      return (
        n.isMergeableObject(e) &&
          f(e).forEach(function (t) {
            r[t] = c(e[t], n);
          }),
        f(t).forEach(function (i) {
          m(e, i) ||
            (p(e, i) && n.isMergeableObject(t[i])
              ? (r[i] = u(i, n)(e[i], t[i], n))
              : (r[i] = c(t[i], n)));
        }),
        r
      );
    }
    function g(e, t, r) {
      ((r ||= {}),
        (r.arrayMerge = r.arrayMerge || l),
        (r.isMergeableObject = r.isMergeableObject || n),
        (r.cloneUnlessOtherwiseSpecified = c));
      var i = Array.isArray(t);
      return i === Array.isArray(e)
        ? i
          ? r.arrayMerge(e, t, r)
          : h(e, t, r)
        : c(t, r);
    }
    ((g.all = function (e, t) {
      if (!Array.isArray(e)) throw Error(`first argument should be an array`);
      return e.reduce(function (e, n) {
        return g(e, n, t);
      }, {});
    }),
      (t.exports = g));
  }),
  ie = n({ default: () => se });
function ae(e, t) {
  return !!(e === t || (B(e) && B(t)));
}
function oe(e, t) {
  if (e.length !== t.length) return !1;
  for (var n = 0; n < e.length; n++) if (!ae(e[n], t[n])) return !1;
  return !0;
}
function se(e, t) {
  t === void 0 && (t = oe);
  var n,
    r = [],
    i,
    a = !1;
  function o() {
    var o = [...arguments];
    return a && n === this && t(o, r)
      ? i
      : ((i = e.apply(this, o)), (a = !0), (n = this), (r = o), i);
  }
  return o;
}
var B,
  ce = t(() => {
    B =
      Number.isNaN ||
      function (e) {
        return typeof e == `number` && e !== e;
      };
  }),
  V = r((e, t) => {
    var n = typeof Element < `u`,
      r = typeof Map == `function`,
      i = typeof Set == `function`,
      a = typeof ArrayBuffer == `function` && !!ArrayBuffer.isView;
    function o(e, t) {
      if (e === t) return !0;
      if (e && t && typeof e == `object` && typeof t == `object`) {
        if (e.constructor !== t.constructor) return !1;
        var s, c, l;
        if (Array.isArray(e)) {
          if (((s = e.length), s != t.length)) return !1;
          for (c = s; c-- !== 0;) if (!o(e[c], t[c])) return !1;
          return !0;
        }
        var u;
        if (r && e instanceof Map && t instanceof Map) {
          if (e.size !== t.size) return !1;
          for (u = e.entries(); !(c = u.next()).done;)
            if (!t.has(c.value[0])) return !1;
          for (u = e.entries(); !(c = u.next()).done;)
            if (!o(c.value[1], t.get(c.value[0]))) return !1;
          return !0;
        }
        if (i && e instanceof Set && t instanceof Set) {
          if (e.size !== t.size) return !1;
          for (u = e.entries(); !(c = u.next()).done;)
            if (!t.has(c.value[0])) return !1;
          return !0;
        }
        if (a && ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) {
          if (((s = e.length), s != t.length)) return !1;
          for (c = s; c-- !== 0;) if (e[c] !== t[c]) return !1;
          return !0;
        }
        if (e.constructor === RegExp)
          return e.source === t.source && e.flags === t.flags;
        if (
          e.valueOf !== Object.prototype.valueOf &&
          typeof e.valueOf == `function` &&
          typeof t.valueOf == `function`
        )
          return e.valueOf() === t.valueOf();
        if (
          e.toString !== Object.prototype.toString &&
          typeof e.toString == `function` &&
          typeof t.toString == `function`
        )
          return e.toString() === t.toString();
        if (((l = Object.keys(e)), (s = l.length), s !== Object.keys(t).length))
          return !1;
        for (c = s; c-- !== 0;)
          if (!Object.prototype.hasOwnProperty.call(t, l[c])) return !1;
        if (n && e instanceof Element) return !1;
        for (c = s; c-- !== 0;)
          if (
            !(
              (l[c] === `_owner` || l[c] === `__v` || l[c] === `__o`) &&
              e.$$typeof
            ) &&
            !o(e[l[c]], t[l[c]])
          )
            return !1;
        return !0;
      }
      return e !== e && t !== t;
    }
    t.exports = function (e, t) {
      try {
        return o(e, t);
      } catch (e) {
        if ((e.message || ``).match(/stack|recursion/i))
          return (
            console.warn(`react-fast-compare cannot handle circular refs`),
            !1
          );
        throw e;
      }
    };
  }),
  le = r((e, t) => {
    t.exports = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
  }),
  ue = r((e, t) => {
    var n = le();
    function r() {}
    function i() {}
    ((i.resetWarningCache = r),
      (t.exports = function () {
        function e(e, t, r, i, a, o) {
          if (o !== n) {
            var s = Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
            );
            throw ((s.name = `Invariant Violation`), s);
          }
        }
        e.isRequired = e;
        function t() {
          return e;
        }
        var a = {
          array: e,
          bigint: e,
          bool: e,
          func: e,
          number: e,
          object: e,
          string: e,
          symbol: e,
          any: e,
          arrayOf: t,
          element: e,
          elementType: e,
          instanceOf: t,
          node: e,
          objectOf: t,
          oneOf: t,
          oneOfType: t,
          shape: t,
          exact: t,
          checkPropTypes: i,
          resetWarningCache: r,
        };
        return ((a.PropTypes = a), a);
      }));
  }),
  de = r((e, t) => {
    t.exports = ue()();
  }),
  H = r((e, t) => {
    var n = Object.create,
      r = Object.defineProperty,
      i = Object.getOwnPropertyDescriptor,
      a = Object.getOwnPropertyNames,
      o = Object.getPrototypeOf,
      s = Object.prototype.hasOwnProperty,
      c = (e, t) => {
        for (var n in t) r(e, n, { get: t[n], enumerable: !0 });
      },
      l = (e, t, n, o) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let c of a(t))
            !s.call(e, c) &&
              c !== n &&
              r(e, c, {
                get: () => t[c],
                enumerable: !(o = i(t, c)) || o.enumerable,
              });
        return e;
      },
      u = (e, t, i) => (
        (i = e == null ? {} : n(o(e))),
        l(
          t || !e || !e.__esModule
            ? r(i, `default`, { value: e, enumerable: !0 })
            : i,
          e,
        )
      ),
      d = (e) => l(r({}, `__esModule`, { value: !0 }), e),
      f = {};
    (c(f, { defaultProps: () => w, propTypes: () => S }), (t.exports = d(f)));
    var {
        string: p,
        bool: m,
        number: h,
        array: g,
        oneOfType: _,
        shape: v,
        object: y,
        func: b,
        node: x,
      } = u(de()).default,
      S = {
        url: _([p, g, y]),
        playing: m,
        loop: m,
        controls: m,
        volume: h,
        muted: m,
        playbackRate: h,
        width: _([p, h]),
        height: _([p, h]),
        style: y,
        progressInterval: h,
        playsinline: m,
        pip: m,
        stopOnUnmount: m,
        light: _([m, p, y]),
        playIcon: x,
        previewTabIndex: h,
        previewAriaLabel: p,
        fallback: x,
        oEmbedUrl: p,
        wrapper: _([p, b, v({ render: b.isRequired })]),
        config: v({
          soundcloud: v({ options: y }),
          youtube: v({ playerVars: y, embedOptions: y, onUnstarted: b }),
          facebook: v({ appId: p, version: p, playerId: p, attributes: y }),
          dailymotion: v({ params: y }),
          vimeo: v({ playerOptions: y, title: p }),
          mux: v({ attributes: y, version: p }),
          file: v({
            attributes: y,
            tracks: g,
            forceVideo: m,
            forceAudio: m,
            forceHLS: m,
            forceSafariHLS: m,
            forceDisableHls: m,
            forceDASH: m,
            forceFLV: m,
            hlsOptions: y,
            hlsVersion: p,
            dashVersion: p,
            flvVersion: p,
          }),
          wistia: v({ options: y, playerId: p, customControls: g }),
          mixcloud: v({ options: y }),
          twitch: v({ options: y, playerId: p }),
          vidyard: v({ options: y }),
        }),
        onReady: b,
        onStart: b,
        onPlay: b,
        onPause: b,
        onBuffer: b,
        onBufferEnd: b,
        onEnded: b,
        onError: b,
        onDuration: b,
        onSeek: b,
        onPlaybackRateChange: b,
        onPlaybackQualityChange: b,
        onProgress: b,
        onClickPreview: b,
        onEnablePIP: b,
        onDisablePIP: b,
      },
      C = () => {},
      w = {
        playing: !1,
        loop: !1,
        controls: !1,
        volume: null,
        muted: !1,
        playbackRate: 1,
        width: `640px`,
        height: `360px`,
        style: {},
        progressInterval: 1e3,
        playsinline: !1,
        pip: !1,
        stopOnUnmount: !0,
        light: !1,
        fallback: null,
        wrapper: `div`,
        previewTabIndex: 0,
        previewAriaLabel: ``,
        oEmbedUrl: `https://noembed.com/embed?url={url}`,
        config: {
          soundcloud: {
            options: {
              visual: !0,
              buying: !1,
              liking: !1,
              download: !1,
              sharing: !1,
              show_comments: !1,
              show_playcount: !1,
            },
          },
          youtube: {
            playerVars: {
              playsinline: 1,
              showinfo: 0,
              rel: 0,
              iv_load_policy: 3,
              modestbranding: 1,
            },
            embedOptions: {},
            onUnstarted: C,
          },
          facebook: {
            appId: `1309697205772819`,
            version: `v3.3`,
            playerId: null,
            attributes: {},
          },
          dailymotion: { params: { api: 1, "endscreen-enable": !1 } },
          vimeo: {
            playerOptions: {
              autopause: !1,
              byline: !1,
              portrait: !1,
              title: !1,
            },
            title: null,
          },
          mux: { attributes: {}, version: `2` },
          file: {
            attributes: {},
            tracks: [],
            forceVideo: !1,
            forceAudio: !1,
            forceHLS: !1,
            forceDASH: !1,
            forceFLV: !1,
            hlsOptions: {},
            hlsVersion: `1.1.4`,
            dashVersion: `3.1.3`,
            flvVersion: `1.5.0`,
            forceDisableHls: !1,
          },
          wistia: { options: {}, playerId: null, customControls: null },
          mixcloud: { options: { hide_cover: 1 } },
          twitch: { options: {}, playerId: null },
          vidyard: { options: {} },
        },
        onReady: C,
        onStart: C,
        onPlay: C,
        onPause: C,
        onBuffer: C,
        onBufferEnd: C,
        onEnded: C,
        onError: C,
        onDuration: C,
        onSeek: C,
        onPlaybackRateChange: C,
        onPlaybackQualityChange: C,
        onProgress: C,
        onClickPreview: C,
        onEnablePIP: C,
        onDisablePIP: C,
      };
  }),
  fe = r((e, t) => {
    t.exports = function (e, t, a) {
      var o = document.head || document.getElementsByTagName(`head`)[0],
        s = document.createElement(`script`);
      (typeof t == `function` && ((a = t), (t = {})),
        (t ||= {}),
        (a ||= function () {}),
        (s.type = t.type || `text/javascript`),
        (s.charset = t.charset || `utf8`),
        (s.async = `async` in t ? !!t.async : !0),
        (s.src = e),
        t.attrs && n(s, t.attrs),
        t.text && (s.text = `` + t.text),
        (`onload` in s ? r : i)(s, a),
        s.onload || r(s, a),
        o.appendChild(s));
    };
    function n(e, t) {
      for (var n in t) e.setAttribute(n, t[n]);
    }
    function r(e, t) {
      ((e.onload = function () {
        ((this.onerror = this.onload = null), t(null, e));
      }),
        (e.onerror = function () {
          ((this.onerror = this.onload = null),
            t(Error(`Failed to load ` + this.src), e));
        }));
    }
    function i(e, t) {
      e.onreadystatechange = function () {
        (this.readyState != `complete` && this.readyState != `loaded`) ||
          ((this.onreadystatechange = null), t(null, e));
      };
    }
  }),
  U = r((e, t) => {
    var n = Object.create,
      r = Object.defineProperty,
      i = Object.getOwnPropertyDescriptor,
      a = Object.getOwnPropertyNames,
      s = Object.getPrototypeOf,
      c = Object.prototype.hasOwnProperty,
      l = (e, t) => {
        for (var n in t) r(e, n, { get: t[n], enumerable: !0 });
      },
      u = (e, t, n, o) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let s of a(t))
            !c.call(e, s) &&
              s !== n &&
              r(e, s, {
                get: () => t[s],
                enumerable: !(o = i(t, s)) || o.enumerable,
              });
        return e;
      },
      d = (e, t, i) => (
        (i = e == null ? {} : n(s(e))),
        u(
          t || !e || !e.__esModule
            ? r(i, `default`, { value: e, enumerable: !0 })
            : i,
          e,
        )
      ),
      f = (e) => u(r({}, `__esModule`, { value: !0 }), e),
      p = {};
    (l(p, {
      callPlayer: () => N,
      getConfig: () => j,
      getSDK: () => A,
      isBlobUrl: () => F,
      isMediaStream: () => P,
      lazy: () => _,
      omit: () => M,
      parseEndTime: () => T,
      parseStartTime: () => w,
      queryString: () => D,
      randomString: () => E,
      supportsWebKitPresentationMode: () => I,
    }),
      (t.exports = f(p)));
    var m = d(o()),
      h = d(fe()),
      g = d(re()),
      _ = (e) =>
        m.default.lazy(async () => {
          let t = await e();
          return typeof t.default == `function` ? t : t.default;
        }),
      v = /[?&#](?:start|t)=([0-9hms]+)/,
      y = /[?&#]end=([0-9hms]+)/,
      b = /(\d+)(h|m|s)/g,
      x = /^\d+$/;
    function S(e, t) {
      if (e instanceof Array) return;
      let n = e.match(t);
      if (n) {
        let e = n[1];
        if (e.match(b)) return C(e);
        if (x.test(e)) return parseInt(e);
      }
    }
    function C(e) {
      let t = 0,
        n = b.exec(e);
      for (; n !== null;) {
        let [, r, i] = n;
        (i === `h` && (t += parseInt(r, 10) * 60 * 60),
          i === `m` && (t += parseInt(r, 10) * 60),
          i === `s` && (t += parseInt(r, 10)),
          (n = b.exec(e)));
      }
      return t;
    }
    function w(e) {
      return S(e, v);
    }
    function T(e) {
      return S(e, y);
    }
    function E() {
      return Math.random().toString(36).substr(2, 5);
    }
    function D(e) {
      return Object.keys(e)
        .map((t) => `${t}=${e[t]}`)
        .join(`&`);
    }
    function O(e) {
      return window[e]
        ? window[e]
        : window.exports && window.exports[e]
          ? window.exports[e]
          : window.module && window.module.exports && window.module.exports[e]
            ? window.module.exports[e]
            : null;
    }
    var k = {},
      A = L(function (e, t, n = null, r = () => !0, i = h.default) {
        let a = O(t);
        return a && r(a)
          ? Promise.resolve(a)
          : new Promise((r, a) => {
              if (k[e]) {
                k[e].push({ resolve: r, reject: a });
                return;
              }
              k[e] = [{ resolve: r, reject: a }];
              let o = (t) => {
                k[e].forEach((e) => e.resolve(t));
              };
              if (n) {
                let e = window[n];
                window[n] = function () {
                  (e && e(), o(O(t)));
                };
              }
              i(e, (r) => {
                r
                  ? (k[e].forEach((e) => e.reject(r)), (k[e] = null))
                  : n || o(O(t));
              });
            });
      });
    function j(e, t) {
      return (0, g.default)(t.config, e.config);
    }
    function M(e, ...t) {
      let n = [].concat(...t),
        r = {},
        i = Object.keys(e);
      for (let t of i) n.indexOf(t) === -1 && (r[t] = e[t]);
      return r;
    }
    function N(e, ...t) {
      if (!this.player || !this.player[e]) {
        let t = `ReactPlayer: ${this.constructor.displayName} player could not call %c${e}%c \u2013 `;
        return (
          this.player
            ? this.player[e] || (t += `The method was not available`)
            : (t += `The player was not available`),
          console.warn(t, `font-weight: bold`, ``),
          null
        );
      }
      return this.player[e](...t);
    }
    function P(e) {
      return (
        typeof window < `u` &&
        window.MediaStream !== void 0 &&
        e instanceof window.MediaStream
      );
    }
    function F(e) {
      return /^blob:/.test(e);
    }
    function I(e = document.createElement(`video`)) {
      let t = /iPhone|iPod/.test(navigator.userAgent) === !1;
      return (
        e.webkitSupportsPresentationMode &&
        typeof e.webkitSetPresentationMode == `function` &&
        t
      );
    }
    function L(e) {
      return e;
    }
  }),
  pe = r((e, t) => {
    var n = Object.create,
      r = Object.defineProperty,
      i = Object.getOwnPropertyDescriptor,
      a = Object.getOwnPropertyNames,
      s = Object.getPrototypeOf,
      c = Object.prototype.hasOwnProperty,
      l = (e, t, n) =>
        t in e
          ? r(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: n,
            })
          : (e[t] = n),
      u = (e, t) => {
        for (var n in t) r(e, n, { get: t[n], enumerable: !0 });
      },
      d = (e, t, n, o) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let s of a(t))
            !c.call(e, s) &&
              s !== n &&
              r(e, s, {
                get: () => t[s],
                enumerable: !(o = i(t, s)) || o.enumerable,
              });
        return e;
      },
      f = (e, t, i) => (
        (i = e == null ? {} : n(s(e))),
        d(
          t || !e || !e.__esModule
            ? r(i, `default`, { value: e, enumerable: !0 })
            : i,
          e,
        )
      ),
      p = (e) => d(r({}, `__esModule`, { value: !0 }), e),
      m = (e, t, n) => (l(e, typeof t == `symbol` ? t : t + ``, n), n),
      h = {};
    (u(h, { default: () => x }), (t.exports = p(h)));
    var g = f(o()),
      _ = f(V()),
      v = H(),
      y = U(),
      b = 5e3,
      x = class extends g.Component {
        constructor() {
          (super(...arguments),
            m(this, `mounted`, !1),
            m(this, `isReady`, !1),
            m(this, `isPlaying`, !1),
            m(this, `isLoading`, !0),
            m(this, `loadOnReady`, null),
            m(this, `startOnPlay`, !0),
            m(this, `seekOnPlay`, null),
            m(this, `onDurationCalled`, !1),
            m(this, `handlePlayerMount`, (e) => {
              if (this.player) {
                this.progress();
                return;
              }
              ((this.player = e),
                this.player.load(this.props.url),
                this.progress());
            }),
            m(this, `getInternalPlayer`, (e) =>
              this.player ? this.player[e] : null,
            ),
            m(this, `progress`, () => {
              if (this.props.url && this.player && this.isReady) {
                let e = this.getCurrentTime() || 0,
                  t = this.getSecondsLoaded(),
                  n = this.getDuration();
                if (n) {
                  let r = { playedSeconds: e, played: e / n };
                  (t !== null && ((r.loadedSeconds = t), (r.loaded = t / n)),
                    (r.playedSeconds !== this.prevPlayed ||
                      r.loadedSeconds !== this.prevLoaded) &&
                      this.props.onProgress(r),
                    (this.prevPlayed = r.playedSeconds),
                    (this.prevLoaded = r.loadedSeconds));
                }
              }
              this.progressTimeout = setTimeout(
                this.progress,
                this.props.progressFrequency || this.props.progressInterval,
              );
            }),
            m(this, `handleReady`, () => {
              if (!this.mounted) return;
              ((this.isReady = !0), (this.isLoading = !1));
              let { onReady: e, playing: t, volume: n, muted: r } = this.props;
              (e(),
                !r && n !== null && this.player.setVolume(n),
                this.loadOnReady
                  ? (this.player.load(this.loadOnReady, !0),
                    (this.loadOnReady = null))
                  : t && this.player.play(),
                this.handleDurationCheck());
            }),
            m(this, `handlePlay`, () => {
              ((this.isPlaying = !0), (this.isLoading = !1));
              let { onStart: e, onPlay: t, playbackRate: n } = this.props;
              ((this.startOnPlay &&=
                (this.player.setPlaybackRate &&
                  n !== 1 &&
                  this.player.setPlaybackRate(n),
                e(),
                !1)),
                t(),
                (this.seekOnPlay &&= (this.seekTo(this.seekOnPlay), null)),
                this.handleDurationCheck());
            }),
            m(this, `handlePause`, (e) => {
              ((this.isPlaying = !1), this.isLoading || this.props.onPause(e));
            }),
            m(this, `handleEnded`, () => {
              let { activePlayer: e, loop: t, onEnded: n } = this.props;
              (e.loopOnEnded && t && this.seekTo(0),
                t || ((this.isPlaying = !1), n()));
            }),
            m(this, `handleError`, (...e) => {
              ((this.isLoading = !1), this.props.onError(...e));
            }),
            m(this, `handleDurationCheck`, () => {
              clearTimeout(this.durationCheckTimeout);
              let e = this.getDuration();
              e
                ? (this.onDurationCalled ||= (this.props.onDuration(e), !0))
                : (this.durationCheckTimeout = setTimeout(
                    this.handleDurationCheck,
                    100,
                  ));
            }),
            m(this, `handleLoaded`, () => {
              this.isLoading = !1;
            }));
        }
        componentDidMount() {
          this.mounted = !0;
        }
        componentWillUnmount() {
          (clearTimeout(this.progressTimeout),
            clearTimeout(this.durationCheckTimeout),
            this.isReady &&
              this.props.stopOnUnmount &&
              (this.player.stop(),
              this.player.disablePIP && this.player.disablePIP()),
            (this.mounted = !1));
        }
        componentDidUpdate(e) {
          if (!this.player) return;
          let {
            url: t,
            playing: n,
            volume: r,
            muted: i,
            playbackRate: a,
            pip: o,
            loop: s,
            activePlayer: c,
            disableDeferredLoading: l,
          } = this.props;
          if (!(0, _.default)(e.url, t)) {
            if (
              this.isLoading &&
              !c.forceLoad &&
              !l &&
              !(0, y.isMediaStream)(t)
            ) {
              (console.warn(
                `ReactPlayer: the attempt to load ${t} is being deferred until the player has loaded`,
              ),
                (this.loadOnReady = t));
              return;
            }
            ((this.isLoading = !0),
              (this.startOnPlay = !0),
              (this.onDurationCalled = !1),
              this.player.load(t, this.isReady));
          }
          (!e.playing && n && !this.isPlaying && this.player.play(),
            e.playing && !n && this.isPlaying && this.player.pause(),
            !e.pip && o && this.player.enablePIP && this.player.enablePIP(),
            e.pip && !o && this.player.disablePIP && this.player.disablePIP(),
            e.volume !== r && r !== null && this.player.setVolume(r),
            e.muted !== i &&
              (i
                ? this.player.mute()
                : (this.player.unmute(),
                  r !== null && setTimeout(() => this.player.setVolume(r)))),
            e.playbackRate !== a &&
              this.player.setPlaybackRate &&
              this.player.setPlaybackRate(a),
            e.loop !== s && this.player.setLoop && this.player.setLoop(s));
        }
        getDuration() {
          return this.isReady ? this.player.getDuration() : null;
        }
        getCurrentTime() {
          return this.isReady ? this.player.getCurrentTime() : null;
        }
        getSecondsLoaded() {
          return this.isReady ? this.player.getSecondsLoaded() : null;
        }
        seekTo(e, t, n) {
          if (!this.isReady) {
            e !== 0 &&
              ((this.seekOnPlay = e),
              setTimeout(() => {
                this.seekOnPlay = null;
              }, b));
            return;
          }
          if (t ? t === `fraction` : e > 0 && e < 1) {
            let t = this.player.getDuration();
            if (!t) {
              console.warn(
                `ReactPlayer: could not seek using fraction –\xA0duration not yet available`,
              );
              return;
            }
            this.player.seekTo(t * e, n);
            return;
          }
          this.player.seekTo(e, n);
        }
        render() {
          let e = this.props.activePlayer;
          return e
            ? g.default.createElement(e, {
                ...this.props,
                onMount: this.handlePlayerMount,
                onReady: this.handleReady,
                onPlay: this.handlePlay,
                onPause: this.handlePause,
                onEnded: this.handleEnded,
                onLoaded: this.handleLoaded,
                onError: this.handleError,
              })
            : null;
        }
      };
    (m(x, `displayName`, `Player`),
      m(x, `propTypes`, v.propTypes),
      m(x, `defaultProps`, v.defaultProps));
  }),
  me = r((e, t) => {
    i();
    var n = Object.create,
      r = Object.defineProperty,
      a = Object.getOwnPropertyDescriptor,
      c = Object.getOwnPropertyNames,
      l = Object.getPrototypeOf,
      u = Object.prototype.hasOwnProperty,
      d = (e, t, n) =>
        t in e
          ? r(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: n,
            })
          : (e[t] = n),
      f = (e, t) => {
        for (var n in t) r(e, n, { get: t[n], enumerable: !0 });
      },
      p = (e, t, n, i) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let o of c(t))
            !u.call(e, o) &&
              o !== n &&
              r(e, o, {
                get: () => t[o],
                enumerable: !(i = a(t, o)) || i.enumerable,
              });
        return e;
      },
      m = (e, t, i) => (
        (i = e == null ? {} : n(l(e))),
        p(
          t || !e || !e.__esModule
            ? r(i, `default`, { value: e, enumerable: !0 })
            : i,
          e,
        )
      ),
      h = (e) => p(r({}, `__esModule`, { value: !0 }), e),
      g = (e, t, n) => (d(e, typeof t == `symbol` ? t : t + ``, n), n),
      _ = {};
    (f(_, { createReactPlayer: () => j }), (t.exports = h(_)));
    var v = m(o()),
      y = m(re()),
      b = m((ce(), h(ie))),
      x = m(V()),
      S = H(),
      C = U(),
      w = m(pe()),
      T = (0, C.lazy)(() =>
        s(
          () => import(`./Preview-rbjowujZ.js`).then((e) => m(e.default)),
          __vite__mapDeps([0, 1, 2]),
        ),
      ),
      E = typeof window < `u` && window.document && typeof document < `u`,
      D = typeof global < `u` && global.window && global.window.document,
      O = Object.keys(S.propTypes),
      k = E || D ? v.Suspense : () => null,
      A = [],
      j = (e, t) => {
        var n;
        return (
          (n = class extends v.Component {
            constructor() {
              (super(...arguments),
                g(this, `state`, { showPreview: !!this.props.light }),
                g(this, `references`, {
                  wrapper: (e) => {
                    this.wrapper = e;
                  },
                  player: (e) => {
                    this.player = e;
                  },
                }),
                g(this, `handleClickPreview`, (e) => {
                  (this.setState({ showPreview: !1 }),
                    this.props.onClickPreview(e));
                }),
                g(this, `showPreview`, () => {
                  this.setState({ showPreview: !0 });
                }),
                g(this, `getDuration`, () =>
                  this.player ? this.player.getDuration() : null,
                ),
                g(this, `getCurrentTime`, () =>
                  this.player ? this.player.getCurrentTime() : null,
                ),
                g(this, `getSecondsLoaded`, () =>
                  this.player ? this.player.getSecondsLoaded() : null,
                ),
                g(this, `getInternalPlayer`, (e = `player`) =>
                  this.player ? this.player.getInternalPlayer(e) : null,
                ),
                g(this, `seekTo`, (e, t, n) => {
                  if (!this.player) return null;
                  this.player.seekTo(e, t, n);
                }),
                g(this, `handleReady`, () => {
                  this.props.onReady(this);
                }),
                g(
                  this,
                  `getActivePlayer`,
                  (0, b.default)((n) => {
                    for (let t of [...A, ...e]) if (t.canPlay(n)) return t;
                    return t || null;
                  }),
                ),
                g(
                  this,
                  `getConfig`,
                  (0, b.default)((e, t) => {
                    let { config: n } = this.props;
                    return y.default.all([
                      S.defaultProps.config,
                      S.defaultProps.config[t] || {},
                      n,
                      n[t] || {},
                    ]);
                  }),
                ),
                g(
                  this,
                  `getAttributes`,
                  (0, b.default)((e) => (0, C.omit)(this.props, O)),
                ),
                g(this, `renderActivePlayer`, (e) => {
                  if (!e) return null;
                  let t = this.getActivePlayer(e);
                  if (!t) return null;
                  let n = this.getConfig(e, t.key);
                  return v.default.createElement(w.default, {
                    ...this.props,
                    key: t.key,
                    ref: this.references.player,
                    config: n,
                    activePlayer: t.lazyPlayer || t,
                    onReady: this.handleReady,
                  });
                }));
            }
            shouldComponentUpdate(e, t) {
              return (
                !(0, x.default)(this.props, e) || !(0, x.default)(this.state, t)
              );
            }
            componentDidUpdate(e) {
              let { light: t } = this.props;
              (!e.light && t && this.setState({ showPreview: !0 }),
                e.light && !t && this.setState({ showPreview: !1 }));
            }
            renderPreview(e) {
              if (!e) return null;
              let {
                light: t,
                playIcon: n,
                previewTabIndex: r,
                oEmbedUrl: i,
                previewAriaLabel: a,
              } = this.props;
              return v.default.createElement(T, {
                url: e,
                light: t,
                playIcon: n,
                previewTabIndex: r,
                previewAriaLabel: a,
                oEmbedUrl: i,
                onClick: this.handleClickPreview,
              });
            }
            render() {
              let {
                  url: e,
                  style: t,
                  width: n,
                  height: r,
                  fallback: i,
                  wrapper: a,
                } = this.props,
                { showPreview: o } = this.state,
                s = this.getAttributes(e),
                c = typeof a == `string` ? this.references.wrapper : void 0;
              return v.default.createElement(
                a,
                { ref: c, style: { ...t, width: n, height: r }, ...s },
                v.default.createElement(
                  k,
                  { fallback: i },
                  o ? this.renderPreview(e) : this.renderActivePlayer(e),
                ),
              );
            }
          }),
          g(n, `displayName`, `ReactPlayer`),
          g(n, `propTypes`, S.propTypes),
          g(n, `defaultProps`, S.defaultProps),
          g(n, `addCustomPlayer`, (e) => {
            A.push(e);
          }),
          g(n, `removeCustomPlayers`, () => {
            A.length = 0;
          }),
          g(n, `canPlay`, (t) => {
            for (let n of [...A, ...e]) if (n.canPlay(t)) return !0;
            return !1;
          }),
          g(n, `canEnablePIP`, (t) => {
            for (let n of [...A, ...e])
              if (n.canEnablePIP && n.canEnablePIP(t)) return !0;
            return !1;
          }),
          n
        );
      };
  }),
  he = r((e, t) => {
    var n = Object.defineProperty,
      r = Object.getOwnPropertyDescriptor,
      i = Object.getOwnPropertyNames,
      a = Object.prototype.hasOwnProperty,
      o = (e, t) => {
        for (var r in t) n(e, r, { get: t[r], enumerable: !0 });
      },
      s = (e, t, o, s) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let c of i(t))
            !a.call(e, c) &&
              c !== o &&
              n(e, c, {
                get: () => t[c],
                enumerable: !(s = r(t, c)) || s.enumerable,
              });
        return e;
      },
      c = (e) => s(n({}, `__esModule`, { value: !0 }), e),
      l = {};
    (o(l, {
      AUDIO_EXTENSIONS: () => T,
      DASH_EXTENSIONS: () => O,
      FLV_EXTENSIONS: () => k,
      HLS_EXTENSIONS: () => D,
      MATCH_URL_DAILYMOTION: () => x,
      MATCH_URL_FACEBOOK: () => h,
      MATCH_URL_FACEBOOK_WATCH: () => g,
      MATCH_URL_KALTURA: () => w,
      MATCH_URL_MIXCLOUD: () => S,
      MATCH_URL_MUX: () => m,
      MATCH_URL_SOUNDCLOUD: () => f,
      MATCH_URL_STREAMABLE: () => _,
      MATCH_URL_TWITCH_CHANNEL: () => b,
      MATCH_URL_TWITCH_VIDEO: () => y,
      MATCH_URL_VIDYARD: () => C,
      MATCH_URL_VIMEO: () => p,
      MATCH_URL_WISTIA: () => v,
      MATCH_URL_YOUTUBE: () => d,
      VIDEO_EXTENSIONS: () => E,
      canPlay: () => j,
    }),
      (t.exports = c(l)));
    var u = U(),
      d =
        /(?:youtu\.be\/|youtube(?:-nocookie|education)?\.com\/(?:embed\/|v\/|watch\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))((\w|-){11})|youtube\.com\/playlist\?list=|youtube\.com\/user\//,
      f = /(?:soundcloud\.com|snd\.sc)\/[^.]+$/,
      p = /vimeo\.com\/(?!progressive_redirect).+/,
      m = /stream\.mux\.com\/(?!\w+\.m3u8)(\w+)/,
      h =
        /^https?:\/\/(www\.)?facebook\.com.*\/(video(s)?|watch|story)(\.php?|\/).+$/,
      g = /^https?:\/\/fb\.watch\/.+$/,
      _ = /streamable\.com\/([a-z0-9]+)$/,
      v =
        /(?:wistia\.(?:com|net)|wi\.st)\/(?:medias|embed)\/(?:iframe\/)?([^?]+)/,
      y = /(?:www\.|go\.)?twitch\.tv\/videos\/(\d+)($|\?)/,
      b = /(?:www\.|go\.)?twitch\.tv\/([a-zA-Z0-9_]+)($|\?)/,
      x =
        /^(?:(?:https?):)?(?:\/\/)?(?:www\.)?(?:(?:dailymotion\.com(?:\/embed)?\/video)|dai\.ly)\/([a-zA-Z0-9]+)(?:_[\w_-]+)?(?:[\w.#_-]+)?/,
      S = /mixcloud\.com\/([^/]+\/[^/]+)/,
      C = /vidyard.com\/(?:watch\/)?([a-zA-Z0-9-_]+)/,
      w =
        /^https?:\/\/[a-zA-Z]+\.kaltura.(com|org)\/p\/([0-9]+)\/sp\/([0-9]+)00\/embedIframeJs\/uiconf_id\/([0-9]+)\/partner_id\/([0-9]+)(.*)entry_id.([a-zA-Z0-9-_].*)$/,
      T =
        /\.(m4a|m4b|mp4a|mpga|mp2|mp2a|mp3|m2a|m3a|wav|weba|aac|oga|spx)($|\?)/i,
      E = /\.(mp4|og[gv]|webm|mov|m4v)(#t=[,\d+]+)?($|\?)/i,
      D = /\.(m3u8)($|\?)/i,
      O = /\.(mpd)($|\?)/i,
      k = /\.(flv)($|\?)/i,
      A = (e) => {
        if (e instanceof Array) {
          for (let t of e)
            if ((typeof t == `string` && A(t)) || A(t.src)) return !0;
          return !1;
        }
        return (0, u.isMediaStream)(e) || (0, u.isBlobUrl)(e)
          ? !0
          : T.test(e) || E.test(e) || D.test(e) || O.test(e) || k.test(e);
      },
      j = {
        youtube: (e) =>
          e instanceof Array ? e.every((e) => d.test(e)) : d.test(e),
        soundcloud: (e) => f.test(e) && !T.test(e),
        vimeo: (e) => p.test(e) && !E.test(e) && !D.test(e),
        mux: (e) => m.test(e),
        facebook: (e) => h.test(e) || g.test(e),
        streamable: (e) => _.test(e),
        wistia: (e) => v.test(e),
        twitch: (e) => y.test(e) || b.test(e),
        dailymotion: (e) => x.test(e),
        mixcloud: (e) => S.test(e),
        vidyard: (e) => C.test(e),
        kaltura: (e) => w.test(e),
        file: A,
      };
  }),
  ge = r((e, t) => {
    var n = Object.create,
      r = Object.defineProperty,
      i = Object.getOwnPropertyDescriptor,
      a = Object.getOwnPropertyNames,
      s = Object.getPrototypeOf,
      c = Object.prototype.hasOwnProperty,
      l = (e, t, n) =>
        t in e
          ? r(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: n,
            })
          : (e[t] = n),
      u = (e, t) => {
        for (var n in t) r(e, n, { get: t[n], enumerable: !0 });
      },
      d = (e, t, n, o) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let s of a(t))
            !c.call(e, s) &&
              s !== n &&
              r(e, s, {
                get: () => t[s],
                enumerable: !(o = i(t, s)) || o.enumerable,
              });
        return e;
      },
      f = (e, t, i) => (
        (i = e == null ? {} : n(s(e))),
        d(
          t || !e || !e.__esModule
            ? r(i, `default`, { value: e, enumerable: !0 })
            : i,
          e,
        )
      ),
      p = (e) => d(r({}, `__esModule`, { value: !0 }), e),
      m = (e, t, n) => (l(e, typeof t == `symbol` ? t : t + ``, n), n),
      h = {};
    (u(h, { default: () => M }), (t.exports = p(h)));
    var g = f(o()),
      _ = U(),
      v = he(),
      y = typeof navigator < `u`,
      b =
        y && navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1,
      x =
        y &&
        (/iPad|iPhone|iPod/.test(navigator.userAgent) || b) &&
        !window.MSStream,
      S =
        y &&
        /^((?!chrome|android).)*safari/i.test(navigator.userAgent) &&
        !window.MSStream,
      C = `https://cdn.jsdelivr.net/npm/hls.js@VERSION/dist/hls.min.js`,
      w = `Hls`,
      T = `/__external/cdnjs.cloudflare.com/ajax/libs/dashjs/VERSION/dash.all.min.js`,
      E = `dashjs`,
      D = `https://cdn.jsdelivr.net/npm/flv.js@VERSION/dist/flv.min.js`,
      O = `flvjs`,
      k = /www\.dropbox\.com\/.+/,
      A = /https:\/\/watch\.cloudflarestream\.com\/([a-z0-9]+)/,
      j = `https://videodelivery.net/{id}/manifest/video.m3u8`,
      M = class extends g.Component {
        constructor() {
          (super(...arguments),
            m(this, `onReady`, (...e) => this.props.onReady(...e)),
            m(this, `onPlay`, (...e) => this.props.onPlay(...e)),
            m(this, `onBuffer`, (...e) => this.props.onBuffer(...e)),
            m(this, `onBufferEnd`, (...e) => this.props.onBufferEnd(...e)),
            m(this, `onPause`, (...e) => this.props.onPause(...e)),
            m(this, `onEnded`, (...e) => this.props.onEnded(...e)),
            m(this, `onError`, (...e) => this.props.onError(...e)),
            m(this, `onPlayBackRateChange`, (e) =>
              this.props.onPlaybackRateChange(e.target.playbackRate),
            ),
            m(this, `onEnablePIP`, (...e) => this.props.onEnablePIP(...e)),
            m(this, `onDisablePIP`, (e) => {
              let { onDisablePIP: t, playing: n } = this.props;
              (t(e), n && this.play());
            }),
            m(this, `onPresentationModeChange`, (e) => {
              if (
                this.player &&
                (0, _.supportsWebKitPresentationMode)(this.player)
              ) {
                let { webkitPresentationMode: t } = this.player;
                t === `picture-in-picture`
                  ? this.onEnablePIP(e)
                  : t === `inline` && this.onDisablePIP(e);
              }
            }),
            m(this, `onSeek`, (e) => {
              this.props.onSeek(e.target.currentTime);
            }),
            m(this, `mute`, () => {
              this.player.muted = !0;
            }),
            m(this, `unmute`, () => {
              this.player.muted = !1;
            }),
            m(this, `renderSourceElement`, (e, t) =>
              typeof e == `string`
                ? g.default.createElement(`source`, { key: t, src: e })
                : g.default.createElement(`source`, { key: t, ...e }),
            ),
            m(this, `renderTrack`, (e, t) =>
              g.default.createElement(`track`, { key: t, ...e }),
            ),
            m(this, `ref`, (e) => {
              (this.player && (this.prevPlayer = this.player),
                (this.player = e));
            }));
        }
        componentDidMount() {
          (this.props.onMount && this.props.onMount(this),
            this.addListeners(this.player));
          let e = this.getSource(this.props.url);
          (e && (this.player.src = e),
            (x || this.props.config.forceDisableHls) && this.player.load());
        }
        componentDidUpdate(e) {
          (this.shouldUseAudio(this.props) !== this.shouldUseAudio(e) &&
            (this.removeListeners(this.prevPlayer, e.url),
            this.addListeners(this.player)),
            this.props.url !== e.url &&
              !(0, _.isMediaStream)(this.props.url) &&
              !(this.props.url instanceof Array) &&
              (this.player.srcObject = null));
        }
        componentWillUnmount() {
          (this.player.removeAttribute(`src`),
            this.removeListeners(this.player),
            this.hls && this.hls.destroy());
        }
        addListeners(e) {
          let { url: t, playsinline: n } = this.props;
          (e.addEventListener(`play`, this.onPlay),
            e.addEventListener(`waiting`, this.onBuffer),
            e.addEventListener(`playing`, this.onBufferEnd),
            e.addEventListener(`pause`, this.onPause),
            e.addEventListener(`seeked`, this.onSeek),
            e.addEventListener(`ended`, this.onEnded),
            e.addEventListener(`error`, this.onError),
            e.addEventListener(`ratechange`, this.onPlayBackRateChange),
            e.addEventListener(`enterpictureinpicture`, this.onEnablePIP),
            e.addEventListener(`leavepictureinpicture`, this.onDisablePIP),
            e.addEventListener(
              `webkitpresentationmodechanged`,
              this.onPresentationModeChange,
            ),
            this.shouldUseHLS(t) || e.addEventListener(`canplay`, this.onReady),
            n &&
              (e.setAttribute(`playsinline`, ``),
              e.setAttribute(`webkit-playsinline`, ``),
              e.setAttribute(`x5-playsinline`, ``)));
        }
        removeListeners(e, t) {
          (e.removeEventListener(`canplay`, this.onReady),
            e.removeEventListener(`play`, this.onPlay),
            e.removeEventListener(`waiting`, this.onBuffer),
            e.removeEventListener(`playing`, this.onBufferEnd),
            e.removeEventListener(`pause`, this.onPause),
            e.removeEventListener(`seeked`, this.onSeek),
            e.removeEventListener(`ended`, this.onEnded),
            e.removeEventListener(`error`, this.onError),
            e.removeEventListener(`ratechange`, this.onPlayBackRateChange),
            e.removeEventListener(`enterpictureinpicture`, this.onEnablePIP),
            e.removeEventListener(`leavepictureinpicture`, this.onDisablePIP),
            e.removeEventListener(
              `webkitpresentationmodechanged`,
              this.onPresentationModeChange,
            ),
            this.shouldUseHLS(t) ||
              e.removeEventListener(`canplay`, this.onReady));
        }
        shouldUseAudio(e) {
          return e.config.forceVideo || e.config.attributes.poster
            ? !1
            : v.AUDIO_EXTENSIONS.test(e.url) || e.config.forceAudio;
        }
        shouldUseHLS(e) {
          return (S && this.props.config.forceSafariHLS) ||
            this.props.config.forceHLS
            ? !0
            : x || this.props.config.forceDisableHls
              ? !1
              : v.HLS_EXTENSIONS.test(e) || A.test(e);
        }
        shouldUseDASH(e) {
          return v.DASH_EXTENSIONS.test(e) || this.props.config.forceDASH;
        }
        shouldUseFLV(e) {
          return v.FLV_EXTENSIONS.test(e) || this.props.config.forceFLV;
        }
        load(e) {
          let {
            hlsVersion: t,
            hlsOptions: n,
            dashVersion: r,
            flvVersion: i,
          } = this.props.config;
          if (
            (this.hls && this.hls.destroy(),
            this.dash && this.dash.reset(),
            this.shouldUseHLS(e) &&
              (0, _.getSDK)(C.replace(`VERSION`, t), w).then((t) => {
                if (
                  ((this.hls = new t(n)),
                  this.hls.on(t.Events.MANIFEST_PARSED, () => {
                    this.props.onReady();
                  }),
                  this.hls.on(t.Events.ERROR, (e, n) => {
                    this.props.onError(e, n, this.hls, t);
                  }),
                  A.test(e))
                ) {
                  let t = e.match(A)[1];
                  this.hls.loadSource(j.replace(`{id}`, t));
                } else this.hls.loadSource(e);
                (this.hls.attachMedia(this.player), this.props.onLoaded());
              }),
            this.shouldUseDASH(e) &&
              (0, _.getSDK)(T.replace(`VERSION`, r), E).then((t) => {
                ((this.dash = t.MediaPlayer().create()),
                  this.dash.initialize(this.player, e, this.props.playing),
                  this.dash.on(`error`, this.props.onError),
                  parseInt(r) < 3
                    ? this.dash.getDebug().setLogToBrowserConsole(!1)
                    : this.dash.updateSettings({
                        debug: { logLevel: t.Debug.LOG_LEVEL_NONE },
                      }),
                  this.props.onLoaded());
              }),
            this.shouldUseFLV(e) &&
              (0, _.getSDK)(D.replace(`VERSION`, i), O).then((t) => {
                ((this.flv = t.createPlayer({ type: `flv`, url: e })),
                  this.flv.attachMediaElement(this.player),
                  this.flv.on(t.Events.ERROR, (e, n) => {
                    this.props.onError(e, n, this.flv, t);
                  }),
                  this.flv.load(),
                  this.props.onLoaded());
              }),
            e instanceof Array)
          )
            this.player.load();
          else if ((0, _.isMediaStream)(e))
            try {
              this.player.srcObject = e;
            } catch {
              this.player.src = window.URL.createObjectURL(e);
            }
        }
        play() {
          let e = this.player.play();
          e && e.catch(this.props.onError);
        }
        pause() {
          this.player.pause();
        }
        stop() {
          (this.player.removeAttribute(`src`), this.dash && this.dash.reset());
        }
        seekTo(e, t = !0) {
          ((this.player.currentTime = e), t || this.pause());
        }
        setVolume(e) {
          this.player.volume = e;
        }
        enablePIP() {
          this.player.requestPictureInPicture &&
          document.pictureInPictureElement !== this.player
            ? this.player.requestPictureInPicture()
            : (0, _.supportsWebKitPresentationMode)(this.player) &&
              this.player.webkitPresentationMode !== `picture-in-picture` &&
              this.player.webkitSetPresentationMode(`picture-in-picture`);
        }
        disablePIP() {
          document.exitPictureInPicture &&
          document.pictureInPictureElement === this.player
            ? document.exitPictureInPicture()
            : (0, _.supportsWebKitPresentationMode)(this.player) &&
              this.player.webkitPresentationMode !== `inline` &&
              this.player.webkitSetPresentationMode(`inline`);
        }
        setPlaybackRate(e) {
          try {
            this.player.playbackRate = e;
          } catch (e) {
            this.props.onError(e);
          }
        }
        getDuration() {
          if (!this.player) return null;
          let { duration: e, seekable: t } = this.player;
          return e === 1 / 0 && t.length > 0 ? t.end(t.length - 1) : e;
        }
        getCurrentTime() {
          return this.player ? this.player.currentTime : null;
        }
        getSecondsLoaded() {
          if (!this.player) return null;
          let { buffered: e } = this.player;
          if (e.length === 0) return 0;
          let t = e.end(e.length - 1),
            n = this.getDuration();
          return t > n ? n : t;
        }
        getSource(e) {
          let t = this.shouldUseHLS(e),
            n = this.shouldUseDASH(e),
            r = this.shouldUseFLV(e);
          if (!(e instanceof Array || (0, _.isMediaStream)(e) || t || n || r))
            return k.test(e)
              ? e.replace(`www.dropbox.com`, `dl.dropboxusercontent.com`)
              : e;
        }
        render() {
          let {
              url: e,
              playing: t,
              loop: n,
              controls: r,
              muted: i,
              config: a,
              width: o,
              height: s,
            } = this.props,
            c = this.shouldUseAudio(this.props) ? `audio` : `video`,
            l = {
              width: o === `auto` ? o : `100%`,
              height: s === `auto` ? s : `100%`,
            };
          return g.default.createElement(
            c,
            {
              ref: this.ref,
              src: this.getSource(e),
              style: l,
              preload: `auto`,
              autoPlay: t || void 0,
              controls: r,
              muted: i,
              loop: n,
              ...a.attributes,
            },
            e instanceof Array && e.map(this.renderSourceElement),
            a.tracks.map(this.renderTrack),
          );
        }
      };
    (m(M, `displayName`, `FilePlayer`), m(M, `canPlay`, v.canPlay.file));
  }),
  _e = e(
    r((e, t) => {
      var n = me().createReactPlayer,
        r = ge().default;
      t.exports = n([{ key: `file`, canPlay: r.canPlay, lazyPlayer: r }]);
    })(),
    1,
  );
function ve({
  videoSrc: e,
  mobileVideoSrc: t,
  thumbnailSrc: n,
  mobileThumbnailSrc: r,
  ...i
}) {
  let { width: a } = g(),
    [o, s] = (0, j.useState)(!1),
    [c, l] = (0, j.useState)(!0);
  return (0, M.jsxs)(`div`, {
    className: `relative`,
    children: [
      (0, M.jsx)(_e.default, {
        width: `100%`,
        height: `100%`,
        url: t ? (a && a > y.SIZE_MD ? e : t) : e,
        playing: o,
        onEnded: () => {
          (s(!1), l(!0));
        },
        ...i,
      }),
      n &&
        c &&
        (0, M.jsx)(`img`, {
          src: r ? (a && a > y.SIZE_MD ? n : r) : n,
          alt: ``,
          className: `w-full h-full object-cover object-center absolute top-0 left-0 animate-fade-in`,
        }),
      c &&
        (0, M.jsx)(`button`, {
          className: `w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] lg:w-[120px] lg:h-[120px] rounded-full bg-off-black opacity-60 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center`,
          children: (0, M.jsx)(W, {
            className: `w-[70%] h-auto translate-x-[5%]`,
          }),
        }),
      o &&
        !c &&
        (0, M.jsx)(`button`, {
          className: `w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] lg:w-[120px] lg:h-[120px] rounded-full bg-off-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-video-button flex items-center justify-center`,
          children: (0, M.jsx)(W, {
            className: `w-[70%] h-auto translate-x-[5%]`,
          }),
        }),
      !o &&
        !c &&
        (0, M.jsx)(`button`, {
          className: `w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] lg:w-[120px] lg:h-[120px] rounded-full bg-off-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-video-button flex items-center justify-center`,
          children: (0, M.jsx)(ye, { className: `w-[70%] h-auto` }),
        }),
      (0, M.jsx)(`div`, {
        className: `absolute top-0 left-0 w-full h-full`,
        onClick: () => {
          (l(!1), s(!o));
        },
      }),
    ],
  });
}
function W({ className: e }) {
  return (0, M.jsx)(`svg`, {
    className: e,
    width: `150`,
    height: `150`,
    viewBox: `0 0 150 150`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: (0, M.jsx)(`path`, {
      fillRule: `evenodd`,
      clipRule: `evenodd`,
      d: `M53.75 32.5C52.8214 31.8036 51.7173 31.3795 50.5613 31.2753C49.4053 31.171 48.2431 31.3908 47.2049 31.9098C46.1668 32.4289 45.2936 33.2268 44.6834 34.2142C44.0732 35.2015 43.75 36.3393 43.75 37.5V112.5C43.75 113.661 44.0732 114.798 44.6834 115.786C45.2936 116.773 46.1668 117.571 47.2049 118.09C48.2431 118.609 49.4053 118.829 50.5613 118.725C51.7173 118.621 52.8214 118.196 53.75 117.5L103.75 80C104.526 79.4178 105.156 78.6629 105.59 77.7951C106.024 76.9272 106.25 75.9703 106.25 75C106.25 74.0297 106.024 73.0728 105.59 72.2049C105.156 71.3371 104.526 70.5822 103.75 70L53.75 32.5Z`,
      fill: `white`,
    }),
  });
}
function ye({ className: e }) {
  return (0, M.jsx)(`svg`, {
    className: e,
    width: `150`,
    height: `150`,
    viewBox: `0 0 150 150`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: (0, M.jsx)(`path`, {
      fillRule: `evenodd`,
      clipRule: `evenodd`,
      d: `M50 31.25C46.6848 31.25 43.5054 32.567 41.1612 34.9112C38.817 37.2554 37.5 40.4348 37.5 43.75V106.25C37.5 109.565 38.817 112.745 41.1612 115.089C43.5054 117.433 46.6848 118.75 50 118.75H56.25C59.5652 118.75 62.7446 117.433 65.0888 115.089C67.433 112.745 68.75 109.565 68.75 106.25V43.75C68.75 40.4348 67.433 37.2554 65.0888 34.9112C62.7446 32.567 59.5652 31.25 56.25 31.25H50ZM93.75 31.25C90.4348 31.25 87.2554 32.567 84.9112 34.9112C82.567 37.2554 81.25 40.4348 81.25 43.75V106.25C81.25 109.565 82.567 112.745 84.9112 115.089C87.2554 117.433 90.4348 118.75 93.75 118.75H100C103.315 118.75 106.495 117.433 108.839 115.089C111.183 112.745 112.5 109.565 112.5 106.25V43.75C112.5 40.4348 111.183 37.2554 108.839 34.9112C106.495 32.567 103.315 31.25 100 31.25H93.75Z`,
      fill: `white`,
    }),
  });
}
var G = 2;
function be() {
  let e = (0, j.useRef)(null),
    { width: t } = g(),
    n = D(),
    { currentSectionIndex: r, setCurrentSectionIndex: i } = T();
  return (
    (0, j.useEffect)(() => {
      if (!b(r, G) || !t) return;
      let n = e.current;
      function a() {
        let e = C.timeline({
          scrollTrigger: {
            trigger: n,
            start: `top ${t > y.SIZE_LG ? `50%` : `80%`}`,
            end: `top ${t > y.SIZE_LG ? `top` : `40%`}`,
            scrub: !0,
          },
        });
        return (
          e.to(n, { clipPath: `inset(0vmin round 0vmin)`, duration: 1 }),
          e
        );
      }
      let o = C.timeline();
      return (
        o.add(a()),
        i(G),
        () => {
          (o.kill(), (o = null));
        }
      );
    }, [t, r, i]),
    (0, M.jsx)(`div`, {
      className: `bg-black`,
      children: (0, M.jsx)(`div`, {
        className: `w-full max-w-(--breakpoint-2xl)`,
        children: (0, M.jsx)(`div`, {
          className: `box-content w-full mx-auto aspect-square md:aspect-video overflow-hidden isolate [clip-path:inset(5vw_5vw_5vw_5vw_round_3vmin_3vmin_3vmin_3vmin)]`,
          ref: e,
          children:
            n &&
            (0, M.jsx)(ve, {
              videoSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-desktop-CjjyrdB2.mp4`,
              mobileVideoSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-mobile-DpoI_XXf.mp4`,
              thumbnailSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-thumbnail-DSGXebPY.webp`,
              mobileThumbnailSrc: `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-thumbnail-mobile-xxDOhCia.webp`,
              playsinline: !0,
            }),
        }),
      }),
    })
  );
}
var K = [`product`, `business`, `order`],
  q = 3;
function xe() {
  let [e, t] = (0, j.useState)(``),
    [n, r] = (0, j.useState)(``),
    [i, a] = (0, j.useState)(0),
    [o, s] = (0, j.useState)(0),
    [c, l] = (0, j.useState)(60),
    { currentSectionIndex: u, setCurrentSectionIndex: d } = T();
  (0, j.useEffect)(() => {
    b(u, q) && d(q);
  }, [u, d]);
  let f = (0, j.useCallback)(() => {
    (l(60), t(K[o]));
    let n = e.substring(0, i);
    (r(n),
      a(i + 1),
      n === e && (l(1500), a(0), o === K.length - 1 ? s(0) : s(o + 1)));
  }, [e, i, o]);
  return (
    (0, j.useEffect)(() => {
      let e = setInterval(f, c);
      return () => {
        clearInterval(e);
      };
    }, [f, c]),
    (0, M.jsx)(`div`, {
      className: `bg-white pt-16 lg:pt-32 pb-4 md:pb-8`,
      children: (0, M.jsx)(`div`, {
        className: `wrapper`,
        children: (0, M.jsxs)(`div`, {
          className: `mx-auto text-center`,
          children: [
            (0, M.jsx)(`p`, {
              className: `sr-only`,
              children: `Every product, business and order`,
            }),
            (0, M.jsxs)(`p`, {
              className: `text-h4 mb-4`,
              children: [
                `Every `,
                (0, M.jsx)(`span`, {
                  className: `inline-block w-[6ch] text-left`,
                  children: n,
                }),
              ],
            }),
            (0, M.jsx)(`h2`, {
              className: `text-h2`,
              children: `Make it count`,
            }),
          ],
        }),
      }),
    })
  );
}
var Se = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-5-front-D3T3R4Eh.png`,
  Ce = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-7-front-DbrfyZiF.png`,
  J = 4;
function we({ models: e }) {
  let [t, n] = (0, j.useState)(null),
    [r, i] = (0, j.useState)(null),
    [a, o] = (0, j.useState)(!0),
    [s, c] = (0, j.useState)(!0),
    [l, u] = (0, j.useState)(!1),
    { currentSectionIndex: d, setCurrentSectionIndex: f } = T();
  return (
    (0, j.useEffect)(() => {
      b(d, J) && f(J);
    }, [d, f]),
    (0, j.useEffect)(() => {
      e?.length >= 2 &&
        e.forEach((e) => {
          e.alt === `5 Digits` ? n(e) : e.alt === `7 Digits` && i(e);
        });
    }, [e]),
    e?.length < 2
      ? null
      : (0, M.jsx)(`div`, {
          className: `bg-white`,
          children: (0, M.jsxs)(`div`, {
            className: `wrapper`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `relative w-full aspect-8/5 md:aspect-8/2 max-w-(--breakpoint-lg) mx-auto overflow-hidden`,
                children: [
                  (0, M.jsx)(`div`, {
                    className: `w-full max-w-(--breakpoint-md) mx-auto aspect-8/5 md:aspect-8/2 absolute top-[50%] -translate-y-[50%] left-0 right-0 bg-white flex justify-center items-center ${a && s ? `block` : `hidden`}`,
                    children: (0, M.jsx)(`img`, {
                      src: Se,
                      alt: `Counter 5`,
                      className: `w-full`,
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `w-full max-w-(--breakpoint-md) mx-auto aspect-8/5 md:aspect-[2] absolute top-[50%] -translate-y-[50%] left-0 right-0 bg-white flex justify-center items-center ${a && !s ? `block` : `hidden`}`,
                    children: (0, M.jsx)(`img`, {
                      src: Ce,
                      alt: `Counter 7`,
                      className: `w-full`,
                    }),
                  }),
                  t &&
                    r &&
                    l &&
                    (0, M.jsxs)(M.Fragment, {
                      children: [
                        (0, M.jsx)(h, {
                          model: t,
                          orbitSensitivity: 0.5,
                          cameraOrbit: `0deg 90deg 60%`,
                          className: `w-full aspect-8/5 md:aspect-8/2 absolute top-0 ${!a && s ? `block` : `hidden`}`,
                        }),
                        (0, M.jsx)(h, {
                          model: r,
                          orbitSensitivity: 0.5,
                          cameraOrbit: `0deg 90deg 50%`,
                          className: `w-full aspect-8/5 md:aspect-8/2 absolute top-0 ${!a && !s ? `block` : `hidden`}`,
                        }),
                      ],
                    }),
                ],
              }),
              (0, M.jsxs)(`div`, {
                className: `w-full sm:max-w-[430px] mx-auto flex justify-between md:justify-around items-center p-4 mt-4 lg:mt-12 border border-off-white rounded-full`,
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `flex gap-2 md:gap-4 justify-between items-center`,
                    children: [
                      (0, M.jsx)(`span`, { children: `Counter` }),
                      (0, M.jsx)(`button`, {
                        onClick: () => {
                          c(!s);
                        },
                        children: (0, M.jsxs)(`span`, {
                          className: `${s ? `` : `check`} counter__ios-toggle`,
                          "data-off": `5`,
                          "data-on": `7`,
                          children: [
                            (0, M.jsx)(`span`, { children: `5` }),
                            (0, M.jsx)(`span`, { children: `7` }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, M.jsx)(`div`, {
                    className: `w-[1px] h-[40px] bg-off-white`,
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `flex gap-4 justify-between items-center`,
                    children: [
                      (0, M.jsx)(`span`, { children: `View in` }),
                      (0, M.jsx)(`button`, {
                        onClick: () => {
                          (u(!0), o(!a));
                        },
                        children: (0, M.jsxs)(`span`, {
                          className: `${a ? `` : `check`} counter__ios-toggle`,
                          "data-off": `2D`,
                          "data-on": `3D`,
                          children: [
                            (0, M.jsx)(`span`, { children: `2D` }),
                            (0, M.jsx)(`span`, { children: `3D` }),
                          ],
                        }),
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
var Y = 5;
function Te() {
  let e = (0, j.useRef)(null),
    t = (0, j.useRef)(null),
    n = (0, j.useRef)(null),
    { width: r } = g(),
    { currentSectionIndex: i, setCurrentSectionIndex: a } = T();
  return (
    (0, j.useEffect)(() => {
      if (!b(i, Y) || !r) return;
      function o() {
        let e = n.current;
        e.innerHTML = t.current.textContent.replace(/\S+/g, `<span>$&</span>`);
      }
      function s() {
        let e = n.current,
          t = ``,
          r = 0;
        for (let n = 0; n < e.children.length; n++) {
          let i = e.children[n],
            a = i.getBoundingClientRect().top;
          (a !== r &&
            (r === 0 ? (t += `<span>`) : (t += `</span><span>`), (r = a)),
            (t += i.textContent + ` `));
        }
        e.innerHTML = t;
      }
      function c() {
        let e = n.current,
          t = e.cloneNode(!0);
        e.innerHTML = ``;
        for (let n = 0; n < t.children.length; n++) {
          let r = document.createElement(`div`);
          r.classList.add(`counter__karaoke-text-wrapper`);
          let i = t.children[n].cloneNode(!0);
          i.classList.add(`counter__karaoke-text`);
          let a = t.children[n].cloneNode(!0);
          (a.classList.add(`counter__karaoke-text-mask`),
            r.append(i),
            r.append(a),
            e.append(r));
        }
      }
      let l = e.current,
        u = C.timeline({
          scrollTrigger: {
            trigger: l,
            start: `top 80%`,
            end: `top top`,
            scrub: !0,
          },
        });
      function d() {
        let e = C.utils.toArray(`.counter__karaoke-text-mask`);
        for (let t = 0; t < e.length; t++)
          u.to(
            e[t],
            {
              clipPath: `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)`,
              duration: 1 / e.length,
            },
            (1 / e.length) * t,
          );
      }
      (o(), s(), c(), d());
      let f = C.timeline();
      return (
        f.add(u),
        a(Y),
        () => {
          (f.kill(), (f = null));
        }
      );
    }, [r, a, i]),
    (0, M.jsx)(`div`, {
      className: `bg-white`,
      children: (0, M.jsx)(`div`, {
        className: `wrapper py-16 md:py-24 lg:py-32`,
        children: (0, M.jsxs)(`div`, {
          className: `md:px-12 max-w-[500px] lg:max-w-[750px] mx-auto`,
          ref: e,
          children: [
            (0, M.jsx)(`p`, {
              className: `hidden text-center text-[22px] lg:text-[25px]`,
              ref: t,
              children: `With all the hours you put into your business, there’s never enough time to celebrate wins, big or small. Meet Shopify Counter. Perfect to highlight your important numbers, in real-time or any time you want.`,
            }),
            (0, M.jsx)(`div`, {
              className: `text-[22px] text-center lg:text-[25px]`,
              ref: n,
            }),
          ],
        }),
      }),
    })
  );
}
var Ee = 6;
function De() {
  let e = (0, j.useRef)(null),
    t = (0, j.useRef)(null),
    n = (0, j.useRef)(null),
    r = (0, j.useRef)(null),
    i = (0, j.useRef)(null),
    a = (0, j.useRef)(null),
    [o, s] = (0, j.useState)(!1),
    { currentSectionIndex: c, setCurrentSectionIndex: l } = T();
  return (
    (0, j.useEffect)(() => {
      let e = {
        container: i.current,
        renderer: `canvas`,
        rendererSettings: { preserveAspectRatio: `xMidYMid meet` },
        loop: !1,
        autoplay: !1,
        path: `/__shopify/s/files/1/0458/4836/3030/files/lottie_counter.json?v=1677704862`,
      };
      return (
        (a.current = lottie.loadAnimation(e)),
        a.current.addEventListener(`DOMLoaded`, () => {
          s(!0);
        }),
        () => {
          a.current.destroy();
        }
      );
    }, []),
    (0, j.useEffect)(() => {
      if (!b(c, Ee) || !o) return;
      let i = e.current,
        s = t.current,
        u = n.current,
        d = a.current,
        f = r.current;
      function p() {
        let e = C.timeline({
          scrollTrigger: {
            trigger: i,
            start: `top 40%`,
            end: `top top`,
            scrub: !0,
          },
        });
        return (e.to(s, { width: `100vw`, borderRadius: `0vmin` }), e);
      }
      function m() {
        let e = { frame: 0 },
          t = C.timeline({
            scrollTrigger: {
              trigger: i,
              start: `top top`,
              end: () => `+=` + i.offsetHeight * 2.3,
              scrub: !0,
              pin: !0,
              anticipatePin: 1,
              pinType: `fixed`,
            },
          });
        (t.to(f, { autoAlpha: 0, y: `-50%`, delay: 0.1 }),
          t.to(u, { top: `-120%` }),
          t.to(
            e,
            {
              frame: d.totalFrames - 1,
              onUpdate: () => {
                d.goToAndStop(Math.round(e.frame), !0);
              },
              ease: `power2.out`,
            },
            `<`,
          ));
      }
      let h = C.timeline();
      return (
        h.add(p()).add(m()),
        l(Ee),
        () => {
          (h.kill(), (h = null));
        }
      );
    }, [c, l, o]),
    (0, M.jsx)(`div`, {
      className: `bg-white`,
      children: (0, M.jsxs)(`div`, {
        className: `relative w-screen h-screen overflow-hidden`,
        ref: e,
        children: [
          (0, M.jsx)(`div`, {
            className: `w-[90vw] h-screen rounded-[3vmin] bg-black mx-auto`,
            ref: t,
          }),
          (0, M.jsxs)(`div`, {
            className: `w-full h-full absolute top-0 left-0 text-white flex justify-center items-center overflow-hidden`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `h-[60%] text-center flex flex-col items-center justify-around`,
                children: [
                  (0, M.jsx)(`h2`, {
                    className: `text-h3 pt-16 2xl:max-w-none leading-[1.3]`,
                    ref: r,
                    children: `Your business on center stage.`,
                  }),
                  (0, M.jsx)(`div`, {
                    ref: i,
                    className: `block w-[80vmin] h-[40vmin] max-w-[1000px] max-h-[500px] z-1`,
                  }),
                ],
              }),
              (0, M.jsxs)(`div`, {
                className: `absolute w-full h-[200%] top-[100%]`,
                ref: n,
                children: [
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper top-[0%] justify-start`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Always be release-ready`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-lg counter__value-props-text`,
                          children: `Make Shopify Counter the centerpiece for upcoming drops, sales, and the biggest events of the year, like Black Friday / Cyber Monday.`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper top-[25%] justify-end`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Put the spotlight on your achievements`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-lg counter__value-props-text`,
                          children: `Show your sales or orders in real-time, or any time you want.`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper top-[50%] justify-start`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `‘Buy now, pay later’ with zero interest or fees`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-lg counter__value-props-text`,
                          children: `Split your Counter purchase into 4 equal payments with Shop Pay Installments. (US only)`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper top-[75%] justify-end`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Celebrate and motivate`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-lg counter__value-props-text`,
                          children: `Counter can act as a digital cheerleader and motivational partner, all with the simple flip of a flap.`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper top-[90%] justify-start`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Connect with your business`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-lg counter__value-props-text`,
                          children: `Capture your most important numbers and have a ready-made co-star for social media videos.`,
                        }),
                      ],
                    }),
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
var Oe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-DJaZcynV.png`,
  ke = 6;
function Ae() {
  let e = (0, j.useRef)(null),
    t = (0, j.useRef)(null),
    n = (0, j.useRef)(null),
    { currentSectionIndex: r, setCurrentSectionIndex: i } = T();
  return (
    (0, j.useEffect)(() => {
      if (!b(r, ke)) return;
      let a = e.current,
        o = t.current,
        s = n.current;
      function c() {
        let e = C.timeline({
          scrollTrigger: {
            trigger: a,
            start: `top 40%`,
            end: `top top`,
            scrub: !0,
          },
        });
        return (e.to(o, { width: `100vw`, borderRadius: `0vmin` }), e);
      }
      function l() {
        let e = C.utils.toArray(`.counter__value-props-wrapper--mobile`),
          t = C.timeline({
            scrollTrigger: {
              trigger: a,
              start: `top top`,
              end: () => `+=` + a.offsetHeight * 6,
              scrub: !0,
              pin: !0,
              ease: `power2.out`,
              anticipatePin: 1,
              pinType: `fixed`,
            },
          });
        return (
          t.to(s, { autoAlpha: 0, y: `-100%`, delay: 0.5 }),
          e.forEach((e) => {
            t.to(e, { autoAlpha: 1, y: `-50%` }).to(
              e,
              { autoAlpha: 0, y: `-100%` },
              `+=1`,
            );
          }),
          t
        );
      }
      let u = C.timeline();
      return (
        u.add(c()).add(l()),
        i(ke),
        () => {
          (u.kill(), (u = null));
        }
      );
    }, [r, i]),
    (0, M.jsx)(`div`, {
      className: `bg-white`,
      children: (0, M.jsxs)(`div`, {
        className: `relative w-screen h-screen overflow-hidden`,
        ref: e,
        children: [
          (0, M.jsx)(`div`, {
            className: `w-[90vw] h-screen rounded-[3vmin] bg-off-black mx-auto`,
            ref: t,
          }),
          (0, M.jsxs)(`div`, {
            className: `w-full h-full absolute top-0 left-0 text-white flex flex-col justify-around items-center overflow-hidden`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `w-full h-[40vh] relative`,
                children: [
                  (0, M.jsx)(`div`, {
                    className: `text-center absolute top-[50%] w-full`,
                    ref: n,
                    children: (0, M.jsx)(`h2`, {
                      className: `text-h2 max-w-[16ch] sm:max-w-none mx-auto`,
                      children: `Your business on center stage.`,
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper--mobile invisible`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props--mobile`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Always be release-ready`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-light-gray`,
                          children: `Make Shopify Counter the centerpiece for upcoming drops, sales, and the biggest events of the year, like Black Friday / Cyber Monday.`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper--mobile invisible`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props--mobile`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Put the spotlight on your achievements`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-light-gray`,
                          children: `Show your sales or orders in real-time, or any time you want.`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper--mobile invisible`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props--mobile`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `‘Buy now, pay later’ with zero interest or fees`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-light-gray`,
                          children: `Split your Counter purchase into 4 equal payments with Shop Pay Installments. (US only)`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper--mobile invisible`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props--mobile`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Celebrate and motivate`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-light-gray`,
                          children: `Counter can act as a digital cheerleader and motivational partner, all with the simple flip of a flap.`,
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__value-props-wrapper--mobile invisible`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__value-props--mobile`,
                      children: [
                        (0, M.jsx)(`h4`, {
                          className: `text-h5 counter__value-props-title`,
                          children: `Connect with your business`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `text-light-gray`,
                          children: `Capture your most important numbers and have a ready-made co-star for social media videos.`,
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, M.jsx)(`img`, {
                src: Oe,
                alt: `counter`,
                className: `block w-[75vmin] md:w-[70vmin] -translate-y-[40%]`,
              }),
            ],
          }),
        ],
      }),
    })
  );
}
function je() {
  let { width: e } = g();
  if (e)
    return (0, M.jsx)(M.Fragment, {
      children: e > y.SIZE_LG ? (0, M.jsx)(De, {}) : (0, M.jsx)(Ae, {}),
    });
}
var Me = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-lifestyle-1-BJEEEBSg.jpg`,
  Ne = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-lifestyle-2-B5MBL-fP.jpg`,
  Pe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-lifestyle-3-BvBbU-bX.jpg`,
  Fe = 7,
  X = 700;
function Ie() {
  let [e, t] = (0, j.useState)(!1),
    [n, r] = (0, j.useState)(!1),
    [i, a] = (0, j.useState)(!1),
    o = (0, j.useRef)(null),
    { currentSectionIndex: s, setCurrentSectionIndex: c } = T();
  return (
    (0, j.useEffect)(() => {
      if (!b(s, Fe)) return;
      let e = o.current;
      function n() {
        C.timeline({
          scrollTrigger: {
            trigger: e,
            start: `top 70%`,
            end: `top top`,
            onEnter: () => {
              (setTimeout(() => {
                t(!0);
              }, X),
                setTimeout(() => {
                  r(!0);
                }, X * 2),
                setTimeout(() => {
                  a(!0);
                }, X * 3));
            },
            once: !0,
          },
        });
      }
      let i = C.timeline();
      return (
        i.add(n()),
        c(Fe),
        () => {
          (i.kill(), (i = null));
        }
      );
    }, [s, c]),
    (0, M.jsx)(`div`, {
      className: `bg-white`,
      children: (0, M.jsxs)(`div`, {
        className: `wrapper relative py-20 md:py-32 2xl:pb-48`,
        ref: o,
        children: [
          (0, M.jsxs)(`div`, {
            children: [
              (0, M.jsx)(`p`, {
                className: `sr-only`,
                children: `Start, run, and grow your way.`,
              }),
              (0, M.jsx)(`div`, {
                "aria-hidden": !0,
                className: `w-full lg:max-w-[26ch] mb-16 md:mb-28 2xl:mb-32 text-h2 text-black text-left`,
                children: `Start, run, and grow your way.`,
              }),
            ],
          }),
          (0, M.jsxs)(`div`, {
            className: `relative w-full flex flex-col sm:flex-row lg:px-[5%] lg:mx-auto justify-around items-center`,
            children: [
              (0, M.jsx)(`div`, {
                className: `w-[70%] mb-16 sm:mb-0 sm:w-[27%]`,
                children: (0, M.jsx)(N, {
                  animated: e,
                  animationOrder: [F, Me],
                  border: !1,
                  gear: !1,
                }),
              }),
              (0, M.jsx)(`div`, {
                className: `w-[70%] mb-16 sm:mb-0 sm:w-[27%]`,
                children: (0, M.jsx)(N, {
                  animated: n,
                  animationOrder: [I, Ne],
                  border: !1,
                  gear: !1,
                }),
              }),
              (0, M.jsx)(`div`, {
                className: `w-[70%] sm:w-[27%]`,
                children: (0, M.jsx)(N, {
                  animated: i,
                  animationOrder: [L, Pe],
                  border: !1,
                  gear: !1,
                }),
              }),
            ],
          }),
        ],
      }),
    })
  );
}
function Le({ src: e, className: t, lazyload: n = !0, ...r }) {
  let i = (0, j.useRef)(null),
    [a, o] = (0, j.useState)(void 0),
    [s, c] = (0, j.useState)(!!r.autoPlay),
    l = () => {
      (c(!s), i.current && (s ? i.current.pause() : i.current.play()));
    },
    [u] = A({
      rootMargin: `500px`,
      triggerOnce: !0,
      onChange: (t) => {
        t && o(e);
      },
    });
  return (0, M.jsxs)(`div`, {
    className: `relative mb-[50px] lg:mb-0`,
    children: [
      (0, M.jsx)(`div`, {
        ref: u,
        className: t,
        children: (0, M.jsx)(`video`, {
          className: `w-full`,
          ref: i,
          src: n ? a : e,
          ...r,
        }),
      }),
      (0, M.jsx)(`button`, {
        onClick: l,
        className: `absolute right-0 bottom-0 translate-y-[150%] lg:translate-y-0 lg:translate-x-[150%] p-2 border border-black rounded-full`,
        "aria-pressed": s,
        children: s
          ? (0, M.jsx)(d, { name: `video-pause` })
          : (0, M.jsx)(d, { name: `video-play` }),
      }),
    ],
  });
}
var Re = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-testimonial-CJ7H1tjx.mp4`,
  Z = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-tiktok-BZ0zd2se.svg`,
  Q = 8;
function ze() {
  let e = (0, j.useRef)(null),
    { width: t } = g(),
    { currentSectionIndex: n, setCurrentSectionIndex: r } = T();
  return (
    (0, j.useEffect)(() => {
      if (!b(n, Q) || !t) return;
      let i = e.current;
      function a() {
        let e = C.timeline({
          scrollTrigger: {
            trigger: i,
            pin: !0,
            pinSpacing: !0,
            start: `top top`,
            end: () => `+=` + i.offsetHeight * 3,
            scrub: !0,
          },
        });
        return (
          e.to(`.counter__testimonial-social-comment`, {
            duration: 0.2,
            ease: `power2.out`,
            autoAlpha: 1,
            y: 0,
            stagger: 0.1,
          }),
          e
        );
      }
      let o = C.timeline();
      return (
        t > y.SIZE_LG && o.add(a()),
        r(Q),
        () => {
          (o.kill(), (o = null));
        }
      );
    }, [n, r, t]),
    (0, M.jsx)(`div`, {
      className: `bg-white border-t border-black`,
      children: (0, M.jsx)(`div`, {
        className: `w-screen lg:h-screen`,
        ref: e,
        children: (0, M.jsx)(`div`, {
          className: `wrapper h-full relative lg:flex lg:items-center py-20 lg:pt-36 lg:pb-8 xl:pt-28 2xl:py-0 text-black overflow-hidden z-1`,
          children: (0, M.jsxs)(`div`, {
            className: `w-full relative`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `text-left mb-16 md:mb-20 lg:mb-12 2xl:mb-24`,
                children: [
                  (0, M.jsx)(`h2`, {
                    className: `text-h2 mb-3`,
                    children: `Counter confessions`,
                  }),
                  (0, M.jsx)(`p`, {
                    className: `text-h6 sm:max-w-[30ch] md:max-w-none`,
                    children: `The device you didn’t know you needed, that now you can’t live without.`,
                  }),
                ],
              }),
              (0, M.jsx)(`div`, {
                className: `flex justify-center items-center relative z-1`,
                children: (0, M.jsx)(`div`, {
                  className: `w-[85%] sm:w-[40%] md:w-[50%] md:max-w-[250px] 2xl:max-w-[350px]`,
                  children: (0, M.jsx)(Le, {
                    src: Re,
                    lazyload: !1,
                    className: `shadow-general rounded-[24px] overflow-hidden`,
                    muted: !0,
                    playsInline: !0,
                    autoPlay: !0,
                    loop: !0,
                  }),
                }),
              }),
              (0, M.jsxs)(`div`, {
                className: `hidden lg:block w-full h-full absolute top-0 left-0 right-0 bottom-0`,
                children: [
                  (0, M.jsx)(`div`, {
                    className: `counter__testimonial-social-comment-wrapper lg:top-[25%]! lg:left-0!`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__testimonial-social-comment`,
                      children: [
                        (0, M.jsx)(`img`, { src: Z, alt: `Tiktok icon` }),
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-username`,
                              children: `@laurenfabello`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-text`,
                              children: `This is so amazing!!!!! @shopify`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__testimonial-social-comment-wrapper lg:left-[initial]! lg:top-[25%]! lg:right-0!`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__testimonial-social-comment`,
                      children: [
                        (0, M.jsx)(`img`, {
                          src: Z,
                          width: 50,
                          height: 50,
                          alt: `Tiktok icon`,
                        }),
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-username`,
                              children: `@pinkgrovedesigns.ca`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-text`,
                              children: `Ommmmmmg @shopify can we buy these?!?!?`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__testimonial-social-comment-wrapper lg:top-[50%]! lg:left-0!`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__testimonial-social-comment`,
                      children: [
                        (0, M.jsx)(`img`, {
                          src: Z,
                          width: 50,
                          height: 50,
                          alt: `Tiktok icon`,
                        }),
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-username`,
                              children: `@del.ddn`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-text`,
                              children: `💚 How do you get one?`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__testimonial-social-comment-wrapper lg:left-[initial]! lg:top-[50%]! lg:right-0!`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__testimonial-social-comment`,
                      children: [
                        (0, M.jsx)(`img`, {
                          src: Z,
                          width: 50,
                          height: 50,
                          alt: `Tiktok icon`,
                        }),
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-username`,
                              children: `@castlecrafted`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-text`,
                              children: `Such a cool gift!! I can’t imagine what it’ll sound like on your next release day haha.`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__testimonial-social-comment-wrapper lg:bottom-[10%]! lg:left-0!`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__testimonial-social-comment`,
                      children: [
                        (0, M.jsx)(`img`, {
                          src: Z,
                          width: 50,
                          height: 50,
                          alt: `Tiktok icon`,
                        }),
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-username`,
                              children: `@xxl.scrunchie`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-text`,
                              children: `I never knew I needed a Shopify counter until I got it set up—now I don’t think I could live without it.`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, M.jsx)(`div`, {
                    className: `counter__testimonial-social-comment-wrapper lg:left-[initial]! lg:bottom-[10%]! lg:right-0!`,
                    children: (0, M.jsxs)(`div`, {
                      className: `counter__testimonial-social-comment`,
                      children: [
                        (0, M.jsx)(`img`, {
                          src: Z,
                          width: 50,
                          height: 50,
                          alt: `Tiktok icon`,
                        }),
                        (0, M.jsxs)(`div`, {
                          children: [
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-username`,
                              children: `@empyreanthecollective`,
                            }),
                            (0, M.jsx)(`p`, {
                              className: `counter__testimonial-social-text`,
                              children: `I can’t imagine how exciting it’ll be watching the numbers go up everytime.`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
    })
  );
}
var Be = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-5-min-C8Cvj1db.jpg`,
  Ve = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-7-min-B8j4vdmI.jpg`,
  $ = 9;
function He() {
  let { currentSectionIndex: e, setCurrentSectionIndex: t } = T();
  return (
    (0, j.useEffect)(() => {
      b(e, $) && t($);
    }, [e, t]),
    (0, M.jsx)(`div`, {
      className: `bg-white border-t border-black`,
      children: (0, M.jsxs)(`div`, {
        className: `wrapper py-20 lg:pt-32 lg:pb-24`,
        children: [
          (0, M.jsx)(`div`, {
            className: `w-full mb-16 md:mb-24 text-h2 text-black text-left`,
            children: `Numbers don’t lie`,
          }),
          (0, M.jsx)(Ue, {}),
        ],
      }),
    })
  );
}
function Ue() {
  return (0, M.jsx)(`div`, {
    className: `lg:px-8`,
    children: (0, M.jsxs)(`div`, {
      className: `flex flex-wrap justify-between items-stretch max-w-[1200px] mx-auto`,
      children: [
        (0, M.jsxs)(`div`, {
          className: `w-full sm:w-[49%] md:w-[48%] bg-[#fafafa] p-6 md:p-12 mb-8 sm:mb-0`,
          children: [
            (0, M.jsx)(`h3`, {
              className: `text-h3`,
              children: `Just getting started?`,
            }),
            (0, M.jsx)(`p`, {
              className: `text-h6 mt-3`,
              children: `Shopify Counter 5 is the perfect tool to capture up to 100,000 in sales and orders.`,
            }),
            (0, M.jsxs)(`div`, {
              className: `mt-8 px-4 md:px-6 py-6 md:py-8 bg-white border border-light-gray`,
              children: [
                (0, M.jsx)(`div`, {
                  className: `bg-white text-center`,
                  children: (0, M.jsx)(`img`, { src: Be, alt: `Counter 5` }),
                }),
                (0, M.jsxs)(`div`, {
                  className: `my-8`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `flex justify-between items-center mb-2`,
                      children: [
                        (0, M.jsx)(`h5`, {
                          className: `text-h5`,
                          children: `Shopify Counter 5`,
                        }),
                        (0, M.jsx)(`h5`, {
                          className: `text-h5`,
                          children: `$99.00`,
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`ul`, {
                      children: [
                        (0, M.jsx)(`li`, { children: `5-digit counter` }),
                        (0, M.jsx)(`li`, {
                          children: `16.5” lime wooden facade`,
                        }),
                        (0, M.jsx)(`li`, {
                          children: `With transparent polycarbonate glass screen`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, M.jsx)(c, {
                  to: `/products/shopify-counter?Size=5+Digits`,
                  prefetch: `intent`,
                  className: `mr-12`,
                  children: (0, M.jsx)(O, {
                    className: `w-full`,
                    children: `View product`,
                  }),
                }),
              ],
            }),
          ],
        }),
        (0, M.jsxs)(`div`, {
          className: `w-full sm:w-[49%] md:w-[48%] bg-[#fafafa] p-6 md:p-12`,
          children: [
            (0, M.jsx)(`h3`, {
              className: `text-h3`,
              children: `The best gets even better`,
            }),
            (0, M.jsx)(`p`, {
              className: `text-h6 mt-3 min-h-[72px] md:min-h-0`,
              children: `Shopify Counter 7 helps you capture up to 10 million in sales and orders.`,
            }),
            (0, M.jsxs)(`div`, {
              className: `mt-8 px-4 md:px-6 py-6 md:py-8 bg-white border border-light-gray`,
              children: [
                (0, M.jsx)(`div`, {
                  className: `bg-white text-center`,
                  children: (0, M.jsx)(`img`, { src: Ve, alt: `Counter 7` }),
                }),
                (0, M.jsxs)(`div`, {
                  className: `my-8`,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: `flex justify-between items-center mb-2`,
                      children: [
                        (0, M.jsx)(`h5`, {
                          className: `text-h5`,
                          children: `Shopify Counter 7`,
                        }),
                        (0, M.jsx)(`h5`, {
                          className: `text-h5`,
                          children: `$149.00`,
                        }),
                      ],
                    }),
                    (0, M.jsxs)(`ul`, {
                      children: [
                        (0, M.jsx)(`li`, { children: `7-digit counter` }),
                        (0, M.jsx)(`li`, {
                          children: `22.2” lime wooden facade`,
                        }),
                        (0, M.jsx)(`li`, {
                          children: `With transparent polycarbonate glass screen`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, M.jsx)(c, {
                  to: `/products/shopify-counter?Size=7+Digits`,
                  prefetch: `intent`,
                  className: `mr-12`,
                  children: (0, M.jsx)(O, {
                    className: `w-full`,
                    children: `View product`,
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var We = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-app-DDS-7I6p.mp4`,
  Ge = 10;
function Ke() {
  let e = (0, j.useRef)(null),
    t = (0, j.useRef)(null),
    n = (0, j.useRef)(null),
    { currentSectionIndex: r } = T();
  return (
    k(),
    (0, j.useEffect)(() => {
      if (!b(r, Ge)) return;
      let i = e.current,
        a = t.current,
        o = n.current;
      C.set(o, { autoAlpha: 0, y: 50 });
      function s() {
        let e = C.timeline({
          scrollTrigger: {
            trigger: i,
            start: `top 80%`,
            end: () => `+=` + i.offsetHeight / 2,
            scrub: !0,
          },
        });
        return (
          e.to(a, { width: `100vw`, height: `100%`, borderRadius: `0vmin` }),
          e
        );
      }
      function c() {
        let e = C.timeline({
          scrollTrigger: {
            trigger: i,
            start: `top 70%`,
            once: !0,
            onEnter: () => {
              e.to(
                o,
                { autoAlpha: 1, y: 0, duration: 1, ease: `power2.out` },
                0.5,
              );
            },
          },
        });
        return e;
      }
      let l = C.timeline();
      return (
        l.add(s()).add(c()),
        () => {
          (l.kill(), (l = null));
        }
      );
    }, [r]),
    (0, M.jsxs)(`div`, {
      className: `bg-black border-t border-black relative`,
      ref: e,
      children: [
        (0, M.jsx)(`div`, {
          className: `w-[90vw] h-[95%] md:[90%] lg:h-[80%] rounded-[3vmin] bg-white m-auto absolute top-0 bottom-0 left-0 right-0 overflow-hidden`,
          ref: t,
        }),
        (0, M.jsxs)(`div`, {
          className: `wrapper flex flex-col sm:flex-row justify-around items-center sm:pb-16 md:pb-0 relative z-1`,
          children: [
            (0, M.jsx)(`div`, {
              className: `w-full sm:w-[45%] md:w-[35%] lg:w-[40%] text-center md:text-left`,
              children: (0, M.jsxs)(`div`, {
                className: `invisible mt-16 sm:mt-0`,
                ref: n,
                children: [
                  (0, M.jsx)(`h2`, {
                    className: `text-h2`,
                    children: `Counter App`,
                  }),
                  (0, M.jsx)(`p`, {
                    className: `mx-auto md:mx-0 my-8 max-w-[38ch] text-lg`,
                    children: `The Counter app allows you to connect your Shopify admin to your Shopify Counter and seamlessly display your store numbers.`,
                  }),
                  (0, M.jsx)(`a`, {
                    href: `https://apps.shopify.com/shopify-counter`,
                    target: `_blank`,
                    rel: `noreferrer`,
                    children: (0, M.jsx)(O, {
                      appearance: `secondary`,
                      children: `Learn more`,
                    }),
                  }),
                ],
              }),
            }),
            (0, M.jsx)(`div`, {
              className: `w-full sm:w-[45%] md:w-[35%] relative my-16 md:my-24 lg:my-32`,
              children: (0, M.jsx)(Le, {
                src: We,
                className: `drop-shadow-[0_6px_13px_rgba(0,0,0,0.05)] rounded-[22px] overflow-hidden`,
                muted: !0,
                playsInline: !0,
                autoPlay: !0,
                loop: !0,
              }),
            }),
          ],
        }),
      ],
    })
  );
}
var qe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-BHaSVmuV.css`,
  Je = () => [{ rel: `stylesheet`, href: qe }],
  Ye = () => {
    let e = `Shop the Shopify Counter`,
      t = `Get the Shopify Counter and more fresh merch on ${_}, the store by the commerce community, for the commerce community.`,
      n = `/__shopify/s/files/1/0458/4836/3030/files/OGimg_Shopify_Counter-1200x630-min.jpg?v=1689177225`,
      r = x(e, t, n, `${v}/counter`),
      i = S(e, t, n);
    return [{ title: e }, { name: `description`, content: t }, ...r, ...i];
  },
  Xe = a(function () {
    let { data: e } = l(),
      t = m(
        `/__external/cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie_light_canvas.min.js`,
      ),
      {
        product: { media: n },
      } = e,
      r = f(n);
    return (0, M.jsxs)(M.Fragment, {
      children: [
        (0, M.jsxs)(E, {
          children: [
            (0, M.jsx)(ne, {}),
            (0, M.jsx)(be, {}),
            (0, M.jsx)(xe, {}),
            (0, M.jsx)(we, { models: r }),
            (0, M.jsx)(Te, {}),
            t === `done` && (0, M.jsx)(je, {}),
            (0, M.jsx)(Ie, {}),
            (0, M.jsx)(ze, {}),
            (0, M.jsx)(He, {}),
            (0, M.jsx)(Ke, {}),
          ],
        }),
        (0, M.jsx)(p.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `counter/homepage` },
        }),
      ],
    });
  });
export { Xe as default, Je as links, Ye as meta };
