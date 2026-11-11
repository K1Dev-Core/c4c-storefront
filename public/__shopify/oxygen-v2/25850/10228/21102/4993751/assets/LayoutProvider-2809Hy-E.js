import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t, M as n } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as r } from "./jsx-runtime-DiK4U9sA.js";
import { n as i } from "./ShopifyProvider-CUTZ5Op6.js";
var a = e(t(), 1);
function o(e) {
  let { countryIsoCode: t, languageIsoCode: n } = i(),
    r = n.includes(`_`) ? n.replace(`_`, `-`) : `${n}-${t}`;
  if (!r)
    throw Error(
      `useMoney(): Unable to get 'locale' from 'useShop()', which means that 'locale' was not passed to '<ShopifyProvider/>'. 'locale' is required for 'useMoney()' to work`,
    );
  let o = parseFloat(e.amount),
    s = !0;
  try {
    new Intl.NumberFormat(r, { style: `currency`, currency: e.currencyCode });
  } catch (e) {
    e instanceof RangeError && e.message.includes(`currency`) && (s = !1);
  }
  let {
      defaultFormatter: l,
      nameFormatter: u,
      narrowSymbolFormatter: d,
      withoutTrailingZerosFormatter: f,
      withoutCurrencyFormatter: p,
      withoutTrailingZerosOrCurrencyFormatter: m,
    } = (0, a.useMemo)(() => {
      let t = s
        ? { style: `currency`, currency: e.currencyCode }
        : {
            style: `decimal`,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          };
      return {
        defaultFormatter: c(r, t),
        nameFormatter: c(r, { ...t, currencyDisplay: `name` }),
        narrowSymbolFormatter: c(r, { ...t, currencyDisplay: `narrowSymbol` }),
        withoutTrailingZerosFormatter: c(r, {
          ...t,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }),
        withoutCurrencyFormatter: c(r, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
        withoutTrailingZerosOrCurrencyFormatter: c(r, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }),
      };
    }, [e.currencyCode, r, s]),
    h = (e) => e.type === `currency`,
    g = (0, a.useMemo)(
      () => ({
        original: () => e,
        currencyCode: () => e.currencyCode,
        localizedString: () => {
          let t = l().format(o);
          return s ? t : `${t} ${e.currencyCode}`;
        },
        parts: () => {
          let t = l().formatToParts(o);
          return (
            s ||
              t.push(
                { type: `literal`, value: ` ` },
                { type: `currency`, value: e.currencyCode },
              ),
            t
          );
        },
        withoutTrailingZeros: () => {
          let t = o % 1 == 0 ? f().format(o) : l().format(o);
          return s ? t : `${t} ${e.currencyCode}`;
        },
        withoutTrailingZerosAndCurrency: () =>
          o % 1 == 0 ? m().format(o) : p().format(o),
        currencyName: () =>
          u().formatToParts(o).find(h)?.value ?? e.currencyCode,
        currencySymbol: () =>
          l().formatToParts(o).find(h)?.value ?? e.currencyCode,
        currencyNarrowSymbol: () => d().formatToParts(o).find(h)?.value ?? ``,
        amount: () =>
          l()
            .formatToParts(o)
            .filter((e) =>
              [`decimal`, `fraction`, `group`, `integer`, `literal`].includes(
                e.type,
              ),
            )
            .map((e) => e.value)
            .join(``),
      }),
      [e, o, s, u, l, d, p, f, m],
    );
  return (0, a.useMemo)(
    () => new Proxy(g, { get: (e, t) => Reflect.get(e, t)?.call(null) }),
    [g],
  );
}
var s = new Map();
function c(e, t) {
  let n = JSON.stringify([e, t]);
  return function () {
    let r = s.get(n);
    if (!r) {
      try {
        r = new Intl.NumberFormat(e, t);
      } catch (n) {
        if (n instanceof RangeError && n.message.includes(`currency`)) {
          let n = { ...t };
          (delete n.currency,
            delete n.currencyDisplay,
            delete n.currencySign,
            (r = new Intl.NumberFormat(e, n)));
        } else throw n;
      }
      s.set(n, r);
    }
    return r;
  };
}
var l = r(),
  u = a.forwardRef(
    (
      {
        alt: e,
        aspectRatio: t,
        crop: n = `center`,
        data: r,
        decoding: i = `async`,
        height: o = `auto`,
        loader: s = m,
        loading: c = `lazy`,
        sizes: u,
        src: p,
        srcSetOptions: y = {
          intervals: 15,
          startingWidth: 200,
          incrementSize: 200,
          placeholderWidth: 100,
        },
        width: x = `100%`,
        ...S
      },
      C,
    ) => {
      let w = a.useMemo(() => {
          let e = r?.width && r?.height ? r?.width : void 0,
            t = r?.width && r?.height ? r?.height : void 0;
          return { width: e, height: t, unitsMatch: !!h(e, t) };
        }, [r]),
        T = a.useMemo(() => {
          let n = g((x || `100%`).toString()),
            i = `${n.number}${n.unit}`,
            a = o == null,
            s = a ? null : g(o.toString()),
            c = s ? `${s.number}${s.unit}` : ``;
          return {
            width: i,
            height: a ? `auto` : c,
            src: p || r?.url,
            alt: r?.altText && !e ? r?.altText : e || ``,
            aspectRatio:
              t ||
              (w.unitsMatch ? [_(w.width), _(w.height)].join(`/`) : void 0),
          };
        }, [x, o, p, r, e, t, w, S?.key]),
        {
          intervals: E,
          startingWidth: D,
          incrementSize: O,
          placeholderWidth: k,
        } = y,
        A = a.useMemo(() => b(x, E, D, O), [x, E, D, O]);
      return v(T.width)
        ? (0, l.jsx)(d, {
            aspectRatio: t,
            crop: n,
            decoding: i,
            height: o,
            imageWidths: A,
            loader: s,
            loading: c,
            normalizedProps: T,
            passthroughProps: S,
            ref: C,
            width: x,
            data: r,
          })
        : (0, l.jsx)(f, {
            aspectRatio: t,
            crop: n,
            decoding: i,
            imageWidths: A,
            loader: s,
            loading: c,
            normalizedProps: T,
            passthroughProps: S,
            placeholderWidth: k,
            ref: C,
            sizes: u,
            data: r,
          });
    },
  ),
  d = a.forwardRef(
    (
      {
        aspectRatio: e,
        crop: t,
        decoding: n,
        height: r,
        imageWidths: i,
        loader: o = m,
        loading: s,
        normalizedProps: c,
        passthroughProps: u,
        width: d,
        data: f,
      },
      p,
    ) => {
      let g = a.useMemo(() => {
        let n = _(d),
          a = _(r),
          s =
            e ||
            (h(c.width, c.height)
              ? [n, a].join(`/`)
              : c.aspectRatio
                ? c.aspectRatio
                : void 0),
          l =
            i === void 0
              ? void 0
              : S(i, s, t, {
                  width: f?.width ?? void 0,
                  height: f?.height ?? void 0,
                }),
          u = a || (s && n ? n * (x(s) ?? 1) : void 0);
        return {
          width: n,
          aspectRatio: s,
          height: u,
          srcSet: y(c.src, l, o, `density`),
          src: o({
            src: c.src,
            width: n,
            height: u,
            crop: c.height === `auto` ? void 0 : t,
          }),
        };
      }, [e, t, f, r, i, o, c, d]);
      return (0, l.jsx)(`img`, {
        ref: p,
        alt: c.alt,
        decoding: n,
        height: g.height,
        loading: s,
        src: g.src,
        srcSet: g.srcSet,
        width: g.width,
        style: { aspectRatio: g.aspectRatio, ...u.style },
        ...u,
      });
    },
  ),
  f = a.forwardRef(
    (
      {
        crop: e,
        decoding: t,
        imageWidths: n,
        loader: r = m,
        loading: i,
        normalizedProps: o,
        passthroughProps: s,
        placeholderWidth: c,
        sizes: u,
        data: d,
      },
      f,
    ) => {
      let p = a.useMemo(() => {
        let t =
            n === void 0
              ? void 0
              : S(n, o.aspectRatio, e, {
                  width: d?.width ?? void 0,
                  height: d?.height ?? void 0,
                }),
          i = o.aspectRatio && c ? c * (x(o.aspectRatio) ?? 1) : void 0;
        return {
          placeholderHeight: i,
          srcSet: y(o.src, t, r),
          src: r({ src: o.src, width: c, height: i, crop: e }),
        };
      }, [e, d, n, r, o, c]);
      return (0, l.jsx)(`img`, {
        ref: f,
        alt: o.alt,
        decoding: t,
        height: p.placeholderHeight,
        loading: i,
        sizes: u,
        src: p.src,
        srcSet: p.srcSet,
        width: c,
        ...s,
        style: { width: o.width, aspectRatio: o.aspectRatio, ...s.style },
      });
    },
  ),
  p = `https://placeholder.shopify.com`;
