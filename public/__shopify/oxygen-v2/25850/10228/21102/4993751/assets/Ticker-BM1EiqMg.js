import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { t as r } from "./Icon-CCB7glW2.js";
var i = e(t(), 1),
  a = n();
function o({
  children: e,
  button: t = !0,
  tickerStyle: n = ``,
  buttonStyle: o = `text-black fill-white`,
}) {
  let [s, c] = (0, i.useState)(!0);
  return (0, a.jsxs)(`div`, {
    className: `relative w-full max-w-(--breakpoint-2xl) mx-auto overflow-hidden`,
    children: [
      (0, a.jsx)(`div`, {
        className: `w-max flex relative animate-[marquee_30s_linear_infinite] ${s ? `motion-safe:animation-running` : `motion-safe:animation-paused`} ${n}`,
        children: e,
      }),
      t &&
        (0, a.jsx)(`button`, {
          className: `absolute right-[15px] top-1/2 -translate-y-1/2`,
          onClick: () => {
            c(!s);
          },
          "aria-label": `Toggle animation`,
          children: s
            ? (0, a.jsx)(r, { name: `ticker-pause`, className: o })
            : (0, a.jsx)(r, { name: `ticker-play`, className: o }),
        }),
    ],
  });
}
export { o as t };
