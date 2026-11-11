import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import {
  A as n,
  C as r,
  D as i,
  E as a,
  G as o,
  H as s,
  K as c,
  M as l,
  N as u,
  O as d,
  P as f,
  S as p,
  T as m,
  a as h,
  c as g,
  d as _,
  f as v,
  i as y,
  l as b,
  m as x,
  n as S,
  o as C,
  r as w,
  s as T,
  t as E,
  u as D,
} from "./open-closed-B5aNRfSZ.js";
var O = e(t(), 1),
  k =
    O.startTransition ??
    function (e) {
      e();
    },
  A = ((e) => ((e[(e.Open = 0)] = `Open`), (e[(e.Closed = 1)] = `Closed`), e))(
    A || {},
  ),
  j = ((e) => (
    (e[(e.ToggleDisclosure = 0)] = `ToggleDisclosure`),
    (e[(e.CloseDisclosure = 1)] = `CloseDisclosure`),
    (e[(e.SetButtonId = 2)] = `SetButtonId`),
    (e[(e.SetPanelId = 3)] = `SetPanelId`),
    (e[(e.SetButtonElement = 4)] = `SetButtonElement`),
    (e[(e.SetPanelElement = 5)] = `SetPanelElement`),
    e
  ))(j || {}),
  M = {
    0: (e) => ({ ...e, disclosureState: n(e.disclosureState, { 0: 1, 1: 0 }) }),
    1: (e) => (e.disclosureState === 1 ? e : { ...e, disclosureState: 1 }),
    2(e, t) {
      return e.buttonId === t.buttonId ? e : { ...e, buttonId: t.buttonId };
    },
    3(e, t) {
      return e.panelId === t.panelId ? e : { ...e, panelId: t.panelId };
    },
    4(e, t) {
      return e.buttonElement === t.element
        ? e
        : { ...e, buttonElement: t.element };
    },
    5(e, t) {
      return e.panelElement === t.element
        ? e
        : { ...e, panelElement: t.element };
    },
  },
  N = (0, O.createContext)(null);
