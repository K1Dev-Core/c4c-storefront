import { t as e } from "./jsx-runtime-DiK4U9sA.js";
var t = e();
function n({
  open: e,
  color: n = `black`,
  wrapperClassName: r = `w-[20px] h-[20px] md:w-[24px] md:h-[24px]`,
  strokeClassName: i = `w-[20px] md:w-[24px] h-[2px]`,
}) {
  return (0, t.jsxs)(`div`, {
    className: `flex items-center justify-center ${r}`,
    children: [
      (0, t.jsx)(`span`, { className: `absolute block bg-${n} ${i}` }),
      (0, t.jsx)(`span`, {
        className: `absolute block bg-${n} ${i} transition-transform ${e ? `` : `rotate-90`} `,
      }),
    ],
  });
}
export { n as t };
