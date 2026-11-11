import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
var n = (e) =>
    a(e)
      ? e.document
      : o(e)
        ? e
        : (e?.ownerDocument ?? (typeof document < `u` ? document : void 0)),
  r = (e) => n(e)?.defaultView ?? (typeof window < `u` ? window : void 0);
function i(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `nodeType` in e &&
    typeof e.nodeType == `number`
  );
}
function a(e) {
  return typeof e == `object` && !!e && `window` in e && e.window === e;
}
function o(e) {
  return i(e) && e.nodeType === 9;
}
function s(e) {
  return i(e) && e.nodeType === 11 && `host` in e;
}
var c = !1;
function l() {
  return c;
}
function u(e, t) {
  if (!l()) return t && e ? e.contains(t) : !1;
  if (!e || !t) return !1;
  let n = t;
  for (; n !== null;) {
    if (n === e) return !0;
    n =
      typeof n.assignedElements != `function` && n.assignedSlot?.parentNode
        ? n.assignedSlot.parentNode
        : s(n)
          ? n.host
          : n.parentNode;
  }
  return !1;
}
var d = (e = document) => {
  if (!l()) return e.activeElement;
  let t = e.activeElement;
  for (; t && `shadowRoot` in t && t.shadowRoot?.activeElement;)
    t = t.shadowRoot.activeElement;
  return t;
};
function f(e) {
  if (l() && e.target instanceof Element && e.target.shadowRoot) {
    if (`composedPath` in e) return e.composedPath()[0] ?? null;
    if (`composedPath` in e.nativeEvent)
      return e.nativeEvent.composedPath()[0] ?? null;
  }
  return e.target;
}
function p(e) {
  if (ee()) e.focus({ preventScroll: !0 });
  else {
    let t = te(e);
    (e.focus(), ne(t));
  }
}
var m = null;
function ee() {
  if (m == null) {
    m = !1;
    try {
      document.createElement(`div`).focus({
        get preventScroll() {
          return ((m = !0), !0);
        },
      });
    } catch {}
  }
  return m;
}
function te(e) {
  let t = e.parentNode,
    n = [],
    r = document.scrollingElement || document.documentElement;
  for (; t instanceof HTMLElement && t !== r;)
    ((t.offsetHeight < t.scrollHeight || t.offsetWidth < t.scrollWidth) &&
      n.push({ element: t, scrollTop: t.scrollTop, scrollLeft: t.scrollLeft }),
      (t = t.parentNode));
  return (
    r instanceof HTMLElement &&
      n.push({ element: r, scrollTop: r.scrollTop, scrollLeft: r.scrollLeft }),
    n
  );
}
function ne(e) {
  for (let { element: t, scrollTop: n, scrollLeft: r } of e)
    ((t.scrollTop = n), (t.scrollLeft = r));
}
var h = e(t(), 1),
  re = typeof document < `u` ? h.useLayoutEffect : () => {};
function ie(e) {
  let t = e;
  return (
    (t.nativeEvent = e),
    (t.isDefaultPrevented = () => t.defaultPrevented),
    (t.isPropagationStopped = () => t.cancelBubble),
    (t.persist = () => {}),
    t
  );
}
function ae(e, t) {
  (Object.defineProperty(e, "target", { value: t }),
    Object.defineProperty(e, "currentTarget", { value: t }));
}
function oe(e) {
  let t = (0, h.useRef)({ isFocused: !1, observer: null });
  return (
    re(() => {
      let e = t.current;
      return () => {
        e.observer &&= (e.observer.disconnect(), null);
      };
    }, []),
    (0, h.useCallback)(
      (n) => {
        let r = f(n);
        if (
          r instanceof HTMLButtonElement ||
          r instanceof HTMLInputElement ||
          r instanceof HTMLTextAreaElement ||
          r instanceof HTMLSelectElement
        ) {
          t.current.isFocused = !0;
          let n = r;
          (n.addEventListener(
            `focusout`,
            (r) => {
              if (((t.current.isFocused = !1), n.disabled)) {
                let t = ie(r);
                e?.(t);
              }
              t.current.observer &&
                (t.current.observer.disconnect(), (t.current.observer = null));
            },
            { once: !0 },
          ),
            (t.current.observer = new MutationObserver(() => {
              if (t.current.isFocused && n.disabled) {
                t.current.observer?.disconnect();
                let e = n === d() ? null : d();
                (n.dispatchEvent(new FocusEvent(`blur`, { relatedTarget: e })),
                  n.dispatchEvent(
                    new FocusEvent(`focusout`, {
                      bubbles: !0,
                      relatedTarget: e,
                    }),
                  ));
              }
            })),
            t.current.observer.observe(n, {
              attributes: !0,
              attributeFilter: [`disabled`],
            }));
        }
      },
      [e],
    )
  );
}
function g(e) {
  if (typeof window > `u` || window.navigator == null) return !1;
  let t = window.navigator.userAgentData?.brands;
  return (
    (Array.isArray(t) && t.some((t) => e.test(t.brand))) ||
    e.test(window.navigator.userAgent)
  );
}
function _(e) {
  return (
    typeof window < `u` &&
    window.navigator != null &&
    e.test(
      window.navigator.userAgentData?.platform || window.navigator.platform,
    )
  );
}
function v(e) {
  let t = null;
  return () => ((t ??= e()), t);
}
var y = v(function () {
    return _(/^Mac/i);
  }),
  se = v(function () {
    return _(/^iPhone/i);
  }),
  ce = v(function () {
    return _(/^iPad/i) || (y() && navigator.maxTouchPoints > 1);
  }),
  le = v(function () {
    return se() || ce();
  }),
  b = v(function () {
    return g(/AppleWebKit/i) && (le() || !ue());
  }),
  ue = v(function () {
    return g(/Chrome|CriOS|CrMo/i);
  }),
  de = v(function () {
    return g(/Android/i);
  }),
  fe = v(function () {
    return g(/(Firefox|FxiOS)/i);
  });
