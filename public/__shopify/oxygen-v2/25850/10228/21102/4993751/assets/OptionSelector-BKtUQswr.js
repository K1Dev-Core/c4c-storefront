import { k as e, z as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { n as r, t as i } from "./Icon-CCB7glW2.js";
import { c as a, r as o } from "./production-Nazhcks5.js";
import { o as s } from "./LayoutProvider-2809Hy-E.js";
import "./utils-Cq_W-JDE.js";
var c = n();
function l({ variantIds: e, className: n = `w-full`, width: r }) {
  let a = t(`root`)?.storeDomain;
  return (0, c.jsxs)(`div`, {
    className: `relative group ${n}`,
    style: {
      "--shop-pay-button-border-radius": `0px`,
      "--shop-pay-button-height": `52px`,
      "--shop-pay-button-width": `100%`,
    },
    children: [
      (0, c.jsx)(o, {
        variantIds: e,
        storeDomain: a ? `https://${a}` : void 0,
        width: r,
      }),
      (0, c.jsx)(`div`, {
        className: `absolute inset-0 flex items-center justify-center pointer-events-none bg-[#5a31f4] group-hover:bg-[#3c0def] transition-colors duration-200`,
        "aria-hidden": `true`,
        children: (0, c.jsxs)(`span`, {
          className: `font-gt-standard-regular text-white text-lg font-medium leading-[20px] flex items-center gap-1`,
          children: [
            `Buy with `,
            (0, c.jsx)(i, {
              name: `shop-logo`,
              className: `translate-y-[1.5px]`,
            }),
          ],
        }),
      }),
    ],
  });
}
function u({ money: e, className: t }) {
  let { amount: n, currencyNarrowSymbol: r } = s(e);
  return (0, c.jsxs)(`span`, { className: t, children: [r, n] });
}
function d(t) {
  let n = e(),
    r = [];
  for (let e of n)
    e.formData && a.getFormInput(e.formData).action === t && r.push(e);
  return r;
}
function f({
  name: e,
  values: t,
  selectedValue: n,
  className: a,
  darkMode: o = !1,
  ...s
}) {
  return (0, c.jsxs)(`fieldset`, {
    className: a,
    children: [
      (0, c.jsx)(`legend`, { className: `hidden`, children: `${e}: ${n}` }),
      (0, c.jsxs)(`div`, {
        className: `relative`,
        children: [
          (0, c.jsx)(`select`, {
            value: n,
            className: r(
              o
                ? `bg-none text-off-white border-off-white rounded-none`
                : `bg-white text-black border-black`,
              `w-full text-left border-solid border px-4 py-3 appearance-none focus:outline-hidden`,
              (e + ` - ` + n).length > 20 && `text-sm`,
            ),
            ...s,
            children: t.map((t) =>
              (0, c.jsx)(`option`, { value: t, children: `${e} – ${t}` }, t),
            ),
          }),
          (0, c.jsx)(`div`, {
            className: `pointer-events-none absolute inset-y-0 right-4 flex items-center`,
            children: (0, c.jsx)(i, {
              name: `chevron`,
              className: `w-4 ${o ? `text-off-white` : `text-black`}`,
            }),
          }),
        ],
      }),
    ],
  });
}
export { l as i, d as n, u as r, f as t };
