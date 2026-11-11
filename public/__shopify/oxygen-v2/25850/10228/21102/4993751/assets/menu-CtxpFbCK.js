import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./react-dom-b5Xf25lR.js";
import {
  A as r,
  B as i,
  C as a,
  D as o,
  E as s,
  G as c,
  H as l,
  I as u,
  K as d,
  L as f,
  M as p,
  N as m,
  P as h,
  R as g,
  S as _,
  T as v,
  _ as y,
  a as b,
  d as x,
  f as S,
  g as C,
  h as w,
  i as T,
  l as E,
  m as D,
  n as O,
  o as ee,
  p as k,
  s as A,
  t as j,
  v as M,
} from "./open-closed-B5aNRfSZ.js";
import {
  A as te,
  C as N,
  E as P,
  F,
  I as ne,
  L as re,
  M as I,
  N as L,
  P as R,
  S as z,
  T as ie,
  c as ae,
  d as oe,
  f as se,
  g as ce,
  h as le,
  j as ue,
  l as de,
  n as fe,
  o as pe,
  p as me,
  s as he,
  u as ge,
  v as _e,
  w as ve,
  x as ye,
} from "./portal-62MvJ7OQ.js";
var B = e(n(), 1),
  V = e(t(), 1),
  be = (0, V.createContext)(void 0);
function xe() {
  return (0, V.useContext)(be);
}
var Se = (0, V.createContext)(void 0);
function Ce() {
  return (0, V.useContext)(Se);
}
var H = (0, V.createContext)(null);
H.displayName = `DescriptionContext`;
function we() {
  let e = (0, V.useContext)(H);
  if (e === null) {
    let e = Error(
      `You used a <Description /> component, but it is not inside a relevant parent.`,
    );
    throw (Error.captureStackTrace && Error.captureStackTrace(e, we), e);
  }
  return e;
}
function Te() {
  let [e, t] = (0, V.useState)([]);
  return [
    e.length > 0 ? e.join(` `) : void 0,
    (0, V.useMemo)(
      () =>
        function (e) {
          let n = h(
              (e) => (
                t((t) => [...t, e]),
                () =>
                  t((t) => {
                    let n = t.slice(),
                      r = n.indexOf(e);
                    return (r !== -1 && n.splice(r, 1), n);
                  })
              ),
            ),
            r = (0, V.useMemo)(
              () => ({
                register: n,
                slot: e.slot,
                name: e.name,
                props: e.props,
                value: e.value,
              }),
              [n, e.slot, e.name, e.props, e.value],
            );
          return V.createElement(H.Provider, { value: r }, e.children);
        },
      [t],
    ),
  ];
}
var Ee = `p`;
function De(e, t) {
  let n = (0, _.useId)(),
    r = xe(),
    { id: i = `headlessui-description-${n}`, ...a } = e,
    o = we(),
    s = x(t);
  u(() => o.register(i), [i, o.register]);
  let c = p({ ...o.slot, disabled: r || !1 }),
    l = { ref: s, ...o.props, id: i };
  return v()({
    ourProps: l,
    theirProps: a,
    slot: c,
    defaultTag: Ee,
    name: o.name || `Description`,
  });
}
var Oe = o(De),
  ke = Object.assign(Oe, {}),
  U = (0, V.createContext)(null);