function pe(e) {
  return e.pointerType === `` && e.isTrusted
    ? !0
    : de() && e.pointerType
      ? e.type === `click` && e.buttons === 1
      : e.detail === 0 && !e.pointerType;
}
function x(e, t, n = !0) {
  let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t;
  !b() &&
    fe() &&
    window.event?.type?.startsWith(`key`) &&
    e.target === `_blank` &&
    (y() ? (r = !0) : (i = !0));
  let s =
    b() && y() && !ce()
      ? new KeyboardEvent(`keydown`, {
          keyIdentifier: `Enter`,
          metaKey: r,
          ctrlKey: i,
          altKey: a,
          shiftKey: o,
        })
      : new MouseEvent(`click`, {
          metaKey: r,
          ctrlKey: i,
          altKey: a,
          shiftKey: o,
          detail: 1,
          bubbles: !0,
          cancelable: !0,
        });
  ((x.isOpening = n), p(e), e.dispatchEvent(s), (x.isOpening = !1));
}
x.isOpening = !1;
var S = null,
  C = new Set(),
  w = new Map(),
  T = !1,
  E = !1,
  me = { Tab: !0, Escape: !0 };
function D(e, t) {
  for (let n of C) n(e, t);
}
function he(e) {
  return !(
    e.metaKey ||
    (!y() && e.altKey) ||
    e.ctrlKey ||
    e.key === `Control` ||
    e.key === `Shift` ||
    e.key === `Meta`
  );
}
function O(e) {
  ((T = !0), !x.isOpening && he(e) && ((S = `keyboard`), D(`keyboard`, e)));
}
function k(e) {
  ((S = `pointer`),
    `pointerType` in e && e.pointerType,
    (e.type === `mousedown` || e.type === `pointerdown`) &&
      ((T = !0), D(`pointer`, e)));
}
function ge(e) {
  !x.isOpening && pe(e) && ((T = !0), (S = `virtual`));
}
function _e(e) {
  let t = r(f(e)),
    i = n(f(e));
  f(e) === t ||
    f(e) === i ||
    !e.isTrusted ||
    (!T && !E && ((S = `virtual`), D(`virtual`, e)), (T = !1), (E = !1));
}
function ve() {
  ((T = !1), (E = !0));
}
function A(e) {
  if (typeof window > `u` || typeof document > `u`) return;
  let t = r(e),
    i = n(e);
  if (w.get(t)) return;
  let a = t.HTMLElement.prototype.focus;
  (Reflect.defineProperty(t.HTMLElement.prototype, "focus", {
    configurable: !0,
    writable: !0,
    value: function () {
      ((T = !0), a.apply(this, arguments));
    },
  }),
    i.addEventListener(`keydown`, O, !0),
    i.addEventListener(`keyup`, O, !0),
    i.addEventListener(`click`, ge, !0),
    t.addEventListener(`focus`, _e, !0),
    t.addEventListener(`blur`, ve, !1),
    typeof PointerEvent < `u` &&
      (i.addEventListener(`pointerdown`, k, !0),
      i.addEventListener(`pointermove`, k, !0),
      i.addEventListener(`pointerup`, k, !0)),
    t.addEventListener(
      `beforeunload`,
      () => {
        j(e);
      },
      { once: !0 },
    ),
    w.set(t, { focus: a }));
}
var j = (e, t) => {
  let i = r(e),
    a = n(e);
  (t && a.removeEventListener(`DOMContentLoaded`, t),
    w.has(i) &&
      (Reflect.defineProperty(i.HTMLElement.prototype, "focus", {
        configurable: !0,
        writable: !0,
        value: w.get(i).focus,
      }),
      a.removeEventListener(`keydown`, O, !0),
      a.removeEventListener(`keyup`, O, !0),
      a.removeEventListener(`click`, ge, !0),
      i.removeEventListener(`focus`, _e, !0),
      i.removeEventListener(`blur`, ve, !1),
      typeof PointerEvent < `u` &&
        (a.removeEventListener(`pointerdown`, k, !0),
        a.removeEventListener(`pointermove`, k, !0),
        a.removeEventListener(`pointerup`, k, !0)),
      w.delete(i)));
};
function ye(e) {
  let t = n(e),
    r;
  return (
    t.readyState === `loading`
      ? ((r = () => {
          A(e);
        }),
        t.addEventListener(`DOMContentLoaded`, r))
      : A(e),
    () => j(e, r)
  );
}
typeof document < `u` && ye();
function M() {
  return S !== `pointer`;
}
var be = new Set([
  `checkbox`,
  `radio`,
  `range`,
  `color`,
  `file`,
  `image`,
  `button`,
  `submit`,
  `reset`,
]);
function xe(e, t, i) {
  let a = i ? f(i) : void 0,
    o = n(a),
    s = r(a),
    c = s === void 0 ? HTMLInputElement : s.HTMLInputElement,
    l = s === void 0 ? HTMLTextAreaElement : s.HTMLTextAreaElement,
    u = s === void 0 ? HTMLElement : s.HTMLElement,
    p = s === void 0 ? KeyboardEvent : s.KeyboardEvent,
    m = d(o);
  return (
    (e =
      e ||
      (m instanceof c && !be.has(m.type)) ||
      m instanceof l ||
      (m instanceof u && m.isContentEditable)),
    !(e && t === `keyboard` && i instanceof p && !me[i.key])
  );
}
function Se(e, t, n) {
  (A(),
    (0, h.useEffect)(() => {
      if (n?.enabled === !1) return;
      let t = (t, r) => {
        xe(!!n?.isTextInput, t, r) && e(M());
      };
      return (
        C.add(t),
        () => {
          C.delete(t);
        }
      );
    }, t));
}
function Ce(e) {
  let { isDisabled: t, onFocus: r, onBlur: i, onFocusChange: a } = e,
    o = (0, h.useCallback)(
      (e) => {
        if (f(e) === e.currentTarget) return (i && i(e), a && a(!1), !0);
      },
      [i, a],
    ),
    s = oe(o),
    c = (0, h.useCallback)(
      (e) => {
        let t = f(e),
          i = n(t),
          o = i ? d(i) : d();
        t === e.currentTarget && t === o && (r && r(e), a && a(!0), s(e));
      },
      [a, r, s],
    );
  return {
    focusProps: {
      onFocus: !t && (r || a || i) ? c : void 0,
      onBlur: !t && (i || a) ? o : void 0,
    },
  };
}
function N() {
  let e = (0, h.useRef)(new Map()),
    t = (0, h.useCallback)((t, n, r, i) => {
      let a = i?.once
        ? (...t) => {
            (e.current.delete(r), r(...t));
          }
        : r;
      (e.current.set(r, { type: n, eventTarget: t, fn: a, options: i }),
        t.addEventListener(n, a, i));
    }, []),
    n = (0, h.useCallback)((t, n, r, i) => {
      let a = e.current.get(r)?.fn || r;
      (t.removeEventListener(n, a, i), e.current.delete(r));
    }, []),
    r = (0, h.useCallback)(() => {
      e.current.forEach((e, t) => {
        n(e.eventTarget, e.type, t, e.options);
      });
    }, [n]);
  return (
    (0, h.useEffect)(() => r, [r]),
    {
      addGlobalListener: t,
      removeGlobalListener: n,
      removeAllGlobalListeners: r,
    }
  );
}
function we(e) {
  let {
      isDisabled: t,
      onBlurWithin: r,
      onFocusWithin: i,
      onFocusWithinChange: a,
    } = e,
    o = (0, h.useRef)({ isFocusWithin: !1 }),
    { addGlobalListener: s, removeAllGlobalListeners: c } = N(),
    l = (0, h.useCallback)(
      (e) => {
        u(e.currentTarget, f(e)) &&
          o.current.isFocusWithin &&
          !u(e.currentTarget, e.relatedTarget) &&
          ((o.current.isFocusWithin = !1), c(), r && r(e), a && a(!1));
      },
      [r, a, o, c],
    ),
    p = oe(l),
    m = (0, h.useCallback)(
      (e) => {
        if (!u(e.currentTarget, f(e))) return;
        let t = f(e),
          r = n(t),
          c = d(r);
        if (!o.current.isFocusWithin && c === t) {
          (i && i(e), a && a(!0), (o.current.isFocusWithin = !0), p(e));
          let t = e.currentTarget;
          s(
            r,
            `focus`,
            (e) => {
              let n = f(e);
              if (o.current.isFocusWithin && !u(t, n)) {
                let e = new r.defaultView.FocusEvent(`blur`, {
                  relatedTarget: n,
                });
                ae(e, t);
                let i = ie(e);
                l(i);
              }
            },
            { capture: !0 },
          );
        }
      },
      [i, a, p, s, l],
    );
  return t
    ? { focusWithinProps: { onFocus: void 0, onBlur: void 0 } }
    : { focusWithinProps: { onFocus: m, onBlur: l } };
}
function Te(e = {}) {
  let { autoFocus: t = !1, isTextInput: n, within: r } = e,
    i = (0, h.useRef)({ isFocused: !1, isFocusVisible: t || M() }),
    [a, o] = (0, h.useState)(!1),
    [s, c] = (0, h.useState)(
      () => i.current.isFocused && i.current.isFocusVisible,
    ),
    l = (0, h.useCallback)(
      () => c(i.current.isFocused && i.current.isFocusVisible),
      [],
    ),
    u = (0, h.useCallback)(
      (e) => {
        ((i.current.isFocused = e),
          (i.current.isFocusVisible = M()),
          o(e),
          l());
      },
      [l],
    );
  Se(
    (e) => {
      ((i.current.isFocusVisible = e), l());
    },
    [n, a],
    { enabled: a, isTextInput: n },
  );
  let { focusProps: d } = Ce({ isDisabled: r, onFocusChange: u }),
    { focusWithinProps: f } = we({ isDisabled: !r, onFocusWithinChange: u });
  return { isFocused: a, isFocusVisible: s, focusProps: r ? f : d };
}
var P = !1,
  F = 0;
