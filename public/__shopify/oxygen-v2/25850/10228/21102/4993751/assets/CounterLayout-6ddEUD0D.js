import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t, M as n, a as r } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as i } from "./jsx-runtime-DiK4U9sA.js";
import { t as a } from "./Icon-CCB7glW2.js";
import {
  A as o,
  C as s,
  D as c,
  E as l,
  F as u,
  G as d,
  H as f,
  I as p,
  K as m,
  M as h,
  N as g,
  P as _,
  S as v,
  T as y,
  U as b,
  V as x,
  _ as S,
  a as C,
  c as ee,
  d as w,
  f as T,
  i as E,
  l as D,
  m as O,
  n as k,
  o as A,
  r as j,
  s as M,
  t as N,
  u as P,
} from "./open-closed-B5aNRfSZ.js";
import {
  a as F,
  c as I,
  i as L,
  n as te,
  o as R,
  r as ne,
  s as z,
  t as B,
} from "./use-tab-direction-DsdLskGE.js";
import {
  A as V,
  C as re,
  D as H,
  E as U,
  F as W,
  L as ie,
  M as G,
  P as ae,
  S as oe,
  c as se,
  f as ce,
  g as le,
  h as K,
  k as ue,
  l as de,
  m as q,
  n as fe,
  o as J,
  p as pe,
  r as me,
  s as he,
  u as ge,
  y as _e,
} from "./portal-62MvJ7OQ.js";
import { t as ve } from "./Button-C8XvwiMm.js";
var Y = e(t(), 1),
  ye = Object.defineProperty,
  be = (e, t, n) =>
    t in e
      ? ye(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  xe = (e, t, n) => (be(e, typeof t == `symbol` ? t : t + ``, n), n),
  X = ((e) => ((e[(e.Open = 0)] = `Open`), (e[(e.Closed = 1)] = `Closed`), e))(
    X || {},
  ),
  Se = ((e) => (
    (e[(e.OpenPopover = 0)] = `OpenPopover`),
    (e[(e.ClosePopover = 1)] = `ClosePopover`),
    (e[(e.SetButton = 2)] = `SetButton`),
    (e[(e.SetButtonId = 3)] = `SetButtonId`),
    (e[(e.SetPanel = 4)] = `SetPanel`),
    (e[(e.SetPanelId = 5)] = `SetPanelId`),
    e
  ))(Se || {}),
  Ce = {
    0: (e) =>
      e.popoverState === 0 ? e : { ...e, popoverState: 0, __demoMode: !1 },
    1(e) {
      return e.popoverState === 1
        ? e
        : { ...e, popoverState: 1, __demoMode: !1 };
    },
    2(e, t) {
      return e.button === t.button ? e : { ...e, button: t.button };
    },
    3(e, t) {
      return e.buttonId === t.buttonId ? e : { ...e, buttonId: t.buttonId };
    },
    4(e, t) {
      return e.panel === t.panel ? e : { ...e, panel: t.panel };
    },
    5(e, t) {
      return e.panelId === t.panelId ? e : { ...e, panelId: t.panelId };
    },
  },
  we = class e extends W {
    constructor(e) {
      (super(e),
        xe(this, `actions`, {
          close: () => this.send({ type: 1 }),
          refocusableClose: (e) => {
            (this.actions.close(),
              (e
                ? S(e)
                  ? e
                  : `current` in e && S(e.current)
                    ? e.current
                    : this.state.button
                : this.state.button
              )?.focus());
          },
          open: () => this.send({ type: 0 }),
          setButtonId: (e) => this.send({ type: 3, buttonId: e }),
          setButton: (e) => this.send({ type: 2, button: e }),
          setPanelId: (e) => this.send({ type: 5, panelId: e }),
          setPanel: (e) => this.send({ type: 4, panel: e }),
        }),
        xe(this, `selectors`, {
          isPortalled: (e) => {
            if (!e.button || !e.panel) return !1;
            let t = f(e.button) ?? document;
            for (let n of t.querySelectorAll(`body > *`))
              if (Number(n?.contains(e.button)) ^ Number(n?.contains(e.panel)))
                return !0;
            let n = ue(t),
              r = n.indexOf(e.button),
              i = (r + n.length - 1) % n.length,
              a = (r + 1) % n.length,
              o = n[i],
              s = n[a];
            return !e.panel.contains(o) && !e.panel.contains(s);
          },
        }));
      {
        let e = this.state.id,
          t = ae.get(null);
        (this.on(0, () => t.actions.push(e)),
          this.on(1, () => t.actions.pop(e)));
      }
    }
    static new({ id: t, __demoMode: n = !1 }) {
      return new e({
        id: t,
        __demoMode: n,
        popoverState: +!n,
        buttons: { current: [] },
        button: null,
        buttonId: null,
        panel: null,
        panelId: null,
        beforePanelSentinel: { current: null },
        afterPanelSentinel: { current: null },
        afterButtonSentinel: { current: null },
      });
    }
    reduce(e, t) {
      return o(t.type, Ce, e, t);
    }
  },
  Te = (0, Y.createContext)(null);
function Z(e) {
  let t = (0, Y.useContext)(Te);
  if (t === null) {
    let t = Error(`<${e} /> is missing a parent <Popover /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(t, Z), t);
  }
  return t;
}
function Ee({ id: e, __demoMode: t = !1 }) {
  let n = (0, Y.useMemo)(() => we.new({ id: e, __demoMode: t }), []);
  return (J(() => n.dispose()), n);
}
var De = (0, Y.createContext)(null);
De.displayName = `PopoverGroupContext`;
function Oe() {
  return (0, Y.useContext)(De);
}
var Q = (0, Y.createContext)(null);
Q.displayName = `PopoverPanelContext`;
function ke() {
  return (0, Y.useContext)(Q);
}
var Ae = `div`;
function je(e, t) {
  let n = (0, v.useId)(),
    { __demoMode: r = !1, ...i } = e,
    a = Ee({ id: n, __demoMode: r }),
    s = (0, Y.useRef)(null),
    c = w(
      t,
      P((e) => {
        s.current = e;
      }),
    ),
    [l, d, f, p, m] = G(
      a,
      (0, Y.useCallback)(
        (e) => [e.popoverState, e.button, e.panel, e.buttonId, e.panelId],
        [],
      ),
    ),
    g = q(s.current ?? d),
    b = u(p),
    S = u(m),
    C = (0, Y.useMemo)(
      () => ({ buttonId: b, panelId: S, close: a.actions.close }),
      [b, S, a],
    ),
    T = Oe(),
    E = T?.registerPopover,
    D = _(() => {
      let e = x(s.current ?? d);
      return (
        T?.isFocusWithinPopoverGroup() ??
        (e && (d?.contains(e) || f?.contains(e)))
      );
    });
  (0, Y.useEffect)(() => E?.(C), [E, C]);
  let [A, j] = me(),
    M = F(d),
    I = ne({
      mainTreeNode: M,
      portals: A,
      defaultContainers: [
        {
          get current() {
            return a.state.button;
          },
        },
        {
          get current() {
            return a.state.panel;
          },
        },
      ],
    });
  (R(
    g,
    `focus`,
    (e) => {
      var t, n, r, i, o, s;
      e.target !== window &&
        O(e.target) &&
        a.state.popoverState === X.Open &&
        (D() ||
          (a.state.button &&
            a.state.panel &&
            (I.contains(e.target) ||
              ((n = (t = a.state.beforePanelSentinel.current)?.contains) !=
                null &&
                n.call(t, e.target)) ||
              ((i = (r = a.state.afterPanelSentinel.current)?.contains) !=
                null &&
                i.call(r, e.target)) ||
              ((s = (o = a.state.afterButtonSentinel.current)?.contains) !=
                null &&
                s.call(o, e.target)) ||
              a.actions.close())));
    },
    !0,
  ),
    le(l === X.Open, I.resolveContainers, (e, t) => {
      (a.actions.close(), oe(t, re.Loose) || (e.preventDefault(), d?.focus()));
    }));
  let te = h({ open: l === X.Open, close: a.actions.refocusableClose }),
    z = G(
      a,
      (0, Y.useCallback)(
        (e) => o(e.popoverState, { [X.Open]: k.Open, [X.Closed]: k.Closed }),
        [],
      ),
    ),
    B = { ref: c },
    V = y();
  return Y.createElement(
    L,
    { node: M },
    Y.createElement(
      he,
      null,
      Y.createElement(
        Q.Provider,
        { value: null },
        Y.createElement(
          Te.Provider,
          { value: a },
          Y.createElement(
            ee,
            { value: a.actions.refocusableClose },
            Y.createElement(
              N,
              { value: z },
              Y.createElement(
                j,
                null,
                V({
                  ourProps: B,
                  theirProps: i,
                  slot: te,
                  defaultTag: Ae,
                  name: `Popover`,
                }),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
var Me = `button`;
function Ne(e, t) {
  let n = (0, v.useId)(),
    {
      id: r = `headlessui-popover-button-${n}`,
      disabled: i = !1,
      autoFocus: a = !1,
      ...s
    } = e,
    c = Z(`Popover.Button`),
    [u, f, p, C, ee, E, O] = G(
      c,
      (0, Y.useCallback)(
        (e) => [
          e.popoverState,
          c.selectors.isPortalled(e),
          e.button,
          e.buttonId,
          e.panel,
          e.panelId,
          e.afterButtonSentinel,
        ],
        [],
      ),
    ),
    k = (0, Y.useRef)(null),
    A = `headlessui-focus-sentinel-${(0, v.useId)()}`,
    j = Oe()?.closeOthers,
    N = ke() !== null;
  (0, Y.useEffect)(() => {
    if (!N)
      return (c.actions.setButtonId(r), () => c.actions.setButtonId(null));
  }, [N, r, c]);
  let [P] = (0, Y.useState)(() => Symbol()),
    F = w(
      k,
      t,
      se(),
      _((e) => {
        if (!N) {
          if (e) c.state.buttons.current.push(P);
          else {
            let e = c.state.buttons.current.indexOf(P);
            e !== -1 && c.state.buttons.current.splice(e, 1);
          }
          (c.state.buttons.current.length > 1 &&
            console.warn(
              `You are already using a <Popover.Button /> but only 1 <Popover.Button /> is supported.`,
            ),
            e && c.actions.setButton(e));
        }
      }),
    ),
    L = w(k, t),
    R = _((e) => {
      var t, n, r;
      if (N) {
        if (c.state.popoverState === X.Closed) return;
        switch (e.key) {
          case D.Space:
          case D.Enter:
            (e.preventDefault(),
              (n = (t = e.target).click) == null || n.call(t),
              c.actions.close(),
              (r = c.state.button) == null || r.focus());
            break;
        }
      } else
        switch (e.key) {
          case D.Space:
          case D.Enter:
            (e.preventDefault(),
              e.stopPropagation(),
              c.state.popoverState === X.Closed
                ? (j?.(c.state.buttonId), c.actions.open())
                : c.actions.close());
            break;
          case D.Escape:
            if (c.state.popoverState !== X.Open) return j?.(c.state.buttonId);
            if (!k.current) return;
            let t = x(k.current);
            if (t && !k.current.contains(t)) return;
            (e.preventDefault(), e.stopPropagation(), c.actions.close());
            break;
        }
    }),
    ne = _((e) => {
      N || (e.key === D.Space && e.preventDefault());
    }),
    V = _((e) => {
      var t, n;
      T(e.currentTarget) ||
        i ||
        (N
          ? (c.actions.close(), (t = c.state.button) == null || t.focus())
          : (e.preventDefault(),
            e.stopPropagation(),
            c.state.popoverState === X.Closed
              ? (j?.(c.state.buttonId), c.actions.open())
              : c.actions.close(),
            (n = c.state.button) == null || n.focus()));
    }),
    re = _((e) => {
      (e.preventDefault(), e.stopPropagation());
    }),
    { isFocusVisible: W, focusProps: ie } = m({ autoFocus: a }),
    { isHovered: ae, hoverProps: oe } = d({ isDisabled: i }),
    { pressed: ce, pressProps: le } = g({ disabled: i }),
    K = u === X.Open,
    de = h({
      open: K,
      active: ce || K,
      disabled: i,
      hover: ae,
      focus: W,
      autofocus: a,
    }),
    q = M(e, p),
    fe = l(
      N
        ? {
            ref: L,
            type: q,
            onKeyDown: R,
            onClick: V,
            disabled: i || void 0,
            autoFocus: a,
          }
        : {
            ref: F,
            id: C,
            type: q,
            "aria-expanded": u === X.Open,
            "aria-controls": ee ? E : void 0,
            disabled: i || void 0,
            autoFocus: a,
            onKeyDown: R,
            onKeyUp: ne,
            onClick: V,
            onMouseDown: re,
          },
      ie,
      oe,
      le,
    ),
    J = te(),
    pe = _(() => {
      if (!S(c.state.panel)) return;
      let e = c.state.panel;
      function t() {
        o(J.current, {
          [B.Forwards]: () => H(e, U.First),
          [B.Backwards]: () => H(e, U.Last),
        }) === _e.Error &&
          H(
            ue(b(c.state.button)).filter(
              (e) => e.dataset.headlessuiFocusGuard !== `true`,
            ),
            o(J.current, { [B.Forwards]: U.Next, [B.Backwards]: U.Previous }),
            { relativeTo: c.state.button },
          );
      }
      t();
    }),
    me = y();
  return Y.createElement(
    Y.Fragment,
    null,
    me({
      ourProps: fe,
      theirProps: s,
      slot: de,
      defaultTag: Me,
      name: `Popover.Button`,
    }),
    K &&
      !N &&
      f &&
      Y.createElement(z, {
        id: A,
        ref: O,
        features: I.Focusable,
        "data-headlessui-focus-guard": !0,
        as: `button`,
        type: `button`,
        onFocus: pe,
      }),
  );
}
var Pe = `div`,
  Fe = s.RenderStrategy | s.Static;
function Ie(e, t) {
  let n = (0, v.useId)(),
    {
      id: r = `headlessui-popover-backdrop-${n}`,
      transition: i = !1,
      ...a
    } = e,
    o = Z(`Popover.Backdrop`),
    s = G(
      o,
      (0, Y.useCallback)((e) => e.popoverState, []),
    ),
    [c, l] = (0, Y.useState)(null),
    u = w(t, l),
    d = E(),
    [f, p] = C(i, c, d === null ? s === X.Open : (d & k.Open) === k.Open),
    m = _((e) => {
      if (T(e.currentTarget)) return e.preventDefault();
      o.actions.close();
    }),
    g = h({ open: s === X.Open }),
    b = { ref: u, id: r, "aria-hidden": !0, onClick: m, ...A(p) };
  return y()({
    ourProps: b,
    theirProps: a,
    slot: g,
    defaultTag: Pe,
    features: Fe,
    visible: f,
    name: `Popover.Backdrop`,
  });
}
var Le = `div`,
  Re = s.RenderStrategy | s.Static;
function ze(e, t) {
  let n = (0, v.useId)(),
    {
      id: r = `headlessui-popover-panel-${n}`,
      focus: i = !1,
      anchor: a,
      portal: s = !1,
      modal: c = !1,
      transition: u = !1,
      ...d
    } = e,
    f = Z(`Popover.Panel`),
    m = G(f, f.selectors.isPortalled),
    [g, S, T, O, M] = G(
      f,
      (0, Y.useCallback)(
        (e) => [
          e.popoverState,
          e.button,
          e.__demoMode,
          e.beforePanelSentinel,
          e.afterPanelSentinel,
        ],
        [],
      ),
    ),
    N = `headlessui-focus-sentinel-before-${n}`,
    P = `headlessui-focus-sentinel-after-${n}`,
    F = (0, Y.useRef)(null),
    L = ce(a),
    [R, ne] = de(L),
    re = ge();
  L && (s = !0);
  let [W, ae] = (0, Y.useState)(null),
    oe = w(F, t, L ? R : null, f.actions.setPanel, ae),
    se = K(S),
    le = K(F.current);
  p(() => (f.actions.setPanelId(r), () => f.actions.setPanelId(null)), [r, f]);
  let q = E(),
    [J, me] = C(u, W, q === null ? g === X.Open : (q & k.Open) === k.Open);
  (V(J, S, f.actions.close), pe(!T && c && J, le));
  let he = _((e) => {
    var t;
    switch (e.key) {
      case D.Escape:
        if (f.state.popoverState !== X.Open || !F.current) return;
        let n = x(F.current);
        if (n && !F.current.contains(n)) return;
        (e.preventDefault(),
          e.stopPropagation(),
          f.actions.close(),
          (t = f.state.button) == null || t.focus());
        break;
    }
  });
  ((0, Y.useEffect)(() => {
    var t;
    e.static ||
      (g === X.Closed &&
        ((t = e.unmount) == null || t) &&
        f.actions.setPanel(null));
  }, [g, e.unmount, e.static, f]),
    (0, Y.useEffect)(() => {
      if (T || !i || g !== X.Open || !F.current) return;
      let e = x(F.current);
      F.current.contains(e) || H(F.current, U.First);
    }, [T, i, F.current, g]));
  let ve = h({ open: g === X.Open, close: f.actions.refocusableClose }),
    ye = l(L ? re() : {}, {
      ref: oe,
      id: r,
      onKeyDown: he,
      onBlur:
        i && g === X.Open
          ? (e) => {
              var t, n, r, i, a;
              let o = e.relatedTarget;
              o &&
                F.current &&
                (((t = F.current) != null && t.contains(o)) ||
                  (f.actions.close(),
                  (((r = (n = O.current)?.contains) != null && r.call(n, o)) ||
                    ((a = (i = M.current)?.contains) != null &&
                      a.call(i, o))) &&
                    o.focus({ preventScroll: !0 })));
            }
          : void 0,
      tabIndex: -1,
      style: { ...d.style, ...ne, "--button-width": ie(J, S, !0).width },
      ...A(me),
    }),
    be = te(),
    xe = _(() => {
      let e = F.current;
      if (!e) return;
      function t() {
        o(be.current, {
          [B.Forwards]: () => {
            var t;
            H(e, U.First) === _e.Error &&
              ((t = f.state.afterPanelSentinel.current) == null || t.focus());
          },
          [B.Backwards]: () => {
            var e;
            (e = f.state.button) == null || e.focus({ preventScroll: !0 });
          },
        });
      }
      t();
    }),
    Se = _(() => {
      let e = F.current;
      if (!e) return;
      function t() {
        o(be.current, {
          [B.Forwards]: () => {
            if (!f.state.button) return;
            let e = ue(b(f.state.button) ?? document.body),
              t = e.indexOf(f.state.button),
              n = e.slice(0, t + 1),
              r = [...e.slice(t + 1), ...n];
            for (let e of r.slice())
              if (
                e.dataset.headlessuiFocusGuard === `true` ||
                (W != null && W.contains(e))
              ) {
                let t = r.indexOf(e);
                t !== -1 && r.splice(t, 1);
              }
            H(r, U.First, { sorted: !1 });
          },
          [B.Backwards]: () => {
            var t;
            H(e, U.Previous) === _e.Error &&
              ((t = f.state.button) == null || t.focus());
          },
        });
      }
      t();
    }),
    Ce = y();
  return Y.createElement(
    j,
    null,
    Y.createElement(
      Q.Provider,
      { value: r },
      Y.createElement(
        ee,
        { value: f.actions.refocusableClose },
        Y.createElement(
          fe,
          { enabled: s ? e.static || J : !1, ownerDocument: se },
          J &&
            m &&
            Y.createElement(z, {
              id: N,
              ref: O,
              features: I.Focusable,
              "data-headlessui-focus-guard": !0,
              as: `button`,
              type: `button`,
              onFocus: xe,
            }),
          Ce({
            ourProps: ye,
            theirProps: d,
            slot: ve,
            defaultTag: Le,
            features: Re,
            visible: J,
            name: `Popover.Panel`,
          }),
          J &&
            m &&
            Y.createElement(z, {
              id: P,
              ref: M,
              features: I.Focusable,
              "data-headlessui-focus-guard": !0,
              as: `button`,
              type: `button`,
              onFocus: Se,
            }),
        ),
      ),
    ),
  );
}
var Be = `div`;
function Ve(e, t) {
  let n = (0, Y.useRef)(null),
    r = w(n, t),
    [i, a] = (0, Y.useState)([]),
    o = _((e) => {
      a((t) => {
        let n = t.indexOf(e);
        if (n !== -1) {
          let e = t.slice();
          return (e.splice(n, 1), e);
        }
        return t;
      });
    }),
    s = _((e) => (a((t) => [...t, e]), () => o(e))),
    c = _(() => {
      var e;
      let t = b(n.current);
      if (!t) return !1;
      let r = x(n.current);
      return (e = n.current) != null && e.contains(r)
        ? !0
        : i.some(
            (e) =>
              t.getElementById(e.buttonId.current)?.contains(r) ||
              t.getElementById(e.panelId.current)?.contains(r),
          );
    }),
    l = _((e) => {
      for (let t of i) t.buttonId.current !== e && t.close();
    }),
    u = (0, Y.useMemo)(
      () => ({
        registerPopover: s,
        unregisterPopover: o,
        isFocusWithinPopoverGroup: c,
        closeOthers: l,
      }),
      [s, o, c, l],
    ),
    d = h({}),
    f = e,
    p = { ref: r },
    m = y();
  return Y.createElement(
    L,
    null,
    Y.createElement(
      De.Provider,
      { value: u },
      m({
        ourProps: p,
        theirProps: f,
        slot: d,
        defaultTag: Be,
        name: `Popover.Group`,
      }),
    ),
  );
}
var He = c(je),
  Ue = c(Ne),
  We = c(Ie),
  Ge = c(Ie),
  Ke = c(ze),
  qe = c(Ve),
  Je = Object.assign(He, {
    Button: Ue,
    Backdrop: Ge,
    Overlay: We,
    Panel: Ke,
    Group: qe,
  }),
  Ye = (0, Y.createContext)();
function Xe() {
  let e = (0, Y.useContext)(Ye);
  if (!e) throw Error(`No layout context found`);
  return e;
}
var $ = i();
function Ze({ children: e }) {
  let [t, n] = (0, Y.useState)(-99);
  return (0, $.jsx)(Ye, {
    value: { currentSectionIndex: t, setCurrentSectionIndex: n },
    children: e,
  });
}
var Qe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-logo-dark-BJK9y8fd.svg`,
  $e = [
    { name: `Overview`, path: `/counter` },
    { name: `Set up`, path: `/counter/setup` },
    { name: `FAQs`, path: `/counter/faqs` },
  ];
function et() {
  let { pathname: e } = n();
  return (0, $.jsxs)($.Fragment, {
    children: [
      (0, $.jsx)(`div`, {
        className: `sticky z-50 top-[70px] items-center justify-center bg-black hidden md:flex shadow-[0_5px_12px_-8px_rgba(0,0,0,0.05)]`,
        children: (0, $.jsxs)(`div`, {
          className: `w-[450px] bg-black flex items-center justify-between`,
          children: [
            $e.map((t, n) =>
              (0, $.jsx)(
                r,
                {
                  to: t.path,
                  children: (0, $.jsx)(`span`, {
                    className: `block px-2 py-4 text-white ${e === t.path && `font-medium border-b-2 border-white`}`,
                    children: t.name,
                  }),
                },
                n,
              ),
            ),
            (0, $.jsx)(ve, {
              appearance: `purple`,
              className: `px-6! py-1!`,
              children: (0, $.jsx)(r, {
                to: `/products/shopify-counter`,
                children: `Buy`,
              }),
            }),
          ],
        }),
      }),
      (0, $.jsx)(`div`, {
        className: `sticky z-50 top-[60px] md:hidden w-full bg-black`,
        children: (0, $.jsx)(Je, {
          children: ({ open: t }) =>
            (0, $.jsxs)(`div`, {
              className: `relative wrapper flex justify-between items-center py-2 border-b border-dark-gray focus:outline-hidden focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75`,
              children: [
                (0, $.jsx)(r, {
                  to: `/counter`,
                  children: (0, $.jsx)(`img`, {
                    src: Qe,
                    alt: `Shopify Counter`,
                    className: `block w-[154px]`,
                  }),
                }),
                (0, $.jsxs)(`div`, {
                  className: `flex items-center justify-between`,
                  children: [
                    (0, $.jsx)(Je.Button, {
                      className: `pt-2.5 pb-1.5 pl-8 pr-5`,
                      children: (0, $.jsx)(`span`, {
                        className: `inline-block text-white transition ease-in-out rotate-0 duration-200 ${t && `rotate-180`}`,
                        children: (0, $.jsx)(a, {
                          name: `chevron`,
                          className: `w-4`,
                        }),
                      }),
                    }),
                    (0, $.jsx)(ve, {
                      appearance: `purple`,
                      className: `px-6! py-1!`,
                      children: (0, $.jsx)(r, {
                        to: `/products/shopify-counter`,
                        children: `Buy`,
                      }),
                    }),
                  ],
                }),
                (0, $.jsx)(Je.Panel, {
                  className: `absolute top-[52px] left-0 right-0 max-h-60 w-full overflow-auto bg-white focus:outline-hidden shadow-[0_18px_20px_-8px_rgba(0,0,0,0.05)]`,
                  children: ({ close: t }) =>
                    (0, $.jsx)(`ul`, {
                      children: $e.map((n, i) =>
                        (0, $.jsx)(
                          `li`,
                          {
                            className: `relative cursor-default select-none py-4 mx-10 border-b border-off-white ${e === n.path && `font-medium`}`,
                            value: n,
                            children: (0, $.jsx)(r, {
                              to: n.path,
                              className: `block`,
                              onClick: () => {
                                t();
                              },
                              children: n.name,
                            }),
                          },
                          i,
                        ),
                      ),
                    }),
                }),
              ],
            }),
        }),
      }),
    ],
  });
}
function tt({ children: e }) {
  return (0, $.jsxs)(Ze, { children: [(0, $.jsx)(et, {}), e] });
}
export { Qe as n, Xe as r, tt as t };