U.displayName = `LabelContext`;
function W() {
  let e = (0, V.useContext)(U);
  if (e === null) {
    let e = Error(
      `You used a <Label /> component, but it is not inside a relevant parent.`,
    );
    throw (Error.captureStackTrace && Error.captureStackTrace(e, W), e);
  }
  return e;
}
function Ae(e) {
  let t = (0, V.useContext)(U)?.value ?? void 0;
  return (e?.length ?? 0) > 0 ? [t, ...e].filter(Boolean).join(` `) : t;
}
function je({ inherit: e = !1 } = {}) {
  let t = Ae(),
    [n, r] = (0, V.useState)([]),
    i = e ? [t, ...n].filter(Boolean) : n;
  return [
    i.length > 0 ? i.join(` `) : void 0,
    (0, V.useMemo)(
      () =>
        function (e) {
          let t = h(
              (e) => (
                r((t) => [...t, e]),
                () =>
                  r((t) => {
                    let n = t.slice(),
                      r = n.indexOf(e);
                    return (r !== -1 && n.splice(r, 1), n);
                  })
              ),
            ),
            n = (0, V.useMemo)(
              () => ({
                register: t,
                slot: e.slot,
                name: e.name,
                props: e.props,
                value: e.value,
              }),
              [t, e.slot, e.name, e.props, e.value],
            );
          return V.createElement(U.Provider, { value: n }, e.children);
        },
      [r],
    ),
  ];
}
var Me = `label`;
function Ne(e, t) {
  let n = (0, _.useId)(),
    r = W(),
    i = Ce(),
    a = xe(),
    {
      id: o = `headlessui-label-${n}`,
      htmlFor: s = i ?? r.props?.htmlFor,
      passive: c = !1,
      ...l
    } = e,
    d = x(t);
  u(() => r.register(o), [o, r.register]);
  let f = h((e) => {
      let t = e.currentTarget;
      if (
        !(e.target !== e.currentTarget && k(e.target)) &&
        (C(t) && e.preventDefault(),
        r.props &&
          `onClick` in r.props &&
          typeof r.props.onClick == `function` &&
          r.props.onClick(e),
        C(t))
      ) {
        let e = document.getElementById(t.htmlFor);
        if (e) {
          let t = e.getAttribute(`disabled`);
          if (t === `true` || t === ``) return;
          let n = e.getAttribute(`aria-disabled`);
          if (n === `true` || n === ``) return;
          (((w(e) &&
            (e.type === `file` ||
              e.type === `radio` ||
              e.type === `checkbox`)) ||
            e.role === `radio` ||
            e.role === `checkbox` ||
            e.role === `switch`) &&
            e.click(),
            e.focus({ preventScroll: !0 }));
        }
      }
    }),
    m = p({ ...r.slot, disabled: a || !1 }),
    g = { ref: d, ...r.props, id: o, htmlFor: s, onClick: f };
  return (
    c &&
      (`onClick` in g && (delete g.htmlFor, delete g.onClick),
      `onClick` in l && delete l.onClick),
    v()({
      ourProps: g,
      theirProps: l,
      slot: m,
      defaultTag: s ? Me : `div`,
      name: r.name || `Label`,
    })
  );
}
var Pe = o(Ne);
Object.assign(Pe, {});
var Fe = ((e) => ((e[(e.Left = 0)] = `Left`), (e[(e.Right = 2)] = `Right`), e))(
  Fe || {},
);
function Ie(e) {
  let t = (0, V.useRef)(null);
  return {
    onPointerDown: h((n) => {
      ((t.current = n.pointerType),
        !S(n.currentTarget) &&
          n.pointerType === `mouse` &&
          n.button === Fe.Left &&
          (n.preventDefault(), e(n)));
    }),
    onClick: h((n) => {
      t.current !== `mouse` && (S(n.currentTarget) || e(n));
    }),
  };
}
var G = new Map(),
  K = new Map();
function Le(e) {
  let t = K.get(e) ?? 0;
  return (
    K.set(e, t + 1),
    t === 0
      ? (G.set(e, {
          "aria-hidden": e.getAttribute(`aria-hidden`),
          inert: e.inert,
        }),
        e.setAttribute(`aria-hidden`, `true`),
        (e.inert = !0),
        () => Re(e))
      : () => Re(e)
  );
}
function Re(e) {
  let t = K.get(e) ?? 1;
  if ((t === 1 ? K.delete(e) : K.set(e, t - 1), t !== 1)) return;
  let n = G.get(e);
  n &&
    (n[`aria-hidden`] === null
      ? e.removeAttribute(`aria-hidden`)
      : e.setAttribute(`aria-hidden`, n[`aria-hidden`]),
    (e.inert = n.inert),
    G.delete(e));
}
function ze(e, { allowed: t, disallowed: n } = {}) {
  let r = ue(e, `inert-others`);
  u(() => {
    if (!r) return;
    let e = g();
    for (let t of n?.() ?? []) t && e.add(Le(t));
    let i = t?.() ?? [];
    for (let t of i) {
      if (!t) continue;
      let n = l(t);
      if (!n) continue;
      let r = t.parentElement;
      for (; r && r !== n.body;) {
        for (let t of r.children) i.some((e) => t.contains(e)) || e.add(Le(t));
        r = r.parentElement;
      }
    }
    return e.dispose;
  }, [r, t, n]);
}
var Be = ((e) => (
    (e[(e.Ignore = 0)] = `Ignore`),
    (e[(e.Select = 1)] = `Select`),
    (e[(e.Close = 2)] = `Close`),
    e
  ))(Be || {}),
  q = {
    Ignore: { kind: 0 },
    Select: (e) => ({ kind: 1, target: e }),
    Close: { kind: 2 },
  },
  Ve = 200,
  He = 5;
