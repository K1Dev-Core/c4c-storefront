import { a as e, t } from "./rolldown-runtime-CNC7AqOf.js";
import { K as n } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as r } from "./react-dom-b5Xf25lR.js";
import {
  A as i,
  D as a,
  F as o,
  H as s,
  I as c,
  L as l,
  P as u,
  R as d,
  T as f,
  U as p,
  V as m,
  W as h,
  _ as g,
  d as _,
  h as v,
  m as y,
  u as b,
  x,
  y as S,
  z as C,
} from "./open-closed-B5aNRfSZ.js";
var w = e(n(), 1);
function T(e) {
  if (e === null) return { width: 0, height: 0 };
  let { width: t, height: n } = e.getBoundingClientRect();
  return { width: t, height: n };
}
function ee(e, t, n = !1) {
  let [r, i] = (0, w.useState)(() => T(t));
  return (
    c(() => {
      if (!t || !e) return;
      let n = d();
      return (
        n.requestAnimationFrame(function e() {
          (n.requestAnimationFrame(e),
            i((e) => {
              let n = T(t);
              return n.width === e.width && n.height === e.height ? e : n;
            }));
        }),
        () => {
          n.dispose();
        }
      );
    }, [t, e]),
    n ? { width: `${r.width}px`, height: `${r.height}px` } : r
  );
}
var E = class extends Map {
    constructor(e) {
      (super(), (this.factory = e));
    }
    get(e) {
      let t = super.get(e);
      return (t === void 0 && ((t = this.factory(e)), this.set(e, t)), t);
    }
  },
  te = Object.defineProperty,
  ne = (e, t, n) =>
    t in e
      ? te(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  D = (e, t, n) => (ne(e, typeof t == `symbol` ? t : t + ``, n), n),
  O = (e, t, n) => {
    if (!t.has(e)) throw TypeError(`Cannot ` + n);
  },
  k = (e, t, n) => (
    O(e, t, `read from private field`),
    n ? n.call(e) : t.get(e)
  ),
  A = (e, t, n) => {
    if (t.has(e))
      throw TypeError(`Cannot add the same private member more than once`);
    t instanceof WeakSet ? t.add(e) : t.set(e, n);
  },
  re = (e, t, n, r) => (
    O(e, t, `write to private field`),
    r ? r.call(e, n) : t.set(e, n),
    n
  ),
  j,
  M,
  ie,
  ae = class {
    constructor(e) {
      (A(this, j, {}),
        A(this, M, new E(() => new Set())),
        A(this, ie, new Set()),
        D(this, `disposables`, d()),
        re(this, j, e),
        h.isServer &&
          this.disposables.microTask(() => {
            this.dispose();
          }));
    }
    dispose() {
      this.disposables.dispose();
    }
    get state() {
      return k(this, j);
    }
    subscribe(e, t) {
      if (h.isServer) return () => {};
      let n = { selector: e, callback: t, current: e(k(this, j)) };
      return (
        k(this, ie).add(n),
        this.disposables.add(() => {
          k(this, ie).delete(n);
        })
      );
    }
    on(e, t) {
      return h.isServer
        ? () => {}
        : (k(this, M).get(e).add(t),
          this.disposables.add(() => {
            k(this, M).get(e).delete(t);
          }));
    }
    send(e) {
      let t = this.reduce(k(this, j), e);
      if (t !== k(this, j)) {
        re(this, j, t);
        for (let e of k(this, ie)) {
          let t = e.selector(k(this, j));
          oe(e.current, t) || ((e.current = t), e.callback(t));
        }
        for (let t of k(this, M).get(e.type)) t(k(this, j), e);
      }
    }
  };
((j = new WeakMap()), (M = new WeakMap()), (ie = new WeakMap()));
function oe(e, t) {
  return Object.is(e, t)
    ? !0
    : typeof e != `object` || !e || typeof t != `object` || !t
      ? !1
      : Array.isArray(e) && Array.isArray(t)
        ? e.length === t.length &&
          se(e[Symbol.iterator](), t[Symbol.iterator]())
        : (e instanceof Map && t instanceof Map) ||
            (e instanceof Set && t instanceof Set)
          ? e.size === t.size && se(e.entries(), t.entries())
          : ce(e) && ce(t)
            ? se(
                Object.entries(e)[Symbol.iterator](),
                Object.entries(t)[Symbol.iterator](),
              )
            : !1;
}
function se(e, t) {
  do {
    let n = e.next(),
      r = t.next();
    if (n.done && r.done) return !0;
    if (n.done || r.done || !Object.is(n.value, r.value)) return !1;
  } while (!0);
}
function ce(e) {
  if (Object.prototype.toString.call(e) !== `[object Object]`) return !1;
  let t = Object.getPrototypeOf(e);
  return t === null || Object.getPrototypeOf(t) === null;
}
function le(e) {
  let [t, n] = e(),
    r = d();
  return (...e) => {
    (t(...e), r.dispose(), r.microTask(n));
  };
}
var ue = Object.defineProperty,
  de = (e, t, n) =>
    t in e
      ? ue(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  fe = (e, t, n) => (de(e, typeof t == `symbol` ? t : t + ``, n), n),
  pe = ((e) => ((e[(e.Push = 0)] = `Push`), (e[(e.Pop = 1)] = `Pop`), e))(
    pe || {},
  ),
  me = {
    0(e, t) {
      let n = t.id,
        r = e.stack,
        i = e.stack.indexOf(n);
      if (i !== -1) {
        let t = e.stack.slice();
        return (t.splice(i, 1), t.push(n), (r = t), { ...e, stack: r });
      }
      return { ...e, stack: [...e.stack, n] };
    },
    1(e, t) {
      let n = t.id,
        r = e.stack.indexOf(n);
      if (r === -1) return e;
      let i = e.stack.slice();
      return (i.splice(r, 1), { ...e, stack: i });
    },
  },
  he = class e extends ae {
    constructor() {
      (super(...arguments),
        fe(this, `actions`, {
          push: (e) => this.send({ type: 0, id: e }),
          pop: (e) => this.send({ type: 1, id: e }),
        }),
        fe(this, `selectors`, {
          isTop: (e, t) => e.stack[e.stack.length - 1] === t,
          inStack: (e, t) => e.stack.includes(t),
        }));
    }
    static new() {
      return new e({ stack: [] });
    }
    reduce(e, t) {
      return i(t.type, me, e, t);
    }
  },
  ge = new E(() => he.new()),
  _e = t((e) => {
    var t = n();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = t.useSyncExternalStore,
      o = t.useRef,
      s = t.useEffect,
      c = t.useMemo,
      l = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, u) {
      var d = o(null);
      if (d.current === null) {
        var f = { hasValue: !1, value: null };
        d.current = f;
      } else f = d.current;
      d = c(
        function () {
          function e(e) {
            if (!a) {
              if (((a = !0), (o = e), (e = r(e)), u !== void 0 && f.hasValue)) {
                var t = f.value;
                if (u(t, e)) return (s = t);
              }
              return (s = e);
            }
            if (((t = s), i(o, e))) return t;
            var n = r(e);
            return u !== void 0 && u(t, n) ? ((o = e), t) : ((o = e), (s = n));
          }
          var a = !1,
            o,
            s,
            c = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            c === null
              ? void 0
              : function () {
                  return e(c());
                },
          ];
        },
        [t, n, r, u],
      );
      var p = a(e, d[0], d[1]);
      return (
        s(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        l(p),
        p
      );
    };
  }),
  ve = t((e, t) => {
    t.exports = _e();
  })();
function ye(e, t, n = oe) {
  return (0, ve.useSyncExternalStoreWithSelector)(
    u((t) => e.subscribe(be, t)),
    u(() => e.state),
    u(() => e.state),
    u(t),
    n,
  );
}
function be(e) {
  return e;
}
function xe(e, t) {
  let n = (0, w.useId)(),
    r = ge.get(t),
    [i, a] = ye(
      r,
      (0, w.useCallback)(
        (e) => [r.selectors.isTop(e, n), r.selectors.inStack(e, n)],
        [r, n],
      ),
    );
  return (
    c(() => {
      if (e) return (r.actions.push(n), () => r.actions.pop(n));
    }, [r, e, n]),
    e ? !a || i : !1
  );
}
function Se(e, t, n) {
  let r = o((e) => {
    let t = e.getBoundingClientRect();
    t.x === 0 && t.y === 0 && t.width === 0 && t.height === 0 && n();
  });
  (0, w.useEffect)(() => {
    if (!e) return;
    let n = t === null ? null : g(t) ? t : t.current;
    if (!n) return;
    let i = d();
    if (typeof ResizeObserver < `u`) {
      let e = new ResizeObserver(() => r.current(n));
      (e.observe(n), i.add(() => e.disconnect()));
    }
    if (typeof IntersectionObserver < `u`) {
      let e = new IntersectionObserver(() => r.current(n));
      (e.observe(n), i.add(() => e.disconnect()));
    }
    return () => i.dispose();
  }, [t, r, e]);
}
var Ce = [
    `[contentEditable=true]`,
    `[tabindex]`,
    `a[href]`,
    `area[href]`,
    `button:not([disabled])`,
    `iframe`,
    `input:not([disabled])`,
    `select:not([disabled])`,
    `details>summary`,
    `textarea:not([disabled])`,
  ]
    .map((e) => `${e}:not([tabindex='-1'])`)
    .join(`,`),
  we = [`[data-autofocus]`].map((e) => `${e}:not([tabindex='-1'])`).join(`,`),
  Te = ((e) => (
    (e[(e.First = 1)] = `First`),
    (e[(e.Previous = 2)] = `Previous`),
    (e[(e.Next = 4)] = `Next`),
    (e[(e.Last = 8)] = `Last`),
    (e[(e.WrapAround = 16)] = `WrapAround`),
    (e[(e.NoScroll = 32)] = `NoScroll`),
    (e[(e.AutoFocus = 64)] = `AutoFocus`),
    e
  ))(Te || {}),
  Ee = ((e) => (
    (e[(e.Error = 0)] = `Error`),
    (e[(e.Overflow = 1)] = `Overflow`),
    (e[(e.Success = 2)] = `Success`),
    (e[(e.Underflow = 3)] = `Underflow`),
    e
  ))(Ee || {}),
  De = ((e) => (
    (e[(e.Previous = -1)] = `Previous`),
    (e[(e.Next = 1)] = `Next`),
    e
  ))(De || {});
function Oe(e = document.body) {
  return e == null
    ? []
    : Array.from(e.querySelectorAll(Ce)).sort((e, t) =>
        Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)),
      );
}
function ke(e = document.body) {
  return e == null
    ? []
    : Array.from(e.querySelectorAll(we)).sort((e, t) =>
        Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)),
      );
}
var Ae = ((e) => (
  (e[(e.Strict = 0)] = `Strict`),
  (e[(e.Loose = 1)] = `Loose`),
  e
))(Ae || {});
function je(e, t = 0) {
  return (
    e !== s(e)?.body &&
    i(t, {
      0() {
        return e.matches(Ce);
      },
      1() {
        let t = e;
        for (; t !== null;) {
          if (t.matches(Ce)) return !0;
          t = t.parentElement;
        }
        return !1;
      },
    })
  );
}
function Me(e) {
  d().nextFrame(() => {
    let t = m(e);
    t && y(t) && !je(t, 0) && Pe(e);
  });
}
var Ne = ((e) => (
  (e[(e.Keyboard = 0)] = `Keyboard`),
  (e[(e.Mouse = 1)] = `Mouse`),
  e
))(Ne || {});
typeof window < `u` &&
  typeof document < `u` &&
  (document.addEventListener(
    `keydown`,
    (e) => {
      e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        (document.documentElement.dataset.headlessuiFocusVisible = ``);
    },
    !0,
  ),
  document.addEventListener(
    `click`,
    (e) => {
      e.detail === 1
        ? delete document.documentElement.dataset.headlessuiFocusVisible
        : e.detail === 0 &&
          (document.documentElement.dataset.headlessuiFocusVisible = ``);
    },
    !0,
  ));
