import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { n as r } from "./Icon-CCB7glW2.js";
import { c as i } from "./production-Nazhcks5.js";
import { s as a } from "./utils-Cq_W-JDE.js";
var o = e(t(), 1),
  s = n();
function c({
  children: e,
  lines: t,
  playChaChingSound: n = !0,
  closeModal: r = !1,
}) {
  return (0, s.jsx)(i, {
    route: `/api/cart`,
    action: i.ACTIONS.LinesAdd,
    inputs: { lines: t, closeModal: r, playChaChingSound: n },
    children: (t) =>
      (0, s.jsx)(s.Fragment, {
        children: o.Children.map(e, (e) => {
          if (o.isValidElement(e)) return o.cloneElement(e, { state: t.state });
        }),
      }),
  });
}
function l({
  product: e,
  name: t,
  values: n,
  selectedValue: i,
  smallSwatch: o = !1,
  darkMode: c = !1,
  className: l,
  ...u
}) {
  return (0, s.jsxs)(`fieldset`, {
    className: l,
    children: [
      (0, s.jsx)(`legend`, { className: `hidden`, children: `${t}: ${i}` }),
      (0, s.jsx)(`div`, {
        className: `flex items-center gap-2`,
        children: n.map((n) => {
          let l = n === i,
            d = `option-${t}-${n}`;
          return (0, s.jsx)(
            `button`,
            {
              className: r(
                l
                  ? c
                    ? `ring-1 rounded-full ring-off-white`
                    : `ring-1 rounded-full ring-black`
                  : ``,
              ),
              "aria-label": n,
              value: n,
              ...u,
              children: (0, s.jsx)(`span`, {
                className: `block ${o ? `w-[18px] sm:w-5 h-[18px] sm:h-5 m-[3px]` : `w-6 lg:w-7 h-6 lg:h-7 m-[3px] lg:m-1`} border border-light-gray rounded-full`,
                style: { backgroundColor: a(n, e) },
              }),
            },
            d,
          );
        }),
      }),
    ],
  });
}
export { c as n, l as t };