function Ue(e, { trigger: t, action: n, close: r, select: i }) {
  let a = (0, V.useRef)(null),
    o = (0, V.useRef)(null),
    s = (0, V.useRef)(null);
  (_e(e && t !== null, `pointerdown`, (e) => {
    M(e?.target) &&
      t != null &&
      t.contains(e.target) &&
      ((o.current = e.x), (s.current = e.y), (a.current = e.timeStamp));
  }),
    _e(
      e && t !== null,
      `pointerup`,
      (e) => {
        let t = a.current;
        if (
          t === null ||
          ((a.current = null), !D(e.target)) ||
          (Math.abs(e.x - (o.current ?? e.x)) < He &&
            Math.abs(e.y - (s.current ?? e.y)) < He)
        )
          return;
        let c = n(e);
        switch (c.kind) {
          case 0:
            return;
          case 1:
            e.timeStamp - t > Ve && (i(c.target), r());
            break;
          case 2:
            r();
            break;
        }
      },
      { capture: !0 },
    ));
}
function We(e) {
  return [e.screenX, e.screenY];
}
function Ge() {
  let e = (0, V.useRef)([-1, -1]);
  return {
    wasMoved(t) {
      let n = We(t);
      return e.current[0] === n[0] && e.current[1] === n[1]
        ? !1
        : ((e.current = n), !0);
    },
    update(t) {
      e.current = We(t);
    },
  };
}
function Ke(e, { container: t, accept: n, walk: r }) {
  let i = (0, V.useRef)(n),
    a = (0, V.useRef)(r);
  ((0, V.useEffect)(() => {
    ((i.current = n), (a.current = r));
  }, [n, r]),
    u(() => {
      if (!t || !e) return;
      let n = l(t);
      if (!n) return;
      let r = i.current,
        o = a.current,
        s = Object.assign((e) => r(e), { acceptNode: r }),
        c = n.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, s, !1);
      for (; c.nextNode();) o(c.currentNode);
    }, [t, e, i, a]));
}
function qe(e) {
  throw Error(`Unexpected object: ` + e);
}
var J = ((e) => (
  (e[(e.First = 0)] = `First`),
  (e[(e.Previous = 1)] = `Previous`),
  (e[(e.Next = 2)] = `Next`),
  (e[(e.Last = 3)] = `Last`),
  (e[(e.Specific = 4)] = `Specific`),
  (e[(e.Nothing = 5)] = `Nothing`),
  e
))(J || {});
function Y(e, t) {
  let n = t.resolveItems();
  if (n.length <= 0) return null;
  let r = t.resolveActiveIndex(),
    i = r ?? -1;
  switch (e.focus) {
    case 0:
      for (let e = 0; e < n.length; ++e)
        if (!t.resolveDisabled(n[e], e, n)) return e;
      return r;
    case 1:
      i === -1 && (i = n.length);
      for (let e = i - 1; e >= 0; --e)
        if (!t.resolveDisabled(n[e], e, n)) return e;
      return r;
    case 2:
      for (let e = i + 1; e < n.length; ++e)
        if (!t.resolveDisabled(n[e], e, n)) return e;
      return r;
    case 3:
      for (let e = n.length - 1; e >= 0; --e)
        if (!t.resolveDisabled(n[e], e, n)) return e;
      return r;
    case 4:
      for (let r = 0; r < n.length; ++r)
        if (t.resolveId(n[r], r, n) === e.id) return r;
      return r;
    case 5:
      return null;
    default:
      qe(e);
  }
}
var X = {
  Idle: { kind: `Idle` },
  Tracked: (e) => ({ kind: `Tracked`, position: e }),
  Moved: { kind: `Moved` },
};
function Je(e) {
  let t = e.getBoundingClientRect();
  return `${t.x},${t.y}`;
}
function Ye(e, t, n) {
  let r = g();
  if (t.kind === `Tracked`) {
    let i = function () {
        a !== Je(e) && (r.dispose(), n());
      },
      { position: a } = t,
      o = new ResizeObserver(i);
    (o.observe(e),
      r.add(() => o.disconnect()),
      r.addEventListener(window, `scroll`, i, { passive: !0 }),
      r.addEventListener(window, `resize`, i));
  }
  return () => r.dispose();
}
var Xe =
  /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;