function Pe(e) {
  e?.focus({ preventScroll: !0 });
}
var Fe = [`textarea`, `input`].join(`,`);
function Ie(e) {
  return e?.matches?.call(e, Fe) ?? !1;
}
function Le(e, t = (e) => e) {
  return e.slice().sort((e, n) => {
    let r = t(e),
      i = t(n);
    if (r === null || i === null) return 0;
    let a = r.compareDocumentPosition(i);
    return a & Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : a & Node.DOCUMENT_POSITION_PRECEDING
        ? 1
        : 0;
  });
}
function Re(e, t, n = e === null ? document.body : p(e)) {
  return ze(Oe(n), t, { relativeTo: e });
}
function ze(
  e,
  t,
  { sorted: n = !0, relativeTo: r = null, skipElements: i = [] } = {},
) {
  let a = Array.isArray(e) ? (e.length > 0 ? p(e[0]) : document) : p(e),
    o = Array.isArray(e) ? (n ? Le(e) : e) : t & 64 ? ke(e) : Oe(e);
  (i.length > 0 &&
    o.length > 1 &&
    (o = o.filter(
      (e) =>
        !i.some((t) =>
          t != null && `current` in t ? t?.current === e : t === e,
        ),
    )),
    (r ??= a?.activeElement));
  let s = (() => {
      if (t & 5) return 1;
      if (t & 10) return -1;
      throw Error(
        `Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last`,
      );
    })(),
    c = (() => {
      if (t & 1) return 0;
      if (t & 2) return Math.max(0, o.indexOf(r)) - 1;
      if (t & 4) return Math.max(0, o.indexOf(r)) + 1;
      if (t & 8) return o.length - 1;
      throw Error(
        `Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last`,
      );
    })(),
    l = t & 32 ? { preventScroll: !0 } : {},
    u = 0,
    d = o.length,
    f;
  do {
    if (u >= d || u + d <= 0) return 0;
    let e = c + u;
    if (t & 16) e = (e + d) % d;
    else {
      if (e < 0) return 3;
      if (e >= d) return 1;
    }
    ((f = o[e]), f?.focus(l), (u += s));
  } while (f !== m(f));
  return (t & 6 && Ie(f) && f.select(), 2);
}
function Be() {
  return (
    /iPhone/gi.test(window.navigator.platform) ||
    (/Mac/gi.test(window.navigator.platform) &&
      window.navigator.maxTouchPoints > 0)
  );
}
function Ve() {
  return /Android/gi.test(window.navigator.userAgent);
}
function He() {
  return Be() || Ve();
}
function Ue(e, t, n, r) {
  let i = o(n);
  (0, w.useEffect)(() => {
    if (!e) return;
    function n(e) {
      i.current(e);
    }
    return (
      document.addEventListener(t, n, r),
      () => document.removeEventListener(t, n, r)
    );
  }, [e, t, r]);
}
function We(e, t, n, r) {
  let i = o(n);
  (0, w.useEffect)(() => {
    if (!e) return;
    function n(e) {
      i.current(e);
    }
    return (
      window.addEventListener(t, n, r),
      () => window.removeEventListener(t, n, r)
    );
  }, [e, t, r]);
}
var Ge = 30;
function Ke(e, t, n) {
  let r = o(n),
    i = (0, w.useCallback)(
      function (e, n) {
        if (e.defaultPrevented) return;
        let i = n(e);
        if (i === null || !i.getRootNode().contains(i) || !i.isConnected)
          return;
        let a = (function e(t) {
          return typeof t == `function`
            ? e(t())
            : Array.isArray(t) || t instanceof Set
              ? t
              : [t];
        })(t);
        for (let t of a)
          if (
            t !== null &&
            (t.contains(i) || (e.composed && e.composedPath().includes(t)))
          )
            return;
        return (
          !je(i, Ae.Loose) && i.tabIndex !== -1 && e.preventDefault(),
          r.current(e, i)
        );
      },
      [r, t],
    ),
    a = (0, w.useRef)(null);
  (Ue(
    e,
    `pointerdown`,
    (e) => {
      He() || (a.current = e.composedPath?.call(e)?.[0] || e.target);
    },
    !0,
  ),
    Ue(
      e,
      `pointerup`,
      (e) => {
        if (He() || !a.current) return;
        let t = a.current;
        return ((a.current = null), i(e, () => t));
      },
      !0,
    ));
  let s = (0, w.useRef)({ x: 0, y: 0 });
  (Ue(
    e,
    `touchstart`,
    (e) => {
      ((s.current.x = e.touches[0].clientX),
        (s.current.y = e.touches[0].clientY));
    },
    !0,
  ),
    Ue(
      e,
      `touchend`,
      (e) => {
        let t = {
          x: e.changedTouches[0].clientX,
          y: e.changedTouches[0].clientY,
        };
        if (!(
          Math.abs(t.x - s.current.x) >= Ge || Math.abs(t.y - s.current.y) >= Ge
        ))
          return i(e, () => (y(e.target) ? e.target : null));
      },
      !0,
    ),
    We(
      e,
      `blur`,
      (e) =>
        i(e, () =>
          x(window.document.activeElement)
            ? window.document.activeElement
            : null,
        ),
      !0,
    ));
}
var N = e(r(), 1);
function qe(...e) {
  return (0, w.useMemo)(() => s(...e), [...e]);
}
function Je(...e) {
  return (0, w.useMemo)(() => p(...e), [...e]);
}
function Ye(e) {
  return (0, w.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot);
}
function Xe(e, t) {
  let n = e(),
    r = new Set();
  return {
    getSnapshot() {
      return n;
    },
    subscribe(e) {
      return (r.add(e), () => r.delete(e));
    },
    dispatch(e, ...i) {
      let a = t[e].call(n, ...i);
      a && ((n = a), r.forEach((e) => e()));
    },
  };
}
function Ze() {
  let e;
  return {
    before({ doc: t }) {
      let n = t.documentElement,
        r = t.defaultView ?? window;
      e = Math.max(0, r.innerWidth - n.clientWidth);
    },
    after({ doc: t, d: n }) {
      let r = t.documentElement,
        i = Math.max(0, r.clientWidth - r.offsetWidth),
        a = Math.max(0, e - i);
      n.style(r, `paddingRight`, `${a}px`);
    },
  };
}
function Qe() {
  return Be()
    ? {
        before({ doc: e, d: t, meta: n }) {
          function r(e) {
            for (let t of n().containers)
              for (let n of t()) if (n.contains(e)) return !0;
            return !1;
          }
          t.microTask(() => {
            if (
              window.getComputedStyle(e.documentElement).scrollBehavior !==
              `auto`
            ) {
              let n = d();
              (n.style(e.documentElement, `scrollBehavior`, `auto`),
                t.add(() => t.microTask(() => n.dispose())));
            }
            let n = window.scrollY ?? window.pageYOffset,
              i = null;
            (t.addEventListener(
              e,
              `click`,
              (t) => {
                if (y(t.target))
                  try {
                    let n = t.target.closest(`a`);
                    if (!n) return;
                    let { hash: a } = new URL(n.href),
                      o = e.querySelector(a);
                    y(o) && !r(o) && (i = o);
                  } catch {}
              },
              !0,
            ),
              t.group((n) => {
                t.addEventListener(e, `touchstart`, (e) => {
                  if ((n.dispose(), y(e.target) && S(e.target)))
                    if (r(e.target)) {
                      let t = e.target;
                      for (; t.parentElement && r(t.parentElement);)
                        t = t.parentElement;
                      n.style(t, `overscrollBehavior`, `contain`);
                    } else n.style(e.target, `touchAction`, `none`);
                });
              }),
              t.addEventListener(
                e,
                `touchmove`,
                (e) => {
                  if (y(e.target)) {
                    if (v(e.target)) return;
                    if (r(e.target)) {
                      let t = e.target;
                      for (
                        ;
                        t.parentElement &&
                        t.dataset.headlessuiPortal !== `` &&
                        !(
                          t.scrollHeight > t.clientHeight ||
                          t.scrollWidth > t.clientWidth
                        );
                      )
                        t = t.parentElement;
                      t.dataset.headlessuiPortal === `` && e.preventDefault();
                    } else e.preventDefault();
                  }
                },
                { passive: !1 },
              ),
              t.add(() => {
                let e = window.scrollY ?? window.pageYOffset;
                (n !== e && window.scrollTo(0, n),
                  i &&
                    i.isConnected &&
                    (i.scrollIntoView({ block: `nearest` }), (i = null)));
              }));
          });
        },
      }
    : {};
}
function $e() {
  return {
    before({ doc: e, d: t }) {
      t.style(e.documentElement, `overflow`, `hidden`);
    },
  };
}
function et(e) {
  let t = {};
  for (let n of e) Object.assign(t, n(t));
  return t;
}
var P = Xe(() => new Map(), {
  PUSH(e, t) {
    let n = this.get(e) ?? {
      doc: e,
      count: 0,
      d: d(),
      meta: new Set(),
      computedMeta: {},
    };
    return (
      n.count++,
      n.meta.add(t),
      (n.computedMeta = et(n.meta)),
      this.set(e, n),
      this
    );
  },
  POP(e, t) {
    let n = this.get(e);
    return (
      n && (n.count--, n.meta.delete(t), (n.computedMeta = et(n.meta))),
      this
    );
  },
  SCROLL_PREVENT(e) {
    let t = {
        doc: e.doc,
        d: e.d,
        meta() {
          return e.computedMeta;
        },
      },
      n = [Qe(), Ze(), $e()];
    (n.forEach(({ before: e }) => e?.(t)), n.forEach(({ after: e }) => e?.(t)));
  },
  SCROLL_ALLOW({ d: e }) {
    e.dispose();
  },
  TEARDOWN({ doc: e }) {
    this.delete(e);
  },
});
P.subscribe(() => {
  let e = P.getSnapshot(),
    t = new Map();
  for (let [n] of e) t.set(n, n.documentElement.style.overflow);
  for (let n of e.values()) {
    let e = t.get(n.doc) === `hidden`,
      r = n.count !== 0;
    (((r && !e) || (!r && e)) &&
      P.dispatch(n.count > 0 ? `SCROLL_PREVENT` : `SCROLL_ALLOW`, n),
      n.count === 0 && P.dispatch(`TEARDOWN`, n));
  }
});
function tt(e, t, n = () => ({ containers: [] })) {
  let r = Ye(P),
    i = t ? r.get(t) : void 0,
    a = i ? i.count > 0 : !1;
  return (
    c(() => {
      if (!(!t || !e))
        return (P.dispatch(`PUSH`, t, n), () => P.dispatch(`POP`, t, n));
    }, [e, t]),
    a
  );
}
function nt(e, t, n = () => [document.body]) {
  tt(xe(e, `scroll-lock`), t, (e) => ({
    containers: [...(e.containers ?? []), n],
  }));
}
function rt() {
  return typeof window < `u`;
}
function F(e) {
  return it(e) ? (e.nodeName || ``).toLowerCase() : `#document`;
}
function I(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function L(e) {
  return ((it(e) ? e.ownerDocument : e.document) || window.document)
    ?.documentElement;
}
function it(e) {
  return rt() ? e instanceof Node || e instanceof I(e).Node : !1;
}
function R(e) {
  return rt() ? e instanceof Element || e instanceof I(e).Element : !1;
}
function z(e) {
  return rt() ? e instanceof HTMLElement || e instanceof I(e).HTMLElement : !1;
}
function at(e) {
  return !rt() || typeof ShadowRoot > `u`
    ? !1
    : e instanceof ShadowRoot || e instanceof I(e).ShadowRoot;
}
function ot(e) {
  let { overflow: t, overflowX: n, overflowY: r, display: i } = V(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    i !== `inline` &&
    i !== `contents`
  );
}
function st(e) {
  return /^(table|td|th)$/.test(F(e));
}
function ct(e) {
  try {
    if (e.matches(`:popover-open`)) return !0;
  } catch {}
  try {
    return e.matches(`:modal`);
  } catch {
    return !1;
  }
}
var lt = /transform|translate|scale|rotate|perspective|filter/,
  ut = /paint|layout|strict|content/,
  B = (e) => !!e && e !== `none`,
  dt;
function ft(e) {
  let t = R(e) ? V(e) : e;
  return (
    B(t.transform) ||
    B(t.translate) ||
    B(t.scale) ||
    B(t.rotate) ||
    B(t.perspective) ||
    (!mt() && (B(t.backdropFilter) || B(t.filter))) ||
    lt.test(t.willChange || ``) ||
    ut.test(t.contain || ``)
  );
}
function pt(e) {
  let t = H(e);
  for (; z(t) && !ht(t);) {
    if (ft(t)) return t;
    if (ct(t)) return null;
    t = H(t);
  }
  return null;
}
function mt() {
  return (
    (dt ??=
      typeof CSS < `u` &&
      CSS.supports &&
      CSS.supports(`-webkit-backdrop-filter`, `none`)),
    dt
  );
}
function ht(e) {
  return /^(html|body|#document)$/.test(F(e));
}
function V(e) {
  return I(e).getComputedStyle(e);
}
function gt(e) {
  return R(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function H(e) {
  if (F(e) === `html`) return e;
  let t = e.assignedSlot || e.parentNode || (at(e) && e.host) || L(e);
  return at(t) ? t.host : t;
}
function _t(e) {
  let t = H(e);
  return ht(t) ? (e.ownerDocument || e).body : z(t) && ot(t) ? t : _t(t);
}
function U(e, t, n) {
  (t === void 0 && (t = []), n === void 0 && (n = !0));
  let r = _t(e),
    i = r === e.ownerDocument?.body,
    a = I(r);
  if (i) {
    let e = vt(a);
    return t.concat(
      a,
      a.visualViewport || [],
      ot(r) ? r : [],
      e && n ? U(e) : [],
    );
  } else return t.concat(r, U(r, [], n));
}
function vt(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function yt() {
  let e = navigator.userAgentData;
  return e && Array.isArray(e.brands)
    ? e.brands
        .map((e) => {
          let { brand: t, version: n } = e;
          return t + `/` + n;
        })
        .join(` `)
    : navigator.userAgent;
}
var W = Math.min,
  G = Math.max,
  K = Math.round,
  bt = Math.floor,
  q = (e) => ({ x: e, y: e }),
  xt = { left: `right`, right: `left`, bottom: `top`, top: `bottom` };
function St(e, t, n) {
  return G(e, W(t, n));
}
function J(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Y(e) {
  return e.split(`-`)[0];
}
function Ct(e) {
  return e.split(`-`)[1];
}
function wt(e) {
  return e === `x` ? `y` : `x`;
}
function Tt(e) {
  return e === `y` ? `height` : `width`;
}
function X(e) {
  let t = e[0];
  return t === `t` || t === `b` ? `y` : `x`;
}
function Et(e) {
  return wt(X(e));
}
function Dt(e, t, n) {
  n === void 0 && (n = !1);
  let r = Ct(e),
    i = Et(e),
    a = Tt(i),
    o =
      i === `x`
        ? r === (n ? `end` : `start`)
          ? `right`
          : `left`
        : r === `start`
          ? `bottom`
          : `top`;
  return (t.reference[a] > t.floating[a] && (o = It(o)), [o, It(o)]);
}
function Ot(e) {
  let t = It(e);
  return [kt(e), t, kt(t)];
}
function kt(e) {
  return e.includes(`start`)
    ? e.replace(`start`, `end`)
    : e.replace(`end`, `start`);
}
var At = [`left`, `right`],
  jt = [`right`, `left`],
  Mt = [`top`, `bottom`],
  Nt = [`bottom`, `top`];
function Pt(e, t, n) {
  switch (e) {
    case `top`:
    case `bottom`:
      return n ? (t ? jt : At) : t ? At : jt;
    case `left`:
    case `right`:
      return t ? Mt : Nt;
    default:
      return [];
  }
}
function Ft(e, t, n, r) {
  let i = Ct(e),
    a = Pt(Y(e), n === `start`, r);
  return (
    i && ((a = a.map((e) => e + `-` + i)), t && (a = a.concat(a.map(kt)))),
    a
  );
}
function It(e) {
  let t = Y(e);
  return xt[t] + e.slice(t.length);
}
function Lt(e) {
  return {
    top: e.top ?? 0,
    right: e.right ?? 0,
    bottom: e.bottom ?? 0,
    left: e.left ?? 0,
  };
}
function Rt(e) {
  return typeof e == `number`
    ? { top: e, right: e, bottom: e, left: e }
    : Lt(e);
}
function zt(e) {
  let { x: t, y: n, width: r, height: i } = e;
  return {
    width: r,
    height: i,
    top: n,
    left: t,
    right: t + r,
    bottom: n + i,
    x: t,
    y: n,
  };
}
function Bt(e, t, n) {
  let { reference: r, floating: i } = e,
    a = X(t),
    o = Et(t),
    s = Tt(o),
    c = Y(t),
    l = a === `y`,
    u = r.x + r.width / 2 - i.width / 2,
    d = r.y + r.height / 2 - i.height / 2,
    f = r[s] / 2 - i[s] / 2,
    p;
  switch (c) {
    case `top`:
      p = { x: u, y: r.y - i.height };
      break;
    case `bottom`:
      p = { x: u, y: r.y + r.height };
      break;
    case `right`:
      p = { x: r.x + r.width, y: d };
      break;
    case `left`:
      p = { x: r.x - i.width, y: d };
      break;
    default:
      p = { x: r.x, y: r.y };
  }
  let m = Ct(t);
  return (m && (p[o] += f * (m === `end` ? 1 : -1) * (n && l ? -1 : 1)), p);
}
async function Vt(e, t) {
  t === void 0 && (t = {});
  let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e,
    {
      boundary: c = `clippingAncestors`,
      rootBoundary: l = `viewport`,
      elementContext: u = `floating`,
      altBoundary: d = !1,
      padding: f = 0,
    } = J(t, e),
    p = Rt(f),
    m = o[d ? (u === `floating` ? `reference` : `floating`) : u],
    h = zt(
      await i.getClippingRect({
        element:
          ((await (i.isElement == null ? void 0 : i.isElement(m))) ?? !0)
            ? m
            : m.contextElement ||
              (await (i.getDocumentElement == null
                ? void 0
                : i.getDocumentElement(o.floating))),
        boundary: c,
        rootBoundary: l,
        strategy: s,
      }),
    ),
    g =
      u === `floating`
        ? { x: n, y: r, width: a.floating.width, height: a.floating.height }
        : a.reference,
    _ = await (i.getOffsetParent == null
      ? void 0
      : i.getOffsetParent(o.floating)),
    v = ((await (i.isElement == null ? void 0 : i.isElement(_))) &&
      (await (i.getScale == null ? void 0 : i.getScale(_)))) || { x: 1, y: 1 },
    y = zt(
      i.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: o,
            rect: g,
            offsetParent: _,
            strategy: s,
          })
        : g,
    );
  return {
    top: (h.top - y.top + p.top) / v.y,
    bottom: (y.bottom - h.bottom + p.bottom) / v.y,
    left: (h.left - y.left + p.left) / v.x,
    right: (y.right - h.right + p.right) / v.x,
  };
}
var Ht = 50,
  Ut = async (e, t, n) => {
    let {
        placement: r = `bottom`,
        strategy: i = `absolute`,
        middleware: a = [],
        platform: o,
      } = n,
      s = o.detectOverflow ? o : { ...o, detectOverflow: Vt },
      c = await (o.isRTL == null ? void 0 : o.isRTL(t)),
      l = await o.getElementRects({ reference: e, floating: t, strategy: i }),
      { x: u, y: d } = Bt(l, r, c),
      f = r,
      p = 0,
      m = {};
    for (let n = 0; n < a.length; n++) {
      let h = a[n];
      if (!h) continue;
      let { name: g, fn: _ } = h,
        {
          x: v,
          y,
          data: b,
          reset: x,
        } = await _({
          x: u,
          y: d,
          initialPlacement: r,
          placement: f,
          strategy: i,
          middlewareData: m,
          rects: l,
          platform: s,
          elements: { reference: e, floating: t },
        });
      ((u = v ?? u),
        (d = y ?? d),
        (m[g] = { ...m[g], ...b }),
        x &&
          p < Ht &&
          (p++,
          typeof x == `object` &&
            (x.placement && (f = x.placement),
            x.rects &&
              (l =
                x.rects === !0
                  ? await o.getElementRects({
                      reference: e,
                      floating: t,
                      strategy: i,
                    })
                  : x.rects),
            ({ x: u, y: d } = Bt(l, f, c))),
          (n = -1)));
    }
    return { x: u, y: d, placement: f, strategy: i, middlewareData: m };
  },
  Wt = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: `flip`,
        options: e,
        async fn(t) {
          var n;
          let {
              placement: r,
              middlewareData: i,
              rects: a,
              initialPlacement: o,
              platform: s,
              elements: c,
            } = t,
            {
              mainAxis: l = !0,
              crossAxis: u = !0,
              fallbackPlacements: d,
              fallbackStrategy: f = `bestFit`,
              fallbackAxisSideDirection: p = `none`,
              flipAlignment: m = !0,
              ...h
            } = J(e, t);
          if ((n = i.arrow) != null && n.alignmentOffset) return {};
          let g = Y(r),
            _ = X(o),
            v = Y(o) === o,
            y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)),
            b = d || (v || !m ? [It(o)] : Ot(o)),
            x = p !== `none`;
          !d && x && b.push(...Ft(o, m, p, y));
          let S = [o, ...b],
            C = await s.detectOverflow(t, h),
            w = [],
            T = i.flip?.overflows || [];
          if ((l && w.push(C[g]), u)) {
            let e = Dt(r, a, y);
            w.push(C[e[0]], C[e[1]]);
          }
          if (
            ((T = [...T, { placement: r, overflows: w }]),
            !w.every((e) => e <= 0))
          ) {
            let e = (i.flip?.index || 0) + 1,
              t = S[e];
            if (
              t &&
              (!(u === `alignment` && _ !== X(t)) ||
                T.every((e) => X(e.placement) !== _ || e.overflows[0] > 0))
            )
              return {
                data: { index: e, overflows: T },
                reset: { placement: t },
              };
            let n = T.filter((e) => e.overflows[0] <= 0).sort(
              (e, t) => e.overflows[1] - t.overflows[1],
            )[0]?.placement;
            if (!n)
              switch (f) {
                case `bestFit`: {
                  let e = T.filter((e) => {
                    if (x) {
                      let t = X(e.placement);
                      return t === _ || t === `y`;
                    }
                    return !0;
                  })
                    .map((e) => [
                      e.placement,
                      e.overflows
                        .filter((e) => e > 0)
                        .reduce((e, t) => e + t, 0),
                    ])
                    .sort((e, t) => e[1] - t[1])[0]?.[0];
                  e && (n = e);
                  break;
                }
                case `initialPlacement`:
                  n = o;
                  break;
              }
            if (r !== n) return { reset: { placement: n } };
          }
          return {};
        },
      }
    );
  },
  Gt = new Set([`left`, `top`]);
