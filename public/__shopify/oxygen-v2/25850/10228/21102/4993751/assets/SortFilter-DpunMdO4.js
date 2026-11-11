import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import {
  B as t,
  K as n,
  M as r,
  N as i,
  a,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as o } from "./jsx-runtime-DiK4U9sA.js";
import { t as s } from "./Icon-CCB7glW2.js";
import { x as c } from "./utils-Cq_W-JDE.js";
import { a as l, i as u, n as d, r as f } from "./menu-CtxpFbCK.js";
import { n as p, r as m, t as h } from "./disclosure-BUXb1dTU.js";
import { t as g } from "./ProductCard-B9RljQzd.js";
import { t as _ } from "./dist-EiSFboGF.js";
var v = e(n(), 1),
  y = o();
function b({ nodes: e, hasNextPage: t, nextPageUrl: n, state: r }) {
  let { ref: a, inView: o } = _(),
    s = i();
  return (
    (0, v.useEffect)(() => {
      o && t && s(n, { replace: !0, preventScrollReset: !0, state: r });
    }, [o, s, r, n, t]),
    (0, y.jsxs)(`ul`, {
      className: `xl:wrapper grid grid-cols-2 gap-0 m-auto sm:grid-cols-3`,
      children: [
        e.map((e) =>
          (0, y.jsx)(
            `li`,
            {
              className: `collection-grid-item animate-fade-in`,
              children: (0, y.jsx)(g, {
                product: e,
                imageSizes: `(max-width: 900px) 50vw, 30vw`,
              }),
            },
            e.id,
          ),
        ),
        (0, y.jsx)(`li`, { className: `w-0 h-0`, ref: a }),
      ],
    })
  );
}
var x = [
  { label: `Newest`, key: `newest` },
  { label: `Price: Low - High`, key: `price-low-high` },
  { label: `Price: High - Low`, key: `price-high-low` },
  { label: `Best Selling`, key: `best-selling` },
];
function S(e) {
  return x.some((t) => t.key === e) ? e : null;
}
function C(e, t) {
  let n = typeof e == `string` ? JSON.parse(e) : e;
  return (
    Object.entries(n).forEach(([e, n]) => {
      let r = `${c}${e}`;
      t.has(r, JSON.stringify(n)) ||
        (e === `price`
          ? t.set(r, JSON.stringify(n))
          : t.append(r, JSON.stringify(n)));
    }),
    t
  );
}
function w(e, t, n, r = !1) {
  let i = new URLSearchParams(t);
  return (
    r ? i.set(`collection`, e.toString()) : (i = C(e, i)),
    i.delete(`cursor`),
    i.delete(`direction`),
    `${n}?${i.toString()}`
  );
}
function T(e, t, n, r = !1) {
  let i = new URLSearchParams(t);
  return (
    r
      ? i.delete(`collection`)
      : Object.entries(e.filter).forEach(([e, t]) => {
          let n = c + e;
          i.delete(n, JSON.stringify(t));
        }),
    i.delete(`cursor`),
    i.delete(`direction`),
    `${n}?${i.toString()}`
  );
}
function E(e, t, n) {
  let r = new URLSearchParams(t);
  return (
    r.set(`sort`, e),
    r.delete(`cursor`),
    r.delete(`direction`),
    `${n}?${r.toString()}`
  );
}
var D = () => {
    let e = (0, v.useRef)(!0);
    return (
      (0, v.useEffect)(() => {
        e.current = !1;
      }, []),
      e.current
    );
  },
  O = 500;