function Ee() {
  ((P = !0),
    setTimeout(() => {
      P = !1;
    }, 500));
}
function I(e) {
  e.pointerType === `touch` && Ee();
}
function De() {
  let e = n(null);
  if (e !== void 0)
    return (
      F === 0 &&
        typeof PointerEvent < `u` &&
        e.addEventListener(`pointerup`, I),
      F++,
      () => {
        (F--,
          !(F > 0) &&
            typeof PointerEvent < `u` &&
            e.removeEventListener(`pointerup`, I));
      }
    );
}
function Oe(e) {
  let { onHoverStart: t, onHoverChange: r, onHoverEnd: i, isDisabled: a } = e,
    [o, s] = (0, h.useState)(!1),
    c = (0, h.useRef)({
      isHovered: !1,
      ignoreEmulatedMouseEvents: !1,
      pointerType: ``,
      target: null,
    }).current;
  (0, h.useEffect)(De, []);
  let { addGlobalListener: l, removeAllGlobalListeners: d } = N(),
    { hoverProps: p, triggerHoverEnd: m } = (0, h.useMemo)(() => {
      let e = (e, i) => {
          if (
            ((c.pointerType = i),
            a || i === `touch` || c.isHovered || !u(e.currentTarget, f(e)))
          )
            return;
          c.isHovered = !0;
          let d = e.currentTarget;
          ((c.target = d),
            l(
              n(f(e)),
              `pointerover`,
              (e) => {
                c.isHovered &&
                  c.target &&
                  !u(c.target, f(e)) &&
                  o(e, e.pointerType);
              },
              { capture: !0 },
            ),
            t && t({ type: `hoverstart`, target: d, pointerType: i }),
            r && r(!0),
            s(!0));
        },
        o = (e, t) => {
          let n = c.target;
          ((c.pointerType = ``),
            (c.target = null),
            !(t === `touch` || !c.isHovered || !n) &&
              ((c.isHovered = !1),
              d(),
              i && i({ type: `hoverend`, target: n, pointerType: t }),
              r && r(!1),
              s(!1)));
        },
        p = {};
      return (
        typeof PointerEvent < `u` &&
          ((p.onPointerEnter = (t) => {
            (P && t.pointerType === `mouse`) || e(t, t.pointerType);
          }),
          (p.onPointerLeave = (e) => {
            !a && u(e.currentTarget, f(e)) && o(e, e.pointerType);
          })),
        { hoverProps: p, triggerHoverEnd: o }
      );
    }, [t, r, i, a, c, l, d]);
  return (
    (0, h.useEffect)(() => {
      a && m({ currentTarget: c.target }, c.pointerType);
    }, [a]),
    { hoverProps: p, isHovered: o }
  );
}
var ke = Object.defineProperty,
  Ae = (e, t, n) =>
    t in e
      ? ke(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
      : (e[t] = n),
  L = (e, t, n) => (Ae(e, typeof t == `symbol` ? t : t + ``, n), n),
  R = new (class {
    constructor() {
      (L(this, `current`, this.detect()),
        L(this, `handoffState`, `pending`),
        L(this, `currentId`, 0));
    }
    set(e) {
      this.current !== e &&
        ((this.handoffState = `pending`),
        (this.currentId = 0),
        (this.current = e));
    }
    reset() {
      this.set(this.detect());
    }
    nextId() {
      return ++this.currentId;
    }
    get isServer() {
      return this.current === `server`;
    }
    get isClient() {
      return this.current === `client`;
    }
    detect() {
      return typeof window > `u` || typeof document > `u` ? `server` : `client`;
    }
    handoff() {
      this.handoffState === `pending` && (this.handoffState = `complete`);
    }
    get isHandoffComplete() {
      return this.handoffState === `complete`;
    }
  })();
function z(e) {
  return R.isServer
    ? null
    : e == null
      ? document
      : (e?.ownerDocument ?? document);
}
function je(e) {
  return R.isServer
    ? null
    : e == null
      ? document
      : (e?.getRootNode?.call(e) ?? document);
}
function B(e) {
  return je(e)?.activeElement ?? null;
}
function Me(e) {
  return B(e) === e;
}
function Ne(e) {
  typeof queueMicrotask == `function`
    ? queueMicrotask(e)
    : Promise.resolve()
        .then(e)
        .catch((e) =>
          setTimeout(() => {
            throw e;
          }),
        );
}
function V() {
  let e = [],
    t = {
      addEventListener(e, n, r, i) {
        return (
          e.addEventListener(n, r, i),
          t.add(() => e.removeEventListener(n, r, i))
        );
      },
      requestAnimationFrame(...e) {
        let n = requestAnimationFrame(...e);
        return t.add(() => cancelAnimationFrame(n));
      },
      nextFrame(...e) {
        return t.requestAnimationFrame(() => t.requestAnimationFrame(...e));
      },
      setTimeout(...e) {
        let n = setTimeout(...e);
        return t.add(() => clearTimeout(n));
      },
      microTask(...e) {
        let n = { current: !0 };
        return (
          Ne(() => {
            n.current && e[0]();
          }),
          t.add(() => {
            n.current = !1;
          })
        );
      },
      style(e, t, n) {
        let r = e.style.getPropertyValue(t);
        return (
          Object.assign(e.style, { [t]: n }),
          this.add(() => {
            Object.assign(e.style, { [t]: r });
          })
        );
      },
      group(e) {
        let t = V();
        return (e(t), this.add(() => t.dispose()));
      },
      add(t) {
        return (
          e.includes(t) || e.push(t),
          () => {
            let n = e.indexOf(t);
            if (n >= 0) for (let t of e.splice(n, 1)) t();
          }
        );
      },
      dispose() {
        for (let t of e.splice(0)) t();
      },
    };
  return t;
}
function H() {
  let [e] = (0, h.useState)(V);
  return ((0, h.useEffect)(() => () => e.dispose(), [e]), e);
}
var U = (e, t) => {
  R.isServer ? (0, h.useEffect)(e, t) : (0, h.useLayoutEffect)(e, t);
};
function Pe(e) {
  let t = (0, h.useRef)(e);
  return (
    U(() => {
      t.current = e;
    }, [e]),
    t
  );
}
var W = function (e) {
  let t = Pe(e);
  return h.useCallback((...e) => t.current(...e), [t]);
};
function Fe(e) {
  let t = e.width / 2,
    n = e.height / 2;
  return {
    top: e.clientY - n,
    right: e.clientX + t,
    bottom: e.clientY + n,
    left: e.clientX - t,
  };
}
function Ie(e, t) {
  return !(
    !e ||
    !t ||
    e.right < t.left ||
    e.left > t.right ||
    e.bottom < t.top ||
    e.top > t.bottom
  );
}
function Le({ disabled: e = !1 } = {}) {
  let t = (0, h.useRef)(null),
    [n, r] = (0, h.useState)(!1),
    i = H(),
    a = W(() => {
      ((t.current = null), r(!1), i.dispose());
    }),
    o = W((e) => {
      if ((i.dispose(), t.current === null)) {
        ((t.current = e.currentTarget), r(!0));
        {
          let n = z(e.currentTarget);
          (i.addEventListener(n, `pointerup`, a, !1),
            i.addEventListener(
              n,
              `pointermove`,
              (e) => {
                if (t.current) {
                  let n = Fe(e);
                  r(Ie(n, t.current.getBoundingClientRect()));
                }
              },
              !1,
            ),
            i.addEventListener(n, `pointercancel`, a, !1));
        }
      }
    });
  return {
    pressed: n,
    pressProps: e ? {} : { onPointerDown: o, onPointerUp: a, onClick: a },
  };
}
function Re(e) {
  return (0, h.useMemo)(() => e, Object.values(e));
}
function G(...e) {
  return Array.from(
    new Set(e.flatMap((e) => (typeof e == `string` ? e.split(` `) : []))),
  )
    .filter(Boolean)
    .join(` `);
}
function K(e, t, ...n) {
  if (e in t) {
    let r = t[e];
    return typeof r == `function` ? r(...n) : r;
  }
  let r = Error(
    `Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(
      t,
    )
      .map((e) => `"${e}"`)
      .join(`, `)}.`,
  );
  throw (Error.captureStackTrace && Error.captureStackTrace(r, K), r);
}
var ze = ((e) => (
    (e[(e.None = 0)] = `None`),
    (e[(e.RenderStrategy = 1)] = `RenderStrategy`),
    (e[(e.Static = 2)] = `Static`),
    e
  ))(ze || {}),
  Be = ((e) => (
    (e[(e.Unmount = 0)] = `Unmount`),
    (e[(e.Hidden = 1)] = `Hidden`),
    e
  ))(Be || {});
function Ve() {
  let e = Ue();
  return (0, h.useCallback)((t) => He({ mergeRefs: e, ...t }), [e]);
}
function He({
  ourProps: e,
  theirProps: t,
  slot: n,
  defaultTag: r,
  features: i,
  visible: a = !0,
  name: o,
  mergeRefs: s,
}) {
  s ??= We;
  let c = Ge(t, e);
  if (a) return q(c, n, r, o, s);
  let l = i ?? 0;
  if (l & 2) {
    let { static: e = !1, ...t } = c;
    if (e) return q(t, n, r, o, s);
  }
  if (l & 1) {
    let { unmount: e = !0, ...t } = c;
    return K(+!e, {
      0() {
        return null;
      },
      1() {
        return q({ ...t, hidden: !0, style: { display: `none` } }, n, r, o, s);
      },
    });
  }
  return q(c, n, r, o, s);
}
function q(e, t = {}, n, r, i) {
  let {
      as: a = n,
      children: o,
      refName: s = `ref`,
      ...c
    } = Y(e, [`unmount`, `static`]),
    l = e.ref === void 0 ? {} : { [s]: e.ref },
    u = typeof o == `function` ? o(t) : o;
  ((u = Ye(u)),
    `className` in c &&
      c.className &&
      typeof c.className == `function` &&
      (c.className = c.className(t)),
    c[`aria-labelledby`] &&
      c[`aria-labelledby`] === c.id &&
      (c[`aria-labelledby`] = void 0));
  let d = {};
  if (t) {
    let e = !1,
      n = [];
    for (let [r, i] of Object.entries(t))
      (typeof i == `boolean` && (e = !0),
        i === !0 &&
          n.push(r.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`)));
    if (e) {
      d[`data-headlessui-state`] = n.join(` `);
      for (let e of n) d[`data-${e}`] = ``;
    }
  }
  if (X(a) && (Object.keys(J(c)).length > 0 || Object.keys(J(d)).length > 0))
    if (
      !(0, h.isValidElement)(u) ||
      (Array.isArray(u) && u.length > 1) ||
      Xe(u)
    ) {
      if (Object.keys(J(c)).length > 0)
        throw Error(
          [
            `Passing props on "Fragment"!`,
            ``,
            `The current component <${r} /> is rendering a "Fragment".`,
            `However we need to passthrough the following props:`,
            Object.keys(J(c))
              .concat(Object.keys(J(d)))
              .map((e) => `  - ${e}`).join(`
`),
            ``,
            `You can apply a few solutions:`,
            [
              'Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".',
              `Render a single element as the child so that we can forward the props onto that element.`,
            ].map((e) => `  - ${e}`).join(`
`),
          ].join(`
`),
        );
    } else {
      let e = u.props?.className,
        t =
          typeof e == `function`
            ? (...t) => G(e(...t), c.className)
            : G(e, c.className),
        n = t ? { className: t } : {},
        r = Ge(u.props, J(Y(c, [`ref`])));
      for (let e in d) e in r && delete d[e];
      return (0, h.cloneElement)(
        u,
        Object.assign({}, r, d, l, { ref: i(Je(u), l.ref) }, n),
      );
    }
  return (0, h.createElement)(
    a,
    Object.assign({}, Y(c, [`ref`]), !X(a) && l, !X(a) && d),
    u,
  );
}
function Ue() {
  let e = (0, h.useRef)([]),
    t = (0, h.useCallback)((t) => {
      for (let n of e.current)
        n != null && (typeof n == `function` ? n(t) : (n.current = t));
    }, []);
  return (...n) => {
    if (!n.every((e) => e == null)) return ((e.current = n), t);
  };
}
function We(...e) {
  return e.every((e) => e == null)
    ? void 0
    : (t) => {
        for (let n of e)
          n != null && (typeof n == `function` ? n(t) : (n.current = t));
      };
}
function Ge(...e) {
  if (e.length === 0) return {};
  if (e.length === 1) return e[0];
  let t = {},
    n = {};
  for (let r of e)
    for (let e in r)
      e.startsWith(`on`) && typeof r[e] == `function`
        ? (n[e] ?? (n[e] = []), n[e].push(r[e]))
        : (t[e] = r[e]);
  if (t.disabled || t[`aria-disabled`])
    for (let e in n)
      /^(on(?:Click|Pointer|Mouse|Key)(?:Down|Up|Press)?)$/.test(e) &&
        (n[e] = [(e) => e?.preventDefault?.call(e)]);
  for (let e in n)
    Object.assign(t, {
      [e](t, ...r) {
        let i = n[e];
        for (let e of i) {
          if (
            (t instanceof Event || t?.nativeEvent instanceof Event) &&
            t.defaultPrevented
          )
            return;
          e(t, ...r);
        }
      },
    });
  return t;
}
function Ke(...e) {
  if (e.length === 0) return {};
  if (e.length === 1) return e[0];
  let t = {},
    n = {};
  for (let r of e)
    for (let e in r)
      e.startsWith(`on`) && typeof r[e] == `function`
        ? (n[e] ?? (n[e] = []), n[e].push(r[e]))
        : (t[e] = r[e]);
  for (let e in n)
    Object.assign(t, {
      [e](...t) {
        let r = n[e];
        for (let e of r) e?.(...t);
      },
    });
  return t;
}
function qe(e) {
  return Object.assign((0, h.forwardRef)(e), {
    displayName: e.displayName ?? e.name,
  });
}
function J(e) {
  let t = Object.assign({}, e);
  for (let e in t) t[e] === void 0 && delete t[e];
  return t;
}
function Y(e, t = []) {
  let n = Object.assign({}, e);
  for (let e of t) e in n && delete n[e];
  return n;
}
function Je(e) {
  return `19.2.8`.split(`.`)[0] >= `19` ? e.props.ref : e.ref;
}
function Ye(e) {
  if (e != null && e.$$typeof === Symbol.for(`react.lazy`)) {
    let t = e._payload;
    if (t != null && t.status === `fulfilled`) return Ye(t.value);
  }
  return e;
}
function X(e) {
  return e === h.Fragment || e === Symbol.for(`react.fragment`);
}
function Xe(e) {
  return X(e.type);
}
function Ze(e) {
  return typeof e != `object` || !e ? !1 : `nodeType` in e;
}
function Z(e) {
  return Ze(e) && `tagName` in e;
}
function Q(e) {
  return Z(e) && `accessKey` in e;
}
function Qe(e) {
  return Z(e) && `tabIndex` in e;
}
function $e(e) {
  return Z(e) && `style` in e;
}
function et(e) {
  return Q(e) && e.nodeName === `IFRAME`;
}
function tt(e) {
  return Q(e) && e.nodeName === `INPUT`;
}
function nt(e) {
  return Q(e) && e.nodeName === `LABEL`;
}
function rt(e) {
  return Q(e) && e.nodeName === `FIELDSET`;
}
function it(e) {
  return Q(e) && e.nodeName === `LEGEND`;
}
function at(e) {
  return Z(e)
    ? e.matches(
        `a[href],audio[controls],button,details,embed,iframe,img[usemap],input:not([type="hidden"]),label,select,textarea,video[controls]`,
      )
    : !1;
}
function ot(e) {
  let t = e.parentElement,
    n = null;
  for (; t && !rt(t);) (it(t) && (n = t), (t = t.parentElement));
  let r = t?.getAttribute(`disabled`) === ``;
  return r && st(n) ? !1 : r;
}
function st(e) {
  if (!e) return !1;
  let t = e.previousElementSibling;
  for (; t !== null;) {
    if (it(t)) return !1;
    t = t.previousElementSibling;
  }
  return !0;
}
var ct = Symbol();
function lt(e, t = !0) {
  return Object.assign(e, { [ct]: t });
}
function ut(...e) {
  let t = (0, h.useRef)(e);
  (0, h.useEffect)(() => {
    t.current = e;
  }, [e]);
  let n = W((e) => {
    for (let n of t.current)
      n != null && (typeof n == `function` ? n(e) : (n.current = e));
  });
  return e.every((e) => e == null || e?.[ct]) ? void 0 : n;
}
var dt = ((e) => (
    (e.Space = ` `),
    (e.Enter = `Enter`),
    (e.Escape = `Escape`),
    (e.Backspace = `Backspace`),
    (e.Delete = `Delete`),
    (e.ArrowLeft = `ArrowLeft`),
    (e.ArrowUp = `ArrowUp`),
    (e.ArrowRight = `ArrowRight`),
    (e.ArrowDown = `ArrowDown`),
    (e.Home = `Home`),
    (e.End = `End`),
    (e.PageUp = `PageUp`),
    (e.PageDown = `PageDown`),
    (e.Tab = `Tab`),
    e
  ))(dt || {}),
  ft = (0, h.createContext)(() => {});
function pt({ value: e, children: t }) {
  return h.createElement(ft.Provider, { value: e }, t);
}
function mt(e, t) {
  return (0, h.useMemo)(() => {
    if (e.type) return e.type;
    let n = e.as ?? `button`;
    if (
      (typeof n == `string` && n.toLowerCase() === `button`) ||
      (t?.tagName === `BUTTON` && !t.hasAttribute(`type`))
    )
      return `button`;
  }, [e.type, e.as, t]);
}
function ht(e = 0) {
  let [t, n] = (0, h.useState)(e);
  return {
    flags: t,
    setFlag: (0, h.useCallback)((e) => n(e), []),
    addFlag: (0, h.useCallback)((e) => n((t) => t | e), []),
    hasFlag: (0, h.useCallback)((e) => (t & e) === e, [t]),
    removeFlag: (0, h.useCallback)((e) => n((t) => t & ~e), []),
    toggleFlag: (0, h.useCallback)((e) => n((t) => t ^ e), []),
  };
}
typeof process < `u` &&
  typeof globalThis < `u` &&
  typeof Element < `u` &&
  (process == null ? void 0 : {})?.NODE_ENV === `test` &&
  (Element == null ? void 0 : Element.prototype)?.getAnimations === void 0 &&
  (Element.prototype.getAnimations = function () {
    return (
      console.warn(
        [
          "Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.",
          "Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.",
          ``,
          `Example usage:`,
          "```js",
          `import { mockAnimationsApi } from 'jsdom-testing-mocks'`,
          `mockAnimationsApi()`,
          "```",
        ].join(`
`),
      ),
      []
    );
  });
