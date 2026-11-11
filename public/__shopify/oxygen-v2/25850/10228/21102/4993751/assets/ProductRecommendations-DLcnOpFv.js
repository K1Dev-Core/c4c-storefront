import { t as e } from "./jsx-runtime-DiK4U9sA.js";
import { a as t, i as n, t as r } from "./pagination-1XEOw5j4.js";
import { t as i } from "./ProductCard-B9RljQzd.js";
var a = e();
function o({ data: e, numberShown: o = 3, title: s, className: c }) {
  let l = (
    e?.productRecommendations ||
    e?.collection?.products?.nodes ||
    []
  ).slice(0, o);
  return l.length
    ? (0, a.jsxs)(`div`, {
        className: c ?? `my-10 md:my-16`,
        children: [
          s &&
            (0, a.jsx)(`div`, {
              className: `mb-6 wrapper`,
              children: (0, a.jsx)(`h2`, { className: `text-h4`, children: s }),
            }),
          (0, a.jsx)(`ul`, {
            className: `hidden xl:wrapper grid-cols-2 gap-0 m-auto border-black divide-x divide-black border-y border-x-0 xl:border-x sm:grid sm:grid-cols-3`,
            children: l.map((e) =>
              (0, a.jsx)(
                `li`,
                {
                  className: ``,
                  children: (0, a.jsx)(i, {
                    product: e,
                    imageSizes: `(max-width: 640px) 100vw, 30vw`,
                  }),
                },
                e.id,
              ),
            ),
          }),
          (0, a.jsx)(n, {
            className: `recommended-products-carousel sm:hidden! lg:mt-0 group`,
            spaceBetween: 16,
            modules: [r],
            slidesPerView: 1,
            pagination: !0,
            children: l.map((e) =>
              (0, a.jsx)(
                t,
                {
                  children: (0, a.jsx)(i, {
                    product: e,
                    imageSizes: `(max-width: 640px) 100vw, 30vw`,
                    showLastImageOnHover: !1,
                  }),
                },
                e.id,
              ),
            ),
          }),
        ],
      })
    : null;
}
export { o as t };
