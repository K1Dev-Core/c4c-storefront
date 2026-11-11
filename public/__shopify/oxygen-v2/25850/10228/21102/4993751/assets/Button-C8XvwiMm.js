import { a as e } from "./chunk-QUQL4437-88Fksy1x.js";
import { t } from "./jsx-runtime-DiK4U9sA.js";
import { n, t as r } from "./Icon-CCB7glW2.js";
var i = t();
function a({
  appearance: t = `primary`,
  children: a,
  className: o = ``,
  disabled: s,
  href: c,
  ...l
}) {
  let u = n(
      {
        primary: `bg-black text-off-white`,
        secondary: `bg-white text-black border border-black`,
        purple: `text-orchid border border-orchid enabled:hover:text-black`,
        custom: `disabled:bg-off-white disabled:text-middle-gray focus:outline-hidden focus-visible:ring-2`,
        arrow: `flex gap-1.5 justify-start items-center group disabled:text-middle-gray focus:outline-hidden focus-visible:ring-2`,
      }[t],
      t !== `custom` && t !== `arrow` && `button`,
      o,
    ),
    d = (0, i.jsx)(r, {
      name: `arrow`,
      className: `w-4 group-hover:translate-x-1 group-active:translate-x-1 transition-transform duration-200 ease-in-out`,
    });
  return c
    ? (0, i.jsxs)(e, {
        to: c,
        className: u,
        ...l,
        children: [a, t === `arrow` && d],
      })
    : (0, i.jsxs)(`button`, {
        disabled: s,
        className: u,
        ...l,
        children: [a, t === `arrow` && d],
      });
}
export { a as t };
