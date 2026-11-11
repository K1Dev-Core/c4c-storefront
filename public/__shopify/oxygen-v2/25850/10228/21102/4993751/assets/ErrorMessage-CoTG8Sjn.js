import { t as e } from "./jsx-runtime-DiK4U9sA.js";
import { t } from "./Icon-CCB7glW2.js";
var n = e();
function r({
  isSubmitting: e,
  submitText: r = `Sign up`,
  className: i,
  spinnerClassName: a,
}) {
  return (0, n.jsx)(`button`, {
    disabled: e,
    type: `submit`,
    className: i,
    children: e
      ? (0, n.jsx)(t, {
          name: `spinner`,
          className: `animate-spin w-[22px] h-[22px] leading-[1.2] ${a}`,
        })
      : (0, n.jsx)(`span`, { children: r }),
  });
}
function i({ text: e, className: r, errorIcon: i = !1 }) {
  let a = e.charAt(0).toUpperCase() + e.slice(1);
  return (0, n.jsx)(`div`, {
    className: `text-state-error ${r}`,
    children: (0, n.jsxs)(`p`, {
      className: `break-normal flex`,
      children: [
        i &&
          (0, n.jsx)(t, {
            name: `exclamation`,
            className: `w-[18px] mr-1 inline-block`,
          }),
        a,
      ],
    }),
  });
}
export { r as n, i as t };