function k() {
  let [e] = t(),
    n = r(),
    a = i(),
    o = D(),
    s = e.get(`${c}price`),
    l = s ? JSON.parse(s) : void 0,
    u = isNaN(Number(l?.min)) ? `` : Number(l?.min),
    d = isNaN(Number(l?.max)) ? `` : Number(l?.max),
    [f, p] = (0, v.useState)(u),
    [m, h] = (0, v.useState)(d),
    g = (0, v.useRef)(null),
    _ = (0, v.useCallback)(
      (t, r) => {
        let i = new URLSearchParams(e),
          o = `${c}price`;
        if (!t && !r) i.delete(o);
        else {
          let e = {};
          (t && (e.min = Number(t)),
            r && (e.max = Number(r)),
            i.set(o, JSON.stringify(e)));
        }
        (i.delete(`cursor`),
          i.delete(`direction`),
          a(`${n.pathname}?${i.toString()}`, { replace: !0 }));
      },
      [e, a, n.pathname],
    );
  return (
    (0, v.useEffect)(() => {
      if (!o)
        return (
          g.current && window.clearTimeout(g.current),
          (g.current = window.setTimeout(() => {
            _(f, m);
          }, O)),
          () => {
            g.current && window.clearTimeout(g.current);
          }
        );
    }, [f, m, o]),
    (0, y.jsx)(`li`, {
      className: `px-4 pb-1.5`,
      children: (0, y.jsxs)(`div`, {
        className: `space-y-3`,
        children: [
          (0, y.jsxs)(`div`, {
            children: [
              (0, y.jsx)(`label`, {
                htmlFor: `price-min`,
                className: `block text-xs mb-1.5`,
                children: `Minimum (USD)`,
              }),
              (0, y.jsx)(`input`, {
                id: `price-min`,
                type: `number`,
                min: `0`,
                step: `1`,
                value: f,
                onChange: (e) => p(e.target.value),
                placeholder: `$`,
                className: `w-full px-3 py-2 border border-light-gray placeholder:text-light-gray focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent`,
              }),
            ],
          }),
          (0, y.jsxs)(`div`, {
            children: [
              (0, y.jsx)(`label`, {
                htmlFor: `price-max`,
                className: `block text-xs mb-1.5`,
                children: `Maximum (USD)`,
              }),
              (0, y.jsx)(`input`, {
                id: `price-max`,
                type: `number`,
                min: `0`,
                step: `1`,
                value: m,
                onChange: (e) => h(e.target.value),
                placeholder: `$`,
                className: `w-full px-3 py-2 border border-light-gray placeholder:text-light-gray focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent`,
              }),
            ],
          }),
        ],
      }),
    })
  );
}
function A({ filters: e = [] }) {
  let [n] = t(),
    a = r(),
    o = i(),
    l = e.map((e) =>
      e.id === `filter.v.availability`
        ? {
            ...e,
            values: e.values.filter(
              (e) => e.label.toLowerCase() === `in stock`,
            ),
          }
        : e,
    ),
    u = (e, t) => {
      if (t)
        return n.get(`collection`)
          ? n.get(`collection`) === e
          : e === `shop-all`;
      let r = JSON.parse(e);
      return Object.entries(r).some(([e, t]) => {
        let r = `${c}${e}`;
        return n.getAll(r).includes(JSON.stringify(t));
      });
    },
    d = (e, t, r) => {
      if (u(e, t)) {
        let i = T(
          { filter: t ? { collection: e } : JSON.parse(e), label: r },
          n,
          a.pathname,
          t,
        );
        o(i);
      } else {
        let r = w(e, n, a.pathname, t);
        o(r);
      }
    };
  return (0, y.jsx)(y.Fragment, {
    children: l.map((e) =>
      (0, y.jsx)(
        `div`,
        {
          className: `border-light-gray border-b last:border-b-0 last:md:border-black`,
          children: (0, y.jsxs)(p, {
            children: [
              (0, y.jsxs)(m, {
                className: `flex items-center justify-between w-full md:px-4 py-4 data-open:[&_svg]:rotate-180`,
                children: [
                  (0, y.jsx)(`span`, {
                    className: `font-medium whitespace-nowrap wrapper md:mx-0`,
                    children: e.label,
                  }),
                  (0, y.jsx)(s, {
                    name: `chevron`,
                    className: `w-3.5 transition-transform duration-300 wrapper md:mx-0`,
                  }),
                ],
              }),
              (0, y.jsx)(h, {
                className: `pb-4`,
                children: (0, y.jsx)(`ul`, {
                  children:
                    e.id === `filter.v.price`
                      ? (0, y.jsx)(k, {})
                      : e.values?.map((t) => {
                          let n = e.id === `filter.collection`,
                            r = u(t.input, n);
                          return n
                            ? (0, y.jsx)(
                                `li`,
                                {
                                  children: (0, y.jsx)(`button`, {
                                    onClick: () => d(t.input, n, t.label),
                                    className: `w-full text-left wrapper md:px-4 md:mx-0 py-2 ${r ? `font-bold` : `font-normal`}`,
                                    children: t.label,
                                  }),
                                },
                                t.id,
                              )
                            : (0, y.jsx)(
                                `li`,
                                {
                                  children: (0, y.jsxs)(`label`, {
                                    className: `flex items-center gap-3 px-4 py-2 cursor-pointer`,
                                    children: [
                                      (0, y.jsxs)(`span`, {
                                        className: `relative w-4 h-4 flex items-center justify-center`,
                                        children: [
                                          (0, y.jsx)(`input`, {
                                            type: `checkbox`,
                                            checked: r,
                                            onChange: () =>
                                              d(t.input, n, t.label),
                                            className: `w-4 h-4 border border-black appearance-none absolute inset-0 cursor-pointer`,
                                          }),
                                          r &&
                                            (0, y.jsx)(s, {
                                              name: `check-filter`,
                                              className: `absolute w-full h-full pointer-events-none`,
                                            }),
                                        ],
                                      }),
                                      (0, y.jsx)(`span`, {
                                        className: `flex-1`,
                                        children: t.label,
                                      }),
                                    ],
                                  }),
                                },
                                t.id,
                              );
                        }),
                }),
              }),
            ],
          }),
        },
        e.id,
      ),
    ),
  });
}
function j() {
  let [e] = t(),
    n = r(),
    i = S(e.get(`sort`)) ?? `newest`,
    o = x.find((e) => e.key === i) ?? x[0];
  return (0, y.jsxs)(u, {
    as: `div`,
    className: `relative z-40 w-fit`,
    children: [
      (0, y.jsxs)(d, {
        className: `flex items-center data-open:[&_svg]:rotate-180`,
        children: [
          (0, y.jsxs)(`span`, {
            className: `px-3`,
            children: [
              (0, y.jsx)(`span`, {
                className: `px-2 font-medium`,
                children: `Sort by:`,
              }),
              (0, y.jsx)(`span`, { children: o.label }),
            ],
          }),
          (0, y.jsx)(s, {
            name: `chevron`,
            className: `w-3.5 transition-transform duration-300`,
          }),
        ],
      }),
      (0, y.jsx)(l, {
        as: `nav`,
        modal: !1,
        className: `absolute right-0 top-8 flex flex-col px-4 py-2 text-right bg-white border border-black`,
        children: x.map((t) =>
          (0, y.jsx)(
            f,
            {
              children: () =>
                (0, y.jsx)(a, {
                  className: `block py-2 whitespace-nowrap ${o.key === t.key ? `font-bold` : `font-normal`}`,
                  to: E(t.key, e, n.pathname),
                  children: t.label,
                }),
            },
            t.label,
          ),
        ),
      }),
    ],
  });
}
function M({
  filters: e,
  children: t,
  pageHandle: n,
  isCategoryPage: r = !1,
  noResults: i = !1,
}) {
  let [a, o] = (0, v.useState)(!1);
  return n === `shop-all`
    ? (0, y.jsxs)(y.Fragment, {
        children: [
          (0, y.jsxs)(`div`, {
            className: `flex items-center justify-end pb-2 wrapper gap-4 md:gap-6`,
            children: [
              (0, y.jsx)(j, {}),
              (0, y.jsxs)(`button`, {
                onClick: () => o(!a),
                className: `flex items-center gap-3 w-31 justify-end ${a ? `filter-open` : ``}`,
                children: [
                  a ? `Hide filters` : `Show filters`,
                  (0, y.jsx)(s, { name: `filter` }),
                ],
              }),
            ],
          }),
          (0, y.jsxs)(`div`, {
            className: `grid xl:wrapper transition-all duration-300 mb-16 md:mb-20 ${a ? `grid-rows-[1fr]` : `grid-rows-[0fr]`} md:grid-rows-none md:grid-cols-[1fr_auto] `,
            children: [
              (0, y.jsx)(`aside`, {
                className: `transition-all duration-300 border-t md:border-b border-black md:border-l md:order-2 xl:border-r overflow-hidden ${a ? `md:w-55 opacity-100` : `opacity-0 md:w-0`} ${i ? `border-b` : ``}`,
                children: (0, y.jsx)(A, { filters: e }),
              }),
              (0, y.jsx)(`div`, {
                className: `md:order-1 min-w-0 ${a ? `filter-open` : ``}`,
                children: t,
              }),
            ],
          }),
        ],
      })
    : r
      ? (0, y.jsxs)(y.Fragment, {
          children: [
            (0, y.jsx)(`div`, {
              className: `flex items-center justify-end pb-2 wrapper`,
              children: (0, y.jsx)(j, {}),
            }),
            t,
          ],
        })
      : (0, y.jsx)(y.Fragment, { children: t });
}
export { b as n, M as t };