var gt = ((e) => (
  (e[(e.None = 0)] = `None`),
  (e[(e.Closed = 1)] = `Closed`),
  (e[(e.Enter = 2)] = `Enter`),
  (e[(e.Leave = 4)] = `Leave`),
  e
))(gt || {});
function _t(e) {
  let t = {};
  for (let n in e) e[n] === !0 && (t[`data-${n}`] = ``);
  return t;
}
function vt(e, t, n, r) {
  let [i, a] = (0, h.useState)(n),
    { hasFlag: o, addFlag: s, removeFlag: c } = ht(e && i ? 3 : 0),
    l = (0, h.useRef)(!1),
    u = (0, h.useRef)(!1);
  return (
    U(() => {
      var i;
      if (e) {
        if ((n && a(!0), !t)) {
          n && s(3);
          return;
        }
        return (
          (i = r?.start) == null || i.call(r, n),
          yt(t, {
            inFlight: l,
            prepare() {
              (u.current ? (u.current = !1) : (u.current = l.current),
                (l.current = !0),
                !u.current && (n ? (s(3), c(4)) : (s(4), c(2))));
            },
            run() {
              u.current ? (n ? (c(3), s(4)) : (c(4), s(3))) : n ? c(1) : s(1);
            },
            done() {
              var e;
              (u.current && St(t)) ||
                ((l.current = !1),
                c(7),
                n || a(!1),
                (e = r?.end) == null || e.call(r, n));
            },
          })
        );
      }
    }, [e, n, t, H()]),
    e
      ? [
          i,
          { closed: o(1), enter: o(2), leave: o(4), transition: o(2) || o(4) },
        ]
      : [
          n,
          { closed: void 0, enter: void 0, leave: void 0, transition: void 0 },
        ]
  );
}
function yt(e, { prepare: t, run: n, done: r, inFlight: i }) {
  let a = V();
  return (
    xt(e, { prepare: t, inFlight: i }),
    a.nextFrame(() => {
      (n(),
        a.requestAnimationFrame(() => {
          a.add(bt(e, r));
        }));
    }),
    a.dispose
  );
}
function bt(e, t) {
  let n = V();
  if (!e) return n.dispose;
  let r = !1;
  n.add(() => {
    r = !0;
  });
  let i =
    e.getAnimations?.call(e).filter((e) => e instanceof CSSTransition) ?? [];
  return i.length === 0
    ? (t(), n.dispose)
    : (Promise.allSettled(i.map((e) => e.finished)).then(() => {
        r || t();
      }),
      n.dispose);
}
function xt(e, { inFlight: t, prepare: n }) {
  if (t != null && t.current) {
    n();
    return;
  }
  let r = e.style.transition;
  ((e.style.transition = `none`),
    n(),
    e.offsetHeight,
    (e.style.transition = r));
}
function St(e) {
  return (e.getAnimations?.call(e) ?? []).some(
    (e) => e instanceof CSSTransition && e.playState !== `finished`,
  );
}
var $ = (0, h.createContext)(null);
$.displayName = `OpenClosedContext`;
var Ct = ((e) => (
  (e[(e.Open = 1)] = `Open`),
  (e[(e.Closed = 2)] = `Closed`),
  (e[(e.Closing = 4)] = `Closing`),
  (e[(e.Opening = 8)] = `Opening`),
  e
))(Ct || {});
function wt() {
  return (0, h.useContext)($);
}
function Tt({ value: e, children: t }) {
  return h.createElement($.Provider, { value: e }, t);
}
function Et({ children: e }) {
  return h.createElement($.Provider, { value: null }, e);
}
export {
  K as A,
  Me as B,
  ze as C,
  qe as D,
  Ke as E,
  Pe as F,
  Oe as G,
  z as H,
  U as I,
  Te as K,
  H as L,
  Re as M,
  Le as N,
  X as O,
  W as P,
  V as R,
  h as S,
  Ve as T,
  je as U,
  B as V,
  R as W,
  Q as _,
  vt as a,
  Z as b,
  pt as c,
  ut as d,
  ot as f,
  nt as g,
  tt as h,
  wt as i,
  G as j,
  J as k,
  dt as l,
  Qe as m,
  Ct as n,
  _t as o,
  at as p,
  Et as r,
  mt as s,
  Tt as t,
  lt as u,
  Ze as v,
  Be as w,
  et as x,
  $e as y,
  Ne as z,
};
