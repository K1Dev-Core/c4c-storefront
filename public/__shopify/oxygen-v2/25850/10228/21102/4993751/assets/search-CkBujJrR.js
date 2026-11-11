import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { H as t, K as n, N as r, j as i } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as a } from "./jsx-runtime-DiK4U9sA.js";
import { o } from "./production-Nazhcks5.js";
import { t as s } from "./ProductCard-B9RljQzd.js";
import { t as c } from "./dist-EiSFboGF.js";
import { t as l } from "./ProductRecommendations-DLcnOpFv.js";
import { n as u, t as d } from "./fragments-t-7L4uIP.js";
var f = e(n(), 1),
  p = a(),
  m = () => [{ name: `robots`, content: `noindex` }],
  h = t(function () {
    let { searchTerm: e, products: t, bestSellersCollection: n } = i(),
      r = t?.nodes?.length === 0;
    return (0, p.jsxs)(p.Fragment, {
      children: [
        e &&
          (0, p.jsxs)(`div`, {
            className: `wrapper pt-8 pb-16 sm:pb-20 md:pt-10 md:pb-30`,
            children: [
              (0, p.jsx)(`p`, { children: `Search results for: ` }),
              (0, p.jsx)(`p`, {
                className: `text-h4 font-[450] mt-4 md:mt-6`,
                children: e,
              }),
            ],
          }),
        e
          ? r
            ? (0, p.jsxs)(p.Fragment, {
                children: [
                  (0, p.jsx)(`div`, {
                    className: `wrapper py-8 sm:pt-0 sm:pb-14`,
                    children: (0, p.jsx)(`div`, {
                      className: `max-w-2xl mx-auto text-center`,
                      children: (0, p.jsxs)(`p`, {
                        className: `text-gray-500 text-lg`,
                        children: [
                          `No results found for "`,
                          e,
                          `". Try a different search.`,
                        ],
                      }),
                    }),
                  }),
                  (0, p.jsx)(l, {
                    data: n,
                    numberShown: 3,
                    title: `Trending Products`,
                  }),
                ],
              })
            : (0, p.jsx)(o, {
                connection: t,
                children: ({
                  nodes: e,
                  NextLink: t,
                  hasNextPage: n,
                  nextPageUrl: r,
                  PreviousLink: i,
                  state: a,
                  isLoading: o,
                }) =>
                  (0, p.jsxs)(`div`, {
                    className: `mb-16 md:mb-20`,
                    children: [
                      (0, p.jsx)(`div`, {
                        className: `xl:wrapper`,
                        children: (0, p.jsx)(i, {
                          className: `block bg-black text-white text-center py-3 text-h6`,
                          children: o ? `Loading...` : `Load previous products`,
                        }),
                      }),
                      (0, p.jsx)(g, {
                        nodes: e,
                        hasNextPage: n,
                        nextPageUrl: r,
                        state: a,
                      }),
                      (0, p.jsx)(`div`, {
                        className: `xl:wrapper`,
                        children: (0, p.jsx)(t, {
                          className: `block text-black text-center py-3 text-h6`,
                          children: o ? `Loading...` : `Load more`,
                        }),
                      }),
                    ],
                  }),
              })
          : (0, p.jsx)(p.Fragment, {
              children: (0, p.jsx)(l, {
                data: n,
                numberShown: 3,
                title: `Trending Products`,
              }),
            }),
      ],
    });
  });
function g({ nodes: e, hasNextPage: t, nextPageUrl: n, state: i }) {
  let { ref: a, inView: o } = c(),
    l = r();
  return (
    (0, f.useEffect)(() => {
      o && t && l(n, { replace: !0, preventScrollReset: !0, state: i });
    }, [o, l, i, n, t]),
    (0, p.jsxs)(`ul`, {
      className: `xl:wrapper grid grid-cols-2 gap-0 m-auto sm:grid-cols-3`,
      children: [
        e.map((e) =>
          (0, p.jsx)(
            `li`,
            {
              className: `collection-grid-item animate-fade-in`,
              children: (0, p.jsx)(s, {
                product: e,
                imageSizes: `(max-width: 900px) 50vw, 30vw`,
              }),
            },
            e.id,
          ),
        ),
        (0, p.jsx)(`li`, { className: `w-0 h-0`, ref: a }),
      ],
    })
  );
}
`${u}${d}`;
export { h as default, m as meta };