function Ze(e) {
  let t = e.innerText ?? ``,
    n = e.cloneNode(!0);
  if (!y(n)) return t;
  let r = !1;
  for (let e of n.querySelectorAll(`[hidden],[aria-hidden],[role="img"]`))
    (e.remove(), (r = !0));
  let i = r ? (n.innerText ?? ``) : t;
  return (Xe.test(i) && (i = i.replace(Xe, ``)), i);
}
function Qe(e) {
  let t = e.getAttribute(`aria-label`);
  if (typeof t == `string`) return t.trim();
  let n = e.getAttribute(`aria-labelledby`);
  if (n) {
    let e = n
      .split(` `)
      .map((e) => {
        let t = document.getElementById(e);
        if (t) {
          let e = t.getAttribute(`aria-label`);
          return typeof e == `string` ? e.trim() : Ze(t).trim();
        }
        return null;
      })
      .filter(Boolean);
    if (e.length > 0) return e.join(`, `);
  }
  return Ze(e).trim();
}
function $e(e) {
  let t = (0, V.useRef)(``),
    n = (0, V.useRef)(``);
  return h(() => {
    let r = e.current;
    if (!r) return ``;
    let i = r.innerText;
    if (t.current === i) return n.current;
    let a = Qe(r).trim().toLowerCase();
    return ((t.current = i), (n.current = a), a);
  });
}
var et = Object.defineProperty,
  tt = (e, t, n) =>
    t in e
      ? et(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  nt = (e, t, n) => (tt(e, typeof t == `symbol` ? t : t + ``, n), n),
  Z = ((e) => ((e[(e.Open = 0)] = `Open`), (e[(e.Closed = 1)] = `Closed`), e))(
    Z || {},
  ),
  Q = ((e) => (
    (e[(e.Pointer = 0)] = `Pointer`),
    (e[(e.Other = 1)] = `Other`),
    e
  ))(Q || {}),
  $ = ((e) => (
    (e[(e.OpenMenu = 0)] = `OpenMenu`),
    (e[(e.CloseMenu = 1)] = `CloseMenu`),
    (e[(e.GoToItem = 2)] = `GoToItem`),
    (e[(e.Search = 3)] = `Search`),
    (e[(e.ClearSearch = 4)] = `ClearSearch`),
    (e[(e.RegisterItems = 5)] = `RegisterItems`),
    (e[(e.UnregisterItems = 6)] = `UnregisterItems`),
    (e[(e.SetButtonElement = 7)] = `SetButtonElement`),
    (e[(e.SetItemsElement = 8)] = `SetItemsElement`),
    (e[(e.SortItems = 9)] = `SortItems`),
    (e[(e.MarkButtonAsMoved = 10)] = `MarkButtonAsMoved`),
    e
  ))($ || {});
function rt(e, t = (e) => e) {
  let n = e.activeItemIndex === null ? null : e.items[e.activeItemIndex],
    r = ye(t(e.items.slice()), (e) => e.dataRef.current.domRef.current),
    i = n ? r.indexOf(n) : null;
  return (i === -1 && (i = null), { items: r, activeItemIndex: i });
}
var it = {
    1(e) {
      if (e.menuState === 1) return e;
      let t = e.buttonElement
        ? X.Tracked(Je(e.buttonElement))
        : e.buttonPositionState;
      return {
        ...e,
        activeItemIndex: null,
        pendingFocus: { focus: J.Nothing },
        menuState: 1,
        buttonPositionState: t,
      };
    },
    0(e, t) {
      return e.menuState === 0
        ? e
        : {
            ...e,
            __demoMode: !1,
            pendingFocus: t.focus,
            menuState: 0,
            buttonPositionState: X.Idle,
          };
    },
    2: (e, t) => {
      if (e.menuState === 1) return e;
      let n = {
        ...e,
        searchQuery: ``,
        activationTrigger: t.trigger ?? 1,
        __demoMode: !1,
      };
      if (t.focus === J.Nothing) return { ...n, activeItemIndex: null };
      if (t.focus === J.Specific)
        return {
          ...n,
          activeItemIndex: e.items.findIndex((e) => e.id === t.id),
        };
      if (t.focus === J.Previous) {
        let r = e.activeItemIndex;
        if (r !== null) {
          let i = e.items[r].dataRef.current.domRef,
            a = Y(t, {
              resolveItems: () => e.items,
              resolveActiveIndex: () => e.activeItemIndex,
              resolveId: (e) => e.id,
              resolveDisabled: (e) => e.dataRef.current.disabled,
            });
          if (a !== null) {
            let t = e.items[a].dataRef.current.domRef;
            if (
              i.current?.previousElementSibling === t.current ||
              t.current?.previousElementSibling === null
            )
              return { ...n, activeItemIndex: a };
          }
        }
      } else if (t.focus === J.Next) {
        let r = e.activeItemIndex;
        if (r !== null) {
          let i = e.items[r].dataRef.current.domRef,
            a = Y(t, {
              resolveItems: () => e.items,
              resolveActiveIndex: () => e.activeItemIndex,
              resolveId: (e) => e.id,
              resolveDisabled: (e) => e.dataRef.current.disabled,
            });
          if (a !== null) {
            let t = e.items[a].dataRef.current.domRef;
            if (
              i.current?.nextElementSibling === t.current ||
              t.current?.nextElementSibling === null
            )
              return { ...n, activeItemIndex: a };
          }
        }
      }
      let r = rt(e),
        i = Y(t, {
          resolveItems: () => r.items,
          resolveActiveIndex: () => r.activeItemIndex,
          resolveId: (e) => e.id,
          resolveDisabled: (e) => e.dataRef.current.disabled,
        });
      return { ...n, ...r, activeItemIndex: i };
    },
    3: (e, t) => {
      let n = +(e.searchQuery === ``),
        r = e.searchQuery + t.value.toLowerCase(),
        i = (
          e.activeItemIndex === null
            ? e.items
            : e.items
                .slice(e.activeItemIndex + n)
                .concat(e.items.slice(0, e.activeItemIndex + n))
        ).find(
          (e) =>
            e.dataRef.current.textValue?.startsWith(r) &&
            !e.dataRef.current.disabled,
        ),
        a = i ? e.items.indexOf(i) : -1;
      return a === -1 || a === e.activeItemIndex
        ? { ...e, searchQuery: r }
        : { ...e, searchQuery: r, activeItemIndex: a, activationTrigger: 1 };
    },
    4(e) {
      return e.searchQuery === ``
        ? e
        : { ...e, searchQuery: ``, searchActiveItemIndex: null };
    },
    5: (e, t) => {
      let n = e.items.concat(t.items.map((e) => e)),
        r = e.activeItemIndex;
      return (
        e.pendingFocus.focus !== J.Nothing &&
          (r = Y(e.pendingFocus, {
            resolveItems: () => n,
            resolveActiveIndex: () => e.activeItemIndex,
            resolveId: (e) => e.id,
            resolveDisabled: (e) => e.dataRef.current.disabled,
          })),
        {
          ...e,
          items: n,
          activeItemIndex: r,
          pendingFocus: { focus: J.Nothing },
          pendingShouldSort: !0,
        }
      );
    },
    6: (e, t) => {
      let n = e.items,
        r = [],
        i = new Set(t.items);
      for (let [e, t] of n.entries())
        if (i.has(t.id) && (r.push(e), i.delete(t.id), i.size === 0)) break;
      if (r.length > 0) {
        n = n.slice();
        for (let e of r.reverse()) n.splice(e, 1);
      }
      return { ...e, items: n, activationTrigger: 1 };
    },
    7: (e, t) =>
      e.buttonElement === t.element ? e : { ...e, buttonElement: t.element },
    8: (e, t) =>
      e.itemsElement === t.element ? e : { ...e, itemsElement: t.element },
    9: (e) =>
      e.pendingShouldSort ? { ...e, ...rt(e), pendingShouldSort: !1 } : e,
    10(e) {
      return e.buttonPositionState.kind === `Tracked`
        ? { ...e, buttonPositionState: X.Moved }
        : e;
    },
  },
  at = class e extends F {
    constructor(e) {
      (super(e),
        nt(this, `actions`, {
          registerItem: ne(() => {
            let e = [],
              t = new Set();
            return [
              (n, r) => {
                t.has(r) || (t.add(r), e.push({ id: n, dataRef: r }));
              },
              () => (t.clear(), this.send({ type: 5, items: e.splice(0) })),
            ];
          }),
          unregisterItem: ne(() => {
            let e = [];
            return [
              (t) => e.push(t),
              () => this.send({ type: 6, items: e.splice(0) }),
            ];
          }),
        }),
        nt(this, `selectors`, {
          activeDescendantId(e) {
            var t;
            let n = e.activeItemIndex,
              r = e.items;
            return n === null || (t = r[n]) == null ? void 0 : t.id;
          },
          isActive(e, t) {
            let n = e.activeItemIndex,
              r = e.items;
            return n !== null && r[n]?.id === t;
          },
          shouldScrollIntoView(e, t) {
            return e.__demoMode ||
              e.menuState !== 0 ||
              e.activationTrigger === 0
              ? !1
              : this.isActive(e, t);
          },
          didButtonMove(e) {
            return e.buttonPositionState.kind === `Moved`;
          },
        }),
        this.on(5, () => {
          this.disposables.requestAnimationFrame(() => {
            this.send({ type: 9 });
          });
        }));
      {
        let e = this.state.id,
          t = R.get(null);
        (this.disposables.add(
          t.on(L.Push, (n) => {
            !t.selectors.isTop(n, e) &&
              this.state.menuState === 0 &&
              this.send({ type: 1 });
          }),
        ),
          this.on(0, () => t.actions.push(e)),
          this.on(1, () => t.actions.pop(e)));
      }
      this.disposables.group((e) => {
        this.on(1, (t) => {
          t.buttonElement &&
            (e.dispose(),
            e.add(
              Ye(t.buttonElement, t.buttonPositionState, () => {
                this.send({ type: 10 });
              }),
            ));
        });
      });
    }
    static new({ id: t, __demoMode: n = !1 }) {
      return new e({
        id: t,
        __demoMode: n,
        menuState: +!n,
        buttonElement: null,
        itemsElement: null,
        items: [],
        searchQuery: ``,
        activeItemIndex: null,
        activationTrigger: 1,
        pendingShouldSort: !1,
        pendingFocus: { focus: J.Nothing },
        buttonPositionState: X.Idle,
      });
    }
    reduce(e, t) {
      return r(t.type, it, e, t);
    }
  },
  ot = (0, V.createContext)(null);
function st(e) {
  let t = (0, V.useContext)(ot);
  if (t === null) {
    let t = Error(`<${e} /> is missing a parent <Menu /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(t, ct), t);
  }
  return t;
}
function ct({ id: e, __demoMode: t = !1 }) {
  let n = (0, V.useMemo)(() => at.new({ id: e, __demoMode: t }), []);
  return (pe(() => n.dispose()), n);
}
var lt = V.Fragment;
function ut(e, t) {
  let n = (0, _.useId)(),
    { __demoMode: i = !1, ...a } = e,
    o = ct({ id: n, __demoMode: i }),
    [s, c, l] = I(o, (e) => [e.menuState, e.itemsElement, e.buttonElement]),
    u = x(t),
    d = R.get(null);
  ce(
    I(
      d,
      (0, V.useCallback)((e) => d.selectors.isTop(e, n), [d, n]),
    ),
    [l, c],
    (e, t) => {
      var n;
      (o.send({ type: $.CloseMenu }),
        z(t, N.Loose) ||
          (e.preventDefault(),
          (n = o.state.buttonElement) == null || n.focus()));
    },
  );
  let f = h(() => {
      o.send({ type: $.CloseMenu });
    }),
    m = p({ open: s === Z.Open, close: f }),
    g = { ref: u },
    y = v();
  return V.createElement(
    he,
    null,
    V.createElement(
      ot.Provider,
      { value: o },
      V.createElement(
        j,
        { value: r(s, { [Z.Open]: O.Open, [Z.Closed]: O.Closed }) },
        y({
          ourProps: g,
          theirProps: a,
          slot: m,
          defaultTag: lt,
          name: `Menu`,
        }),
      ),
    ),
  );
}
var dt = `button`;
function ft(e, t) {
  let n = st(`Menu.Button`),
    r = (0, _.useId)(),
    {
      id: i = `headlessui-menu-button-${r}`,
      disabled: a = !1,
      autoFocus: o = !1,
      ...l
    } = e,
    u = (0, V.useRef)(null),
    f = oe(),
    g = x(
      t,
      u,
      ae(),
      h((e) => n.send({ type: $.SetButtonElement, element: e })),
    ),
    b = h((e) => {
      switch (e.key) {
        case E.Space:
        case E.Enter:
        case E.ArrowDown:
          (e.preventDefault(),
            e.stopPropagation(),
            n.send({ type: $.OpenMenu, focus: { focus: J.First } }));
          break;
        case E.ArrowUp:
          (e.preventDefault(),
            e.stopPropagation(),
            n.send({ type: $.OpenMenu, focus: { focus: J.Last } }));
          break;
      }
    }),
    S = h((e) => {
      switch (e.key) {
        case E.Space:
          e.preventDefault();
          break;
      }
    }),
    [C, w, T] = I(n, (e) => [e.menuState, e.buttonElement, e.itemsElement]);
  Ue(C === Z.Open, {
    trigger: w,
    action: (0, V.useCallback)(
      (e) => {
        if (w != null && w.contains(e.target)) return q.Ignore;
        let t = e.target.closest(`[role="menuitem"]:not([data-disabled])`);
        return y(t)
          ? q.Select(t)
          : T != null && T.contains(e.target)
            ? q.Ignore
            : q.Close;
      },
      [w, T],
    ),
    close: (0, V.useCallback)(() => n.send({ type: $.CloseMenu }), []),
    select: (0, V.useCallback)((e) => e.click(), []),
  });
  let D = Ie((e) => {
      var t;
      a ||
        (C === Z.Open
          ? ((0, B.flushSync)(() => n.send({ type: $.CloseMenu })),
            (t = u.current) == null || t.focus({ preventScroll: !0 }))
          : (e.preventDefault(),
            n.send({
              type: $.OpenMenu,
              focus: { focus: J.Nothing },
              trigger: Q.Pointer,
            })));
    }),
    { isFocusVisible: O, focusProps: ee } = d({ autoFocus: o }),
    { isHovered: k, hoverProps: j } = c({ isDisabled: a }),
    { pressed: M, pressProps: te } = m({ disabled: a }),
    N = p({
      open: C === Z.Open,
      active: M || C === Z.Open,
      disabled: a,
      hover: k,
      focus: O,
      autofocus: o,
    }),
    P = s(
      f(),
      {
        ref: g,
        id: i,
        type: A(e, u.current),
        "aria-haspopup": `menu`,
        "aria-controls": T?.id,
        "aria-expanded": C === Z.Open,
        disabled: a || void 0,
        autoFocus: o,
        onKeyDown: b,
        onKeyUp: S,
      },
      D,
      ee,
      j,
      te,
    );
  return v()({
    ourProps: P,
    theirProps: l,
    slot: N,
    defaultTag: dt,
    name: `Menu.Button`,
  });
}
var pt = `div`,
  mt = a.RenderStrategy | a.Static;
function ht(e, t) {
  let n = (0, _.useId)(),
    {
      id: r = `headlessui-menu-items-${n}`,
      anchor: a,
      portal: o = !1,
      modal: c = !0,
      transition: l = !1,
      ...u
    } = e,
    d = se(a),
    m = st(`Menu.Items`),
    [g, y] = de(d),
    S = ge(),
    [C, w] = (0, V.useState)(null),
    D = x(
      t,
      d ? g : null,
      h((e) => m.send({ type: $.SetItemsElement, element: e })),
      w,
    ),
    [k, A] = I(m, (e) => [e.menuState, e.buttonElement]),
    j = le(A),
    M = le(C);
  d && (o = !0);
  let N = T(),
    [F, ne] = b(l, C, N === null ? k === Z.Open : (N & O.Open) === O.Open);
  te(F, A, () => {
    m.send({ type: $.CloseMenu });
  });
  let L = I(m, (e) => e.__demoMode);
  (me(!L && c && k === Z.Open, M),
    ze(!L && c && k === Z.Open, {
      allowed: (0, V.useCallback)(() => [A, C], [A, C]),
    }));
  let R = !I(m, m.selectors.didButtonMove) && F;
  ((0, V.useEffect)(() => {
    let e = C;
    e && k === Z.Open && (i(e) || e.focus({ preventScroll: !0 }));
  }, [k, C]),
    Ke(k === Z.Open, {
      container: C,
      accept(e) {
        return e.getAttribute(`role`) === `menuitem`
          ? NodeFilter.FILTER_REJECT
          : e.hasAttribute(`role`)
            ? NodeFilter.FILTER_SKIP
            : NodeFilter.FILTER_ACCEPT;
      },
      walk(e) {
        e.setAttribute(`role`, `none`);
      },
    }));
  let z = f(),
    ae = h((e) => {
      var t, n;
      switch ((z.dispose(), e.key)) {
        case E.Space:
          if (m.state.searchQuery !== ``)
            return (
              e.preventDefault(),
              e.stopPropagation(),
              m.send({ type: $.Search, value: e.key })
            );
        case E.Enter:
          if (
            (e.preventDefault(),
            e.stopPropagation(),
            m.state.activeItemIndex !== null)
          ) {
            let { dataRef: e } = m.state.items[m.state.activeItemIndex];
            (t = e.current?.domRef.current) == null || t.click();
          }
          (m.send({ type: $.CloseMenu }), ve(m.state.buttonElement));
          break;
        case E.ArrowDown:
          return (
            e.preventDefault(),
            e.stopPropagation(),
            m.send({ type: $.GoToItem, focus: J.Next })
          );
        case E.ArrowUp:
          return (
            e.preventDefault(),
            e.stopPropagation(),
            m.send({ type: $.GoToItem, focus: J.Previous })
          );
        case E.Home:
        case E.PageUp:
          return (
            e.preventDefault(),
            e.stopPropagation(),
            m.send({ type: $.GoToItem, focus: J.First })
          );
        case E.End:
        case E.PageDown:
          return (
            e.preventDefault(),
            e.stopPropagation(),
            m.send({ type: $.GoToItem, focus: J.Last })
          );
        case E.Escape:
          (e.preventDefault(),
            e.stopPropagation(),
            (0, B.flushSync)(() => m.send({ type: $.CloseMenu })),
            (n = m.state.buttonElement) == null ||
              n.focus({ preventScroll: !0 }));
          break;
        case E.Tab:
          (e.preventDefault(),
            e.stopPropagation(),
            (0, B.flushSync)(() => m.send({ type: $.CloseMenu })),
            ie(m.state.buttonElement, e.shiftKey ? P.Previous : P.Next));
          break;
        default:
          e.key.length === 1 &&
            (m.send({ type: $.Search, value: e.key }),
            z.setTimeout(() => m.send({ type: $.ClearSearch }), 350));
          break;
      }
    }),
    oe = h((e) => {
      switch (e.key) {
        case E.Space:
          e.preventDefault();
          break;
      }
    }),
    ce = p({ open: k === Z.Open }),
    ue = s(d ? S() : {}, {
      "aria-activedescendant": I(m, m.selectors.activeDescendantId),
      "aria-labelledby": I(m, (e) => e.buttonElement?.id),
      id: r,
      onKeyDown: ae,
      onKeyUp: oe,
      role: `menu`,
      tabIndex: k === Z.Open ? 0 : void 0,
      ref: D,
      style: { ...u.style, ...y, "--button-width": re(F, A, !0).width },
      ...ee(ne),
    }),
    pe = v();
  return V.createElement(
    fe,
    { enabled: o ? e.static || F : !1, ownerDocument: j },
    pe({
      ourProps: ue,
      theirProps: u,
      slot: ce,
      defaultTag: pt,
      features: mt,
      visible: R,
      name: `Menu.Items`,
    }),
  );
}
var gt = V.Fragment;
function _t(e, t) {
  let n = (0, _.useId)(),
    { id: r = `headlessui-menu-item-${n}`, disabled: i = !1, ...a } = e,
    o = st(`Menu.Item`),
    s = I(o, (e) => o.selectors.isActive(e, r)),
    c = (0, V.useRef)(null),
    l = x(t, c),
    d = I(o, (e) => o.selectors.shouldScrollIntoView(e, r));
  u(() => {
    if (d)
      return g().requestAnimationFrame(() => {
        var e, t;
        (t = (e = c.current)?.scrollIntoView) == null ||
          t.call(e, { block: `nearest` });
      });
  }, [d, c]);
  let f = $e(c),
    m = (0, V.useRef)({
      disabled: i,
      domRef: c,
      get textValue() {
        return f();
      },
    });
  (u(() => {
    m.current.disabled = i;
  }, [m, i]),
    u(
      () => (o.actions.registerItem(r, m), () => o.actions.unregisterItem(r)),
      [m, r],
    ));
  let y = h(() => {
      o.send({ type: $.CloseMenu });
    }),
    b = h((e) => {
      if (i) return e.preventDefault();
      (o.send({ type: $.CloseMenu }), ve(o.state.buttonElement));
    }),
    S = h(() => {
      if (i) return o.send({ type: $.GoToItem, focus: J.Nothing });
      o.send({ type: $.GoToItem, focus: J.Specific, id: r });
    }),
    C = Ge(),
    w = h((e) => C.update(e)),
    T = h((e) => {
      C.wasMoved(e) &&
        (i ||
          s ||
          o.send({
            type: $.GoToItem,
            focus: J.Specific,
            id: r,
            trigger: Q.Pointer,
          }));
    }),
    E = h((e) => {
      C.wasMoved(e) &&
        (i ||
          (s &&
            o.state.activationTrigger === Q.Pointer &&
            o.send({ type: $.GoToItem, focus: J.Nothing })));
    }),
    [D, O] = je(),
    [ee, k] = Te(),
    A = p({ active: s, focus: s, disabled: i, close: y }),
    j = {
      id: r,
      ref: l,
      role: `menuitem`,
      tabIndex: i === !0 ? void 0 : -1,
      "aria-disabled": i === !0 || void 0,
      "aria-labelledby": D,
      "aria-describedby": ee,
      disabled: void 0,
      onClick: b,
      onFocus: S,
      onPointerEnter: w,
      onMouseEnter: w,
      onPointerMove: T,
      onMouseMove: T,
      onPointerLeave: E,
      onMouseLeave: E,
    },
    M = v();
  return V.createElement(
    O,
    null,
    V.createElement(
      k,
      null,
      M({
        ourProps: j,
        theirProps: a,
        slot: A,
        defaultTag: gt,
        name: `Menu.Item`,
      }),
    ),
  );
}
var vt = `div`;
function yt(e, t) {
  let [n, r] = je(),
    i = e,
    a = { ref: t, "aria-labelledby": n, role: `group` },
    o = v();
  return V.createElement(
    r,
    null,
    o({
      ourProps: a,
      theirProps: i,
      slot: {},
      defaultTag: vt,
      name: `Menu.Section`,
    }),
  );
}
var bt = `header`;
function xt(e, t) {
  let n = (0, _.useId)(),
    { id: r = `headlessui-menu-heading-${n}`, ...i } = e,
    a = W();
  u(() => a.register(r), [r, a.register]);
  let o = { id: r, ref: t, role: `presentation`, ...a.props };
  return v()({
    ourProps: o,
    theirProps: i,
    slot: {},
    defaultTag: bt,
    name: `Menu.Heading`,
  });
}
var St = `div`;
function Ct(e, t) {
  let n = e,
    r = { ref: t, role: `separator` };
  return v()({
    ourProps: r,
    theirProps: n,
    slot: {},
    defaultTag: St,
    name: `Menu.Separator`,
  });
}
var wt = o(ut),
  Tt = o(ft),
  Et = o(ht),
  Dt = o(_t),
  Ot = o(yt),
  kt = o(xt),
  At = o(Ct),
  jt = Object.assign(wt, {
    Button: Tt,
    Items: Et,
    Item: Dt,
    Section: Ot,
    Heading: kt,
    Separator: At,
  });
export {
  Et as a,
  ke as c,
  jt as i,
  Tt as n,
  ze as o,
  Dt as r,
  Te as s,
  Ot as t,
};