async function Kt(e, t) {
  let { placement: n, platform: r, elements: i } = e,
    a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)),
    o = Y(n),
    s = Ct(n),
    c = X(n) === `y`,
    l = Gt.has(o) ? -1 : 1,
    u = a && c ? -1 : 1,
    d = J(t, e),
    {
      mainAxis: f,
      crossAxis: p,
      alignmentAxis: m,
    } = typeof d == `number`
      ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
      : {
          mainAxis: d.mainAxis || 0,
          crossAxis: d.crossAxis || 0,
          alignmentAxis: d.alignmentAxis,
        };
  return (
    s && typeof m == `number` && (p = s === `end` ? m * -1 : m),
    c ? { x: p * u, y: f * l } : { x: f * l, y: p * u }
  );
}
var qt = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: `offset`,
        options: e,
        async fn(t) {
          var n;
          let { x: r, y: i, placement: a, middlewareData: o } = t,
            s = await Kt(t, e);
          return a === o.offset?.placement &&
            (n = o.arrow) != null &&
            n.alignmentOffset
            ? {}
            : { x: r + s.x, y: i + s.y, data: { ...s, placement: a } };
        },
      }
    );
  },
  Jt = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: `shift`,
        options: e,
        async fn(t) {
          let { x: n, y: r, placement: i, platform: a } = t,
            {
              mainAxis: o = !0,
              crossAxis: s = !1,
              limiter: c = {
                fn: (e) => {
                  let { x: t, y: n } = e;
                  return { x: t, y: n };
                },
              },
              ...l
            } = J(e, t),
            u = { x: n, y: r },
            d = await a.detectOverflow(t, l),
            f = X(i),
            p = wt(f),
            m = u[p],
            h = u[f],
            g = (e, t) =>
              St(
                t + d[e === `y` ? `top` : `left`],
                t,
                t - d[e === `y` ? `bottom` : `right`],
              );
          (o && (m = g(p, m)), s && (h = g(f, h)));
          let _ = c.fn({ ...t, [p]: m, [f]: h });
          return {
            ..._,
            data: { x: _.x - n, y: _.y - r, enabled: { [p]: o, [f]: s } },
          };
        },
      }
    );
  },
  Yt = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: `size`,
        options: e,
        async fn(t) {
          let { placement: n, rects: r, platform: i, elements: a } = t,
            { apply: o = () => {}, ...s } = J(e, t),
            c = await i.detectOverflow(t, s),
            l = Y(n),
            u = Ct(n),
            d = X(n) === `y`,
            { width: f, height: p } = r.floating,
            m,
            h;
          l === `top` || l === `bottom`
            ? ((m = l),
              (h =
                u ===
                ((await (i.isRTL == null ? void 0 : i.isRTL(a.floating)))
                  ? `start`
                  : `end`)
                  ? `left`
                  : `right`))
            : ((h = l), (m = u === `end` ? `top` : `bottom`));
          let g = p - c.top - c.bottom,
            _ = f - c.left - c.right,
            v = W(p - c[m], g),
            y = W(f - c[h], _),
            b = t.middlewareData.shift,
            x = !b,
            S = v,
            C = y;
          (b != null && b.enabled.x && (C = _),
            b != null && b.enabled.y && (S = g),
            x &&
              !u &&
              (d
                ? (C = f - 2 * G(c.left, c.right))
                : (S = p - 2 * G(c.top, c.bottom))),
            await o({ ...t, availableWidth: C, availableHeight: S }));
          let w = await i.getDimensions(a.floating);
          return f !== w.width || p !== w.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function Xt(e) {
  let t = V(e),
    n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0,
    i = z(e),
    a = i ? e.offsetWidth : n,
    o = i ? e.offsetHeight : r,
    s = K(n) !== a || K(r) !== o;
  return (s && ((n = a), (r = o)), { width: n, height: r, $: s });
}
function Zt(e) {
  return R(e) ? e : e.contextElement;
}
function Z(e) {
  let t = Zt(e);
  if (!z(t)) return q(1);
  let n = t.getBoundingClientRect(),
    { width: r, height: i, $: a } = Xt(t),
    o = (a ? K(n.width) : n.width) / r,
    s = (a ? K(n.height) : n.height) / i;
  return (
    (!o || !Number.isFinite(o)) && (o = 1),
    (!s || !Number.isFinite(s)) && (s = 1),
    { x: o, y: s }
  );
}
var Qt = q(0);
function $t(e) {
  let t = I(e);
  return !mt() || !t.visualViewport
    ? Qt
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function en(e, t, n) {
  return (t === void 0 && (t = !1), !!n && t && n === I(e));
}
function Q(e, t, n, r) {
  (t === void 0 && (t = !1), n === void 0 && (n = !1));
  let i = e.getBoundingClientRect(),
    a = Zt(e),
    o = q(1);
  t && (r ? R(r) && (o = Z(r)) : (o = Z(e)));
  let s = en(a, n, r) ? $t(a) : q(0),
    c = (i.left + s.x) / o.x,
    l = (i.top + s.y) / o.y,
    u = i.width / o.x,
    d = i.height / o.y;
  if (a && r) {
    let e = I(a),
      t = R(r) ? I(r) : r,
      n = e,
      i = vt(n);
    for (; i && t !== n;) {
      let e = Z(i),
        t = i.getBoundingClientRect(),
        r = V(i),
        a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
        o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
      ((c *= e.x),
        (l *= e.y),
        (u *= e.x),
        (d *= e.y),
        (c += a),
        (l += o),
        (n = I(i)),
        (i = vt(n)));
    }
  }
  return zt({ width: u, height: d, x: c, y: l });
}
function tn(e, t) {
  let n = gt(e).scrollLeft;
  return t ? t.left + n : Q(L(e)).left + n;
}
function nn(e, t) {
  let n = e.getBoundingClientRect();
  return { x: n.left + t.scrollLeft - tn(e, n), y: n.top + t.scrollTop };
}
function rn(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: i } = e,
    a = i === `fixed`,
    o = L(r),
    s = t ? ct(t.floating) : !1;
  if (r === o || (s && a)) return n;
  let c = { scrollLeft: 0, scrollTop: 0 },
    l = q(1),
    u = q(0),
    d = z(r);
  if ((d || !a) && ((F(r) !== `body` || ot(o)) && (c = gt(r)), d)) {
    let e = Q(r);
    ((l = Z(r)), (u.x = e.x + r.clientLeft), (u.y = e.y + r.clientTop));
  }
  let f = o && !d && !a ? nn(o, c) : q(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
    y: n.y * l.y - c.scrollTop * l.y + u.y + f.y,
  };
}
function an(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function on(e) {
  let t = gt(e),
    n = e.ownerDocument.body,
    r = G(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
    i = G(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight),
    a = -t.scrollLeft + tn(e),
    o = -t.scrollTop;
  return (
    V(n).direction === `rtl` && (a += G(e.clientWidth, n.clientWidth) - r),
    { width: r, height: i, x: a, y: o }
  );
}
var sn = 25;
function cn(e, t, n) {
  n === void 0 && (n = `viewport`);
  let r = n === `layoutViewport`,
    i = I(e),
    a = L(e),
    o = i.visualViewport,
    s = a.clientWidth,
    c = a.clientHeight,
    l = 0,
    u = 0;
  if (o) {
    let e = !mt() || t === `fixed`;
    r
      ? e || ((l = -o.offsetLeft), (u = -o.offsetTop))
      : ((s = o.width),
        (c = o.height),
        e && ((l = o.offsetLeft), (u = o.offsetTop)));
  }
  if (tn(a) <= 0) {
    let e = a.ownerDocument,
      t = e.body,
      n = getComputedStyle(t),
      r =
        (e.compatMode === `CSS1Compat` &&
          parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
        0,
      i = Math.abs(a.clientWidth - t.clientWidth - r),
      o =
        getComputedStyle(a).scrollbarGutter === `stable both-edges` ? i / 2 : i;
    o <= sn && (s -= o);
  }
  return { width: s, height: c, x: l, y: u };
}
function ln(e, t) {
  let n = Q(e, !0, t === `fixed`),
    r = n.top + e.clientTop,
    i = n.left + e.clientLeft,
    a = Z(e);
  return {
    width: e.clientWidth * a.x,
    height: e.clientHeight * a.y,
    x: i * a.x,
    y: r * a.y,
  };
}
function un(e, t, n) {
  let r;
  if (t === `viewport` || t === `layoutViewport`) r = cn(e, n, t);
  else if (t === `document`) r = on(L(e));
  else if (R(t)) r = ln(t, n);
  else {
    let n = $t(e);
    r = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
  }
  return zt(r);
}
function dn(e, t) {
  let n = t.get(e);
  if (n) return n;
  let r = U(e, [], !1).filter((e) => R(e) && F(e) !== `body`),
    i = null,
    a = V(e).position === `fixed`,
    o = a ? H(e) : e;
  for (; R(o) && !ht(o);) {
    let e = V(o),
      t = ft(o),
      n = i ? i.position : a ? `fixed` : ``;
    (!t && (n === `fixed` || (n === `absolute` && e.position === `static`))
      ? (r = r.filter((e) => e !== o))
      : (i = e),
      (o = H(o)));
  }
  return (t.set(e, r), r);
}
function fn(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: i } = e,
    a = [
      ...(n === `clippingAncestors`
        ? ct(t)
          ? []
          : dn(t, this._c)
        : [].concat(n)),
      r,
    ],
    o = un(t, a[0], i),
    s = o.top,
    c = o.right,
    l = o.bottom,
    u = o.left;
  for (let e = 1; e < a.length; e++) {
    let n = un(t, a[e], i);
    ((s = G(n.top, s)),
      (c = W(n.right, c)),
      (l = W(n.bottom, l)),
      (u = G(n.left, u)));
  }
  return { width: c - u, height: l - s, x: u, y: s };
}
function pn(e) {
  let { width: t, height: n } = Xt(e);
  return { width: t, height: n };
}
function mn(e, t, n) {
  let r = z(t),
    i = L(t),
    a = n === `fixed`,
    o = Q(e, !0, a, t),
    s = { scrollLeft: 0, scrollTop: 0 },
    c = q(0);
  if ((r || !a) && ((F(t) !== `body` || ot(i)) && (s = gt(t)), r)) {
    let e = Q(t, !0, a, t);
    ((c.x = e.x + t.clientLeft), (c.y = e.y + t.clientTop));
  }
  !r && i && (c.x = tn(i));
  let l = i && !r && !a ? nn(i, s) : q(0);
  return {
    x: o.left + s.scrollLeft - c.x - l.x,
    y: o.top + s.scrollTop - c.y - l.y,
    width: o.width,
    height: o.height,
  };
}
function hn(e) {
  return V(e).position === `static`;
}
function gn(e, t) {
  if (!z(e) || V(e).position === `fixed`) return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return (L(e) === n && (n = n.ownerDocument.body), n);
}
function _n(e, t) {
  let n = I(e);
  if (ct(e)) return n;
  if (!z(e)) {
    let t = H(e);
    for (; t && !ht(t);) {
      if (R(t) && !hn(t)) return t;
      t = H(t);
    }
    return n;
  }
  let r = gn(e, t);
  for (; r && st(r) && hn(r);) r = gn(r, t);
  return r && ht(r) && hn(r) && !ft(r) ? n : r || pt(e) || n;
}
var vn = async function (e) {
  let t = this.getOffsetParent || _n,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: mn(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function yn(e) {
  return V(e).direction === `rtl`;
}
var bn = {
  convertOffsetParentRelativeRectToViewportRelativeRect: rn,
  getDocumentElement: L,
  getClippingRect: fn,
  getOffsetParent: _n,
  getElementRects: vn,
  getClientRects: an,
  getDimensions: pn,
  getScale: Z,
  isElement: R,
  isRTL: yn,
};
function xn(e, t) {
  return (
    e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  );
}
function Sn(e, t, n) {
  let r = null,
    i,
    a = L(e);
  function o() {
    var e;
    (clearTimeout(i), (e = r) == null || e.disconnect(), (r = null));
  }
  function s(n, c) {
    (n === void 0 && (n = !1), c === void 0 && (c = 1), o());
    let l = e.getBoundingClientRect(),
      { left: u, top: d, width: f, height: p } = l;
    if ((n || t(), !f || !p)) return;
    let m = bt(d),
      h = bt(a.clientWidth - (u + f)),
      g = bt(a.clientHeight - (d + p)),
      _ = bt(u),
      v = {
        rootMargin: -m + `px ` + -h + `px ` + -g + `px ` + -_ + `px`,
        threshold: G(0, W(1, c)) || 1,
      },
      y = !0;
    function b(t) {
      let n = t[0].intersectionRatio;
      if (!xn(l, e.getBoundingClientRect())) return s();
      if (n !== c) {
        if (!y) return s();
        n
          ? s(!1, n)
          : (i = setTimeout(() => {
              s(!1, 1e-7);
            }, 1e3));
      }
      y = !1;
    }
    try {
      r = new IntersectionObserver(b, { ...v, root: a.ownerDocument });
    } catch {
      r = new IntersectionObserver(b, v);
    }
    r.observe(e);
  }
  let c = I(e),
    l = () => s(n);
  return (
    c.addEventListener(`resize`, l),
    s(!0),
    () => {
      (c.removeEventListener(`resize`, l), o());
    }
  );
}
function Cn(e, t, n, r) {
  r === void 0 && (r = {});
  let {
      ancestorScroll: i = !0,
      ancestorResize: a = !0,
      elementResize: o = typeof ResizeObserver == `function`,
      layoutShift: s = typeof IntersectionObserver == `function`,
      animationFrame: c = !1,
    } = r,
    l = Zt(e),
    u = i || a ? [...(l ? U(l) : []), ...(t ? U(t) : [])] : [];
  u.forEach((e) => {
    (i && e.addEventListener(`scroll`, n),
      a && e.addEventListener(`resize`, n));
  });
  let d = l && s ? Sn(l, n, a) : null,
    f = -1,
    p = null;
  o &&
    ((p = new ResizeObserver((e) => {
      let [r] = e;
      (r &&
        r.target === l &&
        p &&
        t &&
        (p.unobserve(t),
        cancelAnimationFrame(f),
        (f = requestAnimationFrame(() => {
          var e;
          (e = p) == null || e.observe(t);
        }))),
        n());
    })),
    l && !c && p.observe(l),
    t && p.observe(t));
  let m,
    h = c ? Q(e) : null;
  c && g();
  function g() {
    let t = Q(e);
    (h && !xn(h, t) && n(), (h = t), (m = requestAnimationFrame(g)));
  }
  return (
    n(),
    () => {
      var e;
      (u.forEach((e) => {
        (i && e.removeEventListener(`scroll`, n),
          a && e.removeEventListener(`resize`, n));
      }),
        d?.(),
        (e = p) == null || e.disconnect(),
        (p = null),
        c && cancelAnimationFrame(m));
    }
  );
}
var wn = Vt,
  Tn = qt,
  En = Jt,
  Dn = Wt,
  On = Yt,
  kn = (e, t, n) => {
    let r = new Map(),
      i = n ?? {},
      a = { ...bn, ...i.platform, _c: r };
    return Ut(e, t, { ...i, platform: a });
  },
  An = typeof document < `u` ? w.useLayoutEffect : function () {};
function jn(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == `function` && e.toString() === t.toString()) return !0;
  let n, r, i;
  if (e && t && typeof e == `object`) {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0;) if (!jn(e[r], t[r])) return !1;
      return !0;
    }
    if (((i = Object.keys(e)), (n = i.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
    for (r = n; r-- !== 0;) {
      let n = i[r];
      if (!(n === `_owner` && e.$$typeof) && !jn(e[n], t[n])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Mn(e) {
  return typeof window > `u`
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Nn(e, t) {
  let n = Mn(e);
  return Math.round(t * n) / n;
}
function Pn(e) {
  let t = w.useRef(e);
  return (
    An(() => {
      t.current = e;
    }),
    t
  );
}
function Fn(e) {
  e === void 0 && (e = {});
  let {
      placement: t = `bottom`,
      strategy: n = `absolute`,
      middleware: r = [],
      platform: i,
      elements: { reference: a, floating: o } = {},
      transform: s = !0,
      whileElementsMounted: c,
      open: l,
    } = e,
    [u, d] = w.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [f, p] = w.useState(r);
  jn(f, r) || p(r);
  let [m, h] = w.useState(null),
    [g, _] = w.useState(null),
    v = w.useCallback((e) => {
      e !== S.current && ((S.current = e), h(e));
    }, []),
    y = w.useCallback((e) => {
      e !== C.current && ((C.current = e), _(e));
    }, []),
    b = a || m,
    x = o || g,
    S = w.useRef(null),
    C = w.useRef(null),
    T = w.useRef(u),
    ee = c != null,
    E = Pn(c),
    te = Pn(i),
    ne = Pn(l),
    D = w.useCallback(() => {
      if (!S.current || !C.current) return;
      let e = { placement: t, strategy: n, middleware: f };
      (te.current && (e.platform = te.current),
        kn(S.current, C.current, e).then((e) => {
          let t = { ...e, isPositioned: ne.current !== !1 };
          O.current &&
            !jn(T.current, t) &&
            ((T.current = t),
            N.flushSync(() => {
              d(t);
            }));
        }));
    }, [f, t, n, te, ne]);
  An(() => {
    l === !1 &&
      T.current.isPositioned &&
      ((T.current.isPositioned = !1), d((e) => ({ ...e, isPositioned: !1 })));
  }, [l]);
  let O = w.useRef(!1);
  (An(
    () => (
      (O.current = !0),
      () => {
        O.current = !1;
      }
    ),
    [],
  ),
    An(() => {
      if ((b && (S.current = b), x && (C.current = x), b && x)) {
        if (E.current) return E.current(b, x, D);
        D();
      }
    }, [b, x, D, E, ee]));
  let k = w.useMemo(
      () => ({ reference: S, floating: C, setReference: v, setFloating: y }),
      [v, y],
    ),
    A = w.useMemo(() => ({ reference: b, floating: x }), [b, x]),
    re = w.useMemo(() => {
      let e = { position: n, left: 0, top: 0 };
      if (!A.floating) return e;
      let t = Nn(A.floating, u.x),
        r = Nn(A.floating, u.y);
      return s
        ? {
            ...e,
            transform: `translate(` + t + `px, ` + r + `px)`,
            ...(Mn(A.floating) >= 1.5 && { willChange: `transform` }),
          }
        : { position: n, left: t, top: r };
    }, [n, s, A.floating, u.x, u.y]);
  return w.useMemo(
    () => ({ ...u, update: D, refs: k, elements: A, floatingStyles: re }),
    [u, D, k, A, re],
  );
}
var In = (e, t) => {
    let n = Tn(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  Ln = (e, t) => {
    let n = En(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  Rn = (e, t) => {
    let n = Dn(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  zn = (e, t) => {
    let n = On(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  Bn = { ...w },
  Vn = Bn.useInsertionEffect || ((e) => e());
function Hn(e) {
  let t = w.useRef(() => {});
  return (
    Vn(() => {
      t.current = e;
    }),
    w.useCallback(function () {
      var e = [...arguments];
      return t.current == null ? void 0 : t.current(...e);
    }, [])
  );
}
var Un = `ArrowUp`,
  Wn = `ArrowDown`,
  Gn = `ArrowLeft`,
  Kn = `ArrowRight`,
  qn = typeof document < `u` ? w.useLayoutEffect : w.useEffect,
  Jn = [Gn, Kn],
  Yn = [Un, Wn];
[...Jn, ...Yn];
var Xn = !1,
  Zn = 0,
  Qn = () => `floating-ui-` + Math.random().toString(36).slice(2, 6) + Zn++;
function $n() {
  let [e, t] = w.useState(() => (Xn ? Qn() : void 0));
  return (
    qn(() => {
      e ?? t(Qn());
    }, []),
    w.useEffect(() => {
      Xn = !0;
    }, []),
    e
  );
}
var er = Bn.useId || $n;
function tr() {
  let e = new Map();
  return {
    emit(t, n) {
      var r;
      (r = e.get(t)) == null || r.forEach((e) => e(n));
    },
    on(t, n) {
      e.set(t, [...(e.get(t) || []), n]);
    },
    off(t, n) {
      e.set(t, e.get(t)?.filter((e) => e !== n) || []);
    },
  };
}
var nr = w.createContext(null),
  rr = w.createContext(null),
  ir = () => w.useContext(nr)?.id || null,
  ar = () => w.useContext(rr),
  or = `data-floating-ui-focusable`;
function sr(e) {
  let { open: t = !1, onOpenChange: n, elements: r } = e,
    i = er(),
    a = w.useRef({}),
    [o] = w.useState(() => tr()),
    s = ir() != null,
    [c, l] = w.useState(r.reference),
    u = Hn((e, t, r) => {
      ((a.current.openEvent = e ? t : void 0),
        o.emit(`openchange`, { open: e, event: t, reason: r, nested: s }),
        n?.(e, t, r));
    }),
    d = w.useMemo(() => ({ setPositionReference: l }), []),
    f = w.useMemo(
      () => ({
        reference: c || r.reference || null,
        floating: r.floating || null,
        domReference: r.reference,
      }),
      [c, r.reference, r.floating],
    );
  return w.useMemo(
    () => ({
      dataRef: a,
      open: t,
      onOpenChange: u,
      elements: f,
      events: o,
      floatingId: i,
      refs: d,
    }),
    [t, u, f, o, i, d],
  );
}
function cr(e) {
  e === void 0 && (e = {});
  let { nodeId: t } = e,
    n = sr({
      ...e,
      elements: { reference: null, floating: null, ...e.elements },
    }),
    r = e.rootContext || n,
    i = r.elements,
    [a, o] = w.useState(null),
    [s, c] = w.useState(null),
    l = i?.domReference || a,
    u = w.useRef(null),
    d = ar();
  qn(() => {
    l && (u.current = l);
  }, [l]);
  let f = Fn({ ...e, elements: { ...i, ...(s && { reference: s }) } }),
    p = w.useCallback(
      (e) => {
        let t = R(e)
          ? {
              getBoundingClientRect: () => e.getBoundingClientRect(),
              contextElement: e,
            }
          : e;
        (c(t), f.refs.setReference(t));
      },
      [f.refs],
    ),
    m = w.useCallback(
      (e) => {
        ((R(e) || e === null) && ((u.current = e), o(e)),
          (R(f.refs.reference.current) ||
            f.refs.reference.current === null ||
            (e !== null && !R(e))) &&
            f.refs.setReference(e));
      },
      [f.refs],
    ),
    h = w.useMemo(
      () => ({
        ...f.refs,
        setReference: m,
        setPositionReference: p,
        domReference: u,
      }),
      [f.refs, m, p],
    ),
    g = w.useMemo(() => ({ ...f.elements, domReference: l }), [f.elements, l]),
    _ = w.useMemo(
      () => ({ ...f, ...r, refs: h, elements: g, nodeId: t }),
      [f, h, g, t, r],
    );
  return (
    qn(() => {
      r.dataRef.current.floatingContext = _;
      let e = d?.nodesRef.current.find((e) => e.id === t);
      e && (e.context = _);
    }),
    w.useMemo(() => ({ ...f, context: _, refs: h, elements: g }), [f, h, g, _])
  );
}
var lr = `active`,
  ur = `selected`;
function dr(e, t, n) {
  let r = new Map(),
    i = n === `item`,
    a = e;
  if (i && e) {
    let { [lr]: t, [ur]: n, ...r } = e;
    a = r;
  }
  return {
    ...(n === `floating` && { tabIndex: -1, [or]: `` }),
    ...a,
    ...t
      .map((t) => {
        let r = t ? t[n] : null;
        return typeof r == `function` ? (e ? r(e) : null) : r;
      })
      .concat(e)
      .reduce(
        (e, t) => (
          t &&
            Object.entries(t).forEach((t) => {
              let [n, a] = t;
              if (!(i && [lr, ur].includes(n)))
                if (n.indexOf(`on`) === 0) {
                  if ((r.has(n) || r.set(n, []), typeof a == `function`)) {
                    var o;
                    ((o = r.get(n)) == null || o.push(a),
                      (e[n] = function () {
                        var e = [...arguments];
                        return r
                          .get(n)
                          ?.map((t) => t(...e))
                          .find((e) => e !== void 0);
                      }));
                  }
                } else e[n] = a;
            }),
          e
        ),
        {},
      ),
  };
}
function fr(e) {
  e === void 0 && (e = []);
  let t = e.map((e) => e?.reference),
    n = e.map((e) => e?.floating),
    r = e.map((e) => e?.item),
    i = w.useCallback((t) => dr(t, e, `reference`), t),
    a = w.useCallback((t) => dr(t, e, `floating`), n),
    o = w.useCallback((t) => dr(t, e, `item`), r);
  return w.useMemo(
    () => ({ getReferenceProps: i, getFloatingProps: a, getItemProps: o }),
    [i, a, o],
  );
}
function pr(e, t) {
  return {
    ...e,
    rects: { ...e.rects, floating: { ...e.rects.floating, height: t } },
  };
}
var mr = (e) => ({
  name: `inner`,
  options: e,
  async fn(t) {
    let {
        listRef: n,
        overflowRef: r,
        onFallbackChange: i,
        offset: a = 0,
        index: o = 0,
        minItemsVisible: s = 4,
        referenceOverflowThreshold: c = 0,
        scrollRef: l,
        ...u
      } = J(e, t),
      {
        rects: d,
        elements: { floating: f },
      } = t,
      p = n.current[o],
      m = l?.current || f,
      h = f.clientTop || m.clientTop,
      g = f.clientTop !== 0,
      _ = m.clientTop !== 0,
      v = f === m;
    if (!p) return {};
    let y = {
        ...t,
        ...(await In(
          -p.offsetTop -
            f.clientTop -
            d.reference.height / 2 -
            p.offsetHeight / 2 -
            a,
        ).fn(t)),
      },
      b = await wn(pr(y, m.scrollHeight + h + f.clientTop), u),
      x = await wn(y, { ...u, elementContext: `reference` }),
      S = G(0, b.top),
      C = y.y + S,
      w = (m.scrollHeight > m.clientHeight ? (e) => e : K)(
        G(0, m.scrollHeight + ((g && v) || _ ? h * 2 : 0) - S - G(0, b.bottom)),
      );
    if (((m.style.maxHeight = w + `px`), (m.scrollTop = S), i)) {
      let e =
        m.offsetHeight < p.offsetHeight * W(s, n.current.length) - 1 ||
        x.top >= -c ||
        x.bottom >= -c;
      N.flushSync(() => i(e));
    }
    return (
      r &&
        (r.current = await wn(
          pr({ ...y, y: C }, m.offsetHeight + h + f.clientTop),
          u,
        )),
      { y: C }
    );
  },
});
function hr(e, t) {
  let { open: n, elements: r } = e,
    { enabled: i = !0, overflowRef: a, scrollRef: o, onChange: s } = t,
    c = Hn(s),
    l = w.useRef(!1),
    u = w.useRef(null),
    d = w.useRef(null);
  w.useEffect(() => {
    if (!i) return;
    function e(e) {
      if (e.ctrlKey || !t || a.current == null) return;
      let n = e.deltaY,
        r = a.current.top >= -0.5,
        i = a.current.bottom >= -0.5,
        o = t.scrollHeight - t.clientHeight,
        s = n < 0 ? -1 : 1,
        l = n < 0 ? `max` : `min`;
      t.scrollHeight <= t.clientHeight ||
        ((!r && n > 0) || (!i && n < 0)
          ? (e.preventDefault(),
            N.flushSync(() => {
              c((e) => e + Math[l](n, o * s));
            }))
          : /firefox/i.test(yt()) && (t.scrollTop += n));
    }
    let t = o?.current || r.floating;
    if (n && t)
      return (
        t.addEventListener(`wheel`, e),
        requestAnimationFrame(() => {
          ((u.current = t.scrollTop),
            a.current != null && (d.current = { ...a.current }));
        }),
        () => {
          ((u.current = null),
            (d.current = null),
            t.removeEventListener(`wheel`, e));
        }
      );
  }, [i, n, r.floating, a, o, c]);
  let f = w.useMemo(
    () => ({
      onKeyDown() {
        l.current = !0;
      },
      onWheel() {
        l.current = !1;
      },
      onPointerMove() {
        l.current = !1;
      },
      onScroll() {
        let e = o?.current || r.floating;
        if (!(!a.current || !e || !l.current)) {
          if (u.current !== null) {
            let t = e.scrollTop - u.current;
            ((a.current.bottom < -0.5 && t < -1) ||
              (a.current.top < -0.5 && t > 1)) &&
              N.flushSync(() => c((e) => e + t));
          }
          requestAnimationFrame(() => {
            u.current = e.scrollTop;
          });
        }
      },
    }),
    [r.floating, c, a, o],
  );
  return w.useMemo(() => (i ? { floating: f } : {}), [i, f]);
}
var $ = (0, w.createContext)({
  styles: void 0,
  setReference: () => {},
  setFloating: () => {},
  getReferenceProps: () => ({}),
  getFloatingProps: () => ({}),
  slot: {},
});
$.displayName = `FloatingContext`;
var gr = (0, w.createContext)(null);
gr.displayName = `PlacementContext`;
function _r(e) {
  return (0, w.useMemo)(
    () => (e ? (typeof e == `string` ? { to: e } : e) : null),
    [e],
  );
}
function vr() {
  return (0, w.useContext)($).setReference;
}
function yr() {
  return (0, w.useContext)($).getReferenceProps;
}
function br() {
  let { getFloatingProps: e, slot: t } = (0, w.useContext)($);
  return (0, w.useCallback)(
    (...n) => Object.assign({}, e(...n), { "data-anchor": t.anchor }),
    [e, t],
  );
}
function xr(e = null) {
  (e === !1 && (e = null), typeof e == `string` && (e = { to: e }));
  let t = (0, w.useContext)(gr),
    n = (0, w.useMemo)(
      () => e,
      [JSON.stringify(e, (e, t) => t?.outerHTML ?? t)],
    );
  c(() => {
    t?.(n ?? null);
  }, [t, n]);
  let r = (0, w.useContext)($);
  return (0, w.useMemo)(
    () => [r.setFloating, e ? r.styles : {}],
    [r.setFloating, e, r.styles],
  );
}
var Sr = 4;
function Cr({ children: e, enabled: t = !0 }) {
  let [n, r] = (0, w.useState)(null),
    [i, a] = (0, w.useState)(0),
    o = (0, w.useRef)(null),
    [s, l] = (0, w.useState)(null);
  wr(s);
  let d = t && n !== null && s !== null,
    {
      to: f = `bottom`,
      gap: p = 0,
      offset: m = 0,
      padding: h = 0,
      inner: _,
    } = Tr(n, s),
    [v, y = `center`] = f.split(` `);
  c(() => {
    d && a(0);
  }, [d]);
  let {
      refs: b,
      floatingStyles: x,
      context: S,
    } = cr({
      open: d,
      placement:
        v === `selection`
          ? y === `center`
            ? `bottom`
            : `bottom-${y}`
          : y === `center`
            ? `${v}`
            : `${v}-${y}`,
      strategy: `absolute`,
      transform: !1,
      middleware: [
        In({ mainAxis: v === `selection` ? 0 : p, crossAxis: m }),
        Ln({ padding: h }),
        v !== `selection` && Rn({ padding: h }),
        v === `selection` && _
          ? mr({
              ..._,
              padding: h,
              overflowRef: o,
              offset: i,
              minItemsVisible: Sr,
              referenceOverflowThreshold: h,
              onFallbackChange(e) {
                if (!e) return;
                let t = S.elements.floating;
                if (!t) return;
                let n =
                    parseFloat(getComputedStyle(t).scrollPaddingBottom) || 0,
                  r = Math.min(Sr, t.childElementCount),
                  i = 0,
                  o = 0;
                for (let e of S.elements.floating?.childNodes ?? [])
                  if (g(e)) {
                    let a = e.offsetTop,
                      s = a + e.clientHeight + n,
                      c = t.scrollTop,
                      l = c + t.clientHeight;
                    if (a >= c && s <= l) r--;
                    else {
                      ((o = Math.max(0, Math.min(s, l) - Math.max(a, c))),
                        (i = e.clientHeight));
                      break;
                    }
                  }
                r >= 1 &&
                  a((e) => {
                    let t = i * r - o + n;
                    return e >= t ? e : t;
                  });
              },
            })
          : null,
        zn({
          padding: h,
          apply({ availableWidth: e, availableHeight: t, elements: n }) {
            Object.assign(n.floating.style, {
              overflow: `auto`,
              maxWidth: `${e}px`,
              maxHeight: `min(var(--anchor-max-height, 100vh), ${t}px)`,
            });
          },
        }),
      ].filter(Boolean),
      whileElementsMounted: Cn,
    }),
    [C = v, T = y] = S.placement.split(`-`);
  v === `selection` && (C = `selection`);
  let ee = (0, w.useMemo)(
      () => ({ anchor: [C, T].filter(Boolean).join(` `) }),
      [C, T],
    ),
    { getReferenceProps: E, getFloatingProps: te } = fr([
      hr(S, { overflowRef: o, onChange: a }),
    ]),
    ne = u((e) => {
      (l(e), b.setFloating(e));
    });
  return w.createElement(
    gr.Provider,
    { value: r },
    w.createElement(
      $.Provider,
      {
        value: {
          setFloating: ne,
          setReference: b.setReference,
          styles: x,
          getReferenceProps: E,
          getFloatingProps: te,
          slot: ee,
        },
      },
      e,
    ),
  );
}
function wr(e) {
  c(() => {
    if (!e) return;
    let t = new MutationObserver(() => {
      let t = window.getComputedStyle(e).maxHeight,
        n = parseFloat(t);
      if (isNaN(n)) return;
      let r = parseInt(t);
      isNaN(r) || (n !== r && (e.style.maxHeight = `${Math.ceil(n)}px`));
    });
    return (
      t.observe(e, { attributes: !0, attributeFilter: [`style`] }),
      () => {
        t.disconnect();
      }
    );
  }, [e]);
}
function Tr(e, t) {
  let n = Er(e?.gap ?? `var(--anchor-gap, 0)`, t),
    r = Er(e?.offset ?? `var(--anchor-offset, 0)`, t),
    i = Er(e?.padding ?? `var(--anchor-padding, 0)`, t);
  return { ...e, gap: n, offset: r, padding: i };
}
function Er(e, t, n = void 0) {
  let r = l(),
    i = u((e, t) => {
      if (e == null) return [n, null];
      if (typeof e == `number`) return [e, null];
      if (typeof e == `string`) {
        if (!t) return [n, null];
        let i = Or(e, t);
        return [
          i,
          (n) => {
            let a = Dr(e);
            {
              let o = a.map((e) =>
                window.getComputedStyle(t).getPropertyValue(e),
              );
              r.requestAnimationFrame(function s() {
                r.nextFrame(s);
                let c = !1;
                for (let [e, n] of a.entries()) {
                  let r = window.getComputedStyle(t).getPropertyValue(n);
                  if (o[e] !== r) {
                    ((o[e] = r), (c = !0));
                    break;
                  }
                }
                if (!c) return;
                let l = Or(e, t);
                i !== l && (n(l), (i = l));
              });
            }
            return r.dispose;
          },
        ];
      }
      return [n, null];
    }),
    a = (0, w.useMemo)(() => i(e, t)[0], [e, t]),
    [o = a, s] = (0, w.useState)();
  return (
    c(() => {
      let [n, r] = i(e, t);
      if ((s(n), r)) return r(s);
    }, [e, t]),
    o
  );
}
function Dr(e) {
  let t = /var\((.*)\)/.exec(e);
  if (t) {
    let e = t[1].indexOf(`,`);
    if (e === -1) return [t[1]];
    let n = t[1].slice(0, e).trim(),
      r = t[1].slice(e + 1).trim();
    return r ? [n, ...Dr(r)] : [n];
  }
  return [];
}
function Or(e, t) {
  let n = document.createElement(`div`);
  (t.appendChild(n),
    n.style.setProperty(`margin-top`, `0px`, `important`),
    n.style.setProperty(`margin-top`, e, `important`));
  let r = parseFloat(window.getComputedStyle(n).marginTop) || 0;
  return (t.removeChild(n), r);
}
function kr(e) {
  let t = u(e),
    n = (0, w.useRef)(!1);
  (0, w.useEffect)(
    () => (
      (n.current = !1),
      () => {
        ((n.current = !0),
          C(() => {
            n.current && t();
          }));
      }
    ),
    [t],
  );
}
function Ar() {
  let e = typeof document > `u`;
  return (
    `useSyncExternalStore` in w &&
    ((e) => e.useSyncExternalStore)(w)(
      () => () => {},
      () => !1,
      () => !e,
    )
  );
}
function jr() {
  let e = Ar(),
    [t, n] = w.useState(h.isHandoffComplete);
  return (
    t && h.isHandoffComplete === !1 && n(!1),
    w.useEffect(() => {
      t !== !0 && n(!0);
    }, [t]),
    w.useEffect(() => h.handoff(), []),
    !e && t
  );
}
var Mr = (0, w.createContext)(!1);
function Nr() {
  return (0, w.useContext)(Mr);
}
function Pr(e) {
  return w.createElement(Mr.Provider, { value: e.force }, e.children);
}
function Fr(e) {
  let t = Nr(),
    n = (0, w.useContext)(Br),
    [r, i] = (0, w.useState)(() => {
      if (!t && n !== null) return n.current ?? null;
      if (h.isServer) return null;
      let r = e?.getElementById(`headlessui-portal-root`);
      if (r) return r;
      if (e === null) return null;
      let i = e.createElement(`div`);
      return (
        i.setAttribute(`id`, `headlessui-portal-root`),
        e.body.appendChild(i)
      );
    });
  return (
    (0, w.useEffect)(() => {
      r !== null &&
        ((e != null && e.body.contains(r)) ||
          e == null ||
          e.body.appendChild(r));
    }, [r, e]),
    (0, w.useEffect)(() => {
      t || (n !== null && i(n.current));
    }, [n, i, t]),
    r
  );
}
var Ir = w.Fragment,
  Lr = a(function (e, t) {
    let { ownerDocument: n = null, ...r } = e,
      i = (0, w.useRef)(null),
      a = _(
        b((e) => {
          i.current = e;
        }),
        t,
      ),
      o = qe(i.current),
      s = Fr(n ?? o),
      c = (0, w.useContext)(Hr),
      u = l(),
      d = jr(),
      p = f();
    return (
      kr(() => {
        var e;
        s &&
          s.childNodes.length <= 0 &&
          ((e = s.parentElement) == null || e.removeChild(s));
      }),
      !s || !d
        ? null
        : (0, N.createPortal)(
            w.createElement(
              `div`,
              {
                "data-headlessui-portal": ``,
                ref: (e) => {
                  (u.dispose(), c && e && u.add(c.register(e)));
                },
              },
              p({
                ourProps: { ref: a },
                theirProps: r,
                slot: {},
                defaultTag: Ir,
                name: `Portal`,
              }),
            ),
            s,
          )
    );
  });
function Rr(e, t) {
  let n = _(t),
    { enabled: r = !0, ownerDocument: i, ...a } = e,
    o = f();
  return r
    ? w.createElement(Lr, { ...a, ownerDocument: i, ref: n })
    : o({
        ourProps: { ref: n },
        theirProps: a,
        slot: {},
        defaultTag: Ir,
        name: `Portal`,
      });
}
var zr = w.Fragment,
  Br = (0, w.createContext)(null);
function Vr(e, t) {
  let { target: n, ...r } = e,
    i = { ref: _(t) },
    a = f();
  return w.createElement(
    Br.Provider,
    { value: n },
    a({ ourProps: i, theirProps: r, defaultTag: zr, name: `Popover.Group` }),
  );
}
var Hr = (0, w.createContext)(null);
function Ur() {
  let e = (0, w.useContext)(Hr),
    t = (0, w.useRef)([]),
    n = u((n) => (t.current.push(n), e && e.register(n), () => r(n))),
    r = u((n) => {
      let r = t.current.indexOf(n);
      (r !== -1 && t.current.splice(r, 1), e && e.unregister(n));
    }),
    i = (0, w.useMemo)(
      () => ({ register: n, unregister: r, portals: t }),
      [n, r, t],
    );
  return [
    t,
    (0, w.useMemo)(
      () =>
        function ({ children: e }) {
          return w.createElement(Hr.Provider, { value: i }, e);
        },
      [i],
    ),
  ];
}
var Wr = a(Rr),
  Gr = a(Vr),
  Kr = Object.assign(Wr, { Group: Gr });
export {
  Se as A,
  Ae as C,
  ze as D,
  Te as E,
  ae as F,
  le as I,
  ee as L,
  ye as M,
  pe as N,
  Pe as O,
  ge as P,
  je as S,
  Re as T,
  We as _,
  jr as a,
  Ce as b,
  vr as c,
  yr as d,
  _r as f,
  Ke as g,
  qe as h,
  Pr as i,
  xe as j,
  Oe as k,
  xr as l,
  Je as m,
  Kr as n,
  kr as o,
  nt as p,
  Ur as r,
  Cr as s,
  Gr as t,
  br as u,
  Ue as v,
  Me as w,
  Le as x,
  Ee as y,
};
