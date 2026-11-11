import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import {
  D as n,
  F as r,
  H as i,
  P as a,
  T as o,
  b as s,
} from "./open-closed-B5aNRfSZ.js";
import { _ as c } from "./portal-62MvJ7OQ.js";
var l = e(t(), 1),
  u = `span`,
  d = ((e) => (
    (e[(e.None = 1)] = `None`),
    (e[(e.Focusable = 2)] = `Focusable`),
    (e[(e.Hidden = 4)] = `Hidden`),
    e
  ))(d || {});
function f(e, t) {
  let { features: n = 1, ...r } = e,
    i = {
      ref: t,
      "aria-hidden": (n & 2) == 2 ? !0 : (r[`aria-hidden`] ?? void 0),
      hidden: (n & 4) == 4 || void 0,
      style: {
        position: `fixed`,
        top: 1,
        left: 1,
        width: 1,
        height: 0,
        padding: 0,
        margin: -1,
        overflow: `hidden`,
        clip: `rect(0, 0, 0, 0)`,
        whiteSpace: `nowrap`,
        borderWidth: `0`,
        ...((n & 4) == 4 && (n & 2) != 2 && { display: `none` }),
      },
    };
  return o()({
    ourProps: i,
    theirProps: r,
    slot: {},
    defaultTag: u,
    name: `Hidden`,
  });
}
var p = n(f);
function m(e, t, n, i) {
  let a = r(n);
  (0, l.useEffect)(() => {
    e ??= window;
    function n(e) {
      a.current(e);
    }
    return (e.addEventListener(t, n, i), () => e.removeEventListener(t, n, i));
  }, [e, t, i]);
}
function h({ defaultContainers: e = [], portals: t, mainTreeNode: n } = {}) {
  let r = a(() => {
    let r = i(n),
      a = [];
    for (let t of e)
      t !== null &&
        (s(t)
          ? a.push(t)
          : `current` in t && s(t.current) && a.push(t.current));
    if (t != null && t.current) for (let e of t.current) a.push(e);
    for (let e of r?.querySelectorAll(`html > *, body > *`) ?? [])
      e !== document.body &&
        e !== document.head &&
        s(e) &&
        e.id !== `headlessui-portal-root` &&
        ((n && (e.contains(n) || e.contains(n?.getRootNode()?.host))) ||
          a.some((t) => e.contains(t)) ||
          a.push(e));
    return a;
  });
  return {
    resolveContainers: r,
    contains: a((e) => r().some((t) => t.contains(e))),
  };
}
var g = (0, l.createContext)(null);
function _({ children: e, node: t }) {
  let [n, r] = (0, l.useState)(null),
    a = v(t ?? n);
  return l.createElement(
    g.Provider,
    { value: a },
    e,
    a === null &&
      l.createElement(p, {
        features: d.Hidden,
        ref: (e) => {
          if (e) {
            for (let t of i(e)?.querySelectorAll(`html > *, body > *`) ?? [])
              if (
                t !== document.body &&
                t !== document.head &&
                s(t) &&
                t != null &&
                t.contains(e)
              ) {
                r(t);
                break;
              }
          }
        },
      }),
  );
}
function v(e = null) {
  return (0, l.useContext)(g) ?? e;
}
var y = ((e) => (
  (e[(e.Forwards = 0)] = `Forwards`),
  (e[(e.Backwards = 1)] = `Backwards`),
  e
))(y || {});
function b() {
  let e = (0, l.useRef)(0);
  return (
    c(
      !0,
      `keydown`,
      (t) => {
        t.key === `Tab` && (e.current = +!!t.shiftKey);
      },
      !0,
    ),
    e
  );
}
export { v as a, d as c, _ as i, b as n, m as o, h as r, p as s, y as t };
