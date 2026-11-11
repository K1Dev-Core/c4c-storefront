import { a as e, n as t, t as n } from "./rolldown-runtime-CNC7AqOf.js";
var r = n((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.iterator;
    function m(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (p && e[p]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var h = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      g = Object.assign,
      _ = {};
    function v(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = _),
        (this.updater = n || h));
    }
    ((v.prototype.isReactComponent = {}),
      (v.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`,
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (v.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }));
    function y() {}
    y.prototype = v.prototype;
    function b(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = _),
        (this.updater = n || h));
    }
    var x = (b.prototype = new y());
    ((x.constructor = b), g(x, v.prototype), (x.isPureReactComponent = !0));
    var S = Array.isArray;
    function C() {}
    var w = { H: null, A: null, T: null, S: null },
      T = Object.prototype.hasOwnProperty;
    function E(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function D(e, t) {
      return E(e.type, t, e.props);
    }
    function O(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function k(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var A = /\/+/g;
    function j(e, t) {
      return typeof e == `object` && e && e.key != null
        ? k(`` + e.key)
        : t.toString(36);
    }
    function M(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(C, C)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `rejected`), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function N(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return ((c = e._init), N(c(e._payload), r, i, a, o));
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + j(e, 0) : a),
          S(o)
            ? ((i = ``),
              c != null && (i = c.replace(A, `$&/`) + `/`),
              N(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (O(o) &&
                (o = D(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(A, `$&/`) + `/`) +
                    c,
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (S(e))
        for (var u = 0; u < e.length; u++)
          ((a = e[u]), (s = l + j(a, u)), (c += N(a, r, i, s, o)));
      else if (((u = m(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done;)
          ((a = a.value), (s = l + j(a, u++)), (c += N(a, r, i, s, o)));
      else if (s === `object`) {
        if (typeof e.then == `function`) return N(M(e), r, i, a, o);
        throw (
          (r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]`
                ? `object with keys {` + Object.keys(e).join(`, `) + `}`
                : r) +
              `). If you meant to render a collection of children, use an array instead.`,
          )
        );
      }
      return c;
    }
    function P(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        N(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function F(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (t) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 1), (e._result = t));
            },
            function (t) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 2), (e._result = t));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var ee =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      I = {
        map: P,
        forEach: function (e, t, n) {
          P(
            e,
            function () {
              t.apply(this, arguments);
            },
            n,
          );
        },
        count: function (e) {
          var t = 0;
          return (
            P(e, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (e) {
          return (
            P(e, function (e) {
              return e;
            }) || []
          );
        },
        only: function (e) {
          if (!O(e))
            throw Error(
              `React.Children.only expected to receive a single React element child.`,
            );
          return e;
        },
      };
    ((e.Activity = f),
      (e.Children = I),
      (e.Component = v),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = b),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return w.H.useMemoCache(e);
        },
      }),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `The argument must be a React element, but you passed ` + e + `.`,
          );
        var r = g({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !T.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return E(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            T.call(t, r) &&
              r !== `key` &&
              r !== `__self` &&
              r !== `__source` &&
              (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps)
          for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return E(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = O),
      (e.lazy = function (e) {
        return { $$typeof: d, _payload: { _status: -1, _result: e }, _init: F };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = function (e) {
        var t = w.T,
          n = {};
        w.T = n;
        try {
          var r = e(),
            i = w.S;
          (i !== null && i(n, r),
            typeof r == `object` &&
              r &&
              typeof r.then == `function` &&
              r.then(C, ee));
        } catch (e) {
          ee(e);
        } finally {
          (t !== null && n.types !== null && (t.types = n.types), (w.T = t));
        }
      }),
      (e.unstable_useCacheRefresh = function () {
        return w.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return w.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return w.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return w.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return w.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return w.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return w.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return w.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return w.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return w.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return w.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return w.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return w.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return w.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return w.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return w.H.useRef(e);
      }),
      (e.useState = function (e) {
        return w.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return w.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return w.H.useTransition();
      }),
      (e.version = `19.2.8`));
  }),
  i = n((e, t) => {
    t.exports = r();
  }),
  a,
  o,
  s,
  c,
  l = t(() => {
    ((a = `modulepreload`),
      (o = function (e) {
        return `/__shopify/oxygen-v2/25850/10228/21102/4993751/` + e;
      }),
      (s = {}),
      (c = function (e, t, n) {
        let r = Promise.resolve();
        if (t && t.length > 0) {
          let e = document.getElementsByTagName(`link`),
            i = document.querySelector(`meta[property=csp-nonce]`),
            c = i?.nonce || i?.getAttribute(`nonce`);
          function l(e) {
            return Promise.all(
              e.map((e) =>
                Promise.resolve(e).then(
                  (e) => ({ status: `fulfilled`, value: e }),
                  (e) => ({ status: `rejected`, reason: e }),
                ),
              ),
            );
          }
          function u(e) {
            return import.meta.resolve
              ? import.meta.resolve(e)
              : new URL(e, import.meta.url).href;
          }
          r = l(
            t.map((t) => {
              if (((t = o(t, n)), (t = u(t)), t in s)) return;
              s[t] = !0;
              let r = t.endsWith(`.css`);
              for (let n = e.length - 1; n >= 0; n--) {
                let i = e[n];
                if (i.href === t && (!r || i.rel === `stylesheet`)) return;
              }
              let i = document.createElement(`link`);
              if (
                ((i.rel = r ? `stylesheet` : a),
                r || (i.as = `script`),
                (i.crossOrigin = ``),
                (i.href = t),
                c && i.setAttribute(`nonce`, c),
                document.head.appendChild(i),
                r)
              )
                return new Promise((e, n) => {
                  (i.addEventListener(`load`, e),
                    i.addEventListener(`error`, () =>
                      n(Error(`Unable to preload CSS for ${t}`)),
                    ));
                });
            }),
          );
        }
        function i(e) {
          let t = new Event(`vite:preloadError`, { cancelable: !0 });
          if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
            throw e;
        }
        return r.then((t) => {
          for (let e of t || []) e.status === `rejected` && i(e.reason);
          return e().catch(i);
        });
      }));
  }),
  u = e(i(), 1);
l();
var d = (e) => {
    throw TypeError(e);
  },
  f = (e, t, n) => t.has(e) || d(`Cannot ` + n),
  p = (e, t, n) => (
    f(e, t, `read from private field`),
    n ? n.call(e) : t.get(e)
  ),
  m = (e, t, n) =>
    t.has(e)
      ? d(`Cannot add the same private member more than once`)
      : t instanceof WeakSet
        ? t.add(e)
        : t.set(e, n),
  h = (e, t, n, r) => (
    f(e, t, `write to private field`),
    r ? r.call(e, n) : t.set(e, n),
    n
  ),
  g = `popstate`;
function _(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `pathname` in e &&
    `search` in e &&
    `hash` in e &&
    `state` in e &&
    `key` in e
  );
}
function v(e = {}) {
  function t(e, t) {
    let n = t.state?.masked,
      { pathname: r, search: i, hash: a } = n || e.location;
    return C(
      ``,
      { pathname: r, search: i, hash: a },
      (t.state && t.state.usr) || null,
      (t.state && t.state.key) || `default`,
      n
        ? {
            pathname: e.location.pathname,
            search: e.location.search,
            hash: e.location.hash,
          }
        : void 0,
    );
  }
  function n(e, t) {
    return typeof t == `string` ? t : w(t);
  }
  return E(t, n, null, e);
}
function y(e, t) {
  if (e === !1 || e == null) throw Error(t);
}
function b(e, t) {
  if (!e) {
    typeof console < `u` && console.warn(t);
    try {
      throw Error(t);
    } catch {}
  }
}
function x() {
  return Math.random().toString(36).substring(2, 10);
}
function S(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.mask
      ? { pathname: e.pathname, search: e.search, hash: e.hash }
      : void 0,
  };
}
function C(e, t, n = null, r, i) {
  return {
    pathname: typeof e == `string` ? e : e.pathname,
    search: ``,
    hash: ``,
    ...(typeof t == `string` ? T(t) : t),
    state: n,
    key: (t && t.key) || r || x(),
    mask: i,
  };
}
function w({ pathname: e = `/`, search: t = ``, hash: n = `` }) {
  return (
    t && t !== `?` && (e += t.charAt(0) === `?` ? t : `?` + t),
    n && n !== `#` && (e += n.charAt(0) === `#` ? n : `#` + n),
    e
  );
}
function T(e) {
  let t = {};
  if (e) {
    let n = e.indexOf(`#`);
    n >= 0 && ((t.hash = e.substring(n)), (e = e.substring(0, n)));
    let r = e.indexOf(`?`);
    (r >= 0 && ((t.search = e.substring(r)), (e = e.substring(0, r))),
      e && (t.pathname = e));
  }
  return t;
}
function E(e, t, n, r = {}) {
  let { window: i = document.defaultView, v5Compat: a = !1 } = r,
    o = i.history,
    s = `POP`,
    c = null,
    l = u();
  l ?? ((l = 0), o.replaceState({ ...o.state, idx: l }, ``));
  function u() {
    return (o.state || { idx: null }).idx;
  }
  function d() {
    s = `POP`;
    let e = u(),
      t = e == null ? null : e - l;
    ((l = e), c && c({ action: s, location: h.location, delta: t }));
  }
  function f(e, t) {
    s = `PUSH`;
    let r = _(e) ? e : C(h.location, e, t);
    (n && n(r, e), (l = u() + 1));
    let d = S(r, l),
      f = h.createHref(r.mask || r);
    try {
      o.pushState(d, ``, f);
    } catch (e) {
      if (e instanceof DOMException && e.name === `DataCloneError`) throw e;
      i.location.assign(f);
    }
    a && c && c({ action: s, location: h.location, delta: 1 });
  }
  function p(e, t) {
    s = `REPLACE`;
    let r = _(e) ? e : C(h.location, e, t);
    (n && n(r, e), (l = u()));
    let i = S(r, l),
      d = h.createHref(r.mask || r);
    (o.replaceState(i, ``, d),
      a && c && c({ action: s, location: h.location, delta: 0 }));
  }
  function m(e) {
    return D(i, e);
  }
  let h = {
    get action() {
      return s;
    },
    get location() {
      return e(i, o);
    },
    listen(e) {
      if (c) throw Error(`A history only accepts one active listener`);
      return (
        i.addEventListener(g, d),
        (c = e),
        () => {
          (i.removeEventListener(g, d), (c = null));
        }
      );
    },
    createHref(e) {
      return t(i, e);
    },
    createURL: m,
    encodeLocation(e) {
      let t = m(e);
      return { pathname: t.pathname, search: t.search, hash: t.hash };
    },
    push: f,
    replace: p,
    go(e) {
      return o.go(e);
    },
  };
  return h;
}
function D(e, t, n = !1) {
  let r = `http://localhost`;
  (e &&
    (r = e.location.origin === `null` ? e.location.href : e.location.origin),
    y(r, `No window.location.(origin|href) available to create URL`));
  let i = typeof t == `string` ? t : w(t);
  return (
    (i = i.replace(/ $/, `%20`)),
    !n && i.startsWith(`//`) && (i = r + i),
    new URL(i, r)
  );
}
function O(e) {
  return { defaultValue: e };
}
var k,
  A = class {
    constructor(e) {
      if ((m(this, k, new Map()), e)) for (let [t, n] of e) this.set(t, n);
    }
    get(e) {
      if (p(this, k).has(e)) return p(this, k).get(e);
      if (e.defaultValue !== void 0) return e.defaultValue;
      throw Error(`No value found for context`);
    }
    set(e, t) {
      p(this, k).set(e, t);
    }
  };
k = new WeakMap();
var j = new Set([`lazy`, `caseSensitive`, `path`, `id`, `index`, `children`]);
function M(e) {
  return j.has(e);
}
var N = new Set([
  `lazy`,
  `caseSensitive`,
  `path`,
  `id`,
  `index`,
  `middleware`,
  `children`,
]);
function P(e) {
  return N.has(e);
}
function F(e) {
  return e.index === !0;
}
function ee(e, t, n = [], r = {}, i = !1) {
  return e.map((e, a) => {
    let o = [...n, String(a)],
      s = typeof e.id == `string` ? e.id : o.join(`-`);
    if (
      (y(
        e.index !== !0 || !e.children,
        `Cannot specify children on an index route`,
      ),
      y(
        i || !r[s],
        `Found a route id collision on id "${s}".  Route id's must be globally unique within Data Router usages`,
      ),
      F(e))
    ) {
      let n = { ...e, id: s };
      return ((r[s] = I(n, t(n))), n);
    } else {
      let n = { ...e, id: s, children: void 0 };
      return (
        (r[s] = I(n, t(n))),
        e.children && (n.children = ee(e.children, t, o, r, i)),
        n
      );
    }
  });
}
function I(e, t) {
  return Object.assign(e, {
    ...t,
    ...(typeof t.lazy == `object` && t.lazy != null
      ? { lazy: { ...e.lazy, ...t.lazy } }
      : {}),
  });
}
function te(e, t, n = `/`) {
  return L(e, t, n, !1);
}
function L(e, t, n, r, i) {
  let a = H((typeof t == `string` ? T(t) : t).pathname || `/`, n);
  if (a == null) return null;
  let o = i ?? re(e),
    s = null,
    c = he(a);
  for (let e = 0; s == null && e < o.length; ++e) s = fe(o[e], c, r);
  return s;
}
function ne(e, t) {
  let { route: n, pathname: r, params: i } = e;
  return {
    id: n.id,
    pathname: r,
    params: i,
    data: t[n.id],
    loaderData: t[n.id],
    handle: n.handle,
  };
}
function re(e) {
  let t = ie(e);
  return (R(t), t);
}
function ie(e, t = [], n = [], r = ``, i = !1) {
  let a = (e, a, o = i, s) => {
    let c = {
      relativePath: s === void 0 ? e.path || `` : s,
      caseSensitive: e.caseSensitive === !0,
      childrenIndex: a,
      route: e,
    };
    if (c.relativePath.startsWith(`/`)) {
      if (!c.relativePath.startsWith(r) && o) return;
      (y(
        c.relativePath.startsWith(r),
        `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (c.relativePath = c.relativePath.slice(r.length)));
    }
    let l = W([r, c.relativePath]),
      u = n.concat(c);
    (e.children &&
      e.children.length > 0 &&
      (y(
        e.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${l}".`,
      ),
      ie(e.children, t, u, l, o)),
      !(e.path == null && !e.index) &&
        t.push({ path: l, score: V(l, e.index), routesMeta: u }));
  };
  return (
    e.forEach((e, t) => {
      if (e.path === `` || !e.path?.includes(`?`)) a(e, t);
      else for (let n of ae(e.path)) a(e, t, !0, n);
    }),
    t
  );
}
function ae(e) {
  let t = e.split(`/`);
  if (t.length === 0) return [];
  let [n, ...r] = t,
    i = n.endsWith(`?`),
    a = n.replace(/\?$/, ``);
  if (r.length === 0) return i ? [a, ``] : [a];
  let o = ae(r.join(`/`)),
    s = [];
  return (
    s.push(...o.map((e) => (e === `` ? a : [a, e].join(`/`)))),
    i && s.push(...o),
    s.map((t) => (e.startsWith(`/`) && t === `` ? `/` : t))
  );
}
function R(e) {
  e.sort((e, t) =>
    e.score === t.score
      ? de(
          e.routesMeta.map((e) => e.childrenIndex),
          t.routesMeta.map((e) => e.childrenIndex),
        )
      : t.score - e.score,
  );
}
var oe = /^:[\w-]+$/,
  se = 3,
  ce = 2,
  le = 1,
  ue = 10,
  z = -2,
  B = (e) => e === `*`;