function m({ src: e, width: t, height: n, crop: r }) {
  if (!e) return ``;
  let i = new URL(e, p);
  return (
    t && i.searchParams.append(`width`, Math.round(t).toString()),
    n && i.searchParams.append(`height`, Math.round(n).toString()),
    r && i.searchParams.append(`crop`, r),
    i.href.replace(p, ``)
  );
}
function h(e = `100%`, t = `auto`) {
  return g(e.toString()).unit === g(t.toString()).unit;
}
function g(e) {
  let t = e.replace(/[0-9.]/g, ``),
    n = parseFloat(e.replace(t, ``));
  return { unit: t === `` ? (n === void 0 ? `auto` : `px`) : t, number: n };
}
function _(e) {
  if (e === void 0) return;
  let { unit: t, number: n } = g(e.toString());
  switch (t) {
    case `em`:
      return n * 16;
    case `rem`:
      return n * 16;
    case `px`:
      return n;
    case ``:
      return n;
    default:
      return;
  }
}
function v(e) {
  return typeof e == `number` || /\d(px|em|rem)$/.test(e);
}
function y(e, t, n = m, r = `width`) {
  return e
    ? t?.length === 0 || !t
      ? e
      : t
          .map(
            (t, i) =>
              `${n({ src: e, width: t.width, height: t.height, crop: t.crop })} ${r === `density` ? `${i + 1}x` : `${t.width ?? 0}w`}`,
          )
          .join(`, `)
    : ``;
}
function b(e = `100%`, t, n, r) {
  let i = Array.from({ length: t }, (e, t) => t * r + n),
    a = Array.from({ length: 3 }, (t, n) => (n + 1) * (_(e) ?? 0));
  return v(e) ? a : i;
}
function x(e) {
  if (!e) return;
  let [t, n] = e.split(`/`);
  return 1 / (Number(t) / Number(n));
}
function S(e, t, n = `center`, r) {
  if (e)
    return e
      .map((e) => ({ width: e, height: t ? e * (x(t) ?? 1) : void 0, crop: n }))
      .filter(
        ({ width: e, height: t }) =>
          !((r?.width && e > r.width) || (r?.height && t && t > r.height)),
      );
}
var C = [`/`, `/collections/performance-pack`];
function w() {
  let e = n();
  return C.some((t) => e.pathname === t);
}
var T = (0, a.createContext)(null);
function E({ children: e }) {
  let [t, n] = (0, a.useState)(!0),
    [r, i] = (0, a.useState)({ modalType: null, modalProps: null }),
    [o, s] = (0, a.useState)(!1),
    c = w();
  function u() {
    s(!0);
  }
  function d() {
    s(!1);
  }
  function f() {
    n(!1);
  }
  return (0, l.jsx)(T, {
    value: {
      isBannerOpen: t,
      closeBanner: f,
      isModalOpen: o,
      openModal: u,
      closeModal: d,
      currentModal: r,
      setCurrentModal: i,
      darkMode: c,
    },
    children: e,
  });
}
function D() {
  let e = (0, a.useContext)(T);
  if (!e) throw Error(`No layout context found`);
  return e;
}
export { m as a, u as i, D as n, o, w as r, E as t };
