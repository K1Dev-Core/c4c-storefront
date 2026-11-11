import { H as e, I as t, a as n, j as r } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as i } from "./jsx-runtime-DiK4U9sA.js";
import { o as a, t as o } from "./production-Nazhcks5.js";
import { D as s, O as c, a as l, o as u, y as d } from "./utils-Cq_W-JDE.js";
import { t as f } from "./useScrollTabLinkIntoView-Dw-mRhCD.js";
import { n as p, t as m } from "./SortFilter-DpunMdO4.js";
import { t as h } from "./ProductRecommendations-DLcnOpFv.js";
var g = i();
function _({ categories: e }) {
  let { categoryHandle: r } = t();
  return (
    f(),
    (0, g.jsxs)(`div`, {
      className: `sticky bg-white z-60 top-[60px] md:top-[70px] border-b border-black`,
      children: [
        (0, g.jsx)(`div`, {
          className: `wrapper py-2.5 lg:py-3 overflow-auto whitespace-nowrap collection-tab-wrapper`,
          children: e.map((e) =>
            (0, g.jsx)(
              n,
              {
                to: `/categories/${e.handle}`,
                prefetch: `intent`,
                className: `mr-8 text-lg font-medium ${r === e.handle ? `text-black active-link` : `text-middle-gray`}`,
                children: e.title,
              },
              e.id,
            ),
          ),
        }),
        (0, g.jsx)(`div`, {
          className: `pointer-events-none absolute right-0 top-0 w-12 h-[calc(100%-1px)] bg-[linear-gradient(to_left,rgba(255,255,255,1),rgba(255,255,255,0))]`,
        }),
      ],
    })
  );
}
var v = ({ location: e, params: t, matches: n }) => {
    let r = t.categoryHandle
        ? t.categoryHandle.charAt(0).toUpperCase() +
          t.categoryHandle.replace(/-/g, ` `).slice(1)
        : ``,
      i,
      a;
    t.categoryHandle === `shop-all`
      ? ((i = `Shop all ${s} products`),
        (a = `Shop all your favorite ${s} products, made for the commerce community, by the commerce community.`))
      : t.categoryHandle === `everything-else`
        ? ((i = `Shop everything ${s}`),
          (a = `Shop all your favorite ${s} products. The store for the commerce community, by the commerce community.`))
        : ((i = `Shop ${s} ${r} products`),
          (a = `Shop your favorite ${r?.toLowerCase()} products on ${s}. The store for the commerce community, by the commerce community.`));
    let o = d(n),
      f = `${c}${e.pathname}`,
      p = l(i, a, o, f),
      m = u(i, a, o);
    return [{ title: i }, { name: `description`, content: a }, ...p, ...m];
  },
  y = e(function () {
    let {
        products: e,
        categories: i,
        allFilters: s,
        bestSellersCollection: c,
      } = r(),
      { categoryHandle: l } = t(),
      u = i.find((e) => e.handle === l)?.title;
    return (0, g.jsxs)(g.Fragment, {
      children: [
        (0, g.jsx)(_, { categories: i }),
        (0, g.jsxs)(`div`, {
          className: `animate-fade-in`,
          children: [
            (0, g.jsx)(`div`, {
              className: `bg-white h-[var(--banner-height-mobile)] sm:h-[var(--banner-height-desktop)]`,
              children: (0, g.jsxs)(`div`, {
                className: `relative wrapper h-full flex flex-col`,
                children: [
                  (0, g.jsxs)(`div`, {
                    className: `pt-5 sm:pt-10 flex items-center space-x-2 mb-4 sm:mb-6`,
                    children: [
                      (0, g.jsx)(n, {
                        to: `/`,
                        className: `text-middle-gray text-sm hover:text-black hover:underline`,
                        children: `Home`,
                      }),
                      (0, g.jsx)(`span`, {
                        className: `w-1 h-1 bg-middle-gray rounded-full`,
                      }),
                      (0, g.jsx)(n, {
                        to: `/categories/shop-all`,
                        className: `text-sm hover:underline`,
                        children: `Categories`,
                      }),
                    ],
                  }),
                  (0, g.jsx)(`h1`, {
                    className: `font-grtsk-bold-tera text-h1 grow`,
                    children: u,
                  }),
                ],
              }),
            }),
            (0, g.jsx)(m, {
              pageHandle: l,
              filters: s,
              isCategoryPage: !0,
              noResults: c !== void 0,
              children: (0, g.jsx)(a, {
                connection: e,
                children: ({
                  nodes: e,
                  NextLink: t,
                  hasNextPage: n,
                  nextPageUrl: r,
                  PreviousLink: i,
                  state: a,
                  isLoading: o,
                }) =>
                  (0, g.jsx)(`div`, {
                    className: l === `shop-all` ? `` : `mb-16 md:mb-20`,
                    children:
                      e.length === 0
                        ? (0, g.jsxs)(g.Fragment, {
                            children: [
                              (0, g.jsx)(`div`, {
                                className: `wrapper py-12`,
                                children: (0, g.jsx)(`div`, {
                                  className: `max-w-2xl mx-auto text-center`,
                                  children: (0, g.jsx)(`p`, {
                                    className: `text-gray-500 text-lg`,
                                    children: `No results found for your selected filters.`,
                                  }),
                                }),
                              }),
                              c &&
                                (0, g.jsx)(h, {
                                  data: c,
                                  numberShown: 3,
                                  title: `Trending Products`,
                                  className: ``,
                                }),
                            ],
                          })
                        : (0, g.jsxs)(g.Fragment, {
                            children: [
                              (0, g.jsx)(`div`, {
                                className: `xl:wrapper`,
                                children: (0, g.jsx)(i, {
                                  className: `block bg-black text-white text-center py-3 text-h6`,
                                  children: o
                                    ? `Loading...`
                                    : `Load previous products`,
                                }),
                              }),
                              (0, g.jsx)(p, {
                                nodes: e,
                                hasNextPage: n,
                                nextPageUrl: r,
                                state: a,
                              }),
                              (0, g.jsx)(`div`, {
                                className: `xl:wrapper`,
                                children: (0, g.jsx)(t, {
                                  className: `block text-black text-center py-3 text-h6 border-b border-l border-black`,
                                  children: o ? `Loading...` : `Load more`,
                                }),
                              }),
                            ],
                          }),
                  }),
              }),
            }),
          ],
        }),
        (0, g.jsx)(o.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `category-${l}` },
        }),
      ],
    });
  });
export { y as default, v as meta };