N.displayName = `DisclosureContext`;
function P(e) {
  let t = (0, O.useContext)(N);
  if (t === null) {
    let t = Error(`<${e} /> is missing a parent <Disclosure /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(t, P), t);
  }
  return t;
}
var F = (0, O.createContext)(null);
F.displayName = `DisclosureAPIContext`;
function I(e) {
  let t = (0, O.useContext)(F);
  if (t === null) {
    let t = Error(`<${e} /> is missing a parent <Disclosure /> component.`);
    throw (Error.captureStackTrace && Error.captureStackTrace(t, I), t);
  }
  return t;
}
var L = (0, O.createContext)(null);
L.displayName = `DisclosurePanelContext`;
function R() {
  return (0, O.useContext)(L);
}
function z(e, t) {
  return n(t.type, M, e, t);
}
var B = O.Fragment;
function V(e, t) {
  let { defaultOpen: r = !1, ...i } = e,
    a = (0, O.useRef)(null),
    o = _(
      t,
      D(
        (e) => {
          a.current = e;
        },
        e.as === void 0 || d(e.as),
      ),
    ),
    c = (0, O.useReducer)(z, {
      disclosureState: +!r,
      buttonElement: null,
      panelElement: null,
      buttonId: null,
      panelId: null,
    }),
    [{ disclosureState: u, buttonId: p }, h] = c,
    v = f((e) => {
      h({ type: 1 });
      let t = s(a.current);
      !t ||
        !p ||
        (e
          ? x(e)
            ? e
            : `current` in e && x(e.current)
              ? e.current
              : t.getElementById(p)
          : t.getElementById(p)
        )?.focus();
    }),
    y = (0, O.useMemo)(() => ({ close: v }), [v]),
    b = l({ open: u === 0, close: v }),
    C = { ref: o },
    w = m();
  return O.createElement(
    N.Provider,
    { value: c },
    O.createElement(
      F.Provider,
      { value: y },
      O.createElement(
        g,
        { value: v },
        O.createElement(
          E,
          { value: n(u, { 0: S.Open, 1: S.Closed }) },
          w({
            ourProps: C,
            theirProps: i,
            slot: b,
            defaultTag: B,
            name: `Disclosure`,
          }),
        ),
      ),
    ),
  );
}
var H = `button`;
function U(e, t) {
  let n = (0, p.useId)(),
    {
      id: r = `headlessui-disclosure-button-${n}`,
      disabled: i = !1,
      autoFocus: s = !1,
      ...d
    } = e,
    [h, g] = P(`Disclosure.Button`),
    y = R(),
    x = y !== null && y === h.panelId,
    S = _(
      (0, O.useRef)(null),
      t,
      f((e) => {
        if (!x) return g({ type: 4, element: e });
      }),
    );
  (0, O.useEffect)(() => {
    if (!x)
      return (
        g({ type: 2, buttonId: r }),
        () => {
          g({ type: 2, buttonId: null });
        }
      );
  }, [r, g, x]);
  let C = f((e) => {
      var t;
      if (x) {
        if (h.disclosureState === 1) return;
        switch (e.key) {
          case b.Space:
          case b.Enter:
            (e.preventDefault(),
              e.stopPropagation(),
              g({ type: 0 }),
              (t = h.buttonElement) == null || t.focus());
            break;
        }
      } else
        switch (e.key) {
          case b.Space:
          case b.Enter:
            (e.preventDefault(), e.stopPropagation(), g({ type: 0 }));
            break;
        }
    }),
    w = f((e) => {
      switch (e.key) {
        case b.Space:
          e.preventDefault();
          break;
      }
    }),
    E = f((e) => {
      var t;
      v(e.currentTarget) ||
        i ||
        (x
          ? (g({ type: 0 }), (t = h.buttonElement) == null || t.focus())
          : g({ type: 0 }));
    }),
    { isFocusVisible: D, focusProps: k } = c({ autoFocus: s }),
    { isHovered: A, hoverProps: j } = o({ isDisabled: i }),
    { pressed: M, pressProps: N } = u({ disabled: i }),
    F = l({
      open: h.disclosureState === 0,
      hover: A,
      active: M,
      disabled: i,
      focus: D,
      autofocus: s,
    }),
    I = T(e, h.buttonElement),
    L = a(
      x
        ? {
            ref: S,
            type: I,
            disabled: i || void 0,
            autoFocus: s,
            onKeyDown: C,
            onClick: E,
          }
        : {
            ref: S,
            id: r,
            type: I,
            "aria-expanded": h.disclosureState === 0,
            "aria-controls": h.panelElement ? h.panelId : void 0,
            disabled: i || void 0,
            autoFocus: s,
            onKeyDown: C,
            onKeyUp: w,
            onClick: E,
          },
      k,
      j,
      N,
    );
  return m()({
    ourProps: L,
    theirProps: d,
    slot: F,
    defaultTag: H,
    name: `Disclosure.Button`,
  });
}
var W = `div`,
  G = r.RenderStrategy | r.Static;
function K(e, t) {
  let n = (0, p.useId)(),
    {
      id: r = `headlessui-disclosure-panel-${n}`,
      transition: i = !1,
      ...a
    } = e,
    [o, s] = P(`Disclosure.Panel`),
    { close: c } = I(`Disclosure.Panel`),
    [u, d] = (0, O.useState)(null),
    g = _(
      t,
      f((e) => {
        k(() => s({ type: 5, element: e }));
      }),
      d,
    );
  (0, O.useEffect)(
    () => (
      s({ type: 3, panelId: r }),
      () => {
        s({ type: 3, panelId: null });
      }
    ),
    [r, s],
  );
  let v = y(),
    [b, x] = h(
      i,
      u,
      v === null ? o.disclosureState === 0 : (v & S.Open) === S.Open,
    ),
    T = l({ open: o.disclosureState === 0, close: c }),
    E = { ref: g, id: r, ...C(x) },
    D = m();
  return O.createElement(
    w,
    null,
    O.createElement(
      L.Provider,
      { value: o.panelId },
      D({
        ourProps: E,
        theirProps: a,
        slot: T,
        defaultTag: W,
        features: G,
        visible: b,
        name: `Disclosure.Panel`,
      }),
    ),
  );
}
var q = i(V),
  J = i(U),
  Y = i(K),
  X = Object.assign(q, { Button: J, Panel: Y });
export { X as n, J as r, Y as t };