function V(e, t) {
  let n = e.split(`/`),
    r = n.length;
  return (
    n.some(B) && (r += z),
    t && (r += ce),
    n
      .filter((e) => !B(e))
      .reduce((e, t) => e + (oe.test(t) ? se : t === `` ? le : ue), r)
  );
}
function de(e, t) {
  return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function fe(e, t, n = !1) {
  let { routesMeta: r } = e,
    i = {},
    a = `/`,
    o = [];
  for (let e = 0; e < r.length; ++e) {
    let s = r[e],
      c = e === r.length - 1,
      l = a === `/` ? t : t.slice(a.length) || `/`,
      u = pe(
        { path: s.relativePath, caseSensitive: s.caseSensitive, end: c },
        l,
      ),
      d = s.route;
    if (
      (!u &&
        c &&
        n &&
        !r[r.length - 1].route.index &&
        (u = pe(
          { path: s.relativePath, caseSensitive: s.caseSensitive, end: !1 },
          l,
        )),
      !u)
    )
      return null;
    (Object.assign(i, u.params),
      o.push({
        params: i,
        pathname: W([a, u.pathname]),
        pathnameBase: Ee(W([a, u.pathnameBase])),
        route: d,
      }),
      u.pathnameBase !== `/` && (a = W([a, u.pathnameBase])));
  }
  return o;
}
function pe(e, t) {
  typeof e == `string` && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = me(e.path, e.caseSensitive, e.end),
    i = t.match(n);
  if (!i) return null;
  let a = i[0],
    o = a.replace(/(.)\/+$/, `$1`),
    s = i.slice(1);
  return {
    params: r.reduce((e, { paramName: t, isOptional: n }, r) => {
      if (t === `*`) {
        let e = s[r] || ``;
        o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, `$1`);
      }
      let i = s[r];
      return (
        n && !i ? (e[t] = void 0) : (e[t] = (i || ``).replace(/%2F/g, `/`)),
        e
      );
    }, {}),
    pathname: a,
    pathnameBase: o,
    pattern: e,
  };
}
function me(e, t = !1, n = !0) {
  b(
    e === `*` || !e.endsWith(`*`) || e.endsWith(`/*`),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, `/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, `/*`)}".`,
  );
  let r = [],
    i =
      `^` +
      e
        .replace(/\/*\*?$/, ``)
        .replace(/^\/*/, `/`)
        .replace(/[\\.*+^${}|()[\]]/g, `\\$&`)
        .replace(/\/:([\w-]+)(\?)?/g, (e, t, n, i, a) => {
          if ((r.push({ paramName: t, isOptional: n != null }), n)) {
            let t = a.charAt(i + e.length);
            return t && t !== `/` ? `/([^\\/]*)` : `(?:/([^\\/]*))?`;
          }
          return `/([^\\/]+)`;
        })
        .replace(/\/([\w-]+)\?(\/|$)/g, `(/$1)?$2`);
  return (
    e.endsWith(`*`)
      ? (r.push({ paramName: `*` }),
        (i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`))
      : n
        ? (i += `\\/*$`)
        : e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
    [new RegExp(i, t ? void 0 : `i`), r]
  );
}
function he(e) {
  try {
    return e
      .split(`/`)
      .map((e) => decodeURIComponent(e).replace(/\//g, `%2F`))
      .join(`/`);
  } catch (t) {
    return (
      b(
        !1,
        `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`,
      ),
      e
    );
  }
}
function H(e, t) {
  if (t === `/`) return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith(`/`) ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== `/` ? null : e.slice(n) || `/`;
}
function U({ basename: e, pathname: t }) {
  return t === `/` ? e : W([e, t]);
}
var ge = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  _e = (e) => ge.test(e);
function ve(e, t = `/`) {
  let {
      pathname: n,
      search: r = ``,
      hash: i = ``,
    } = typeof e == `string` ? T(e) : e,
    a;
  return (
    n
      ? ((n = we(n)),
        (a = n.startsWith(`/`) ? ye(n.substring(1), `/`) : ye(n, t)))
      : (a = t),
    { pathname: a, search: De(r), hash: Oe(i) }
  );
}
function ye(e, t) {
  let n = Te(t).split(`/`);
  return (
    e.split(`/`).forEach((e) => {
      e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e);
    }),
    n.length > 1 ? n.join(`/`) : `/`
  );
}
function be(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function xe(e) {
  return e.filter(
    (e, t) => t === 0 || (e.route.path && e.route.path.length > 0),
  );
}
function Se(e) {
  let t = xe(e);
  return t.map((e, n) => (n === t.length - 1 ? e.pathname : e.pathnameBase));
}
function Ce(e, t, n, r = !1) {
  let i;
  typeof e == `string`
    ? (i = T(e))
    : ((i = { ...e }),
      y(
        !i.pathname || !i.pathname.includes(`?`),
        be(`?`, `pathname`, `search`, i),
      ),
      y(
        !i.pathname || !i.pathname.includes(`#`),
        be(`#`, `pathname`, `hash`, i),
      ),
      y(!i.search || !i.search.includes(`#`), be(`#`, `search`, `hash`, i)));
  let a = e === `` || i.pathname === ``,
    o = a ? `/` : i.pathname,
    s;
  if (o == null) s = n;
  else {
    let e = t.length - 1;
    if (!r && o.startsWith(`..`)) {
      let t = o.split(`/`);
      for (; t[0] === `..`;) (t.shift(), --e);
      i.pathname = t.join(`/`);
    }
    s = e >= 0 ? t[e] : `/`;
  }
  let c = ve(i, s),
    l = o && o !== `/` && o.endsWith(`/`),
    u = (a || o === `.`) && n.endsWith(`/`);
  return (!c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`), c);
}
var we = (e) => e.replace(/\/\/+/g, `/`),
  W = (e) => we(e.join(`/`)),
  Te = (e) => e.replace(/\/+$/, ``),
  Ee = (e) => Te(e).replace(/^\/*/, `/`),
  De = (e) => (!e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e),
  Oe = (e) => (!e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e),
  ke = class {
    constructor(e, t) {
      ((this.type = `DataWithResponseInit`),
        (this.data = e),
        (this.init = t || null));
    }
  };
function Ae(e, t) {
  return new ke(e, typeof t == `number` ? { status: t } : t);
}
var je = (e, t = 302) => {
    let n = t;
    typeof n == `number`
      ? (n = { status: n })
      : n.status === void 0 && (n.status = 302);
    let r = new Headers(n.headers);
    return (r.set(`Location`, e), new Response(null, { ...n, headers: r }));
  },
  G = class {
    constructor(e, t, n, r = !1) {
      ((this.status = e),
        (this.statusText = t || ``),
        (this.internal = r),
        n instanceof Error
          ? ((this.data = n.toString()), (this.error = n))
          : (this.data = n));
    }
  };
function Me(e) {
  return (
    e != null &&
    typeof e.status == `number` &&
    typeof e.statusText == `string` &&
    typeof e.internal == `boolean` &&
    `data` in e
  );
}
function Ne(e) {
  return W(e.map((e) => e.route.path).filter(Boolean)) || `/`;
}
var Pe =
  typeof window < `u` &&
  window.document !== void 0 &&
  window.document.createElement !== void 0;
function Fe(e, t) {
  let n = e;
  if (typeof n != `string` || !ge.test(n))
    return { absoluteURL: void 0, isExternal: !1, to: n };
  let r = n,
    i = !1;
  if (Pe)
    try {
      let e = new URL(window.location.href),
        r = n.startsWith(`//`) ? new URL(e.protocol + n) : new URL(n),
        a = H(r.pathname, t);
      r.origin === e.origin && a != null
        ? (n = a + r.search + r.hash)
        : (i = !0);
    } catch {
      b(
        !1,
        `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: r, isExternal: i, to: n };
}
var Ie = Symbol(`Uninstrumented`);
function Le(e, t) {
  let n = {
    lazy: [],
    "lazy.loader": [],
    "lazy.action": [],
    "lazy.middleware": [],
    middleware: [],
    loader: [],
    action: [],
  };
  e.forEach((e) =>
    e({
      id: t.id,
      index: t.index,
      path: t.path,
      instrument(e) {
        let t = Object.keys(n);
        for (let r of t) e[r] && n[r].push(e[r]);
      },
    }),
  );
  let r = {};
  if (typeof t.lazy == `function` && n.lazy.length > 0) {
    let e = K(n.lazy, t.lazy, () => void 0);
    e && (r.lazy = e);
  }
  if (typeof t.lazy == `object`) {
    let e = t.lazy;
    [`middleware`, `loader`, `action`].forEach((t) => {
      let i = e[t],
        a = n[`lazy.${t}`];
      if (typeof i == `function` && a.length > 0) {
        let e = K(a, i, () => void 0);
        e && (r.lazy = Object.assign(r.lazy || {}, { [t]: e }));
      }
    });
  }
  return (
    [`loader`, `action`].forEach((e) => {
      let i = t[e];
      if (typeof i == `function` && n[e].length > 0) {
        let t = i[Ie] ?? i,
          a = K(n[e], t, (...e) => Be(e[0]));
        a &&
          (e === `loader` && t.hydrate === !0 && (a.hydrate = !0),
          (a[Ie] = t),
          (r[e] = a));
      }
    }),
    t.middleware &&
      t.middleware.length > 0 &&
      n.middleware.length > 0 &&
      (r.middleware = t.middleware.map((e) => {
        let t = e[Ie] ?? e,
          r = K(n.middleware, t, (...e) => Be(e[0]));
        return r ? ((r[Ie] = t), r) : e;
      })),
    r
  );
}
function Re(e, t) {
  let n = { navigate: [], fetch: [] };
  if (
    (t.forEach((e) =>
      e({
        instrument(e) {
          let t = Object.keys(e);
          for (let r of t) e[r] && n[r].push(e[r]);
        },
      }),
    ),
    n.navigate.length > 0)
  ) {
    let t = e.navigate[Ie] ?? e.navigate,
      r = K(n.navigate, t, (...t) => {
        let [n, r] = t;
        return {
          to: typeof n == `number` || typeof n == `string` ? n : n ? w(n) : `.`,
          ...Ve(e, r ?? {}),
        };
      });
    r && ((r[Ie] = t), (e.navigate = r));
  }
  if (n.fetch.length > 0) {
    let t = e.fetch[Ie] ?? e.fetch,
      r = K(n.fetch, t, (...t) => {
        let [n, , r, i] = t;
        return { href: r ?? `.`, fetcherKey: n, ...Ve(e, i ?? {}) };
      });
    r && ((r[Ie] = t), (e.fetch = r));
  }
  return e;
}
function K(e, t, n) {
  return e.length === 0
    ? null
    : async (...r) => {
        let i = await ze(e, n(...r), () => t(...r), e.length - 1);
        if (i.type === `error`) throw i.value;
        return i.value;
      };
}
async function ze(e, t, n, r) {
  let i = e[r],
    a;
  if (i) {
    let o,
      s = async () => (
        o
          ? console.error(
              `You cannot call instrumented handlers more than once`,
            )
          : (o = ze(e, t, n, r - 1)),
        (a = await o),
        y(a, `Expected a result`),
        a.type === `error` && a.value instanceof Error
          ? { status: `error`, error: a.value }
          : { status: `success`, error: void 0 }
      );
    try {
      await i(s, t);
    } catch (e) {
      console.error(`An instrumentation function threw an error:`, e);
    }
    (o || (await s()), await o);
  } else
    try {
      a = { type: `success`, value: await n() };
    } catch (e) {
      a = { type: `error`, value: e };
    }
  return (
    a || {
      type: `error`,
      value: Error(`No result assigned in instrumentation chain.`),
    }
  );
}
function Be(e) {
  let { request: t, context: n, params: r, pattern: i } = e;
  return { request: He(t), params: { ...r }, pattern: i, context: Ue(n) };
}
function Ve(e, t) {
  return {
    currentUrl: w(e.state.location),
    ...(`formMethod` in t ? { formMethod: t.formMethod } : {}),
    ...(`formEncType` in t ? { formEncType: t.formEncType } : {}),
    ...(`formData` in t ? { formData: t.formData } : {}),
    ...(`body` in t ? { body: t.body } : {}),
  };
}
function He(e) {
  return {
    method: e.method,
    url: e.url,
    headers: { get: (...t) => e.headers.get(...t) },
  };
}
function Ue(e) {
  if (Ge(e)) {
    let t = { ...e };
    return (Object.freeze(t), t);
  } else return { get: (t) => e.get(t) };
}
var We = Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);
function Ge(e) {
  if (typeof e != `object` || !e) return !1;
  let t = Object.getPrototypeOf(e);
  return (
    t === Object.prototype ||
    t === null ||
    Object.getOwnPropertyNames(t).sort().join(`\0`) === We
  );
}
var Ke = [`POST`, `PUT`, `PATCH`, `DELETE`],
  qe = new Set(Ke),
  Je = [`GET`, ...Ke],
  Ye = new Set(Je),
  Xe = new Set([301, 302, 303, 307, 308]),
  Ze = new Set([307, 308]),
  Qe = {
    state: `idle`,
    location: void 0,
    matches: void 0,
    historyAction: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  $e = {
    state: `idle`,
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  et = { state: `unblocked`, proceed: void 0, reset: void 0, location: void 0 },
  tt = (e) => ({ hasErrorBoundary: !!e.hasErrorBoundary }),
  nt = `remix-router-transitions`,
  rt = Symbol(`ResetLoaderData`),
  it,
  at,
  ot,
  st,
  ct = class {
    constructor(e) {
      (m(this, it),
        m(this, at),
        m(this, ot),
        m(this, st),
        h(this, it, e),
        h(this, at, re(e)));
    }
    get stableRoutes() {
      return p(this, it);
    }
    get activeRoutes() {
      return p(this, ot) ?? p(this, it);
    }
    get branches() {
      return p(this, st) ?? p(this, at);
    }
    get hasHMRRoutes() {
      return p(this, ot) != null;
    }
    setRoutes(e) {
      (h(this, it, e), h(this, at, re(e)));
    }
    setHmrRoutes(e) {
      (h(this, ot, e), h(this, st, re(e)));
    }
    commitHmrRoutes() {
      p(this, ot) &&
        (h(this, it, p(this, ot)),
        h(this, at, p(this, st)),
        h(this, ot, void 0),
        h(this, st, void 0));
    }
  };
((it = new WeakMap()),
  (at = new WeakMap()),
  (ot = new WeakMap()),
  (st = new WeakMap()));
function lt(e) {
  let t = e.window ? e.window : typeof window < `u` ? window : void 0,
    n =
      t !== void 0 &&
      t.document !== void 0 &&
      t.document.createElement !== void 0;
  y(
    e.routes.length > 0,
    `You must provide a non-empty routes array to createRouter`,
  );
  let r = e.hydrationRouteProperties || [],
    i = e.mapRouteProperties || tt,
    a = i;
  if (e.instrumentations) {
    let t = e.instrumentations;
    a = (e) => ({ ...i(e), ...Le(t.map((e) => e.route).filter(Boolean), e) });
  }
  let o = {},
    s = new ct(ee(e.routes, a, void 0, o)),
    c = e.basename || `/`;
  c.startsWith(`/`) || (c = `/${c}`);
  let l = e.dataStrategy || Et,
    u = { ...e.future },
    d = null,
    f = new Set(),
    p = null,
    m = null,
    h = null,
    g = null,
    _ = e.hydrationData != null,
    v = L(s.activeRoutes, e.history.location, c, !1, s.branches),
    x = !1,
    S = null,
    w,
    E;
  if (v == null && !e.patchRoutesOnNavigation) {
    let t = q(404, { pathname: e.history.location.pathname }),
      { matches: n, route: r } = Yt(s.activeRoutes);
    ((w = !0), (E = !w), (v = n), (S = { [r.id]: t }));
  } else if (
    (v &&
      !e.hydrationData &&
      nt(v, s.activeRoutes, e.history.location.pathname).active &&
      (v = null),
    !v)
  ) {
    ((w = !1), (E = !w), (v = []));
    let t = nt(null, s.activeRoutes, e.history.location.pathname);
    t.active && t.matches && ((x = !0), (v = t.matches));
  } else if (v.some((e) => e.route.lazy)) ((w = !1), (E = !w));
  else if (!v.some((e) => mt(e.route))) ((w = !0), (E = !w));
  else {
    let t = e.hydrationData ? e.hydrationData.loaderData : null,
      n = e.hydrationData ? e.hydrationData.errors : null,
      r = v;
    if (n) {
      let e = v.findIndex((e) => n[e.route.id] !== void 0);
      r = r.slice(0, e + 1);
    }
    ((E = !1),
      (w = !0),
      r.forEach((e) => {
        let r = ht(e.route, t, n);
        ((E ||= r.renderFallback), (w &&= !r.shouldLoad));
      }));
  }
  let O,
    k = {
      historyAction: e.history.action,
      location: e.history.location,
      matches: v,
      initialized: w,
      renderFallback: E,
      navigation: Qe,
      restoreScrollPosition: e.hydrationData == null && null,
      preventScrollReset: !1,
      revalidation: `idle`,
      loaderData: (e.hydrationData && e.hydrationData.loaderData) || {},
      actionData: (e.hydrationData && e.hydrationData.actionData) || null,
      errors: (e.hydrationData && e.hydrationData.errors) || S,
      fetchers: new Map(),
      blockers: new Map(),
    },
    j = `POP`,
    M = null,
    N = !1,
    P,
    F = !1,
    I = new Map(),
    te = null,
    re = !1,
    ie = !1,
    ae = new Set(),
    R = new Map(),
    oe = 0,
    se = -1,
    ce = new Map(),
    le = new Set(),
    ue = new Map(),
    z = new Map(),
    B = new Set(),
    V = new Map(),
    de,
    fe = null;
  function pe() {
    if (
      ((d = e.history.listen(({ action: t, location: n, delta: r }) => {
        if (de) {
          (de(), (de = void 0));
          return;
        }
        b(
          V.size === 0 || r != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.",
        );
        let i = Ge({
          currentLocation: k.location,
          nextLocation: n,
          historyAction: t,
        });
        if (i && r != null) {
          let t = new Promise((e) => {
            de = e;
          });
          (e.history.go(r * -1),
            We(i, {
              state: `blocked`,
              location: n,
              proceed() {
                (We(i, {
                  state: `proceeding`,
                  proceed: void 0,
                  reset: void 0,
                  location: n,
                }),
                  t.then(() => e.history.go(r)));
              },
              reset() {
                let e = new Map(k.blockers);
                (e.set(i, et), U({ blockers: e }));
              },
            }),
            M?.resolve(),
            (M = null));
          return;
        }
        return be(t, n);
      })),
      n)
    ) {
      vn(t, I);
      let e = () => yn(t, I);
      (t.addEventListener(`pagehide`, e),
        (te = () => t.removeEventListener(`pagehide`, e)));
    }
    return (
      k.initialized || be(`POP`, k.location, { initialHydration: !0 }),
      O
    );
  }
  function me() {
    (d && d(),
      te && te(),
      f.clear(),
      P && P.abort(),
      k.fetchers.forEach((e, t) => Fe(k.fetchers, t)),
      k.blockers.forEach((e, t) => Ue(t)));
  }
  function he(e) {
    if ((f.add(e), p)) {
      let { newErrors: t } = p;
      ((p = null),
        e(k, {
          deletedFetchers: [],
          newErrors: t,
          viewTransitionOpts: void 0,
          flushSync: !1,
        }));
    }
    return () => f.delete(e);
  }
  function U(e, t = {}) {
    ((e.matches &&= e.matches.map((e) => {
      let t = o[e.route.id],
        n = e.route;
      return n.element !== t.element ||
        n.errorElement !== t.errorElement ||
        n.hydrateFallbackElement !== t.hydrateFallbackElement
        ? { ...e, route: t }
        : e;
    })),
      (k = { ...k, ...e }));
    let n = [],
      r = [];
    (k.fetchers.forEach((e, t) => {
      e.state === `idle` && (B.has(t) ? n.push(t) : r.push(t));
    }),
      B.forEach((e) => {
        !k.fetchers.has(e) && !R.has(e) && n.push(e);
      }),
      f.size === 0 && (p = { newErrors: e.errors ?? null }),
      [...f].forEach((r) =>
        r(k, {
          deletedFetchers: n,
          newErrors: e.errors ?? null,
          viewTransitionOpts: t.viewTransitionOpts,
          flushSync: t.flushSync === !0,
        }),
      ),
      n.forEach((e) => Fe(k.fetchers, e)),
      r.forEach((e) => k.fetchers.delete(e)));
  }
  function ge(t, n, { flushSync: r } = {}) {
    let i =
        k.actionData != null &&
        k.navigation.formMethod != null &&
        Y(k.navigation.formMethod) &&
        k.navigation.state === `loading` &&
        t.state?._isRedirect !== !0,
      a;
    a = n.actionData
      ? Object.keys(n.actionData).length > 0
        ? n.actionData
        : null
      : i
        ? k.actionData
        : null;
    let o = n.loaderData
        ? Kt(k.loaderData, n.loaderData, n.matches || [], n.errors)
        : k.loaderData,
      c = k.blockers;
    c.size > 0 && ((c = new Map(c)), c.forEach((e, t) => c.set(t, et)));
    let l = !re && Xe(t, n.matches || k.matches),
      u =
        N === !0 ||
        (k.navigation.formMethod != null &&
          Y(k.navigation.formMethod) &&
          t.state?._isRedirect !== !0);
    (s.commitHmrRoutes(),
      re ||
        j === `POP` ||
        (j === `PUSH`
          ? e.history.push(t, t.state)
          : j === `REPLACE` && e.history.replace(t, t.state)));
    let d;
    if (j === `POP`) {
      let e = I.get(k.location.pathname);
      e && e.has(t.pathname)
        ? (d = { currentLocation: k.location, nextLocation: t })
        : I.has(t.pathname) &&
          (d = { currentLocation: t, nextLocation: k.location });
    } else if (F) {
      let e = I.get(k.location.pathname);
      (e
        ? e.add(t.pathname)
        : ((e = new Set([t.pathname])), I.set(k.location.pathname, e)),
        (d = { currentLocation: k.location, nextLocation: t }));
    }
    (U(
      {
        ...n,
        actionData: a,
        loaderData: o,
        historyAction: j,
        location: t,
        initialized: !0,
        renderFallback: !1,
        navigation: Qe,
        revalidation: `idle`,
        restoreScrollPosition: l,
        preventScrollReset: u,
        blockers: c,
      },
      { viewTransitionOpts: d, flushSync: r === !0 },
    ),
      (j = `POP`),
      (N = !1),
      (F = !1),
      (re = !1),
      (ie = !1),
      M?.resolve(),
      (M = null),
      fe?.resolve(),
      (fe = null));
  }
  async function ve(t, n) {
    if ((M?.resolve(), (M = null), typeof t == `number`)) {
      M ||= bn();
      let n = M.promise;
      return (e.history.go(t), n);
    }
    let {
        path: r,
        submission: i,
        error: a,
      } = ft(
        !1,
        dt(k.location, k.matches, c, t, n?.fromRouteId, n?.relative),
        n,
      ),
      o;
    n?.mask &&
      (o = {
        pathname: ``,
        search: ``,
        hash: ``,
        ...(typeof n.mask == `string`
          ? T(n.mask)
          : { ...k.location.mask, ...n.mask }),
      });
    let s = k.location,
      l = C(s, r, n && n.state, void 0, o);
    l = { ...l, ...e.history.encodeLocation(l) };
    let u = n && n.replace != null ? n.replace : void 0,
      d = `PUSH`;
    u === !0
      ? (d = `REPLACE`)
      : u === !1 ||
        (i != null &&
          Y(i.formMethod) &&
          i.formAction === k.location.pathname + k.location.search &&
          (d = `REPLACE`));
    let f =
        n && `preventScrollReset` in n ? n.preventScrollReset === !0 : void 0,
      p = (n && n.flushSync) === !0,
      m = Ge({ currentLocation: s, nextLocation: l, historyAction: d });
    if (m) {
      We(m, {
        state: `blocked`,
        location: l,
        proceed() {
          (We(m, {
            state: `proceeding`,
            proceed: void 0,
            reset: void 0,
            location: l,
          }),
            ve(t, n));
        },
        reset() {
          let e = new Map(k.blockers);
          (e.set(m, et), U({ blockers: e }));
        },
      });
      return;
    }
    await be(d, l, {
      submission: i,
      pendingError: a,
      preventScrollReset: f,
      replace: n && n.replace,
      enableViewTransition: n && n.viewTransition,
      flushSync: p,
      callSiteDefaultShouldRevalidate: n && n.defaultShouldRevalidate,
    });
  }
  function ye() {
    ((fe ||= bn()), Ae(), U({ revalidation: `loading` }));
    let e = fe.promise;
    return k.navigation.state === `submitting`
      ? e
      : k.navigation.state === `idle`
        ? (be(k.historyAction, k.location, {
            startUninterruptedRevalidation: !0,
          }),
          e)
        : (be(j || k.historyAction, k.navigation.location, {
            overrideNavigation: k.navigation,
            enableViewTransition: F === !0,
          }),
          e);
  }
  async function be(t, n, r) {
    (P && P.abort(),
      (P = null),
      (j = t),
      (re = (r && r.startUninterruptedRevalidation) === !0),
      Ye(k.location, k.matches),
      (N = (r && r.preventScrollReset) === !0),
      (F = (r && r.enableViewTransition) === !0));
    let i = s.activeRoutes,
      a =
        r?.initialHydration && k.matches && k.matches.length > 0 && !x
          ? k.matches
          : L(i, n, c, !1, s.branches),
      o = (r && r.flushSync) === !0;
    if (
      a &&
      k.initialized &&
      !ie &&
      Qt(k.location, n) &&
      !(r && r.submission && Y(r.submission.formMethod))
    ) {
      ge(n, { matches: a }, { flushSync: o });
      return;
    }
    let l = nt(a, i, n.pathname);
    if ((l.active && l.matches && (a = l.matches), !a)) {
      let { error: e, notFoundMatches: t, route: r } = Ke(n.pathname);
      ge(
        n,
        { matches: t, loaderData: {}, errors: { [r.id]: e } },
        { flushSync: o },
      );
      return;
    }
    let u =
      r && r.overrideNavigation
        ? { ...r.overrideNavigation, matches: a, historyAction: t }
        : void 0;
    P = new AbortController();
    let d = Bt(e.history, n, P.signal, r && r.submission),
      f = e.getContext ? await e.getContext() : new A(),
      p;
    if (r && r.pendingError)
      p = [Jt(a).route.id, { type: `error`, error: r.pendingError }];
    else if (r && r.submission && Y(r.submission.formMethod)) {
      let i = await xe(
        d,
        n,
        r.submission,
        a,
        t,
        f,
        l.active,
        r && r.initialHydration === !0,
        { replace: r.replace, flushSync: o },
      );
      if (i.shortCircuited) return;
      if (i.pendingActionResult) {
        let [e, t] = i.pendingActionResult;
        if (J(t) && Me(t.error) && t.error.status === 404) {
          ((P = null),
            ge(n, {
              matches: i.matches,
              loaderData: {},
              errors: { [e]: t.error },
            }));
          return;
        }
      }
      ((a = i.matches || a),
        (p = i.pendingActionResult),
        (u = pn(n, a, t, r.submission)),
        (o = !1),
        (l.active = !1),
        (d = Bt(e.history, d.url, d.signal)));
    }
    let {
      shortCircuited: m,
      matches: h,
      loaderData: g,
      errors: _,
      workingFetchers: v,
    } = await Se(
      d,
      n,
      a,
      t,
      f,
      l.active,
      u,
      r && r.submission,
      r && r.fetcherSubmission,
      r && r.replace,
      r && r.initialHydration === !0,
      o,
      p,
      r && r.callSiteDefaultShouldRevalidate,
    );
    m ||
      ((P = null),
      ge(n, {
        matches: h || a,
        ...qt(p),
        loaderData: g,
        errors: _,
        ...(v ? { fetchers: v } : {}),
      }));
  }
  async function xe(t, n, i, l, u, d, f, p, m = {}) {
    if (
      (Ae(),
      U({ navigation: mn(n, l, u, i) }, { flushSync: m.flushSync === !0 }),
      f)
    ) {
      let e = await rt(l, n.pathname, t.signal);
      if (e.type === `aborted`) return { shortCircuited: !0 };
      if (e.type === `error`) {
        if (e.partialMatches.length === 0) {
          let { matches: t, route: n } = Yt(s.activeRoutes);
          return {
            matches: t,
            pendingActionResult: [n.id, { type: `error`, error: e.error }],
          };
        }
        let t = Jt(e.partialMatches).route.id;
        return {
          matches: e.partialMatches,
          pendingActionResult: [t, { type: `error`, error: e.error }],
        };
      } else if (e.matches) l = e.matches;
      else {
        let { notFoundMatches: e, error: t, route: r } = Ke(n.pathname);
        return {
          matches: e,
          pendingActionResult: [r.id, { type: `error`, error: t }],
        };
      }
    }
    let h,
      g = dn(l, n);
    if (!g.route.action && !g.route.lazy)
      h = {
        type: `error`,
        error: q(405, {
          method: t.method,
          pathname: n.pathname,
          routeId: g.route.id,
        }),
      };
    else {
      let e = await Oe(t, n, Mt(a, o, t, n, l, g, p ? [] : r, d), d, null);
      if (((h = e[g.route.id]), !h)) {
        for (let t of l)
          if (e[t.route.id]) {
            h = e[t.route.id];
            break;
          }
      }
      if (t.signal.aborted) return { shortCircuited: !0 };
    }
    if (rn(h)) {
      let n;
      return (
        (n =
          m && m.replace != null
            ? m.replace
            : zt(
                h.response.headers.get(`Location`),
                new URL(t.url),
                c,
                e.history,
              ) ===
              k.location.pathname + k.location.search),
        await De(t, h, !0, { submission: i, replace: n }),
        { shortCircuited: !0 }
      );
    }
    if (J(h)) {
      let e = Jt(l, g.route.id);
      return (
        (m && m.replace) !== !0 && (j = `PUSH`),
        { matches: l, pendingActionResult: [e.route.id, h, g.route.id] }
      );
    }
    return { matches: l, pendingActionResult: [g.route.id, h] };
  }
  async function Se(t, n, i, l, u, d, f, p, m, h, g, _, v, y) {
    let b = f || pn(n, i, l, p),
      x = p || m || fn(b),
      S = !re && !g;
    if (d) {
      if (S) {
        let e = Ce(v);
        U(
          { navigation: b, ...(e === void 0 ? {} : { actionData: e }) },
          { flushSync: _ },
        );
      }
      let e = await rt(i, n.pathname, t.signal);
      if (e.type === `aborted`) return { shortCircuited: !0 };
      if (e.type === `error`) {
        if (e.partialMatches.length === 0) {
          let { matches: t, route: n } = Yt(s.activeRoutes);
          return { matches: t, loaderData: {}, errors: { [n.id]: e.error } };
        }
        let t = Jt(e.partialMatches).route.id;
        return {
          matches: e.partialMatches,
          loaderData: {},
          errors: { [t]: e.error },
        };
      } else if (e.matches) i = e.matches;
      else {
        let { error: e, notFoundMatches: t, route: r } = Ke(n.pathname);
        return { matches: t, loaderData: {}, errors: { [r.id]: e } };
      }
    }
    let C = s.activeRoutes,
      { dsMatches: w, revalidatingFetchers: T } = pt(
        t,
        u,
        a,
        o,
        e.history,
        k,
        i,
        x,
        n,
        g ? [] : r,
        g === !0,
        ie,
        ae,
        B,
        ue,
        le,
        C,
        c,
        e.patchRoutesOnNavigation != null,
        s.branches,
        v,
        y,
      );
    if (
      ((se = ++oe),
      !e.dataStrategy &&
        !w.some((e) => e.shouldLoad) &&
        !w.some((e) => e.route.middleware && e.route.middleware.length > 0) &&
        T.length === 0)
    ) {
      let e = new Map(k.fetchers),
        t = Be(e);
      return (
        ge(
          n,
          {
            matches: i,
            loaderData: {},
            errors: v && J(v[1]) ? { [v[0]]: v[1].error } : null,
            ...qt(v),
            ...(t ? { fetchers: e } : {}),
          },
          { flushSync: _ },
        ),
        { shortCircuited: !0 }
      );
    }
    if (S) {
      let e = {};
      if (!d) {
        e.navigation = b;
        let t = Ce(v);
        t !== void 0 && (e.actionData = t);
      }
      (T.length > 0 && (e.fetchers = we(T)), U(e, { flushSync: _ }));
    }
    T.forEach((e) => {
      (K(e.key), e.controller && R.set(e.key, e.controller));
    });
    let E = () => T.forEach((e) => K(e.key));
    P && P.signal.addEventListener(`abort`, E);
    let { loaderResults: D, fetcherResults: O } = await ke(w, T, t, n, u);
    if (t.signal.aborted) return { shortCircuited: !0 };
    (P && P.signal.removeEventListener(`abort`, E),
      T.forEach((e) => R.delete(e.key)));
    let A = Xt(D);
    if (A)
      return (
        await De(t, A.result, !0, { replace: h }),
        { shortCircuited: !0 }
      );
    if (((A = Xt(O)), A))
      return (
        le.add(A.key),
        await De(t, A.result, !0, { replace: h }),
        { shortCircuited: !0 }
      );
    let j = new Map(k.fetchers),
      { loaderData: M, errors: N } = Gt(k, i, D, v, T, O, j);
    g && k.errors && (N = { ...k.errors, ...N });
    let F = Be(j),
      ee = Ve(se, j),
      I = F || ee || T.length > 0;
    return {
      matches: i,
      loaderData: M,
      errors: N,
      ...(I ? { workingFetchers: j } : {}),
    };
  }
  function Ce(e) {
    if (e && !J(e[1])) return { [e[0]]: e[1].data };
    if (k.actionData)
      return Object.keys(k.actionData).length === 0 ? null : k.actionData;
  }
  function we(e) {
    let t = new Map(k.fetchers);
    return (
      e.forEach((e) => {
        let n = t.get(e.key),
          r = hn(void 0, n ? n.data : void 0);
        t.set(e.key, r);
      }),
      t
    );
  }
  async function W(t, n, r, i) {
    K(t);
    let a = (i && i.flushSync) === !0,
      o = s.activeRoutes,
      l = dt(k.location, k.matches, c, r, n, i?.relative),
      u = L(o, l, c, !1, s.branches),
      d = nt(u, o, l);
    if ((d.active && d.matches && (u = d.matches), !u)) {
      G(t, n, q(404, { pathname: l }), { flushSync: a });
      return;
    }
    let { path: f, submission: p, error: m } = ft(!0, l, i);
    if (m) {
      G(t, n, m, { flushSync: a });
      return;
    }
    let h = e.getContext ? await e.getContext() : new A(),
      g = (i && i.preventScrollReset) === !0;
    if (p && Y(p.formMethod)) {
      await Te(
        t,
        n,
        f,
        u,
        h,
        d.active,
        a,
        g,
        p,
        i && i.defaultShouldRevalidate,
      );
      return;
    }
    (ue.set(t, { routeId: n, path: f }),
      await Ee(t, n, f, u, h, d.active, a, g, p));
  }
  async function Te(t, n, i, l, u, d, f, p, m, h) {
    (Ae(), ue.delete(t), je(t, gn(m, k.fetchers.get(t)), { flushSync: f }));
    let g = new AbortController(),
      _ = Bt(e.history, i, g.signal, m);
    if (d) {
      let e = await rt(l, new URL(_.url).pathname, _.signal, t);
      if (e.type === `aborted`) return;
      if (e.type === `error`) {
        G(t, n, e.error, { flushSync: f });
        return;
      } else if (e.matches) l = e.matches;
      else {
        G(t, n, q(404, { pathname: i }), { flushSync: f });
        return;
      }
    }
    let v = dn(l, i);
    if (!v.route.action && !v.route.lazy) {
      G(t, n, q(405, { method: m.formMethod, pathname: i, routeId: n }), {
        flushSync: f,
      });
      return;
    }
    R.set(t, g);
    let b = oe,
      x = Mt(a, o, _, i, l, v, r, u),
      S = await Oe(_, i, x, u, t),
      C = S[v.route.id];
    if (!C) {
      for (let e of x)
        if (S[e.route.id]) {
          C = S[e.route.id];
          break;
        }
    }
    if (_.signal.aborted) {
      R.get(t) === g && R.delete(t);
      return;
    }
    if (B.has(t)) {
      if (rn(C) || J(C)) {
        je(t, _n(void 0));
        return;
      }
    } else {
      if (rn(C))
        if ((R.delete(t), se > b)) {
          je(t, _n(void 0));
          return;
        } else
          return (
            le.add(t),
            je(t, hn(m)),
            De(_, C, !1, { fetcherSubmission: m, preventScrollReset: p })
          );
      if (J(C)) {
        G(t, n, C.error);
        return;
      }
    }
    let w = k.navigation.location || k.location,
      T = Bt(e.history, w, g.signal),
      E = s.activeRoutes,
      D =
        k.navigation.state === `idle`
          ? k.matches
          : L(E, k.navigation.location, c, !1, s.branches);
    y(D, `Didn't find any matches after fetcher action`);
    let O = ++oe;
    ce.set(t, O);
    let { dsMatches: A, revalidatingFetchers: M } = pt(
        T,
        u,
        a,
        o,
        e.history,
        k,
        D,
        m,
        w,
        r,
        !1,
        ie,
        ae,
        B,
        ue,
        le,
        E,
        c,
        e.patchRoutesOnNavigation != null,
        s.branches,
        [v.route.id, C],
        h,
      ),
      N = hn(m, C.data),
      F = new Map(k.fetchers);
    (F.set(t, N),
      M.filter((e) => e.key !== t).forEach((e) => {
        let t = e.key,
          n = F.get(t),
          r = hn(void 0, n ? n.data : void 0);
        (F.set(t, r), K(t), e.controller && R.set(t, e.controller));
      }),
      U({ fetchers: F }));
    let ee = () => M.forEach((e) => K(e.key));
    g.signal.addEventListener(`abort`, ee);
    let { loaderResults: I, fetcherResults: te } = await ke(A, M, T, w, u);
    if (g.signal.aborted) return;
    (g.signal.removeEventListener(`abort`, ee),
      ce.delete(t),
      R.delete(t),
      M.forEach((e) => R.delete(e.key)));
    let ne = k.fetchers.has(t),
      re = (e) => {
        if (!ne) return e;
        let n = new Map(e.fetchers);
        return (n.set(t, _n(C.data)), { ...e, fetchers: n });
      },
      z = Xt(I);
    if (z) return ((k = re(k)), De(T, z.result, !1, { preventScrollReset: p }));
    if (((z = Xt(te)), z))
      return (
        le.add(z.key),
        (k = re(k)),
        De(T, z.result, !1, { preventScrollReset: p })
      );
    let V = new Map(k.fetchers);
    ne && V.set(t, _n(C.data));
    let { loaderData: de, errors: fe } = Gt(k, D, I, void 0, M, te, V);
    (Ve(O, V),
      k.navigation.state === `loading` && O > se
        ? (y(j, `Expected pending action`),
          P && P.abort(),
          ge(k.navigation.location, {
            matches: D,
            loaderData: de,
            errors: fe,
            fetchers: V,
          }))
        : (U({
            errors: fe,
            loaderData: Kt(k.loaderData, de, D, fe),
            fetchers: V,
          }),
          (ie = !1)));
  }
  async function Ee(t, n, i, s, c, l, u, d, f) {
    let p = k.fetchers.get(t);
    je(t, hn(f, p ? p.data : void 0), { flushSync: u });
    let m = new AbortController(),
      h = Bt(e.history, i, m.signal);
    if (l) {
      let e = await rt(s, new URL(h.url).pathname, h.signal, t);
      if (e.type === `aborted`) return;
      if (e.type === `error`) {
        G(t, n, e.error, { flushSync: u });
        return;
      } else if (e.matches) s = e.matches;
      else {
        G(t, n, q(404, { pathname: i }), { flushSync: u });
        return;
      }
    }
    let g = dn(s, i);
    R.set(t, m);
    let _ = oe,
      v = await Oe(h, i, Mt(a, o, h, i, s, g, r, c), c, t),
      y = v[g.route.id];
    if (!y) {
      for (let e of s)
        if (v[e.route.id]) {
          y = v[e.route.id];
          break;
        }
    }
    if ((R.get(t) === m && R.delete(t), !h.signal.aborted)) {
      if (B.has(t)) {
        je(t, _n(void 0));
        return;
      }
      if (rn(y))
        if (se > _) {
          je(t, _n(void 0));
          return;
        } else {
          (le.add(t), await De(h, y, !1, { preventScrollReset: d }));
          return;
        }
      if (J(y)) {
        G(t, n, y.error);
        return;
      }
      je(t, _n(y.data));
    }
  }
  async function De(
    r,
    i,
    a,
    {
      submission: o,
      fetcherSubmission: s,
      preventScrollReset: l,
      replace: u,
    } = {},
  ) {
    (a || (M?.resolve(), (M = null)),
      i.response.headers.has(`X-Remix-Revalidate`) && (ie = !0));
    let d = i.response.headers.get(`Location`);
    (y(d, `Expected a Location header on the redirect Response`),
      (d = zt(d, new URL(r.url), c, e.history)));
    let f = C(k.location, d, { _isRedirect: !0 });
    if (n) {
      let e = !1;
      if (i.response.headers.has(`X-Remix-Reload-Document`)) e = !0;
      else if (_e(d)) {
        let n = D(t, d, !0);
        e = n.origin !== t.location.origin || H(n.pathname, c) == null;
      }
      if (e) {
        u ? t.location.replace(d) : t.location.assign(d);
        return;
      }
    }
    P = null;
    let p =
        u === !0 || i.response.headers.has(`X-Remix-Replace`)
          ? `REPLACE`
          : `PUSH`,
      { formMethod: m, formAction: h, formEncType: g } = k.navigation;
    !o && !s && m && h && g && (o = fn(k.navigation));
    let _ = o || s;
    Ze.has(i.response.status) && _ && Y(_.formMethod)
      ? await be(p, f, {
          submission: { ..._, formAction: d },
          preventScrollReset: l || N,
          enableViewTransition: a ? F : void 0,
        })
      : await be(p, f, {
          overrideNavigation: pn(f, [], p, o),
          fetcherSubmission: s,
          preventScrollReset: l || N,
          enableViewTransition: a ? F : void 0,
        });
  }
  async function Oe(e, t, n, r, i) {
    let a,
      o = {};
    try {
      a = await Nt(l, e, t, n, i, r, !1);
    } catch (e) {
      return (
        n
          .filter((e) => e.shouldLoad)
          .forEach((t) => {
            o[t.route.id] = { type: `error`, error: e };
          }),
        o
      );
    }
    if (e.signal.aborted) return o;
    if (!Y(e.method))
      for (let e of n) {
        if (a[e.route.id]?.type === `error`) break;
        !a.hasOwnProperty(e.route.id) &&
          !k.loaderData.hasOwnProperty(e.route.id) &&
          (!k.errors || !k.errors.hasOwnProperty(e.route.id)) &&
          e.shouldCallHandler() &&
          (a[e.route.id] = {
            type: `error`,
            result: Error(
              `No result returned from dataStrategy for route ${e.route.id}`,
            ),
          });
      }
    for (let [t, r] of Object.entries(a))
      if (nn(r)) {
        let i = r.result;
        o[t] = { type: `redirect`, response: Lt(i, e, t, n, c) };
      } else o[t] = await It(r);
    return o;
  }
  async function ke(e, t, n, r, i) {
    let a = Oe(n, r, e, i, null),
      o = Promise.all(
        t.map(async (e) => {
          if (e.matches && e.match && e.request && e.controller) {
            let t = (await Oe(e.request, e.path, e.matches, i, e.key))[
              e.match.route.id
            ];
            return { [e.key]: t };
          } else
            return Promise.resolve({
              [e.key]: { type: `error`, error: q(404, { pathname: e.path }) },
            });
        }),
      );
    return {
      loaderResults: await a,
      fetcherResults: (await o).reduce((e, t) => Object.assign(e, t), {}),
    };
  }
  function Ae() {
    ((ie = !0),
      ue.forEach((e, t) => {
        (R.has(t) && ae.add(t), K(t));
      }));
  }
  function je(e, t, n = {}) {
    let r = new Map(k.fetchers);
    (r.set(e, t), U({ fetchers: r }, { flushSync: (n && n.flushSync) === !0 }));
  }
  function G(e, t, n, r = {}) {
    let i = Jt(k.matches, t),
      a = new Map(k.fetchers);
    (Fe(a, e),
      U(
        { errors: { [i.route.id]: n }, fetchers: a },
        { flushSync: (r && r.flushSync) === !0 },
      ));
  }
  function Ne(e) {
    return (
      z.set(e, (z.get(e) || 0) + 1),
      B.has(e) && B.delete(e),
      k.fetchers.get(e) || $e
    );
  }
  function Pe(e, t) {
    (K(e, t?.reason), je(e, _n(null)));
  }
  function Fe(e, t) {
    let n = k.fetchers.get(t);
    (R.has(t) && !(n && n.state === `loading` && ce.has(t)) && K(t),
      ue.delete(t),
      ce.delete(t),
      le.delete(t),
      B.delete(t),
      ae.delete(t),
      e.delete(t));
  }
  function Ie(e) {
    let t = (z.get(e) || 0) - 1;
    (t <= 0 ? (z.delete(e), B.add(e)) : z.set(e, t),
      U({ fetchers: new Map(k.fetchers) }));
  }
  function K(e, t) {
    let n = R.get(e);
    n && (n.abort(t), R.delete(e));
  }
  function ze(e, t) {
    for (let n of e) {
      let e = t.get(n);
      y(e, `Expected fetcher: ${n}`);
      let r = _n(e.data);
      t.set(n, r);
    }
  }
  function Be(e) {
    let t = [],
      n = !1;
    for (let r of le) {
      let i = e.get(r);
      (y(i, `Expected fetcher: ${r}`),
        i.state === `loading` && (le.delete(r), t.push(r), (n = !0)));
    }
    return (ze(t, e), n);
  }
  function Ve(e, t) {
    let n = [];
    for (let [r, i] of ce)
      if (i < e) {
        let e = t.get(r);
        (y(e, `Expected fetcher: ${r}`),
          e.state === `loading` && (K(r), ce.delete(r), n.push(r)));
      }
    return (ze(n, t), n.length > 0);
  }
  function He(e, t) {
    let n = k.blockers.get(e) || et;
    return (V.get(e) !== t && V.set(e, t), n);
  }
  function Ue(e) {
    (k.blockers.delete(e), V.delete(e));
  }
  function We(e, t) {
    let n = k.blockers.get(e) || et;
    y(
      (n.state === `unblocked` && t.state === `blocked`) ||
        (n.state === `blocked` && t.state === `blocked`) ||
        (n.state === `blocked` && t.state === `proceeding`) ||
        (n.state === `blocked` && t.state === `unblocked`) ||
        (n.state === `proceeding` && t.state === `unblocked`),
      `Invalid blocker state transition: ${n.state} -> ${t.state}`,
    );
    let r = new Map(k.blockers);
    (r.set(e, t), U({ blockers: r }));
  }
  function Ge({ currentLocation: e, nextLocation: t, historyAction: n }) {
    if (V.size === 0) return;
    V.size > 1 && b(!1, `A router only supports one blocker at a time`);
    let r = Array.from(V.entries()),
      [i, a] = r[r.length - 1],
      o = k.blockers.get(i);
    if (
      !(o && o.state === `proceeding`) &&
      a({ currentLocation: e, nextLocation: t, historyAction: n })
    )
      return i;
  }
  function Ke(e) {
    let t = q(404, { pathname: e }),
      n = s.activeRoutes,
      { matches: r, route: i } = Yt(n);
    return { notFoundMatches: r, route: i, error: t };
  }
  function qe(e, t, n) {
    if (((m = e), (g = t), (h = n || null), !_ && k.navigation === Qe)) {
      _ = !0;
      let e = Xe(k.location, k.matches);
      e != null && U({ restoreScrollPosition: e });
    }
    return () => {
      ((m = null), (g = null), (h = null));
    };
  }
  function Je(e, t) {
    return (
      (h &&
        h(
          e,
          t.map((e) => ne(e, k.loaderData)),
        )) ||
      e.key
    );
  }
  function Ye(e, t) {
    if (m && g) {
      let n = Je(e, t);
      m[n] = g();
    }
  }
  function Xe(e, t) {
    if (m) {
      let n = Je(e, t),
        r = m[n];
      if (typeof r == `number`) return r;
    }
    return null;
  }
  function nt(t, n, r) {
    if (e.patchRoutesOnNavigation) {
      let e = s.branches;
      if (!t) return { active: !0, matches: L(n, r, c, !0, e) || [] };
      if (Object.keys(t[0].params).length > 0)
        return { active: !0, matches: L(n, r, c, !0, e) };
    }
    return { active: !1, matches: null };
  }
  async function rt(t, n, r, i) {
    if (!e.patchRoutesOnNavigation) return { type: `success`, matches: t };
    let l = t;
    for (;;) {
      let t = o;
      try {
        await e.patchRoutesOnNavigation({
          signal: r,
          path: n,
          matches: l,
          fetcherKey: i,
          patch: (e, n) => {
            r.aborted || yt(e, n, s, t, a, !1);
          },
        });
      } catch (e) {
        return { type: `error`, error: e, partialMatches: l };
      }
      if (r.aborted) return { type: `aborted` };
      let u = s.branches,
        d = L(s.activeRoutes, n, c, !1, u),
        f = null;
      if (
        d &&
        (Object.keys(d[0].params).length === 0 ||
          ((f = L(s.activeRoutes, n, c, !0, u)),
          !(f && l.length < f.length && it(l, f.slice(0, l.length)))))
      )
        return { type: `success`, matches: d };
      if (((f ||= L(s.activeRoutes, n, c, !0, u)), !f || it(l, f)))
        return { type: `success`, matches: null };
      l = f;
    }
  }
  function it(e, t) {
    return (
      e.length === t.length && e.every((e, n) => e.route.id === t[n].route.id)
    );
  }
  function at(e) {
    ((o = {}), s.setHmrRoutes(ee(e, a, void 0, o)));
  }
  function ot(e, t, n = !1) {
    (yt(e, t, s, o, a, n), s.hasHMRRoutes || U({}));
  }
  return (
    (O = {
      get basename() {
        return c;
      },
      get future() {
        return u;
      },
      get state() {
        return k;
      },
      get routes() {
        return s.stableRoutes;
      },
      get branches() {
        return s.branches;
      },
      get manifest() {
        return o;
      },
      get window() {
        return t;
      },
      initialize: pe,
      subscribe: he,
      enableScrollRestoration: qe,
      navigate: ve,
      fetch: W,
      revalidate: ye,
      createHref: (t) => e.history.createHref(t),
      encodeLocation: (t) => e.history.encodeLocation(t),
      getFetcher: Ne,
      resetFetcher: Pe,
      deleteFetcher: Ie,
      dispose: me,
      getBlocker: He,
      deleteBlocker: Ue,
      patchRoutes: ot,
      _internalFetchControllers: R,
      _internalSetRoutes: at,
      _internalSetStateDoNotUseOrYouWillBreakYourApp(e) {
        U(e);
      },
    }),
    e.instrumentations &&
      (O = Re(O, e.instrumentations.map((e) => e.router).filter(Boolean))),
    O
  );
}
function ut(e) {
  return (
    e != null &&
    ((`formData` in e && e.formData != null) ||
      (`body` in e && e.body !== void 0))
  );
}
function dt(e, t, n, r, i, a) {
  let o, s;
  if (i) {
    o = [];
    for (let e of t)
      if ((o.push(e), e.route.id === i)) {
        s = e;
        break;
      }
  } else ((o = t), (s = t[t.length - 1]));
  let c = Ce(r || `.`, Se(o), H(e.pathname, n) || e.pathname, a === `path`);
  if (
    (r ?? ((c.search = e.search), (c.hash = e.hash)),
    (r == null || r === `` || r === `.`) && s)
  ) {
    let e = un(c.search);
    if (s.route.index && !e)
      c.search = c.search ? c.search.replace(/^\?/, `?index&`) : `?index`;
    else if (!s.route.index && e) {
      let e = new URLSearchParams(c.search),
        t = e.getAll(`index`);
      (e.delete(`index`),
        t.filter((e) => e).forEach((t) => e.append(`index`, t)));
      let n = e.toString();
      c.search = n ? `?${n}` : ``;
    }
  }
  return (
    n !== `/` && (c.pathname = U({ basename: n, pathname: c.pathname })),
    w(c)
  );
}
function ft(e, t, n) {
  if (!n || !ut(n)) return { path: t };
  if (n.formMethod && !ln(n.formMethod))
    return { path: t, error: q(405, { method: n.formMethod }) };
  let r = () => ({ path: t, error: q(400, { type: `invalid-body` }) }),
    i = (n.formMethod || `get`).toUpperCase(),
    a = Zt(t);
  if (n.body !== void 0) {
    if (n.formEncType === `text/plain`) {
      if (!Y(i)) return r();
      let e =
        typeof n.body == `string`
          ? n.body
          : n.body instanceof FormData || n.body instanceof URLSearchParams
            ? Array.from(n.body.entries()).reduce(
                (e, [t, n]) => `${e}${t}=${n}
`,
                ``,
              )
            : String(n.body);
      return {
        path: t,
        submission: {
          formMethod: i,
          formAction: a,
          formEncType: n.formEncType,
          formData: void 0,
          json: void 0,
          text: e,
        },
      };
    } else if (n.formEncType === `application/json`) {
      if (!Y(i)) return r();
      try {
        let e = typeof n.body == `string` ? JSON.parse(n.body) : n.body;
        return {
          path: t,
          submission: {
            formMethod: i,
            formAction: a,
            formEncType: n.formEncType,
            formData: void 0,
            json: e,
            text: void 0,
          },
        };
      } catch {
        return r();
      }
    }
  }
  y(
    typeof FormData == `function`,
    `FormData is not available in this environment`,
  );
  let o, s;
  if (n.formData) ((o = Ht(n.formData)), (s = n.formData));
  else if (n.body instanceof FormData) ((o = Ht(n.body)), (s = n.body));
  else if (n.body instanceof URLSearchParams) ((o = n.body), (s = Ut(o)));
  else if (n.body == null) ((o = new URLSearchParams()), (s = new FormData()));
  else
    try {
      ((o = new URLSearchParams(n.body)), (s = Ut(o)));
    } catch {
      return r();
    }
  let c = {
    formMethod: i,
    formAction: a,
    formEncType: (n && n.formEncType) || `application/x-www-form-urlencoded`,
    formData: s,
    json: void 0,
    text: void 0,
  };
  if (Y(c.formMethod)) return { path: t, submission: c };
  let l = T(t);
  return (
    e && l.search && un(l.search) && o.append(`index`, ``),
    (l.search = `?${o}`),
    { path: w(l), submission: c }
  );
}
function pt(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x) {
  let S = b ? (J(b[1]) ? b[1].error : b[1].data) : void 0,
    C = i.createURL(a.location),
    w = i.createURL(c),
    T;
  if (u && a.errors) {
    let e = Object.keys(a.errors)[0];
    T = o.findIndex((t) => t.route.id === e);
  } else if (b && J(b[1])) {
    let e = b[0];
    T = o.findIndex((t) => t.route.id === e) - 1;
  }
  let E = b ? b[1].statusCode : void 0,
    D = E && E >= 400,
    O = {
      currentUrl: C,
      currentParams: a.matches[0]?.params || {},
      nextUrl: w,
      nextParams: o[0].params,
      ...s,
      actionResult: S,
      actionStatus: E,
    },
    k = Ne(o),
    A = o.map((i, o) => {
      let { route: s } = i,
        f = null;
      if (T != null && o > T) f = !1;
      else if (s.lazy) f = !0;
      else if (!mt(s)) f = !1;
      else if (u) {
        let { shouldLoad: e } = ht(s, a.loaderData, a.errors);
        f = e;
      } else gt(a.loaderData, a.matches[o], i) && (f = !0);
      if (f !== null) return jt(n, r, e, c, k, i, l, t, f);
      let p = !1;
      typeof x == `boolean`
        ? (p = x)
        : D
          ? (p = !1)
          : d || C.pathname + C.search === w.pathname + w.search
            ? (p = !0)
            : C.search === w.search
              ? _t(a.matches[o], i) && (p = !0)
              : (p = !0);
      let m = { ...O, defaultShouldRevalidate: p },
        h = vt(i, m);
      return jt(n, r, e, c, k, i, l, t, h, m, x);
    }),
    j = [];
  return (
    m.forEach((e, s) => {
      if (u || !o.some((t) => t.route.id === e.routeId) || p.has(s)) return;
      let c = a.fetchers.get(s),
        m = c && c.state !== `idle` && c.data === void 0,
        b = L(g, e.path, _ ?? `/`, !1, y);
      if (!b) {
        if (v && m) return;
        j.push({
          key: s,
          routeId: e.routeId,
          path: e.path,
          matches: null,
          match: null,
          request: null,
          controller: null,
        });
        return;
      }
      if (h.has(s)) return;
      let S = dn(b, e.path),
        C = new AbortController(),
        w = Bt(i, e.path, C.signal),
        T = null;
      if (f.has(s)) (f.delete(s), (T = Mt(n, r, w, e.path, b, S, l, t)));
      else if (m) d && (T = Mt(n, r, w, e.path, b, S, l, t));
      else {
        let i;
        i = typeof x == `boolean` ? x : !D && d;
        let a = { ...O, defaultShouldRevalidate: i };
        vt(S, a) && (T = Mt(n, r, w, e.path, b, S, l, t, a));
      }
      T &&
        j.push({
          key: s,
          routeId: e.routeId,
          path: e.path,
          matches: T,
          match: S,
          request: w,
          controller: C,
        });
    }),
    { dsMatches: A, revalidatingFetchers: j }
  );
}
function mt(e) {
  return e.loader != null || (e.middleware != null && e.middleware.length > 0);
}
function ht(e, t, n) {
  if (e.lazy) return { shouldLoad: !0, renderFallback: !0 };
  if (!mt(e)) return { shouldLoad: !1, renderFallback: !1 };
  let r = t != null && e.id in t,
    i = n != null && n[e.id] !== void 0;
  if (!r && i) return { shouldLoad: !1, renderFallback: !1 };
  if (typeof e.loader == `function` && e.loader.hydrate === !0)
    return { shouldLoad: !0, renderFallback: !r };
  let a = !r && !i;
  return { shouldLoad: a, renderFallback: a };
}
function gt(e, t, n) {
  let r = !t || n.route.id !== t.route.id,
    i = !e.hasOwnProperty(n.route.id);
  return r || i;
}
function _t(e, t) {
  let n = e.route.path;
  return (
    e.pathname !== t.pathname ||
    (n != null && n.endsWith(`*`) && e.params[`*`] !== t.params[`*`])
  );
}
function vt(e, t) {
  if (e.route.shouldRevalidate) {
    let n = e.route.shouldRevalidate(t);
    if (typeof n == `boolean`) return n;
  }
  return t.defaultShouldRevalidate;
}
function yt(e, t, n, r, i, a) {
  let o;
  if (e) {
    let t = r[e];
    (y(t, `No route found to patch children into: routeId = ${e}`),
      (t.children ||= []),
      (o = t.children));
  } else o = n.activeRoutes;
  let s = [],
    c = [];
  if (
    (t.forEach((e) => {
      let t = o.find((t) => bt(e, t));
      t ? c.push({ existingRoute: t, newRoute: e }) : s.push(e);
    }),
    s.length > 0)
  ) {
    let t = ee(s, i, [e || `_`, `patch`, String(o?.length || `0`)], r);
    o.push(...t);
  }
  if (a && c.length > 0)
    for (let e = 0; e < c.length; e++) {
      let { existingRoute: t, newRoute: n } = c[e],
        r = t,
        [a] = ee([n], i, [], {}, !0);
      Object.assign(r, {
        element: a.element ? a.element : r.element,
        errorElement: a.errorElement ? a.errorElement : r.errorElement,
        hydrateFallbackElement: a.hydrateFallbackElement
          ? a.hydrateFallbackElement
          : r.hydrateFallbackElement,
      });
    }
  n.hasHMRRoutes || n.setRoutes([...n.activeRoutes]);
}
function bt(e, t) {
  return `id` in e && `id` in t && e.id === t.id
    ? !0
    : e.index === t.index &&
        e.path === t.path &&
        e.caseSensitive === t.caseSensitive
      ? (!e.children || e.children.length === 0) &&
        (!t.children || t.children.length === 0)
        ? !0
        : (e.children?.every((e, n) => t.children?.some((t) => bt(e, t))) ?? !1)
      : !1;
}
var xt = new WeakMap(),
  St = ({ key: e, route: t, manifest: n, mapRouteProperties: r }) => {
    let i = n[t.id];
    if (
      (y(i, `No route found in manifest`), !i.lazy || typeof i.lazy != `object`)
    )
      return;
    let a = i.lazy[e];
    if (!a) return;
    let o = xt.get(i);
    o || ((o = {}), xt.set(i, o));
    let s = o[e];
    if (s) return s;
    let c = (async () => {
      let t = M(e),
        n = i[e] !== void 0 && e !== `hasErrorBoundary`;
      if (t)
        (b(
          !t,
          `Route property ` +
            e +
            ` is not a supported lazy route property. This property will be ignored.`,
        ),
          (o[e] = Promise.resolve()));
      else if (n)
        b(
          !1,
          `Route "${i.id}" has a static property "${e}" defined. The lazy property will be ignored.`,
        );
      else {
        let t = await a();
        t != null && (Object.assign(i, { [e]: t }), Object.assign(i, r(i)));
      }
      typeof i.lazy == `object` &&
        ((i.lazy[e] = void 0),
        Object.values(i.lazy).every((e) => e === void 0) && (i.lazy = void 0));
    })();
    return ((o[e] = c), c);
  },
  Ct = new WeakMap();
function wt(e, t, n, r, i) {
  let a = n[e.id];
  if ((y(a, `No route found in manifest`), !e.lazy))
    return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof e.lazy == `function`) {
    let t = Ct.get(a);
    if (t) return { lazyRoutePromise: t, lazyHandlerPromise: t };
    let n = (async () => {
      y(typeof e.lazy == `function`, `No lazy route function found`);
      let t = await e.lazy(),
        n = {};
      for (let e in t) {
        let r = t[e];
        if (r === void 0) continue;
        let i = P(e),
          o = a[e] !== void 0 && e !== `hasErrorBoundary`;
        i
          ? b(
              !i,
              `Route property ` +
                e +
                ` is not a supported property to be returned from a lazy route function. This property will be ignored.`,
            )
          : o
            ? b(
                !o,
                `Route "${a.id}" has a static property "${e}" defined but its lazy function is also returning a value for this property. The lazy route property "${e}" will be ignored.`,
              )
            : (n[e] = r);
      }
      (Object.assign(a, n), Object.assign(a, { ...r(a), lazy: void 0 }));
    })();
    return (
      Ct.set(a, n),
      n.catch(() => {}),
      { lazyRoutePromise: n, lazyHandlerPromise: n }
    );
  }
  let o = Object.keys(e.lazy),
    s = [],
    c;
  for (let a of o) {
    if (i && i.includes(a)) continue;
    let o = St({ key: a, route: e, manifest: n, mapRouteProperties: r });
    o && (s.push(o), a === t && (c = o));
  }
  let l = s.length > 0 ? Promise.all(s).then(() => {}) : void 0;
  return (
    l?.catch(() => {}),
    c?.catch(() => {}),
    { lazyRoutePromise: l, lazyHandlerPromise: c }
  );
}
async function Tt(e) {
  let t = e.matches.filter((e) => e.shouldLoad),
    n = {};
  return (
    (await Promise.all(t.map((e) => e.resolve()))).forEach((e, r) => {
      n[t[r].route.id] = e;
    }),
    n
  );
}
async function Et(e) {
  return e.matches.some((e) => e.route.middleware) ? Dt(e, () => Tt(e)) : Tt(e);
}
function Dt(e, t) {
  return Ot(
    e,
    t,
    (e) => {
      if (cn(e)) throw e;
      return e;
    },
    en,
    n,
  );
  function n(t, n, r) {
    if (r)
      return Promise.resolve(
        Object.assign(r.value, { [n]: { type: `error`, result: t } }),
      );
    {
      let { matches: r } = e,
        i = Jt(
          r,
          r[
            Math.min(
              Math.max(
                r.findIndex((e) => e.route.id === n),
                0,
              ),
              Math.max(
                r.findIndex((e) => e.shouldCallHandler()),
                0,
              ),
            )
          ].route.id,
        ).route.id;
      return Promise.resolve({ [i]: { type: `error`, result: t } });
    }
  }
}
async function Ot(e, t, n, r, i) {
  let { matches: a, ...o } = e;
  return await kt(
    o,
    a.flatMap((e) =>
      e.route.middleware ? e.route.middleware.map((t) => [e.route.id, t]) : [],
    ),
    t,
    n,
    r,
    i,
  );
}
async function kt(e, t, n, r, i, a, o = 0) {
  let { request: s } = e;
  if (s.signal.aborted)
    throw s.signal.reason ?? Error(`Request aborted: ${s.method} ${s.url}`);
  let c = t[o];
  if (!c) return await n();
  let [l, u] = c,
    d,
    f = async () => {
      if (d) throw Error("You may only call `next()` once per middleware");
      try {
        return ((d = { value: await kt(e, t, n, r, i, a, o + 1) }), d.value);
      } catch (e) {
        return ((d = { value: await a(e, l, d) }), d.value);
      }
    };
  try {
    let t = await u(e, f),
      n = t == null ? void 0 : r(t);
    return i(n)
      ? n
      : d
        ? (n ?? d.value)
        : ((d = { value: await f() }), d.value);
  } catch (e) {
    return await a(e, l, d);
  }
}
function At(e, t, n, r, i) {
  let a = St({
      key: `middleware`,
      route: r.route,
      manifest: t,
      mapRouteProperties: e,
    }),
    o = wt(r.route, Y(n.method) ? `action` : `loader`, t, e, i);
  return {
    middleware: a,
    route: o.lazyRoutePromise,
    handler: o.lazyHandlerPromise,
  };
}
function jt(e, t, n, r, i, a, o, s, c, l = null, u) {
  let d = !1,
    f = At(e, t, n, a, o);
  return {
    ...a,
    _lazyPromises: f,
    shouldLoad: c,
    shouldRevalidateArgs: l,
    shouldCallHandler(e) {
      return (
        (d = !0),
        l
          ? typeof u == `boolean`
            ? vt(a, { ...l, defaultShouldRevalidate: u })
            : typeof e == `boolean`
              ? vt(a, { ...l, defaultShouldRevalidate: e })
              : vt(a, l)
          : c
      );
    },
    resolve(e) {
      let { lazy: t, loader: o, middleware: l } = a.route,
        u = d || c || (e && !Y(n.method) && (t || o)),
        p = l && l.length > 0 && !o && !t;
      return u && (Y(n.method) || !p)
        ? Pt({
            request: n,
            path: r,
            pattern: i,
            match: a,
            lazyHandlerPromise: f?.handler,
            lazyRoutePromise: f?.route,
            handlerOverride: e,
            scopedContext: s,
          })
        : Promise.resolve({ type: `data`, result: void 0 });
    },
  };
}
function Mt(e, t, n, r, i, a, o, s, c = null) {
  return i.map((l) =>
    l.route.id === a.route.id
      ? jt(e, t, n, r, Ne(i), l, o, s, !0, c)
      : {
          ...l,
          shouldLoad: !1,
          shouldRevalidateArgs: c,
          shouldCallHandler: () => !1,
          _lazyPromises: At(e, t, n, l, o),
          resolve: () => Promise.resolve({ type: `data`, result: void 0 }),
        },
  );
}
async function Nt(e, t, n, r, i, a, o) {
  r.some((e) => e._lazyPromises?.middleware) &&
    (await Promise.all(r.map((e) => e._lazyPromises?.middleware)));
  let s = {
      request: t,
      url: Vt(t, n),
      pattern: Ne(r),
      params: r[0].params,
      context: a,
      matches: r,
    },
    c = o
      ? () => {
          throw Error(
            "You cannot call `runClientMiddleware()` from a static handler `dataStrategy`. Middleware is run outside of `dataStrategy` during SSR in order to bubble up the Response.  You can enable middleware via the `respond` API in `query`/`queryRoute`",
          );
        }
      : (e) => {
          let t = s;
          return Dt(t, () =>
            e({
              ...t,
              fetcherKey: i,
              runClientMiddleware: () => {
                throw Error(
                  "Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler",
                );
              },
            }),
          );
        },
    l = await e({ ...s, fetcherKey: i, runClientMiddleware: c });
  try {
    await Promise.all(
      r.flatMap((e) => [e._lazyPromises?.handler, e._lazyPromises?.route]),
    );
  } catch {}
  return l;
}
async function Pt({
  request: e,
  path: t,
  pattern: n,
  match: r,
  lazyHandlerPromise: i,
  lazyRoutePromise: a,
  handlerOverride: o,
  scopedContext: s,
}) {
  let c,
    l,
    u = Y(e.method),
    d = u ? `action` : `loader`,
    f = (i) => {
      let a,
        c = new Promise((e, t) => (a = t));
      ((l = () => a()), e.signal.addEventListener(`abort`, l));
      let u = (a) =>
          typeof i == `function`
            ? i(
                {
                  request: e,
                  url: Vt(e, t),
                  pattern: n,
                  params: r.params,
                  context: s,
                },
                ...(a === void 0 ? [] : [a]),
              )
            : Promise.reject(
                Error(
                  `You cannot call the handler for a route which defines a boolean "${d}" [routeId: ${r.route.id}]`,
                ),
              ),
        f = (async () => {
          try {
            return { type: `data`, result: await (o ? o((e) => u(e)) : u()) };
          } catch (e) {
            return { type: `error`, result: e };
          }
        })();
      return Promise.race([f, c]);
    };
  try {
    let t = u ? r.route.action : r.route.loader;
    if (i || a)
      if (t) {
        let e,
          [n] = await Promise.all([
            f(t).catch((t) => {
              e = t;
            }),
            i,
            a,
          ]);
        if (e !== void 0) throw e;
        c = n;
      } else {
        await i;
        let t = u ? r.route.action : r.route.loader;
        if (t) [c] = await Promise.all([f(t), a]);
        else if (d === `action`) {
          let t = new URL(e.url),
            n = t.pathname + t.search;
          throw q(405, { method: e.method, pathname: n, routeId: r.route.id });
        } else return { type: `data`, result: void 0 };
      }
    else if (t) c = await f(t);
    else {
      let t = new URL(e.url);
      throw q(404, { pathname: t.pathname + t.search });
    }
  } catch (e) {
    return { type: `error`, result: e };
  } finally {
    l && e.signal.removeEventListener(`abort`, l);
  }
  return c;
}
async function Ft(e) {
  let t = e.headers.get(`Content-Type`);
  return t && /\bapplication\/json\b/.test(t)
    ? e.body == null
      ? null
      : e.json()
    : e.text();
}
async function It(e) {
  let { result: t, type: n } = e;
  if (on(t)) {
    let e;
    try {
      e = await Ft(t);
    } catch (e) {
      return { type: `error`, error: e };
    }
    return n === `error`
      ? {
          type: `error`,
          error: new G(t.status, t.statusText, e),
          statusCode: t.status,
          headers: t.headers,
        }
      : { type: `data`, data: e, statusCode: t.status, headers: t.headers };
  }
  return n === `error`
    ? an(t)
      ? t.data instanceof Error
        ? {
            type: `error`,
            error: t.data,
            statusCode: t.init?.status,
            headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
          }
        : {
            type: `error`,
            error: $t(t),
            statusCode: Me(t) ? t.status : void 0,
            headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
          }
      : { type: `error`, error: t, statusCode: Me(t) ? t.status : void 0 }
    : an(t)
      ? {
          type: `data`,
          data: t.data,
          statusCode: t.init?.status,
          headers: t.init?.headers ? new Headers(t.init.headers) : void 0,
        }
      : { type: `data`, data: t };
}
function Lt(e, t, n, r, i) {
  let a = e.headers.get(`Location`);
  if (
    (y(
      a,
      `Redirects returned/thrown from loaders/actions must have a Location header`,
    ),
    !_e(a))
  ) {
    let o = r.slice(0, r.findIndex((e) => e.route.id === n) + 1);
    ((a = dt(new URL(t.url), o, i, a)), e.headers.set(`Location`, a));
  }
  return e;
}
var Rt = [
  `about:`,
  `blob:`,
  `chrome:`,
  `chrome-untrusted:`,
  `content:`,
  `data:`,
  `devtools:`,
  `file:`,
  `filesystem:`,
  `javascript:`,
];
function zt(e, t, n, r) {
  if (_e(e)) {
    let r = e,
      i = r.startsWith(`//`) ? new URL(t.protocol + r) : new URL(r);
    if (Rt.includes(i.protocol)) throw Error(`Invalid redirect location`);
    let a = H(i.pathname, n) != null;
    if (i.origin === t.origin && a) return we(i.pathname) + i.search + i.hash;
  }
  try {
    let t = r.createURL(e);
    if (Rt.includes(t.protocol)) throw Error(`Invalid redirect location`);
  } catch {}
  return e;
}
function Bt(e, t, n, r) {
  let i = e.createURL(Zt(t)).toString(),
    a = { signal: n };
  if (r && Y(r.formMethod)) {
    let { formMethod: e, formEncType: t } = r;
    ((a.method = e.toUpperCase()),
      t === `application/json`
        ? ((a.headers = new Headers({ "Content-Type": t })),
          (a.body = JSON.stringify(r.json)))
        : t === `text/plain`
          ? (a.body = r.text)
          : t === `application/x-www-form-urlencoded` && r.formData
            ? (a.body = Ht(r.formData))
            : (a.body = r.formData));
  }
  return new Request(i, a);
}
function Vt(e, t) {
  let n = new URL(e.url),
    r = typeof t == `string` ? T(t) : t;
  if (((n.pathname = r.pathname || `/`), r.search)) {
    let e = new URLSearchParams(r.search),
      t = e.getAll(`index`);
    e.delete(`index`);
    for (let n of t.filter(Boolean)) e.append(`index`, n);
    n.search = e.size ? `?${e.toString()}` : ``;
  } else n.search = ``;
  return ((n.hash = r.hash || ``), n);
}
function Ht(e) {
  let t = new URLSearchParams();
  for (let [n, r] of e.entries())
    t.append(n, typeof r == `string` ? r : r.name);
  return t;
}
function Ut(e) {
  let t = new FormData();
  for (let [n, r] of e.entries()) t.append(n, r);
  return t;
}
function Wt(e, t, n, r = !1, i = !1) {
  let a = {},
    o = null,
    s,
    c = !1,
    l = {},
    u = n && J(n[1]) ? n[1].error : void 0;
  return (
    e.forEach((n) => {
      if (!(n.route.id in t)) return;
      let d = n.route.id,
        f = t[d];
      if (
        (y(!rn(f), `Cannot handle redirect results in processLoaderData`), J(f))
      ) {
        let t = f.error;
        if ((u !== void 0 && ((t = u), (u = void 0)), (o ||= {}), i)) o[d] = t;
        else {
          let n = Jt(e, d);
          o[n.route.id] ?? (o[n.route.id] = t);
        }
        (r || (a[d] = rt),
          c || ((c = !0), (s = Me(f.error) ? f.error.status : 500)),
          f.headers && (l[d] = f.headers));
      } else
        ((a[d] = f.data),
          f.statusCode && f.statusCode !== 200 && !c && (s = f.statusCode),
          f.headers && (l[d] = f.headers));
    }),
    u !== void 0 && n && ((o = { [n[0]]: u }), n[2] && (a[n[2]] = void 0)),
    { loaderData: a, errors: o, statusCode: s || 200, loaderHeaders: l }
  );
}
function Gt(e, t, n, r, i, a, o) {
  let { loaderData: s, errors: c } = Wt(t, n, r);
  return (
    i
      .filter((e) => !e.matches || e.matches.some((e) => e.shouldLoad))
      .forEach((t) => {
        let { key: n, match: r, controller: i } = t;
        if (i && i.signal.aborted) return;
        let s = a[n];
        if ((y(s, `Did not find corresponding fetcher result`), J(s))) {
          let t = Jt(e.matches, r?.route.id);
          ((c && c[t.route.id]) || (c = { ...c, [t.route.id]: s.error }),
            o.delete(n));
        } else if (rn(s)) y(!1, `Unhandled fetcher revalidation redirect`);
        else {
          let e = _n(s.data);
          o.set(n, e);
        }
      }),
    { loaderData: s, errors: c }
  );
}
function Kt(e, t, n, r) {
  let i = Object.entries(t)
    .filter(([, e]) => e !== rt)
    .reduce((e, [t, n]) => ((e[t] = n), e), {});
  for (let a of n) {
    let n = a.route.id;
    if (
      (!t.hasOwnProperty(n) &&
        e.hasOwnProperty(n) &&
        a.route.loader &&
        (i[n] = e[n]),
      r && r.hasOwnProperty(n))
    )
      break;
  }
  return i;
}
function qt(e) {
  return e
    ? J(e[1])
      ? { actionData: {} }
      : { actionData: { [e[0]]: e[1].data } }
    : {};
}
function Jt(e, t) {
  return (
    (t ? e.slice(0, e.findIndex((e) => e.route.id === t) + 1) : [...e])
      .reverse()
      .find((e) => e.route.hasErrorBoundary === !0) || e[0]
  );
}
function Yt(e) {
  let t =
    e.length === 1
      ? e[0]
      : e.find((e) => e.index || !e.path || e.path === `/`) || {
          id: `__shim-error-route__`,
        };
  return {
    matches: [{ params: {}, pathname: ``, pathnameBase: ``, route: t }],
    route: t,
  };
}
function q(
  e,
  { pathname: t, routeId: n, method: r, type: i, message: a } = {},
) {
  let o = `Unknown Server Error`,
    s = `Unknown @remix-run/router error`;
  return (
    e === 400
      ? ((o = `Bad Request`),
        r && t && n
          ? (s = `You made a ${r} request to "${t}" but did not provide a \`loader\` for route "${n}", so there is no way to handle the request.`)
          : i === `invalid-body` && (s = `Unable to encode submission body`))
      : e === 403
        ? ((o = `Forbidden`), (s = `Route "${n}" does not match URL "${t}"`))
        : e === 404
          ? ((o = `Not Found`), (s = `No route matches URL "${t}"`))
          : e === 405 &&
            ((o = `Method Not Allowed`),
            r && t && n
              ? (s = `You made a ${r.toUpperCase()} request to "${t}" but did not provide an \`action\` for route "${n}", so there is no way to handle the request.`)
              : r && (s = `Invalid request method "${r.toUpperCase()}"`)),
    new G(e || 500, o, Error(s), !0)
  );
}
function Xt(e) {
  let t = Object.entries(e);
  for (let e = t.length - 1; e >= 0; e--) {
    let [n, r] = t[e];
    if (rn(r)) return { key: n, result: r };
  }
}
function Zt(e) {
  return w({ ...(typeof e == `string` ? T(e) : e), hash: `` });
}
function Qt(e, t) {
  return e.pathname !== t.pathname || e.search !== t.search
    ? !1
    : e.hash === ``
      ? t.hash !== ``
      : e.hash === t.hash || t.hash !== ``;
}
function $t(e) {
  return new G(
    e.init?.status ?? 500,
    e.init?.statusText ?? `Internal Server Error`,
    e.data,
  );
}
function en(e) {
  return (
    typeof e == `object` &&
    !!e &&
    Object.entries(e).every(([e, t]) => typeof e == `string` && tn(t))
  );
}
function tn(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `type` in e &&
    `result` in e &&
    (e.type === `data` || e.type === `error`)
  );
}
function nn(e) {
  return on(e.result) && Xe.has(e.result.status);
}
function J(e) {
  return e.type === `error`;
}
function rn(e) {
  return (e && e.type) === `redirect`;
}
function an(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `type` in e &&
    `data` in e &&
    `init` in e &&
    e.type === `DataWithResponseInit`
  );
}
function on(e) {
  return (
    e != null &&
    typeof e.status == `number` &&
    typeof e.statusText == `string` &&
    typeof e.headers == `object` &&
    e.body !== void 0
  );
}
function sn(e) {
  return Xe.has(e);
}
function cn(e) {
  return on(e) && sn(e.status) && e.headers.has(`Location`);
}
function ln(e) {
  return Ye.has(e.toUpperCase());
}
function Y(e) {
  return qe.has(e.toUpperCase());
}
function un(e) {
  return new URLSearchParams(e).getAll(`index`).some((e) => e === ``);
}
function dn(e, t) {
  let n = typeof t == `string` ? T(t).search : t.search;
  if (e[e.length - 1].route.index && un(n || ``)) return e[e.length - 1];
  let r = xe(e);
  return r[r.length - 1];
}
function fn(e) {
  let {
    formMethod: t,
    formAction: n,
    formEncType: r,
    text: i,
    formData: a,
    json: o,
  } = e;
  if (!(!t || !n || !r)) {
    if (i != null)
      return {
        formMethod: t,
        formAction: n,
        formEncType: r,
        formData: void 0,
        json: void 0,
        text: i,
      };
    if (a != null)
      return {
        formMethod: t,
        formAction: n,
        formEncType: r,
        formData: a,
        json: void 0,
        text: void 0,
      };
    if (o !== void 0)
      return {
        formMethod: t,
        formAction: n,
        formEncType: r,
        formData: void 0,
        json: o,
        text: void 0,
      };
  }
}
function pn(e, t, n, r) {
  return r
    ? {
        state: `loading`,
        location: e,
        matches: t,
        historyAction: n,
        formMethod: r.formMethod,
        formAction: r.formAction,
        formEncType: r.formEncType,
        formData: r.formData,
        json: r.json,
        text: r.text,
      }
    : {
        state: `loading`,
        location: e,
        matches: t,
        historyAction: n,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
      };
}
function mn(e, t, n, r) {
  return {
    state: `submitting`,
    location: e,
    matches: t,
    historyAction: n,
    formMethod: r.formMethod,
    formAction: r.formAction,
    formEncType: r.formEncType,
    formData: r.formData,
    json: r.json,
    text: r.text,
  };
}
function hn(e, t) {
  return e
    ? {
        state: `loading`,
        formMethod: e.formMethod,
        formAction: e.formAction,
        formEncType: e.formEncType,
        formData: e.formData,
        json: e.json,
        text: e.text,
        data: t,
      }
    : {
        state: `loading`,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
        data: t,
      };
}
function gn(e, t) {
  return {
    state: `submitting`,
    formMethod: e.formMethod,
    formAction: e.formAction,
    formEncType: e.formEncType,
    formData: e.formData,
    json: e.json,
    text: e.text,
    data: t ? t.data : void 0,
  };
}
function _n(e) {
  return {
    state: `idle`,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data: e,
  };
}
function vn(e, t) {
  try {
    let n = e.sessionStorage.getItem(nt);
    if (n) {
      let e = JSON.parse(n);
      for (let [n, r] of Object.entries(e || {}))
        r && Array.isArray(r) && t.set(n, new Set(r || []));
    }
  } catch {}
}
function yn(e, t) {
  if (t.size > 0) {
    let n = {};
    for (let [e, r] of t) n[e] = [...r];
    try {
      e.sessionStorage.setItem(nt, JSON.stringify(n));
    } catch (e) {
      b(
        !1,
        `Failed to save applied view transitions in sessionStorage (${e}).`,
      );
    }
  }
}
function bn() {
  let e,
    t,
    n = new Promise((r, i) => {
      ((e = async (e) => {
        r(e);
        try {
          await n;
        } catch {}
      }),
        (t = async (e) => {
          i(e);
          try {
            await n;
          } catch {}
        }));
    });
  return { promise: n, resolve: e, reject: t };
}
var xn = u.createContext(null);
xn.displayName = `DataRouter`;
var Sn = u.createContext(null);
Sn.displayName = `DataRouterState`;
var Cn = u.createContext(!1);
function wn() {
  return u.useContext(Cn);
}
var Tn = u.createContext({ isTransitioning: !1 });
Tn.displayName = `ViewTransition`;
var En = u.createContext(new Map());
En.displayName = `Fetchers`;
var Dn = u.createContext(null);
Dn.displayName = `Await`;
var X = u.createContext(null);
X.displayName = `Navigation`;
var On = u.createContext(null);
On.displayName = `Location`;
var Z = u.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Z.displayName = `Route`;
var kn = u.createContext(null);
kn.displayName = `RouteError`;
var An = `REACT_ROUTER_ERROR`,
  jn = `REDIRECT`,
  Mn = `ROUTE_ERROR_RESPONSE`;
function Nn(e) {
  if (e.startsWith(`${An}:${jn}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (
        typeof t == `object` &&
        t &&
        typeof t.status == `number` &&
        typeof t.statusText == `string` &&
        typeof t.location == `string` &&
        typeof t.reloadDocument == `boolean` &&
        typeof t.replace == `boolean`
      )
        return t;
    } catch {}
}
function Pn(e) {
  if (e.startsWith(`${An}:${Mn}:{`))
    try {
      let t = JSON.parse(e.slice(40));
      if (
        typeof t == `object` &&
        t &&
        typeof t.status == `number` &&
        typeof t.statusText == `string`
      )
        return new G(t.status, t.statusText, t.data);
    } catch {}
}
function Fn(e, { relative: t } = {}) {
  y(In(), `useHref() may be used only in the context of a <Router> component.`);
  let { basename: n, navigator: r } = u.useContext(X),
    { hash: i, pathname: a, search: o } = Gn(e, { relative: t }),
    s = a;
  return (
    n !== `/` && (s = a === `/` ? n : W([n, a])),
    r.createHref({ pathname: s, search: o, hash: i })
  );
}
function In() {
  return u.useContext(On) != null;
}
function Q() {
  return (
    y(
      In(),
      `useLocation() may be used only in the context of a <Router> component.`,
    ),
    u.useContext(On).location
  );
}
var Ln = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
function Rn(e) {
  u.useContext(X).static || u.useLayoutEffect(e);
}
function zn() {
  let { isDataRoute: e } = u.useContext(Z);
  return e ? mr() : Bn();
}
function Bn() {
  y(
    In(),
    `useNavigate() may be used only in the context of a <Router> component.`,
  );
  let e = u.useContext(xn),
    { basename: t, navigator: n } = u.useContext(X),
    { matches: r } = u.useContext(Z),
    { pathname: i } = Q(),
    a = JSON.stringify(Se(r)),
    o = u.useRef(!1);
  return (
    Rn(() => {
      o.current = !0;
    }),
    u.useCallback(
      (r, s = {}) => {
        if ((b(o.current, Ln), !o.current)) return;
        if (typeof r == `number`) {
          n.go(r);
          return;
        }
        let c = Ce(r, JSON.parse(a), i, s.relative === `path`);
        (e == null &&
          t !== `/` &&
          (c.pathname = c.pathname === `/` ? t : W([t, c.pathname])),
          (s.replace ? n.replace : n.push)(c, s.state, s));
      },
      [t, n, a, i, e],
    )
  );
}
var Vn = u.createContext(null);
function Hn() {
  return u.useContext(Vn);
}
function Un(e) {
  let t = u.useContext(Z).outlet;
  return u.useMemo(
    () => t && u.createElement(Vn.Provider, { value: e }, t),
    [t, e],
  );
}
function Wn() {
  let { matches: e } = u.useContext(Z);
  return e[e.length - 1]?.params ?? {};
}
function Gn(e, { relative: t } = {}) {
  let { matches: n } = u.useContext(Z),
    { pathname: r } = Q(),
    i = JSON.stringify(Se(n));
  return u.useMemo(() => Ce(e, JSON.parse(i), r, t === `path`), [e, i, r, t]);
}
function Kn(e, t, n) {
  y(
    In(),
    `useRoutes() may be used only in the context of a <Router> component.`,
  );
  let { navigator: r } = u.useContext(X),
    { matches: i } = u.useContext(Z),
    a = i[i.length - 1],
    o = a ? a.params : {},
    s = a ? a.pathname : `/`,
    c = a ? a.pathnameBase : `/`,
    l = a && a.route;
  {
    let e = (l && l.path) || ``;
    gr(
      s,
      !l || e.endsWith(`*`) || e.endsWith(`*?`),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e === `/` ? `*` : `${e}/*`}">.`,
    );
  }
  let d = Q(),
    f;
  if (t) {
    let e = typeof t == `string` ? T(t) : t;
    (y(
      c === `/` || e.pathname?.startsWith(c),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`,
    ),
      (f = e));
  } else f = d;
  let p = f.pathname || `/`,
    m = p;
  if (c !== `/`) {
    let e = c.replace(/^\//, ``).split(`/`);
    m = `/` + p.replace(/^\//, ``).split(`/`).slice(e.length).join(`/`);
  }
  let h =
    n && n.state.matches.length
      ? n.state.matches.map((e) =>
          Object.assign(e, { route: n.manifest[e.route.id] || e.route }),
        )
      : te(e, { pathname: m });
  (b(
    l || h != null,
    `No routes matched location "${f.pathname}${f.search}${f.hash}" `,
  ),
    b(
      h == null ||
        h[h.length - 1].route.element !== void 0 ||
        h[h.length - 1].route.Component !== void 0 ||
        h[h.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${f.pathname}${f.search}${f.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let g = $n(
    h &&
      h.map((e) =>
        Object.assign({}, e, {
          params: Object.assign({}, o, e.params),
          pathname: W([
            c,
            r.encodeLocation
              ? r.encodeLocation(
                  e.pathname
                    .replace(/%/g, `%25`)
                    .replace(/\?/g, `%3F`)
                    .replace(/#/g, `%23`),
                ).pathname
              : e.pathname,
          ]),
          pathnameBase:
            e.pathnameBase === `/`
              ? c
              : W([
                  c,
                  r.encodeLocation
                    ? r.encodeLocation(
                        e.pathnameBase
                          .replace(/%/g, `%25`)
                          .replace(/\?/g, `%3F`)
                          .replace(/#/g, `%23`),
                      ).pathname
                    : e.pathnameBase,
                ]),
        }),
      ),
    i,
    n,
  );
  return t && g
    ? u.createElement(
        On.Provider,
        {
          value: {
            location: {
              pathname: `/`,
              search: ``,
              hash: ``,
              state: null,
              key: `default`,
              mask: void 0,
              ...f,
            },
            navigationType: `POP`,
          },
        },
        g,
      )
    : g;
}
function qn() {
  let e = fr(),
    t = Me(e)
      ? `${e.status} ${e.statusText}`
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    r = `rgba(200,200,200, 0.5)`,
    i = { padding: `0.5rem`, backgroundColor: r },
    a = { padding: `2px 4px`, backgroundColor: r },
    o = null;
  return (
    console.error(`Error handled by React Router default ErrorBoundary:`, e),
    (o = u.createElement(
      u.Fragment,
      null,
      u.createElement(`p`, null, `💿 Hey developer 👋`),
      u.createElement(
        `p`,
        null,
        `You can provide a way better UX than this when your app throws errors by providing your own `,
        u.createElement(`code`, { style: a }, `ErrorBoundary`),
        ` or`,
        ` `,
        u.createElement(`code`, { style: a }, `errorElement`),
        ` prop on your route.`,
      ),
    )),
    u.createElement(
      u.Fragment,
      null,
      u.createElement(`h2`, null, `Unexpected Application Error!`),
      u.createElement(`h3`, { style: { fontStyle: `italic` } }, t),
      n ? u.createElement(`pre`, { style: i }, n) : null,
      o,
    )
  );
}
var Jn = u.createElement(qn, null),
  Yn = class extends u.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          location: e.location,
          revalidation: e.revalidation,
          error: e.error,
        }));
    }
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, t) {
      return t.location !== e.location ||
        (t.revalidation !== `idle` && e.revalidation === `idle`)
        ? { error: e.error, location: e.location, revalidation: e.revalidation }
        : {
            error: e.error === void 0 ? t.error : e.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation,
          };
    }
    componentDidCatch(e, t) {
      this.props.onError
        ? this.props.onError(e, t)
        : console.error(
            `React Router caught the following error during render`,
            e,
          );
    }
    render() {
      let e = this.state.error;
      if (
        this.context &&
        typeof e == `object` &&
        e &&
        `digest` in e &&
        typeof e.digest == `string`
      ) {
        let t = Pn(e.digest);
        t && (e = t);
      }
      let t =
        e === void 0
          ? this.props.children
          : u.createElement(
              Z.Provider,
              { value: this.props.routeContext },
              u.createElement(kn.Provider, {
                value: e,
                children: this.props.component,
              }),
            );
      return this.context ? u.createElement(Zn, { error: e }, t) : t;
    }
  };
Yn.contextType = Cn;
var Xn = new WeakMap();
function Zn({ children: e, error: t }) {
  let { basename: n } = u.useContext(X);
  if (
    typeof t == `object` &&
    t &&
    `digest` in t &&
    typeof t.digest == `string`
  ) {
    let e = Nn(t.digest);
    if (e) {
      let r = Xn.get(t);
      if (r) throw r;
      let i = Fe(e.location, n);
      if (Pe && !Xn.get(t))
        if (i.isExternal || e.reloadDocument)
          window.location.href = i.absoluteURL || i.to;
        else {
          let n = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(i.to, {
              replace: e.replace,
            }),
          );
          throw (Xn.set(t, n), n);
        }
      return u.createElement(`meta`, {
        httpEquiv: `refresh`,
        content: `0;url=${i.absoluteURL || i.to}`,
      });
    }
  }
  return e;
}
function Qn({ routeContext: e, match: t, children: n }) {
  let r = u.useContext(xn);
  return (
    r &&
      r.static &&
      r.staticContext &&
      (t.route.errorElement || t.route.ErrorBoundary) &&
      (r.staticContext._deepestRenderedBoundaryId = t.route.id),
    u.createElement(Z.Provider, { value: e }, n)
  );
}
function $n(e, t = [], n) {
  let r = n?.state;
  if (e == null) {
    if (!r) return null;
    if (r.errors) e = r.matches;
    else if (t.length === 0 && !r.initialized && r.matches.length > 0)
      e = r.matches;
    else return null;
  }
  let i = e,
    a = r?.errors;
  if (a != null) {
    let e = i.findIndex((e) => e.route.id && a?.[e.route.id] !== void 0);
    (y(
      e >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`,
    ),
      (i = i.slice(0, Math.min(i.length, e + 1))));
  }
  let o = !1,
    s = -1;
  if (n && r) {
    o = r.renderFallback;
    for (let e = 0; e < i.length; e++) {
      let t = i[e];
      if (
        ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (s = e),
        t.route.id)
      ) {
        let { loaderData: e, errors: a } = r,
          c =
            t.route.loader &&
            !e.hasOwnProperty(t.route.id) &&
            (!a || a[t.route.id] === void 0);
        if (t.route.lazy || c) {
          (n.isStatic && (o = !0), (i = s >= 0 ? i.slice(0, s + 1) : [i[0]]));
          break;
        }
      }
    }
  }
  let c = n?.onError,
    l =
      r && c
        ? (e, t) => {
            c(e, {
              location: r.location,
              params: r.matches?.[0]?.params ?? {},
              pattern: Ne(r.matches),
              errorInfo: t,
            });
          }
        : void 0;
  return i.reduceRight((e, n, c) => {
    let d,
      f = !1,
      p = null,
      m = null;
    r &&
      ((d = a && n.route.id ? a[n.route.id] : void 0),
      (p = n.route.errorElement || Jn),
      o &&
        (s < 0 && c === 0
          ? (gr(
              `route-fallback`,
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (f = !0),
            (m = null))
          : s === c &&
            ((f = !0), (m = n.route.hydrateFallbackElement || null))));
    let h = t.concat(i.slice(0, c + 1)),
      g = () => {
        let t;
        return (
          (t = d
            ? p
            : f
              ? m
              : n.route.Component
                ? u.createElement(n.route.Component, null)
                : n.route.element
                  ? n.route.element
                  : e),
          u.createElement(Qn, {
            match: n,
            routeContext: { outlet: e, matches: h, isDataRoute: r != null },
            children: t,
          })
        );
      };
    return r && (n.route.ErrorBoundary || n.route.errorElement || c === 0)
      ? u.createElement(Yn, {
          location: r.location,
          revalidation: r.revalidation,
          component: p,
          error: d,
          children: g(),
          routeContext: { outlet: null, matches: h, isDataRoute: !0 },
          onError: l,
        })
      : g();
  }, null);
}
function er(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function tr(e) {
  let t = u.useContext(xn);
  return (y(t, er(e)), t);
}
function nr(e) {
  let t = u.useContext(Sn);
  return (y(t, er(e)), t);
}
function rr(e) {
  let t = u.useContext(Z);
  return (y(t, er(e)), t);
}
function ir(e) {
  let t = rr(e),
    n = t.matches[t.matches.length - 1];
  return (
    y(n.route.id, `${e} can only be used on routes that contain a unique "id"`),
    n.route.id
  );
}
function ar() {
  return ir(`useRouteId`);
}
function or() {
  let e = nr(`useNavigation`);
  return u.useMemo(() => {
    let { matches: t, historyAction: n, ...r } = e.navigation;
    return r;
  }, [e.navigation]);
}
function sr() {
  let e = tr(`useRevalidator`),
    t = nr(`useRevalidator`),
    n = u.useCallback(async () => {
      await e.router.revalidate();
    }, [e.router]);
  return u.useMemo(
    () => ({ revalidate: n, state: t.revalidation }),
    [n, t.revalidation],
  );
}
function cr() {
  let { matches: e, loaderData: t } = nr(`useMatches`);
  return u.useMemo(() => e.map((e) => ne(e, t)), [e, t]);
}
function lr() {
  let e = nr(`useLoaderData`),
    t = ir(`useLoaderData`);
  return e.loaderData[t];
}
function ur(e) {
  return nr(`useRouteLoaderData`).loaderData[e];
}
function dr() {
  let e = nr(`useActionData`),
    t = ir(`useLoaderData`);
  return e.actionData ? e.actionData[t] : void 0;
}
function fr() {
  let e = u.useContext(kn),
    t = nr(`useRouteError`),
    n = ir(`useRouteError`);
  return e === void 0 ? t.errors?.[n] : e;
}
function pr() {
  return u.useContext(Dn)?._data;
}
function mr() {
  let { router: e } = tr(`useNavigate`),
    t = ir(`useNavigate`),
    n = u.useRef(!1);
  return (
    Rn(() => {
      n.current = !0;
    }),
    u.useCallback(
      async (r, i = {}) => {
        (b(n.current, Ln),
          n.current &&
            (typeof r == `number`
              ? await e.navigate(r)
              : await e.navigate(r, { fromRouteId: t, ...i })));
      },
      [e, t],
    )
  );
}
var hr = {};
function gr(e, t, n) {
  !t && !hr[e] && ((hr[e] = !0), b(!1, n));
}
var _r = {};
function vr(e, t) {
  !e && !_r[t] && ((_r[t] = !0), console.warn(t));
}
var yr = u.useOptimistic,
  br = () => void 0;
function xr(e) {
  return yr ? yr(e) : [e, br];
}
function Sr(e) {
  let t = {
    hasErrorBoundary:
      e.hasErrorBoundary || e.ErrorBoundary != null || e.errorElement != null,
  };
  return (
    e.Component &&
      (e.element &&
        b(
          !1,
          "You should not include both `Component` and `element` on your route - `Component` will be used.",
        ),
      Object.assign(t, {
        element: u.createElement(e.Component),
        Component: void 0,
      })),
    e.HydrateFallback &&
      (e.hydrateFallbackElement &&
        b(
          !1,
          "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used.",
        ),
      Object.assign(t, {
        hydrateFallbackElement: u.createElement(e.HydrateFallback),
        HydrateFallback: void 0,
      })),
    e.ErrorBoundary &&
      (e.errorElement &&
        b(
          !1,
          "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used.",
        ),
      Object.assign(t, {
        errorElement: u.createElement(e.ErrorBoundary),
        ErrorBoundary: void 0,
      })),
    t
  );
}
var Cr = [`HydrateFallback`, `hydrateFallbackElement`],
  wr = class {
    constructor() {
      ((this.status = `pending`),
        (this.promise = new Promise((e, t) => {
          ((this.resolve = (t) => {
            this.status === `pending` && ((this.status = `resolved`), e(t));
          }),
            (this.reject = (e) => {
              this.status === `pending` && ((this.status = `rejected`), t(e));
            }));
        })));
    }
  };
function Tr({ router: e, flushSync: t, onError: n, useTransitions: r }) {
  r = wn() || r;
  let [i, a] = u.useState(e.state),
    [o, s] = xr(i),
    [c, l] = u.useState(),
    [d, f] = u.useState({ isTransitioning: !1 }),
    [p, m] = u.useState(),
    [h, g] = u.useState(),
    [_, v] = u.useState(),
    y = u.useRef(new Map()),
    b = u.useCallback(
      (
        i,
        {
          deletedFetchers: o,
          newErrors: c,
          flushSync: d,
          viewTransitionOpts: _,
        },
      ) => {
        (c &&
          n &&
          Object.values(c).forEach((e) =>
            n(e, {
              location: i.location,
              params: i.matches[0]?.params ?? {},
              pattern: Ne(i.matches),
            }),
          ),
          i.fetchers.forEach((e, t) => {
            e.data !== void 0 && y.current.set(t, e.data);
          }),
          o.forEach((e) => y.current.delete(e)),
          vr(
            d === !1 || t != null,
            'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.',
          ));
        let b =
          e.window != null &&
          e.window.document != null &&
          typeof e.window.document.startViewTransition == `function`;
        if (
          (vr(
            _ == null || b,
            "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available.",
          ),
          !_ || !b)
        ) {
          t && d
            ? t(() => a(i))
            : r === !1
              ? a(i)
              : u.startTransition(() => {
                  (r === !0 && s((e) => Er(e, i)), a(i));
                });
          return;
        }
        if (t && d) {
          t(() => {
            (h && (p?.resolve(), h.skipTransition()),
              f({
                isTransitioning: !0,
                flushSync: !0,
                currentLocation: _.currentLocation,
                nextLocation: _.nextLocation,
              }));
          });
          let n = e.window.document.startViewTransition(() => {
            t(() => a(i));
          });
          (n.finished.finally(() => {
            t(() => {
              (m(void 0), g(void 0), l(void 0), f({ isTransitioning: !1 }));
            });
          }),
            t(() => g(n)));
          return;
        }
        h
          ? (p?.resolve(),
            h.skipTransition(),
            v({
              state: i,
              currentLocation: _.currentLocation,
              nextLocation: _.nextLocation,
            }))
          : (l(i),
            f({
              isTransitioning: !0,
              flushSync: !1,
              currentLocation: _.currentLocation,
              nextLocation: _.nextLocation,
            }));
      },
      [e.window, t, h, p, r, s, n],
    );
  (u.useLayoutEffect(() => e.subscribe(b), [e, b]),
    u.useEffect(() => {
      d.isTransitioning && !d.flushSync && m(new wr());
    }, [d]),
    u.useEffect(() => {
      if (p && c && e.window) {
        let t = c,
          n = p.promise,
          i = e.window.document.startViewTransition(async () => {
            (r === !1
              ? a(t)
              : u.startTransition(() => {
                  (r === !0 && s((e) => Er(e, t)), a(t));
                }),
              await n);
          });
        (i.finished.finally(() => {
          (m(void 0), g(void 0), l(void 0), f({ isTransitioning: !1 }));
        }),
          g(i));
      }
    }, [c, p, e.window, r, s]),
    u.useEffect(() => {
      p && c && o.location.key === c.location.key && p.resolve();
    }, [p, h, o.location, c]),
    u.useEffect(() => {
      !d.isTransitioning &&
        _ &&
        (l(_.state),
        f({
          isTransitioning: !0,
          flushSync: !1,
          currentLocation: _.currentLocation,
          nextLocation: _.nextLocation,
        }),
        v(void 0));
    }, [d.isTransitioning, _]));
  let x = u.useMemo(
      () => ({
        createHref: e.createHref,
        encodeLocation: e.encodeLocation,
        go: (t) => e.navigate(t),
        push: (t, n, r) =>
          e.navigate(t, {
            state: n,
            preventScrollReset: r?.preventScrollReset,
          }),
        replace: (t, n, r) =>
          e.navigate(t, {
            replace: !0,
            state: n,
            preventScrollReset: r?.preventScrollReset,
          }),
      }),
      [e],
    ),
    S = e.basename || `/`,
    C = u.useMemo(
      () => ({ router: e, navigator: x, static: !1, basename: S, onError: n }),
      [e, x, S, n],
    );
  return u.createElement(
    u.Fragment,
    null,
    u.createElement(
      xn.Provider,
      { value: C },
      u.createElement(
        Sn.Provider,
        { value: o },
        u.createElement(
          En.Provider,
          { value: y.current },
          u.createElement(
            Tn.Provider,
            { value: d },
            u.createElement(
              Ar,
              {
                basename: S,
                location: o.location,
                navigationType: o.historyAction,
                navigator: x,
                useTransitions: r,
              },
              u.createElement(Dr, {
                routes: e.routes,
                manifest: e.manifest,
                future: e.future,
                state: o,
                isStatic: !1,
                onError: n,
              }),
            ),
          ),
        ),
      ),
    ),
    null,
  );
}
function Er(e, t) {
  return {
    ...e,
    navigation: t.navigation.state === `idle` ? e.navigation : t.navigation,
    revalidation: t.revalidation === `idle` ? e.revalidation : t.revalidation,
    actionData:
      t.navigation.state === `submitting` ? e.actionData : t.actionData,
    fetchers: t.fetchers,
  };
}
var Dr = u.memo(Or);
function Or({
  routes: e,
  manifest: t,
  future: n,
  state: r,
  isStatic: i,
  onError: a,
}) {
  return Kn(e, void 0, {
    manifest: t,
    state: r,
    isStatic: i,
    onError: a,
    future: n,
  });
}
function kr(e) {
  return Un(e.context);
}
function Ar({
  basename: e = `/`,
  children: t = null,
  location: n,
  navigationType: r = `POP`,
  navigator: i,
  static: a = !1,
  useTransitions: o,
}) {
  y(
    !In(),
    `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`,
  );
  let s = e.replace(/^\/*/, `/`),
    c = u.useMemo(
      () => ({
        basename: s,
        navigator: i,
        static: a,
        useTransitions: o,
        future: {},
      }),
      [s, i, a, o],
    );
  typeof n == `string` && (n = T(n));
  let {
      pathname: l = `/`,
      search: d = ``,
      hash: f = ``,
      state: p = null,
      key: m = `default`,
      mask: h,
    } = n,
    g = u.useMemo(() => {
      let e = H(l, s);
      return e == null
        ? null
        : {
            location: {
              pathname: e,
              search: d,
              hash: f,
              state: p,
              key: m,
              mask: h,
            },
            navigationType: r,
          };
    }, [s, l, d, f, p, m, r, h]);
  return (
    b(
      g != null,
      `<Router basename="${s}"> is not able to match the URL "${l}${d}${f}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    g == null
      ? null
      : u.createElement(
          X.Provider,
          { value: c },
          u.createElement(On.Provider, { children: t, value: g }),
        )
  );
}
function jr({ children: e, errorElement: t, resolve: n }) {
  let r = u.useContext(xn),
    i = u.useContext(Sn),
    a = u.useCallback(
      (e, t) => {
        r &&
          r.onError &&
          i &&
          r.onError(e, {
            location: i.location,
            params: i.matches[0]?.params || {},
            pattern: Ne(i.matches),
            errorInfo: t,
          });
      },
      [r, i],
    );
  return u.createElement(
    Mr,
    { resolve: n, errorElement: t, onError: a },
    u.createElement(Nr, null, e),
  );
}
var Mr = class extends u.Component {
  constructor(e) {
    (super(e), (this.state = { error: null }));
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  componentDidCatch(e, t) {
    this.props.onError
      ? this.props.onError(e, t)
      : console.error(`<Await> caught the following error during render`, e, t);
  }
  render() {
    let { children: e, errorElement: t, resolve: n } = this.props,
      r = null,
      i = 0;
    if (!(n instanceof Promise))
      ((i = 1),
        (r = Promise.resolve()),
        Object.defineProperty(r, "_tracked", { get: () => !0 }),
        Object.defineProperty(r, "_data", { get: () => n }));
    else if (this.state.error) {
      i = 2;
      let e = this.state.error;
      ((r = Promise.reject().catch(() => {})),
        Object.defineProperty(r, "_tracked", { get: () => !0 }),
        Object.defineProperty(r, "_error", { get: () => e }));
    } else
      n._tracked
        ? ((r = n), (i = `_error` in r ? 2 : +(`_data` in r)))
        : ((i = 0),
          Object.defineProperty(n, "_tracked", { get: () => !0 }),
          (r = n.then(
            (e) => Object.defineProperty(n, "_data", { get: () => e }),
            (e) => {
              (this.props.onError?.(e),
                Object.defineProperty(n, "_error", { get: () => e }));
            },
          )));
    if (i === 2 && !t) throw r._error;
    if (i === 2) return u.createElement(Dn.Provider, { value: r, children: t });
    if (i === 1) return u.createElement(Dn.Provider, { value: r, children: e });
    throw r;
  }
};
function Nr({ children: e }) {
  let t = pr(),
    n = typeof e == `function` ? e(t) : e;
  return u.createElement(u.Fragment, null, n);
}
function Pr() {
  return { params: Wn(), loaderData: lr(), actionData: dr(), matches: cr() };
}
function Fr(e) {
  return function () {
    let t = Pr();
    return u.createElement(e, t);
  };
}
function Ir() {
  return { params: Wn(), loaderData: lr(), actionData: dr(), error: fr() };
}
function Lr(e) {
  return function () {
    let t = Ir();
    return u.createElement(e, t);
  };
}
var Rr = `get`,
  zr = `application/x-www-form-urlencoded`;
function Br(e) {
  return typeof HTMLElement < `u` && e instanceof HTMLElement;
}
function Vr(e) {
  return Br(e) && e.tagName.toLowerCase() === `button`;
}
function Hr(e) {
  return Br(e) && e.tagName.toLowerCase() === `form`;
}
function Ur(e) {
  return Br(e) && e.tagName.toLowerCase() === `input`;
}
function Wr(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Gr(e, t) {
  return e.button === 0 && (!t || t === `_self`) && !Wr(e);
}
function Kr(e = ``) {
  return new URLSearchParams(
    typeof e == `string` || Array.isArray(e) || e instanceof URLSearchParams
      ? e
      : Object.keys(e).reduce((t, n) => {
          let r = e[n];
          return t.concat(Array.isArray(r) ? r.map((e) => [n, e]) : [[n, r]]);
        }, []),
  );
}
function qr(e, t) {
  let n = Kr(e);
  return (
    t &&
      t.forEach((e, r) => {
        n.has(r) ||
          t.getAll(r).forEach((e) => {
            n.append(r, e);
          });
      }),
    n
  );
}
var Jr = null;
function Yr() {
  if (Jr === null)
    try {
      (new FormData(document.createElement(`form`), 0), (Jr = !1));
    } catch {
      Jr = !0;
    }
  return Jr;
}
var Xr = new Set([
  `application/x-www-form-urlencoded`,
  `multipart/form-data`,
  `text/plain`,
]);
function Zr(e) {
  return e != null && !Xr.has(e)
    ? (b(
        !1,
        `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${zr}"`,
      ),
      null)
    : e;
}
function Qr(e, t) {
  let n, r, i, a, o;
  if (Hr(e)) {
    let o = e.getAttribute(`action`);
    ((r = o ? H(o, t) : null),
      (n = e.getAttribute(`method`) || Rr),
      (i = Zr(e.getAttribute(`enctype`)) || zr),
      (a = new FormData(e)));
  } else if (Vr(e) || (Ur(e) && (e.type === `submit` || e.type === `image`))) {
    let o = e.form;
    if (o == null)
      throw Error(
        `Cannot submit a <button> or <input type="submit"> without a <form>`,
      );
    let s = e.getAttribute(`formaction`) || o.getAttribute(`action`);
    if (
      ((r = s ? H(s, t) : null),
      (n = e.getAttribute(`formmethod`) || o.getAttribute(`method`) || Rr),
      (i =
        Zr(e.getAttribute(`formenctype`)) ||
        Zr(o.getAttribute(`enctype`)) ||
        zr),
      (a = new FormData(o, e)),
      !Yr())
    ) {
      let { name: t, type: n, value: r } = e;
      if (n === `image`) {
        let e = t ? `${t}.` : ``;
        (a.append(`${e}x`, `0`), a.append(`${e}y`, `0`));
      } else t && a.append(t, r);
    }
  } else if (Br(e))
    throw Error(
      `Cannot submit element that is not <form>, <button>, or <input type="submit|image">`,
    );
  else ((n = Rr), (r = null), (i = zr), (o = e));
  return (
    a && i === `text/plain` && ((o = a), (a = void 0)),
    { action: r, method: n.toLowerCase(), encType: i, formData: a, body: o }
  );
}
var $r = -1,
  ei = -2,
  ti = -3,
  ni = -4,
  ri = -5,
  ii = -6,
  ai = -7,
  oi = `B`,
  si = `D`,
  ci = `E`,
  li = `M`,
  ui = `N`,
  di = `P`,
  fi = `R`,
  pi = `S`,
  mi = `Y`,
  hi = `U`,
  gi = `Z`,
  _i = [
    `EvalError`,
    `RangeError`,
    `ReferenceError`,
    `SyntaxError`,
    `TypeError`,
    `URIError`,
  ],
  vi = class {
    constructor() {
      this.promise = new Promise((e, t) => {
        ((this.resolve = e), (this.reject = t));
      });
    }
  };
function yi() {
  let e = new TextDecoder(),
    t = ``;
  return new TransformStream({
    transform(n, r) {
      let i = e.decode(n, { stream: !0 }),
        a = (t + i).split(`
`);
      t = a.pop() || ``;
      for (let e of a) r.enqueue(e);
    },
    flush(e) {
      t && e.enqueue(t);
    },
  });
}
Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);
var bi =
  typeof window < `u` ? window : typeof globalThis < `u` ? globalThis : void 0;
function xi(e) {
  let { hydrated: t, values: n } = this;
  if (typeof e == `number`) return Si.call(this, e);
  if (!Array.isArray(e) || !e.length) throw SyntaxError();
  let r = n.length;
  for (let t of e) n.push(t);
  return ((t.length = n.length), Si.call(this, r));
}
function Si(e) {
  let { hydrated: t, values: n, deferred: r, plugins: i } = this,
    a,
    o = [
      [
        e,
        (e) => {
          a = e;
        },
      ],
    ],
    s = [];
  for (; o.length > 0;) {
    let [e, a] = o.pop();
    switch (e) {
      case ai:
        a(void 0);
        continue;
      case ri:
        a(null);
        continue;
      case ei:
        a(NaN);
        continue;
      case ii:
        a(1 / 0);
        continue;
      case ti:
        a(-1 / 0);
        continue;
      case ni:
        a(-0);
        continue;
    }
    if (t[e]) {
      a(t[e]);
      continue;
    }
    let c = n[e];
    if (!c || typeof c != `object`) {
      ((t[e] = c), a(c));
      continue;
    }
    if (Array.isArray(c))
      if (typeof c[0] == `string`) {
        let [n, l, u] = c;
        switch (n) {
          case si:
            a((t[e] = new Date(l)));
            continue;
          case hi:
            a((t[e] = new URL(l)));
            continue;
          case oi:
            a((t[e] = BigInt(l)));
            continue;
          case fi:
            a((t[e] = new RegExp(l, u)));
            continue;
          case mi:
            a((t[e] = Symbol.for(l)));
            continue;
          case pi:
            let n = new Set();
            t[e] = n;
            for (let e = c.length - 1; e > 0; e--)
              o.push([
                c[e],
                (e) => {
                  n.add(e);
                },
              ]);
            a(n);
            continue;
          case li:
            let d = new Map();
            t[e] = d;
            for (let e = c.length - 2; e > 0; e -= 2) {
              let t = [];
              (o.push([
                c[e + 1],
                (e) => {
                  t[1] = e;
                },
              ]),
                o.push([
                  c[e],
                  (e) => {
                    t[0] = e;
                  },
                ]),
                s.push(() => {
                  d.set(t[0], t[1]);
                }));
            }
            a(d);
            continue;
          case ui:
            let f = Object.create(null);
            t[e] = f;
            for (let e of Object.keys(l).reverse()) {
              let t = [];
              (o.push([
                l[e],
                (e) => {
                  t[1] = e;
                },
              ]),
                o.push([
                  Number(e.slice(1)),
                  (e) => {
                    t[0] = e;
                  },
                ]),
                s.push(() => {
                  f[t[0]] = t[1];
                }));
            }
            a(f);
            continue;
          case di:
            if (t[l]) a((t[e] = t[l]));
            else {
              let n = new vi();
              ((r[l] = n), a((t[e] = n.promise)));
            }
            continue;
          case ci:
            let [, p, m] = c,
              h =
                m &&
                bi &&
                _i.includes(m) &&
                m in bi &&
                typeof bi[m] == `function`
                  ? new bi[m](p)
                  : Error(p);
            ((t[e] = h), a(h));
            continue;
          case gi:
            a((t[e] = t[l]));
            continue;
          default:
            if (Array.isArray(i)) {
              let n = [],
                r = c.slice(1);
              for (let e = 0; e < r.length; e++) {
                let t = r[e];
                o.push([
                  t,
                  (t) => {
                    n[e] = t;
                  },
                ]);
              }
              s.push(() => {
                for (let r of i) {
                  let i = r(c[0], ...n);
                  if (i) {
                    a((t[e] = i.value));
                    return;
                  }
                }
                throw SyntaxError();
              });
              continue;
            }
            throw SyntaxError();
        }
      } else {
        let n = [];
        t[e] = n;
        for (let e = 0; e < c.length; e++) {
          let t = c[e];
          t !== $r &&
            o.push([
              t,
              (t) => {
                n[e] = t;
              },
            ]);
        }
        a(n);
        continue;
      }
    else {
      let n = {};
      t[e] = n;
      for (let e of Object.keys(c).reverse()) {
        let t = [];
        (o.push([
          c[e],
          (e) => {
            t[1] = e;
          },
        ]),
          o.push([
            Number(e.slice(1)),
            (e) => {
              t[0] = e;
            },
          ]),
          s.push(() => {
            n[t[0]] = t[1];
          }));
      }
      a(n);
      continue;
    }
  }
  for (; s.length > 0;) s.pop()();
  return a;
}
async function Ci(e, t) {
  let { plugins: n } = t ?? {},
    r = new vi(),
    i = e.pipeThrough(yi()).getReader(),
    a = { values: [], hydrated: [], deferred: {}, plugins: n },
    o = await wi.call(a, i),
    s = r.promise;
  return (
    o.done
      ? r.resolve()
      : (s = Ti.call(a, i)
          .then(r.resolve)
          .catch((e) => {
            for (let t of Object.values(a.deferred)) t.reject(e);
            r.reject(e);
          })),
    { done: s.then(() => i.closed), value: o.value }
  );
}
async function wi(e) {
  let t = await e.read();
  if (!t.value) throw SyntaxError();
  let n;
  try {
    n = JSON.parse(t.value);
  } catch {
    throw SyntaxError();
  }
  return { done: t.done, value: xi.call(this, n) };
}
async function Ti(e) {
  let t = await e.read();
  for (; !t.done;) {
    if (!t.value) continue;
    let n = t.value;
    switch (n[0]) {
      case di: {
        let e = n.indexOf(`:`),
          t = Number(n.slice(1, e)),
          r = this.deferred[t];
        if (!r) throw Error(`Deferred ID ${t} not found in stream`);
        let i = n.slice(e + 1),
          a;
        try {
          a = JSON.parse(i);
        } catch {
          throw SyntaxError();
        }
        let o = xi.call(this, a);
        r.resolve(o);
        break;
      }
      case ci: {
        let e = n.indexOf(`:`),
          t = Number(n.slice(1, e)),
          r = this.deferred[t];
        if (!r) throw Error(`Deferred ID ${t} not found in stream`);
        let i = n.slice(e + 1),
          a;
        try {
          a = JSON.parse(i);
        } catch {
          throw SyntaxError();
        }
        let o = xi.call(this, a);
        r.reject(o);
        break;
      }
      default:
        throw SyntaxError();
    }
    t = await e.read();
  }
}
async function Ei(e) {
  let t = { signal: e.signal };
  if (e.method !== `GET`) {
    t.method = e.method;
    let n = e.headers.get(`Content-Type`);
    n && /\bapplication\/json\b/.test(n)
      ? ((t.headers = { "Content-Type": n }),
        (t.body = JSON.stringify(await e.json())))
      : n && /\btext\/plain\b/.test(n)
        ? ((t.headers = { "Content-Type": n }), (t.body = await e.text()))
        : n && /\bapplication\/x-www-form-urlencoded\b/.test(n)
          ? (t.body = new URLSearchParams(await e.text()))
          : (t.body = await e.formData());
  }
  return t;
}
var Di = {
    "&": `\\u0026`,
    ">": `\\u003e`,
    "<": `\\u003c`,
    "\u2028": `\\u2028`,
    "\u2029": `\\u2029`,
  },
  Oi = /[&><\u2028\u2029]/g;
function ki(e) {
  return e.replace(Oi, (e) => Di[e]);
}
function $(e, t) {
  if (e === !1 || e == null) throw Error(t);
}
var Ai = Symbol(`SingleFetchRedirect`),
  ji = class extends Error {},
  Mi = new Set([100, 101, 204, 205]);
function Ni(e, t, n, r, i, a) {
  let o = Pi(
    e,
    (e) => {
      let n = t.routes[e.route.id];
      return (
        $(n, `Route not found in manifest`),
        { hasLoader: n.hasLoader, hasClientLoader: n.hasClientLoader }
      );
    },
    Hi,
    r,
    i,
    a,
  );
  return async (e) => e.runClientMiddleware(o);
}
function Pi(e, t, n, r, i, a, o = () => !0) {
  return async (s) => {
    let { request: c, matches: l, fetcherKey: u } = s,
      d = e();
    if (c.method !== `GET`) return Fi(s, n, i, a);
    let f = l.some((e) => {
      let { hasLoader: n, hasClientLoader: r } = t(e);
      return e.shouldCallHandler() && n && !r;
    });
    return !r && !f
      ? Ii(s, t, n, i, a)
      : u
        ? zi(s, n, i, a)
        : Li(s, d, t, n, r, i, a, o);
  };
}
async function Fi(e, t, n, r) {
  let i = e.matches.find((e) => e.shouldCallHandler());
  $(i, `No action match found`);
  let a,
    o = await i.resolve(
      async (o) =>
        await o(async () => {
          let { data: o, status: s } = await t(e, n, r, [i.route.id]);
          return ((a = s), Wi(o, i.route.id));
        }),
    );
  return on(o.result) || Me(o.result) || an(o.result)
    ? { [i.route.id]: o }
    : { [i.route.id]: { type: o.type, result: Ae(o.result, a) } };
}
async function Ii(e, t, n, r, i) {
  let a = e.matches.filter((e) => e.shouldCallHandler()),
    o = {};
  return (
    await Promise.all(
      a.map((a) =>
        a.resolve(async (s) => {
          try {
            let { hasClientLoader: c } = t(a),
              l = a.route.id,
              u = c
                ? await s(async () => {
                    let { data: t } = await n(e, r, i, [l]);
                    return Wi(t, l);
                  })
                : await s();
            o[a.route.id] = { type: `data`, result: u };
          } catch (e) {
            o[a.route.id] = { type: `error`, result: e };
          }
        }),
      ),
    ),
    o
  );
}
async function Li(e, t, n, r, i, a, o, s = () => !0) {
  let c = new Set(),
    l = !1,
    u = e.matches.map(() => Gi()),
    d = Gi(),
    f = {},
    p = Promise.all(
      e.matches.map(async (t, i) =>
        t.resolve(async (p) => {
          u[i].resolve();
          let m = t.route.id,
            { hasLoader: h, hasClientLoader: g } = n(t),
            _ =
              !t.shouldRevalidateArgs ||
              t.shouldRevalidateArgs.actionStatus == null ||
              t.shouldRevalidateArgs.actionStatus < 400;
          if (!t.shouldCallHandler(_)) {
            l ||= t.shouldRevalidateArgs != null && h;
            return;
          }
          if (s(t) && g) {
            h && (l = !0);
            try {
              let t = await p(async () => {
                let { data: t } = await r(e, a, o, [m]);
                return Wi(t, m);
              });
              f[m] = { type: `data`, result: t };
            } catch (e) {
              f[m] = { type: `error`, result: e };
            }
            return;
          }
          h && c.add(m);
          try {
            let e = await p(async () => Wi(await d.promise, m));
            f[m] = { type: `data`, result: e };
          } catch (e) {
            f[m] = { type: `error`, result: e };
          }
        }),
      ),
    );
  if (
    (await Promise.all(u.map((e) => e.promise)),
    ((!t.state.initialized && t.state.navigation.state === `idle`) ||
      c.size === 0) &&
      !window.__reactRouterHdrActive)
  )
    d.resolve({ routes: {} });
  else {
    let t = i && l && c.size > 0 ? [...c.keys()] : void 0;
    try {
      let n = await r(e, a, o, t);
      d.resolve(n.data);
    } catch (e) {
      d.reject(e);
    }
  }
  return (await p, await Ri(d.promise, e.matches, c, f), f);
}
async function Ri(e, t, n, r) {
  try {
    let i,
      a = await e;
    if (`routes` in a) {
      for (let e of t)
        if (e.route.id in a.routes) {
          let t = a.routes[e.route.id];
          if (`error` in t) {
            ((i = t.error),
              r[e.route.id]?.result ??
                (r[e.route.id] = { type: `error`, result: i }));
            break;
          }
        }
    }
    i !== void 0 &&
      Array.from(n.values()).forEach((e) => {
        r[e].result instanceof ji && (r[e].result = i);
      });
  } catch {}
}
async function zi(e, t, n, r) {
  let i = e.matches.find((e) => e.shouldCallHandler());
  $(i, `No fetcher match found`);
  let a = i.route.id,
    o = await i.resolve(async (i) =>
      i(async () => {
        let { data: i } = await t(e, n, r, [a]);
        return Wi(i, a);
      }),
    );
  return { [i.route.id]: o };
}
function Bi(e) {
  let t = e.searchParams.getAll(`index`);
  e.searchParams.delete(`index`);
  let n = [];
  for (let e of t) e && n.push(e);
  for (let t of n) e.searchParams.append(`index`, t);
  return e;
}
function Vi(e, t, n, r) {
  let i =
    typeof e == `string`
      ? new URL(
          e,
          typeof window > `u`
            ? `server://singlefetch/`
            : window.location.origin,
        )
      : e;
  return (
    n
      ? i.pathname.endsWith(`/`)
        ? (i.pathname = `${i.pathname}_.${r}`)
        : (i.pathname = `${i.pathname}.${r}`)
      : i.pathname === `/`
        ? (i.pathname = `_root.${r}`)
        : t && H(i.pathname, t) === `/`
          ? (i.pathname = `${Te(t)}/_root.${r}`)
          : (i.pathname = `${Te(i.pathname)}.${r}`),
    i
  );
}
async function Hi(e, t, n, r) {
  let { request: i } = e,
    a = Vi(i.url, t, n, `data`);
  i.method === `GET` &&
    ((a = Bi(a)), r && a.searchParams.set(`_routes`, r.join(`,`)));
  let o = await fetch(a, await Ei(i));
  if (o.status >= 400 && !o.headers.has(`X-Remix-Response`))
    throw new G(o.status, o.statusText, await o.text());
  if (o.status === 204 && o.headers.has(`X-Remix-Redirect`))
    return {
      status: 202,
      data: {
        redirect: {
          redirect: o.headers.get(`X-Remix-Redirect`),
          status: Number(o.headers.get(`X-Remix-Status`) || `302`),
          revalidate: o.headers.get(`X-Remix-Revalidate`) === `true`,
          reload: o.headers.get(`X-Remix-Reload-Document`) === `true`,
          replace: o.headers.get(`X-Remix-Replace`) === `true`,
        },
      },
    };
  if (Mi.has(o.status)) {
    let e = {};
    return (
      r && i.method !== `GET` && (e[r[0]] = { data: void 0 }),
      { status: o.status, data: { routes: e } }
    );
  }
  $(o.body, `No response body to decode`);
  try {
    let e = await Ui(o.body, window),
      t;
    if (i.method === `GET`) {
      let n = e.value;
      t = Ai in n ? { redirect: n[Ai] } : { routes: n };
    } else {
      let n = e.value,
        i = r?.[0];
      ($(i, `No routeId found for single fetch call decoding`),
        (t = `redirect` in n ? { redirect: n } : { routes: { [i]: n } }));
    }
    return { status: o.status, data: t };
  } catch {
    throw Error(`Unable to decode turbo-stream response`);
  }
}
function Ui(e, t) {
  return Ci(e, {
    plugins: [
      (e, ...n) => {
        if (e === `SanitizedError`) {
          let [e, r, i] = n,
            a = Error;
          e &&
            _i.includes(e) &&
            e in t &&
            typeof t[e] == `function` &&
            (a = t[e]);
          let o = new a(r);
          return ((o.stack = i), { value: o });
        }
        if (e === `ErrorResponse`) {
          let [e, t, r] = n;
          return { value: new G(t, r, e) };
        }
        if (e === `SingleFetchRedirect`) return { value: { [Ai]: n[0] } };
        if (e === `SingleFetchClassInstance`) return { value: n[0] };
        if (e === `SingleFetchFallback`) return { value: void 0 };
      },
    ],
  });
}
function Wi(e, t) {
  if (`redirect` in e) {
    let {
      redirect: t,
      revalidate: n,
      reload: r,
      replace: i,
      status: a,
    } = e.redirect;
    throw je(t, {
      status: a,
      headers: {
        ...(n ? { "X-Remix-Revalidate": `yes` } : null),
        ...(r ? { "X-Remix-Reload-Document": `yes` } : null),
        ...(i ? { "X-Remix-Replace": `yes` } : null),
      },
    });
  }
  let n = e.routes[t];
  if (n == null) throw new ji(`No result found for routeId "${t}"`);
  if (`error` in n) throw n.error;
  if (`data` in n) return n.data;
  throw Error(`Invalid response found for routeId "${t}"`);
}
function Gi() {
  let e,
    t,
    n = new Promise((r, i) => {
      ((e = async (e) => {
        r(e);
        try {
          await n;
        } catch {}
      }),
        (t = async (e) => {
          i(e);
          try {
            await n;
          } catch {}
        }));
    });
  return { promise: n, resolve: e, reject: t };
}
async function Ki(e, t) {
  if (e.id in t) return t[e.id];
  try {
    let n = await c(() => import(e.module), []);
    return ((t[e.id] = n), n);
  } catch (t) {
    return (
      console.error(
        `Error loading route module \`${e.module}\`, reloading page...`,
      ),
      console.error(t),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function qi(e, t, n) {
  return aa(
    e
      .map((e) => {
        let r = t[e.route.id],
          i = n.routes[e.route.id];
        return [
          i && i.css ? i.css.map((e) => ({ rel: `stylesheet`, href: e })) : [],
          r?.links?.() || [],
        ];
      })
      .flat(2),
    na(e, n),
  );
}
function Ji(e) {
  return e.css ? e.css.map((e) => ({ rel: `stylesheet`, href: e })) : [];
}
async function Yi(e) {
  if (!e.css) return;
  let t = Ji(e);
  await Promise.all(t.map(Zi));
}
async function Xi(e, t) {
  if ((!e.css && !t.links) || !sa()) return;
  let n = [];
  if (
    (e.css && n.push(...Ji(e)), t.links && n.push(...t.links()), n.length === 0)
  )
    return;
  let r = [];
  for (let e of n)
    !Qi(e) &&
      e.rel === `stylesheet` &&
      r.push({ ...e, rel: `preload`, as: `style` });
  await Promise.all(r.map(Zi));
}
async function Zi(e) {
  return new Promise((t) => {
    if (
      (e.media && !window.matchMedia(e.media).matches) ||
      document.querySelector(`link[rel="stylesheet"][href="${e.href}"]`)
    )
      return t();
    let n = document.createElement(`link`);
    Object.assign(n, e);
    function r() {
      document.head.contains(n) && document.head.removeChild(n);
    }
    ((n.onload = () => {
      (r(), t());
    }),
      (n.onerror = () => {
        (r(), t());
      }),
      document.head.appendChild(n));
  });
}
function Qi(e) {
  return e != null && typeof e.page == `string`;
}
function $i(e) {
  return e == null
    ? !1
    : e.href == null
      ? e.rel === `preload` &&
        typeof e.imageSrcSet == `string` &&
        typeof e.imageSizes == `string`
      : typeof e.rel == `string` && typeof e.href == `string`;
}
async function ea(e, t, n) {
  return aa(
    (
      await Promise.all(
        e.map(async (e) => {
          let r = t.routes[e.route.id];
          if (r) {
            let e = await Ki(r, n);
            return e.links ? e.links() : [];
          }
          return [];
        }),
      )
    )
      .flat(1)
      .filter($i)
      .filter((e) => e.rel === `stylesheet` || e.rel === `preload`)
      .map((e) =>
        e.rel === `stylesheet`
          ? { ...e, rel: `prefetch`, as: `style` }
          : { ...e, rel: `prefetch` },
      ),
  );
}
function ta(e, t, n, r, i, a) {
  let o = (e, t) => !n[t] || e.route.id !== n[t].route.id,
    s = (e, t) =>
      n[t].pathname !== e.pathname ||
      (n[t].route.path?.endsWith(`*`) && n[t].params[`*`] !== e.params[`*`]);
  return a === `assets`
    ? t.filter((e, t) => o(e, t) || s(e, t))
    : a === `data`
      ? t.filter((t, a) => {
          let c = r.routes[t.route.id];
          if (!c || !c.hasLoader) return !1;
          if (o(t, a) || s(t, a)) return !0;
          if (t.route.shouldRevalidate) {
            let r = t.route.shouldRevalidate({
              currentUrl: new URL(
                i.pathname + i.search + i.hash,
                window.origin,
              ),
              currentParams: n[0]?.params || {},
              nextUrl: new URL(e, window.origin),
              nextParams: t.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof r == `boolean`) return r;
          }
          return !0;
        })
      : [];
}
function na(e, t, { includeHydrateFallback: n } = {}) {
  return ra(
    e
      .map((e) => {
        let r = t.routes[e.route.id];
        if (!r) return [];
        let i = [r.module];
        return (
          r.clientActionModule && (i = i.concat(r.clientActionModule)),
          r.clientLoaderModule && (i = i.concat(r.clientLoaderModule)),
          n &&
            r.hydrateFallbackModule &&
            (i = i.concat(r.hydrateFallbackModule)),
          r.imports && (i = i.concat(r.imports)),
          i
        );
      })
      .flat(1),
  );
}
function ra(e) {
  return [...new Set(e)];
}
function ia(e) {
  let t = {},
    n = Object.keys(e).sort();
  for (let r of n) t[r] = e[r];
  return t;
}
function aa(e, t) {
  let n = new Set(),
    r = new Set(t);
  return e.reduce((e, i) => {
    if (t && !Qi(i) && i.as === `script` && i.href && r.has(i.href)) return e;
    let a = JSON.stringify(ia(i));
    return (n.has(a) || (n.add(a), e.push({ key: a, link: i })), e);
  }, []);
}
var oa;
function sa() {
  if (oa !== void 0) return oa;
  let e = document.createElement(`link`);
  return ((oa = e.relList.supports(`preload`)), (e = null), oa);
}
function ca() {
  return u.createElement(
    $a,
    { title: `Loading...`, renderScripts: !0 },
    u.createElement(`script`, {
      dangerouslySetInnerHTML: {
        __html: `
              console.log(
                "💿 Hey developer 👋. You can provide a way better UX than this " +
                "when your app is loading JS modules and/or running \`clientLoader\` " +
                "functions. Check out https://reactrouter.com/start/framework/route-module#hydratefallback " +
                "for more information."
              );
            `,
      },
    }),
  );
}
function la(e) {
  let t = {};
  return (
    Object.values(e).forEach((e) => {
      if (e) {
        let n = e.parentId || ``;
        (t[n] || (t[n] = []), t[n].push(e));
      }
    }),
    t
  );
}
function ua(e, t, n) {
  let r = va(t),
    i =
      t.HydrateFallback && (!n || e.id === `root`)
        ? t.HydrateFallback
        : e.id === `root`
          ? ca
          : void 0,
    a = t.ErrorBoundary
      ? t.ErrorBoundary
      : e.id === `root`
        ? () => u.createElement(Qa, { error: fr() })
        : void 0;
  return e.id === `root` && t.Layout
    ? {
        ...(r
          ? {
              element: u.createElement(
                t.Layout,
                null,
                u.createElement(r, null),
              ),
            }
          : { Component: r }),
        ...(a
          ? {
              errorElement: u.createElement(
                t.Layout,
                null,
                u.createElement(a, null),
              ),
            }
          : { ErrorBoundary: a }),
        ...(i
          ? {
              hydrateFallbackElement: u.createElement(
                t.Layout,
                null,
                u.createElement(i, null),
              ),
            }
          : { HydrateFallback: i }),
      }
    : { Component: r, ErrorBoundary: a, HydrateFallback: i };
}
function da(e, t, n, r, i, a) {
  return ma(t, n, r, i, a, ``, la(t), e);
}
function fa(e, t) {
  if ((e === `loader` && !t.hasLoader) || (e === `action` && !t.hasAction)) {
    let n = `You are trying to call ${e === `action` ? `serverAction()` : `serverLoader()`} on a route that does not have a server ${e} (routeId: "${t.id}")`;
    throw (console.error(n), new G(400, `Bad Request`, Error(n), !0));
  }
}
function pa(e, t) {
  let n = e === `clientAction` ? `a` : `an`,
    r = `Route "${t}" does not have ${n} ${e}, but you are trying to submit to it. To fix this, please add ${n} \`${e}\` function to the route`;
  throw (console.error(r), new G(405, `Method Not Allowed`, Error(r), !0));
}
function ma(e, t, n, r, i, a = ``, o = la(e), s) {
  return (o[a] || []).map((a) => {
    let l = t[a.id];
    function u(e) {
      return (
        $(
          typeof e == `function`,
          `No single fetch function available for route handler`,
        ),
        e()
      );
    }
    function d(e) {
      return a.hasLoader ? u(e) : Promise.resolve(null);
    }
    function f(e) {
      if (!a.hasAction) throw pa(`action`, a.id);
      return u(e);
    }
    function p(e) {
      c(() => import(e), []);
    }
    function m(e) {
      (e.clientActionModule && p(e.clientActionModule),
        e.clientLoaderModule && p(e.clientLoaderModule));
    }
    async function h(e) {
      let n = t[a.id],
        r = n ? Xi(a, n) : Promise.resolve();
      try {
        return e();
      } finally {
        await r;
      }
    }
    let g = { id: a.id, index: a.index, path: a.path };
    if (l) {
      Object.assign(g, {
        ...g,
        ...ua(a, l, i),
        middleware: l.clientMiddleware,
        handle: l.handle,
        shouldRevalidate: ha(g.path, l, a, r, s),
      });
      let e = n && n.loaderData && a.id in n.loaderData,
        t = e ? n?.loaderData?.[a.id] : void 0,
        o = n && n.errors && a.id in n.errors,
        c = o ? n?.errors?.[a.id] : void 0,
        u = s == null && (l.clientLoader?.hydrate === !0 || !a.hasLoader);
      ((g.loader = async (
        { request: n, params: r, context: i, pattern: s, url: f },
        p,
      ) => {
        let m = u;
        return (
          (u = !1),
          await h(
            async () => (
              $(l, "No `routeModule` available for critical-route loader"),
              l.clientLoader
                ? l.clientLoader({
                    request: n,
                    params: r,
                    context: i,
                    pattern: s,
                    url: f,
                    async serverLoader() {
                      if ((fa(`loader`, a), m)) {
                        if (e) return t;
                        if (o) throw c;
                      }
                      return d(p);
                    },
                  })
                : d(p)
            ),
          )
        );
      }),
        (g.loader.hydrate = ya(a.id, l.clientLoader, a.hasLoader, i)),
        (g.action = (
          { request: e, params: t, context: n, pattern: r, url: o },
          s,
        ) =>
          h(async () => {
            if (
              ($(l, "No `routeModule` available for critical-route action"),
              !l.clientAction)
            ) {
              if (i) throw pa(`clientAction`, a.id);
              return f(s);
            }
            return l.clientAction({
              request: e,
              params: t,
              context: n,
              pattern: r,
              url: o,
              async serverAction() {
                return (fa(`action`, a), f(s));
              },
            });
          })));
    } else {
      (a.hasClientLoader || (g.loader = (e, t) => h(() => d(t))),
        a.hasClientAction ||
          (g.action = (e, t) =>
            h(() => {
              if (i) throw pa(`clientAction`, a.id);
              return f(t);
            })));
      let e;
      async function n() {
        return (
          (e ||= (async () => {
            (a.clientLoaderModule || a.clientActionModule) &&
              (await new Promise((e) => setTimeout(e, 0)));
            let e = _a(a, t);
            return (m(a), await e);
          })()),
          await e
        );
      }
      g.lazy = {
        loader: a.hasClientLoader
          ? async () => {
              let { clientLoader: e } = a.clientLoaderModule
                ? await c(() => import(a.clientLoaderModule), [])
                : await n();
              return (
                $(e, "No `clientLoader` export found"),
                (t, n) =>
                  e({
                    ...t,
                    async serverLoader() {
                      return (fa(`loader`, a), d(n));
                    },
                  })
              );
            }
          : void 0,
        action: a.hasClientAction
          ? async () => {
              let e = a.clientActionModule
                ? c(() => import(a.clientActionModule), [])
                : n();
              m(a);
              let { clientAction: t } = await e;
              return (
                $(t, "No `clientAction` export found"),
                (e, n) =>
                  t({
                    ...e,
                    async serverAction() {
                      return (fa(`action`, a), f(n));
                    },
                  })
              );
            }
          : void 0,
        middleware: a.hasClientMiddleware
          ? async () => {
              let { clientMiddleware: e } = a.clientMiddlewareModule
                ? await c(() => import(a.clientMiddlewareModule), [])
                : await n();
              return ($(e, "No `clientMiddleware` export found"), e);
            }
          : void 0,
        shouldRevalidate: async () => {
          let e = await n();
          return ha(g.path, e, a, r, s);
        },
        handle: async () => (await n()).handle,
        Component: async () => (await n()).Component,
        ErrorBoundary: a.hasErrorBoundary
          ? async () => (await n()).ErrorBoundary
          : void 0,
      };
    }
    let _ = ma(e, t, n, r, i, a.id, o, s);
    return (_.length > 0 && (g.children = _), g);
  });
}
function ha(e, t, n, r, i) {
  if (i) return ga(n.id, t.shouldRevalidate, i);
  if (!r && n.hasLoader && !n.hasClientLoader) {
    let n = e ? me(e)[1].map((e) => e.paramName) : [],
      r = (e) => n.some((t) => e.currentParams[t] !== e.nextParams[t]);
    if (t.shouldRevalidate) {
      let e = t.shouldRevalidate;
      return (t) => e({ ...t, defaultShouldRevalidate: r(t) });
    } else return (e) => r(e);
  }
  return t.shouldRevalidate;
}
function ga(e, t, n) {
  let r = !1;
  return (i) =>
    r ? (t ? t(i) : i.defaultShouldRevalidate) : ((r = !0), n.has(e));
}
async function _a(e, t) {
  let n = Ki(e, t),
    r = Yi(e),
    i = await n;
  return (
    await Promise.all([r, Xi(e, i)]),
    {
      Component: va(i),
      ErrorBoundary: i.ErrorBoundary,
      clientMiddleware: i.clientMiddleware,
      clientAction: i.clientAction,
      clientLoader: i.clientLoader,
      handle: i.handle,
      links: i.links,
      meta: i.meta,
      shouldRevalidate: i.shouldRevalidate,
    }
  );
}
function va(e) {
  if (
    e.default != null &&
    !(typeof e.default == `object` && Object.keys(e.default).length === 0)
  )
    return e.default;
}
function ya(e, t, n, r) {
  return (r && e !== `root`) || (t != null && (t.hydrate === !0 || n !== !0));
}
var ba = new Set(),
  xa = 1e3,
  Sa = new Set();
function Ca(e, t) {
  return e.mode === `lazy` && t === !0;
}
function wa({ sri: e, ...t }, n) {
  let r = new Set(n.state.matches.map((e) => e.route.id)),
    i = n.state.location.pathname.split(`/`).filter(Boolean),
    a = [`/`];
  for (i.pop(); i.length > 0;) (a.push(`/${i.join(`/`)}`), i.pop());
  a.forEach((e) => {
    let t = L(n.routes, e, n.basename || `/`, !1, n.branches);
    t && t.forEach((e) => r.add(e.route.id));
  });
  let o = [...r].reduce((e, n) => Object.assign(e, { [n]: t.routes[n] }), {});
  return { ...t, routes: o, sri: e ? !0 : void 0 };
}
function Ta(e, t, n, r, i, a, o) {
  if (Ca(i, r))
    return async ({ path: s, patch: c, signal: l, fetcherKey: u }) => {
      if (Sa.has(s)) return;
      let { state: d } = e();
      await ka(
        [s],
        u ? window.location.href : w(d.navigation.location || d.location),
        t,
        n,
        r,
        a,
        o,
        i.manifestPath,
        c,
        l,
      );
    };
}
function Ea(e, t, n, r, i, a) {
  u.useEffect(() => {
    if (!Ca(i, r) || window.navigator?.connection?.saveData === !0) return;
    function o(e) {
      let t =
        e.tagName === `FORM`
          ? e.getAttribute(`action`)
          : e.getAttribute(`href`);
      if (!t) return;
      let n =
        e.tagName === `A`
          ? e.pathname
          : new URL(t, window.location.origin).pathname;
      Sa.has(n) || ba.add(n);
    }
    async function s() {
      document
        .querySelectorAll(`a[data-discover], form[data-discover]`)
        .forEach(o);
      let s = Array.from(ba.keys()).filter((e) =>
        Sa.has(e) ? (ba.delete(e), !1) : !0,
      );
      if (s.length !== 0)
        try {
          await ka(
            s,
            null,
            t,
            n,
            r,
            a,
            e.basename,
            i.manifestPath,
            e.patchRoutes,
          );
        } catch (e) {
          console.error(`Failed to fetch manifest patches`, e);
        }
    }
    let c = ja(s, 100);
    s();
    let l = new MutationObserver(() => c());
    return (
      l.observe(document.documentElement, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeFilter: [`data-discover`, `href`, `action`],
      }),
      () => l.disconnect()
    );
  }, [r, a, t, n, e, i]);
}
function Da(e, t) {
  let n = e || `/__manifest`;
  return t == null ? n : W([t, n]);
}
var Oa = `react-router-manifest-version`;
async function ka(e, t, n, r, i, a, o, s, c, l) {
  let u = new URLSearchParams();
  (u.set(`paths`, e.sort().join(`,`)), u.set(`version`, n.version));
  let d = new URL(Da(s, o), window.location.origin);
  if (((d.search = u.toString()), d.toString().length > 7680)) {
    ba.clear();
    return;
  }
  let f;
  try {
    let e = await fetch(d, { signal: l });
    if (!e.ok) throw Error(`${e.status} ${e.statusText}`);
    if (e.status === 204 && e.headers.has(`X-Remix-Reload-Document`)) {
      if (!t) {
        console.warn(
          `Detected a manifest version mismatch during eager route discovery. The next navigation/fetch to an undiscovered route will result in a new document navigation to sync up with the latest manifest.`,
        );
        return;
      }
      try {
        if (sessionStorage.getItem(Oa) === n.version) {
          console.error(
            `Unable to discover routes due to manifest version mismatch.`,
          );
          return;
        }
        sessionStorage.setItem(Oa, n.version);
      } catch {}
      ((window.location.href = t),
        console.warn(`Detected manifest version mismatch, reloading...`),
        await new Promise(() => {}));
    } else if (e.status >= 400) throw Error(await e.text());
    try {
      sessionStorage.removeItem(Oa);
    } catch {}
    f = await e.json();
  } catch (e) {
    if (l?.aborted) return;
    throw e;
  }
  let p = new Set(Object.keys(n.routes)),
    m = Object.values(f).reduce(
      (e, t) => (t && !p.has(t.id) && (e[t.id] = t), e),
      {},
    );
  (Object.assign(n.routes, m), e.forEach((e) => Aa(e, Sa)));
  let h = new Set();
  (Object.values(m).forEach((e) => {
    e && (!e.parentId || !m[e.parentId]) && h.add(e.parentId);
  }),
    h.forEach((e) => c(e || null, ma(m, r, null, i, a, e))));
}
function Aa(e, t) {
  if (t.size >= xa) {
    let e = t.values().next().value;
    t.delete(e);
  }
  t.add(e);
}
function ja(e, t) {
  let n;
  return (...r) => {
    (window.clearTimeout(n), (n = window.setTimeout(() => e(...r), t)));
  };
}
function Ma() {
  let e = u.useContext(xn);
  return (
    $(
      e,
      `You must render this element inside a <DataRouterContext.Provider> element`,
    ),
    e
  );
}
function Na() {
  let e = u.useContext(Sn);
  return (
    $(
      e,
      `You must render this element inside a <DataRouterStateContext.Provider> element`,
    ),
    e
  );
}
var Pa = u.createContext(void 0);
Pa.displayName = `FrameworkContext`;
function Fa() {
  let e = u.useContext(Pa);
  return (
    $(e, `You must render this element inside a <HydratedRouter> element`),
    e
  );
}
function Ia(e, t) {
  let n = u.useContext(Pa),
    [r, i] = u.useState(!1),
    [a, o] = u.useState(!1),
    {
      onFocus: s,
      onBlur: c,
      onMouseEnter: l,
      onMouseLeave: d,
      onTouchStart: f,
    } = t,
    p = u.useRef(null);
  (u.useEffect(() => {
    if ((e === `render` && o(!0), e === `viewport`)) {
      let e = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            o(e.isIntersecting);
          });
        },
        { threshold: 0.5 },
      );
      return (
        p.current && e.observe(p.current),
        () => {
          e.disconnect();
        }
      );
    }
  }, [e]),
    u.useEffect(() => {
      if (r) {
        let e = setTimeout(() => {
          o(!0);
        }, 100);
        return () => {
          clearTimeout(e);
        };
      }
    }, [r]));
  let m = () => {
      i(!0);
    },
    h = () => {
      (i(!1), o(!1));
    };
  return n
    ? e === `intent`
      ? [
          a,
          p,
          {
            onFocus: La(s, m),
            onBlur: La(c, h),
            onMouseEnter: La(l, m),
            onMouseLeave: La(d, h),
            onTouchStart: La(f, m),
          },
        ]
      : [a, p, {}]
    : [!1, p, {}];
}
function La(e, t) {
  return (n) => {
    (e && e(n), n.defaultPrevented || t(n));
  };
}
function Ra(e, t, n) {
  if (n && !qa) return [e[0]];
  if (t) {
    let n = e.findIndex((e) => t[e.route.id] !== void 0);
    return e.slice(0, n + 1);
  }
  return e;
}
var za = `data-react-router-critical-css`;
function Ba({ nonce: e, crossOrigin: t }) {
  let { isSpaMode: n, manifest: r, routeModules: i, criticalCss: a } = Fa(),
    { errors: o, matches: s } = Na(),
    c = Ra(s, o, n),
    l = u.useMemo(() => qi(c, i, r), [c, i, r]);
  return u.createElement(
    u.Fragment,
    null,
    typeof a == `string`
      ? u.createElement(`style`, {
          [za]: ``,
          nonce: e,
          dangerouslySetInnerHTML: { __html: a },
        })
      : null,
    typeof a == `object`
      ? u.createElement(`link`, {
          [za]: ``,
          rel: `stylesheet`,
          href: a.href,
          nonce: e,
          crossOrigin: t,
        })
      : null,
    l.map(({ key: n, link: r }) =>
      Qi(r)
        ? u.createElement(Va, {
            key: n,
            nonce: e,
            ...r,
            crossOrigin: r.crossOrigin ?? t,
          })
        : u.createElement(`link`, {
            key: n,
            nonce: e,
            ...r,
            crossOrigin: r.crossOrigin ?? t,
          }),
    ),
  );
}
function Va({ page: e, ...t }) {
  let n = wn(),
    { router: r } = Ma(),
    i = u.useMemo(() => te(r.routes, e, r.basename), [r.routes, e, r.basename]);
  return i
    ? n
      ? u.createElement(Ua, { page: e, matches: i, ...t })
      : u.createElement(Wa, { page: e, matches: i, ...t })
    : null;
}
function Ha(e) {
  let { manifest: t, routeModules: n } = Fa(),
    [r, i] = u.useState([]);
  return (
    u.useEffect(() => {
      let r = !1;
      return (
        ea(e, t, n).then((e) => {
          r || i(e);
        }),
        () => {
          r = !0;
        }
      );
    }, [e, t, n]),
    r
  );
}
function Ua({ page: e, matches: t, ...n }) {
  let r = Q(),
    { future: i } = Fa(),
    { basename: a } = Ma(),
    o = u.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let n = Vi(e, a, i.v8_trailingSlashAwareDataRequests, `rsc`),
        o = !1,
        s = [];
      for (let e of t)
        typeof e.route.shouldRevalidate == `function`
          ? (o = !0)
          : s.push(e.route.id);
      return (
        o && s.length > 0 && n.searchParams.set(`_routes`, s.join(`,`)),
        [n.pathname + n.search]
      );
    }, [a, i.v8_trailingSlashAwareDataRequests, e, r, t]);
  return u.createElement(
    u.Fragment,
    null,
    o.map((e) =>
      u.createElement(`link`, {
        key: e,
        rel: `prefetch`,
        as: `fetch`,
        href: e,
        ...n,
      }),
    ),
  );
}
function Wa({ page: e, matches: t, ...n }) {
  let r = Q(),
    { future: i, manifest: a, routeModules: o } = Fa(),
    { basename: s } = Ma(),
    { loaderData: c, matches: l } = Na(),
    d = u.useMemo(() => ta(e, t, l, a, r, `data`), [e, t, l, a, r]),
    f = u.useMemo(() => ta(e, t, l, a, r, `assets`), [e, t, l, a, r]),
    p = u.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let n = new Set(),
        l = !1;
      if (
        (t.forEach((e) => {
          let t = a.routes[e.route.id];
          !t ||
            !t.hasLoader ||
            ((!d.some((t) => t.route.id === e.route.id) &&
              e.route.id in c &&
              o[e.route.id]?.shouldRevalidate) ||
            t.hasClientLoader
              ? (l = !0)
              : n.add(e.route.id));
        }),
        n.size === 0)
      )
        return [];
      let u = Vi(e, s, i.v8_trailingSlashAwareDataRequests, `data`);
      return (
        l &&
          n.size > 0 &&
          u.searchParams.set(
            `_routes`,
            t
              .filter((e) => n.has(e.route.id))
              .map((e) => e.route.id)
              .join(`,`),
          ),
        [u.pathname + u.search]
      );
    }, [s, i.v8_trailingSlashAwareDataRequests, c, r, a, d, t, e, o]),
    m = u.useMemo(() => na(f, a), [f, a]),
    h = Ha(f);
  return u.createElement(
    u.Fragment,
    null,
    p.map((e) =>
      u.createElement(`link`, {
        key: e,
        rel: `prefetch`,
        as: `fetch`,
        href: e,
        ...n,
      }),
    ),
    m.map((e) =>
      u.createElement(`link`, { key: e, rel: `modulepreload`, href: e, ...n }),
    ),
    h.map(({ key: e, link: t }) =>
      u.createElement(`link`, {
        key: e,
        nonce: n.nonce,
        ...t,
        crossOrigin: t.crossOrigin ?? n.crossOrigin,
      }),
    ),
  );
}
function Ga() {
  let { isSpaMode: e, routeModules: t } = Fa(),
    { errors: n, matches: r, loaderData: i } = Na(),
    a = Q(),
    o = Ra(r, n, e),
    s = null;
  n && (s = n[o[o.length - 1].route.id]);
  let c = [],
    l = null,
    d = [];
  for (let e = 0; e < o.length; e++) {
    let n = o[e],
      r = n.route.id,
      u = i[r],
      f = n.params,
      p = t[r],
      m = [],
      h = {
        id: r,
        data: u,
        loaderData: u,
        meta: [],
        params: n.params,
        pathname: n.pathname,
        handle: n.route.handle,
        error: s,
      };
    if (
      ((d[e] = h),
      p?.meta
        ? (m =
            typeof p.meta == `function`
              ? p.meta({
                  data: u,
                  loaderData: u,
                  params: f,
                  location: a,
                  matches: d,
                  error: s,
                })
              : Array.isArray(p.meta)
                ? [...p.meta]
                : p.meta)
        : l && (m = [...l]),
      (m ||= []),
      !Array.isArray(m))
    )
      throw Error(
        `The route at ` +
          n.route.path +
          ` returns an invalid value. All route meta functions must return an array of meta objects.

To reference the meta function API, see https://reactrouter.com/start/framework/route-module#meta`,
      );
    ((h.meta = m), (d[e] = h), (c = [...m]), (l = c));
  }
  return u.createElement(
    u.Fragment,
    null,
    c.flat().map((e) => {
      if (!e) return null;
      if (`tagName` in e) {
        let { tagName: t, ...n } = e;
        if (!Ka(t))
          return (
            console.warn(
              `A meta object uses an invalid tagName: ${t}. Expected either 'link' or 'meta'`,
            ),
            null
          );
        let r = t;
        return u.createElement(r, { key: JSON.stringify(n), ...n });
      }
      if (`title` in e)
        return u.createElement(`title`, { key: `title` }, String(e.title));
      if (
        (`charset` in e && ((e.charSet ??= e.charset), delete e.charset),
        `charSet` in e && e.charSet != null)
      )
        return typeof e.charSet == `string`
          ? u.createElement(`meta`, { key: `charSet`, charSet: e.charSet })
          : null;
      if (`script:ld+json` in e)
        try {
          let t = JSON.stringify(e[`script:ld+json`]);
          return u.createElement(`script`, {
            key: `script:ld+json:${t}`,
            type: `application/ld+json`,
            dangerouslySetInnerHTML: { __html: ki(t) },
          });
        } catch {
          return null;
        }
      return u.createElement(`meta`, { key: JSON.stringify(e), ...e });
    }),
  );
}
function Ka(e) {
  return typeof e == `string` && /^(meta|link)$/.test(e);
}
var qa = !1;
function Ja() {
  qa = !0;
}
function Ya(e) {
  let {
      manifest: t,
      serverHandoffString: n,
      isSpaMode: r,
      renderMeta: i,
      routeDiscovery: a,
      ssr: o,
    } = Fa(),
    { router: s, static: c, staticContext: l } = Ma(),
    { matches: d } = Na(),
    f = wn(),
    p = Ca(a, o);
  i && (i.didRenderScripts = !0);
  let m = Ra(d, null, r);
  u.useEffect(() => {
    Ja();
  }, []);
  let h = u.useMemo(() => {
      if (f) return null;
      let r = l
          ? `window.__reactRouterContext = ${n};window.__reactRouterContext.stream = new ReadableStream({start(controller){window.__reactRouterContext.streamController = controller;}}).pipeThrough(new TextEncoderStream());`
          : ` `,
        i = c
          ? `${t.hmr?.runtime ? `import ${JSON.stringify(t.hmr.runtime)};` : ``}${p ? `` : `import ${JSON.stringify(t.url)}`};
${m.map((e, n) => {
  let r = `route${n}`,
    i = t.routes[e.route.id];
  $(i, `Route ${e.route.id} not found in manifest`);
  let {
      clientActionModule: a,
      clientLoaderModule: o,
      clientMiddlewareModule: s,
      hydrateFallbackModule: c,
      module: l,
    } = i,
    u = [
      ...(a ? [{ module: a, varName: `${r}_clientAction` }] : []),
      ...(o ? [{ module: o, varName: `${r}_clientLoader` }] : []),
      ...(s ? [{ module: s, varName: `${r}_clientMiddleware` }] : []),
      ...(c ? [{ module: c, varName: `${r}_HydrateFallback` }] : []),
      { module: l, varName: `${r}_main` },
    ];
  return u.length === 1
    ? `import * as ${r} from ${JSON.stringify(l)};`
    : [
        u.map((e) => `import * as ${e.varName} from "${e.module}";`).join(`
`),
        `const ${r} = {${u.map((e) => `...${e.varName}`).join(`,`)}};`,
      ].join(`
`);
}).join(`
`)}
  ${p ? `window.__reactRouterManifest = ${JSON.stringify(wa(t, s), null, 2)};` : ``}
  window.__reactRouterRouteModules = {${m.map((e, t) => `${JSON.stringify(e.route.id)}:route${t}`).join(`,`)}};

import(${JSON.stringify(t.entry.module)});`
          : ` `;
      return u.createElement(
        u.Fragment,
        null,
        u.createElement(`script`, {
          ...e,
          suppressHydrationWarning: !0,
          dangerouslySetInnerHTML: { __html: r },
          type: void 0,
        }),
        u.createElement(`script`, {
          ...e,
          suppressHydrationWarning: !0,
          dangerouslySetInnerHTML: { __html: i },
          type: `module`,
          async: !0,
        }),
      );
    }, []),
    g =
      qa || f
        ? []
        : [
            ...new Set(
              t.entry.imports.concat(na(m, t, { includeHydrateFallback: !0 })),
            ),
          ],
    _ = typeof t.sri == `object` ? t.sri : {};
  return (
    vr(
      !f,
      `The <Scripts /> element is a no-op when using RSC and can be safely removed.`,
    ),
    qa || f
      ? null
      : u.createElement(
          u.Fragment,
          null,
          typeof t.sri == `object`
            ? u.createElement(`script`, {
                ...e,
                "rr-importmap": ``,
                type: `importmap`,
                suppressHydrationWarning: !0,
                dangerouslySetInnerHTML: {
                  __html: JSON.stringify({ integrity: _ }),
                },
              })
            : null,
          p
            ? null
            : u.createElement(`link`, {
                rel: `modulepreload`,
                href: t.url,
                crossOrigin: e.crossOrigin,
                integrity: _[t.url],
                nonce: e.nonce,
                suppressHydrationWarning: !0,
              }),
          u.createElement(`link`, {
            rel: `modulepreload`,
            href: t.entry.module,
            crossOrigin: e.crossOrigin,
            integrity: _[t.entry.module],
            nonce: e.nonce,
            suppressHydrationWarning: !0,
          }),
          g.map((t) =>
            u.createElement(`link`, {
              key: t,
              rel: `modulepreload`,
              href: t,
              crossOrigin: e.crossOrigin,
              integrity: _[t],
              nonce: e.nonce,
              suppressHydrationWarning: !0,
            }),
          ),
          h,
        )
  );
}
function Xa(...e) {
  return (t) => {
    e.forEach((e) => {
      typeof e == `function` ? e(t) : e != null && (e.current = t);
    });
  };
}
var Za = class extends u.Component {
  constructor(e) {
    (super(e), (this.state = { error: e.error || null, location: e.location }));
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  static getDerivedStateFromProps(e, t) {
    return t.location === e.location
      ? { error: e.error || t.error, location: t.location }
      : { error: e.error || null, location: e.location };
  }
  render() {
    return this.state.error
      ? u.createElement(Qa, { error: this.state.error, isOutsideRemixApp: !0 })
      : this.props.children;
  }
};
function Qa({ error: e, isOutsideRemixApp: t }) {
  console.error(e);
  let n = u.createElement(`script`, {
    dangerouslySetInnerHTML: {
      __html: `
        console.log(
          "💿 Hey developer 👋. You can provide a way better UX than this when your app throws errors. Check out https://reactrouter.com/how-to/error-boundary for more information."
        );
      `,
    },
  });
  if (Me(e))
    return u.createElement(
      $a,
      { title: `Unhandled Thrown Response!` },
      u.createElement(
        `h1`,
        { style: { fontSize: `24px` } },
        e.status,
        ` `,
        e.statusText,
      ),
      n,
    );
  let r;
  if (e instanceof Error) r = e;
  else {
    let t =
      e == null
        ? `Unknown Error`
        : typeof e == `object` && `toString` in e
          ? e.toString()
          : JSON.stringify(e);
    r = Error(t);
  }
  return u.createElement(
    $a,
    { title: `Application Error!`, isOutsideRemixApp: t },
    u.createElement(`h1`, { style: { fontSize: `24px` } }, `Application Error`),
    u.createElement(
      `pre`,
      {
        style: {
          padding: `2rem`,
          background: `hsla(10, 50%, 50%, 0.1)`,
          color: `red`,
          overflow: `auto`,
        },
      },
      r.stack,
    ),
    n,
  );
}
function $a({ title: e, renderScripts: t, isOutsideRemixApp: n, children: r }) {
  let { routeModules: i } = Fa();
  return i.root?.Layout && !n
    ? r
    : u.createElement(
        `html`,
        { lang: `en` },
        u.createElement(
          `head`,
          null,
          u.createElement(`meta`, { charSet: `utf-8` }),
          u.createElement(`meta`, {
            name: `viewport`,
            content: `width=device-width,initial-scale=1,viewport-fit=cover`,
          }),
          u.createElement(`title`, null, e),
        ),
        u.createElement(
          `body`,
          null,
          u.createElement(
            `main`,
            { style: { fontFamily: `system-ui, sans-serif`, padding: `2rem` } },
            r,
            t ? u.createElement(Ya, null) : null,
          ),
        ),
      );
}
var eo =
  typeof window < `u` &&
  window.document !== void 0 &&
  window.document.createElement !== void 0;
try {
  eo && (window.__reactRouterVersion = `7.16.0`);
} catch {}
function to({ basename: e, children: t, history: n, useTransitions: r }) {
  let [i, a] = u.useState({ action: n.action, location: n.location }),
    o = u.useCallback(
      (e) => {
        r === !1 ? a(e) : u.startTransition(() => a(e));
      },
      [r],
    );
  return (
    u.useLayoutEffect(() => n.listen(o), [n, o]),
    u.createElement(Ar, {
      basename: e,
      children: t,
      location: i.location,
      navigationType: i.action,
      navigator: n,
      useTransitions: r,
    })
  );
}
to.displayName = `unstable_HistoryRouter`;
var no = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  ro = u.forwardRef(function (
    {
      onClick: e,
      discover: t = `render`,
      prefetch: n = `none`,
      relative: r,
      reloadDocument: i,
      replace: a,
      mask: o,
      state: s,
      target: c,
      to: l,
      preventScrollReset: d,
      viewTransition: f,
      defaultShouldRevalidate: p,
      ...m
    },
    h,
  ) {
    let { basename: g, navigator: _, useTransitions: v } = u.useContext(X),
      y = typeof l == `string` && no.test(l),
      b = Fe(l, g);
    l = b.to;
    let x = Fn(l, { relative: r }),
      S = Q(),
      C = null;
    if (o) {
      let e = Ce(o, [], S.mask ? S.mask.pathname : `/`, !0);
      (g !== `/` && (e.pathname = e.pathname === `/` ? g : W([g, e.pathname])),
        (C = _.createHref(e)));
    }
    let [w, T, E] = Ia(n, m),
      D = uo(l, {
        replace: a,
        mask: o,
        state: s,
        target: c,
        preventScrollReset: d,
        relative: r,
        viewTransition: f,
        defaultShouldRevalidate: p,
        useTransitions: v,
      });
    function O(t) {
      (e && e(t), t.defaultPrevented || D(t));
    }
    let k = !(b.isExternal || i),
      A = u.createElement(`a`, {
        ...m,
        ...E,
        href: (k ? C : void 0) || b.absoluteURL || x,
        onClick: k ? O : e,
        ref: Xa(h, T),
        target: c,
        "data-discover": !y && t === `render` ? `true` : void 0,
      });
    return w && !y
      ? u.createElement(u.Fragment, null, A, u.createElement(Va, { page: x }))
      : A;
  });
ro.displayName = `Link`;
var io = u.forwardRef(function (
  {
    "aria-current": e = `page`,
    caseSensitive: t = !1,
    className: n = ``,
    end: r = !1,
    style: i,
    to: a,
    viewTransition: o,
    children: s,
    ...c
  },
  l,
) {
  let d = Gn(a, { relative: c.relative }),
    f = Q(),
    p = u.useContext(Sn),
    { navigator: m, basename: h } = u.useContext(X),
    g = p != null && wo(d) && o === !0,
    _ = m.encodeLocation ? m.encodeLocation(d).pathname : d.pathname,
    v = f.pathname,
    y =
      p && p.navigation && p.navigation.location
        ? p.navigation.location.pathname
        : null;
  (t ||
    ((v = v.toLowerCase()),
    (y = y ? y.toLowerCase() : null),
    (_ = _.toLowerCase())),
    y && h && (y = H(y, h) || y));
  let b = _ !== `/` && _.endsWith(`/`) ? _.length - 1 : _.length,
    x = v === _ || (!r && v.startsWith(_) && v.charAt(b) === `/`),
    S =
      y != null &&
      (y === _ || (!r && y.startsWith(_) && y.charAt(_.length) === `/`)),
    C = { isActive: x, isPending: S, isTransitioning: g },
    w = x ? e : void 0,
    T;
  T =
    typeof n == `function`
      ? n(C)
      : [
          n,
          x ? `active` : null,
          S ? `pending` : null,
          g ? `transitioning` : null,
        ]
          .filter(Boolean)
          .join(` `);
  let E = typeof i == `function` ? i(C) : i;
  return u.createElement(
    ro,
    {
      ...c,
      "aria-current": w,
      className: T,
      ref: l,
      style: E,
      to: a,
      viewTransition: o,
    },
    typeof s == `function` ? s(C) : s,
  );
});
io.displayName = `NavLink`;
var ao = u.forwardRef(
  (
    {
      discover: e = `render`,
      fetcherKey: t,
      navigate: n,
      reloadDocument: r,
      replace: i,
      state: a,
      method: o = Rr,
      action: s,
      onSubmit: c,
      relative: l,
      preventScrollReset: d,
      viewTransition: f,
      defaultShouldRevalidate: p,
      ...m
    },
    h,
  ) => {
    let { useTransitions: g } = u.useContext(X),
      _ = ho(),
      v = go(s, { relative: l }),
      y = o.toLowerCase() === `get` ? `get` : `post`,
      b = typeof s == `string` && no.test(s);
    return u.createElement(`form`, {
      ref: h,
      method: y,
      action: v,
      onSubmit: r
        ? c
        : (e) => {
            if ((c && c(e), e.defaultPrevented)) return;
            e.preventDefault();
            let r = e.nativeEvent.submitter,
              s = r?.getAttribute(`formmethod`) || o,
              m = () =>
                _(r || e.currentTarget, {
                  fetcherKey: t,
                  method: s,
                  navigate: n,
                  replace: i,
                  state: a,
                  relative: l,
                  preventScrollReset: d,
                  viewTransition: f,
                  defaultShouldRevalidate: p,
                });
            g && n !== !1 ? u.startTransition(() => m()) : m();
          },
      ...m,
      "data-discover": !b && e === `render` ? `true` : void 0,
    });
  },
);
ao.displayName = `Form`;
function oo({ getKey: e, storageKey: t, ...n }) {
  let r = u.useContext(Pa),
    { basename: i } = u.useContext(X),
    a = Q(),
    o = cr();
  So({ getKey: e, storageKey: t });
  let s = u.useMemo(() => {
    if (!r || !e) return null;
    let t = xo(a, o, i, e);
    return t === a.key ? null : t;
  }, []);
  if (!r || r.isSpaMode) return null;
  let c = ((e, t) => {
    if (!window.history.state || !window.history.state.key) {
      let e = Math.random().toString(32).slice(2);
      window.history.replaceState({ key: e }, ``);
    }
    try {
      let n = JSON.parse(sessionStorage.getItem(e) || `{}`)[
        t || window.history.state.key
      ];
      typeof n == `number` && window.scrollTo(0, n);
    } catch (t) {
      (console.error(t), sessionStorage.removeItem(e));
    }
  }).toString();
  return u.createElement(`script`, {
    ...n,
    suppressHydrationWarning: !0,
    dangerouslySetInnerHTML: {
      __html: `(${c})(${ki(JSON.stringify(t || yo))}, ${ki(JSON.stringify(s))})`,
    },
  });
}
oo.displayName = `ScrollRestoration`;
function so(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function co(e) {
  let t = u.useContext(xn);
  return (y(t, so(e)), t);
}
function lo(e) {
  let t = u.useContext(Sn);
  return (y(t, so(e)), t);
}
function uo(
  e,
  {
    target: t,
    replace: n,
    mask: r,
    state: i,
    preventScrollReset: a,
    relative: o,
    viewTransition: s,
    defaultShouldRevalidate: c,
    useTransitions: l,
  } = {},
) {
  let d = zn(),
    f = Q(),
    p = Gn(e, { relative: o });
  return u.useCallback(
    (m) => {
      if (Gr(m, t)) {
        m.preventDefault();
        let t = n === void 0 ? w(f) === w(p) : n,
          h = () =>
            d(e, {
              replace: t,
              mask: r,
              state: i,
              preventScrollReset: a,
              relative: o,
              viewTransition: s,
              defaultShouldRevalidate: c,
            });
        l ? u.startTransition(() => h()) : h();
      }
    },
    [f, d, p, n, r, i, t, e, a, o, s, c, l],
  );
}
function fo(e) {
  b(
    typeof URLSearchParams < `u`,
    "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.",
  );
  let t = u.useRef(Kr(e)),
    n = u.useRef(!1),
    r = Q(),
    i = u.useMemo(() => qr(r.search, n.current ? null : t.current), [r.search]),
    a = zn();
  return [
    i,
    u.useCallback(
      (e, t) => {
        let r = Kr(typeof e == `function` ? e(new URLSearchParams(i)) : e);
        ((n.current = !0), a(`?` + r, t));
      },
      [a, i],
    ),
  ];
}
var po = 0,
  mo = () => `__${String(++po)}__`;
function ho() {
  let { router: e } = co(`useSubmit`),
    { basename: t } = u.useContext(X),
    n = ar(),
    r = e.fetch,
    i = e.navigate;
  return u.useCallback(
    async (e, a = {}) => {
      let { action: o, method: s, encType: c, formData: l, body: u } = Qr(e, t);
      if (a.navigate === !1) {
        let e = a.fetcherKey || mo();
        await r(e, n, a.action || o, {
          defaultShouldRevalidate: a.defaultShouldRevalidate,
          preventScrollReset: a.preventScrollReset,
          formData: l,
          body: u,
          formMethod: a.method || s,
          formEncType: a.encType || c,
          flushSync: a.flushSync,
        });
      } else
        await i(a.action || o, {
          defaultShouldRevalidate: a.defaultShouldRevalidate,
          preventScrollReset: a.preventScrollReset,
          formData: l,
          body: u,
          formMethod: a.method || s,
          formEncType: a.encType || c,
          replace: a.replace,
          state: a.state,
          fromRouteId: n,
          flushSync: a.flushSync,
          viewTransition: a.viewTransition,
        });
    },
    [r, i, t, n],
  );
}
function go(e, { relative: t } = {}) {
  let { basename: n } = u.useContext(X),
    r = u.useContext(Z);
  y(r, `useFormAction must be used inside a RouteContext`);
  let [i] = r.matches.slice(-1),
    a = { ...Gn(e || `.`, { relative: t }) },
    o = Q();
  if (e == null) {
    a.search = o.search;
    let e = new URLSearchParams(a.search),
      t = e.getAll(`index`);
    if (t.some((e) => e === ``)) {
      (e.delete(`index`),
        t.filter((e) => e).forEach((t) => e.append(`index`, t)));
      let n = e.toString();
      a.search = n ? `?${n}` : ``;
    }
  }
  return (
    (!e || e === `.`) &&
      i.route.index &&
      (a.search = a.search ? a.search.replace(/^\?/, `?index&`) : `?index`),
    n !== `/` && (a.pathname = a.pathname === `/` ? n : W([n, a.pathname])),
    w(a)
  );
}
function _o({ key: e } = {}) {
  let { router: t } = co(`useFetcher`),
    n = lo(`useFetcher`),
    r = u.useContext(En),
    i = u.useContext(Z),
    a = i.matches[i.matches.length - 1]?.route.id;
  (y(r, `useFetcher must be used inside a FetchersContext`),
    y(i, `useFetcher must be used inside a RouteContext`),
    y(
      a != null,
      `useFetcher can only be used on routes that contain a unique "id"`,
    ));
  let o = u.useId(),
    [s, c] = u.useState(e || o);
  e && e !== s && c(e);
  let { deleteFetcher: l, getFetcher: d, resetFetcher: f, fetch: p } = t;
  u.useEffect(() => (d(s), () => l(s)), [l, d, s]);
  let m = u.useCallback(
      async (e, t) => {
        (y(a, `No routeId available for fetcher.load()`), await p(s, a, e, t));
      },
      [s, a, p],
    ),
    h = ho(),
    g = u.useCallback(
      async (e, t) => {
        await h(e, { ...t, navigate: !1, fetcherKey: s });
      },
      [s, h],
    ),
    _ = u.useCallback((e) => f(s, e), [f, s]),
    v = u.useMemo(() => {
      let e = u.forwardRef((e, t) =>
        u.createElement(ao, { ...e, navigate: !1, fetcherKey: s, ref: t }),
      );
      return ((e.displayName = `fetcher.Form`), e);
    }, [s]),
    b = n.fetchers.get(s) || $e,
    x = r.get(s);
  return u.useMemo(
    () => ({ Form: v, submit: g, load: m, reset: _, ...b, data: x }),
    [v, g, m, _, b, x],
  );
}
function vo() {
  let e = lo(`useFetchers`);
  return u.useMemo(
    () => Array.from(e.fetchers.entries()).map(([e, t]) => ({ ...t, key: e })),
    [e.fetchers],
  );
}
var yo = `react-router-scroll-positions`,
  bo = {};
function xo(e, t, n, r) {
  let i = null;
  return (
    r &&
      (i = r(
        n === `/` ? e : { ...e, pathname: H(e.pathname, n) || e.pathname },
        t,
      )),
    (i ??= e.key),
    i
  );
}
function So({ getKey: e, storageKey: t } = {}) {
  let { router: n } = co(`useScrollRestoration`),
    { restoreScrollPosition: r, preventScrollReset: i } =
      lo(`useScrollRestoration`),
    { basename: a } = u.useContext(X),
    o = Q(),
    s = cr(),
    c = or();
  (u.useEffect(
    () => (
      (window.history.scrollRestoration = `manual`),
      () => {
        window.history.scrollRestoration = `auto`;
      }
    ),
    [],
  ),
    Co(
      u.useCallback(() => {
        if (c.state === `idle`) {
          let t = xo(o, s, a, e);
          bo[t] = window.scrollY;
        }
        try {
          sessionStorage.setItem(t || yo, JSON.stringify(bo));
        } catch (e) {
          b(
            !1,
            `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`,
          );
        }
        window.history.scrollRestoration = `auto`;
      }, [c.state, e, a, o, s, t]),
    ),
    typeof document < `u` &&
      (u.useLayoutEffect(() => {
        try {
          let e = sessionStorage.getItem(t || yo);
          e && (bo = JSON.parse(e));
        } catch {}
      }, [t]),
      u.useLayoutEffect(() => {
        let t = n?.enableScrollRestoration(
          bo,
          () => window.scrollY,
          e ? (t, n) => xo(t, n, a, e) : void 0,
        );
        return () => t && t();
      }, [n, a, e]),
      u.useLayoutEffect(() => {
        if (r !== !1) {
          if (typeof r == `number`) {
            window.scrollTo(0, r);
            return;
          }
          try {
            if (o.hash) {
              let e = document.getElementById(
                decodeURIComponent(o.hash.slice(1)),
              );
              if (e) {
                e.scrollIntoView();
                return;
              }
            }
          } catch {
            b(
              !1,
              `"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`,
            );
          }
          i !== !0 && window.scrollTo(0, 0);
        }
      }, [o, r, i])));
}
function Co(e, t) {
  let { capture: n } = t || {};
  u.useEffect(() => {
    let t = n == null ? void 0 : { capture: n };
    return (
      window.addEventListener(`pagehide`, e, t),
      () => {
        window.removeEventListener(`pagehide`, e, t);
      }
    );
  }, [e, n]);
}
function wo(e, { relative: t } = {}) {
  let n = u.useContext(Tn);
  y(
    n != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: r } = co(`useViewTransitionState`),
    i = Gn(e, { relative: t });
  if (!n.isTransitioning) return !1;
  let a = H(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    o = H(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return pe(i.pathname, o) != null || pe(i.pathname, a) != null;
}
export {
  Ea as A,
  fo as B,
  y as C,
  ya as D,
  te as E,
  Hn as F,
  l as G,
  Fr as H,
  Wn as I,
  i as K,
  sr as L,
  Q as M,
  zn as N,
  _o as O,
  or as P,
  fr as R,
  Cr as S,
  Sr as T,
  Lr as U,
  vr as V,
  c as W,
  O as _,
  ro as a,
  Ta as b,
  Mi as c,
  Tr as d,
  Ya as f,
  da as g,
  ma as h,
  Pa as i,
  lr as j,
  vo as k,
  kr as l,
  v as m,
  G as n,
  Ba as o,
  oo as p,
  ao as r,
  Ga as s,
  jr as t,
  Za as u,
  lt as v,
  Me as w,
  Ni as x,
  Ui as y,
  ur as z,
};
