import { t as e } from "./jsx-runtime-DiK4U9sA.js";
import { n as t, t as n } from "./Icon-CCB7glW2.js";
var r = e();
function i({
  className: e,
  directionLeft: i = !0,
  mini: a = !1,
  icon: o = `chevron`,
  ...s
}) {
  return (0, r.jsx)(`button`, {
    className: t(
      e,
      a ? `w-10 h-10` : `w-14 h-14`,
      `rounded-full bg-white/50 backdrop-blur-xs shadow-general enabled:hover:brightness-90 enabled:transition-brightness`,
      `disabled:opacity-40 disabled:cursor-default disabled:shadow-none`,
    ),
    "aria-label": `${i ? `Previous` : `Next`}`,
    ...s,
    children: (0, r.jsx)(`span`, {
      className: `flex items-center justify-center`,
      children: (0, r.jsx)(n, {
        name: o,
        className: `w-4 ${i ? `rotate-90 -translate-x-px` : `rotate-270 translate-x-px`}`,
      }),
    }),
  });
}
export { i as t };
