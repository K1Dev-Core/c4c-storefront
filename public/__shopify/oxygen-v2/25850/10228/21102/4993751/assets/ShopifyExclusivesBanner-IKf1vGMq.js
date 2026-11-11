import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t, a as n } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as r } from "./jsx-runtime-DiK4U9sA.js";
import { t as i } from "./useWindowSize-BZOzxiQx.js";
import { t as a } from "./ExternalLink-wWXKRR-_.js";
import { T as o } from "./utils-Cq_W-JDE.js";
var s = e(t(), 1),
  c = r();
function l() {
  let e = (0, s.useRef)(null),
    t = (0, s.useRef)(null),
    { width: r } = i();
  function l(n) {
    !r ||
      r < o.SIZE_MD ||
      !e.current ||
      !t.current ||
      ((e.current.style.backgroundPosition = `${n.pageX / 2}px ${n.pageY / 2}px`),
      (t.current.style.backgroundPosition = `${n.pageX / 2}px ${n.pageY / 2}px`));
  }
  return (0, c.jsx)(`div`, {
    className: `bg-black h-(--banner-height-mobile) sm:h-(--banner-height-desktop)`,
    onMouseMove: l,
    children: (0, c.jsx)(`div`, {
      className: `wrapper h-full flex max-xl:pr-0`,
      children: (0, c.jsxs)(`div`, {
        className: `self-center sm:self-auto sm:pt-10 flex-1 flex flex-col sm:pr-8`,
        children: [
          (0, c.jsxs)(`div`, {
            className: `flex items-center space-x-2 mb-3 sm:mb-6`,
            children: [
              (0, c.jsx)(n, {
                to: `/`,
                className: `text-middle-gray text-sm hover:text-white hover:underline`,
                children: `Home`,
              }),
              (0, c.jsx)(`span`, {
                className: `w-1 h-1 bg-white rounded-full`,
              }),
              (0, c.jsx)(n, {
                to: `/collections/shop-all`,
                className: `text-white text-sm hover:underline`,
                children: `Collections`,
              }),
            ],
          }),
          (0, c.jsx)(`h1`, {
            ref: e,
            className: `font-grtsk-bold-tera text-2xl sm:text-3xl md:text-4xl xl:text-5xl mb-[9px] sm:mb-4 leading-normal bg-[linear-gradient(90deg,#ffffff_0%,#a8a8a8_50%,#ffffff_100%)] bg-clip-text bg-repeat text-transparent bg-cover`,
            children: `Shopify Exclusives`,
          }),
          (0, c.jsxs)(`p`, {
            ref: t,
            className: `relative max-w-[68ch] text-sm sm:text-base lg:text-lg z-1 bg-[linear-gradient(90deg,#ffffff_0%,#a8a8a8_50%,#ffffff_100%)] bg-clip-text bg-repeat text-transparent bg-cover`,
            children: [
              `Meet Shopify Exclusives: Unique, limited-edition merch created by the brands you love, made for entrepreneurs like you. Shop drops designed for commerce that you won't find anywhere else. Want to collab with us next? Drop us a note at`,
              ` `,
              (0, c.jsx)(a, {
                to: `mailto:supply@shopify.com`,
                className: `relative text-white cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white`,
                children: `supply@shopify.com`,
              }),
              `.`,
            ],
          }),
        ],
      }),
    }),
  });
}
export { l as t };
