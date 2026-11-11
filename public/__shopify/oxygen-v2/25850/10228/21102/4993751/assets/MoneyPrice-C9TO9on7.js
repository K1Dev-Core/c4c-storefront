import { t as e } from "./jsx-runtime-DiK4U9sA.js";
import { n as t } from "./Icon-CCB7glW2.js";
import { o as n } from "./LayoutProvider-2809Hy-E.js";
var r = e();
function i({
  money: e,
  showCurrencyCode: i = !0,
  className: a,
  currencyCodeClassName: o,
}) {
  let { amount: l } = n(e);
  return (0, r.jsxs)(`span`, {
    className: a,
    children: [
      `฿`,
      l,
    ],
  });
}
export { i as t };
