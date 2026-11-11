import { H as e, j as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { t as r } from "./production-Nazhcks5.js";
import { D as i, a, o, y as s } from "./utils-Cq_W-JDE.js";
import { t as c } from "./dist-BX203nSK.js";
var l = n(),
  u = ({ matches: e }) => {
    let t = `${i} Price Protection Policy`,
      n = `Learn about the Shopify Supply Price Protection Guarantee.`,
      r = s(e);
    return [
      { title: t },
      { name: `description`, content: n },
      ...a(t, n, r, `https://www.shopify.supply/price-protection-policy`),
      ...o(t, n, r),
    ];
  },
  d = e(function () {
    let { text: e } = t();
    return (0, l.jsxs)(l.Fragment, {
      children: [
        (0, l.jsxs)(`div`, {
          className: `wrapper mb-10 md:mb-20 underline-links animate-fade-in`,
          children: [
            (0, l.jsx)(`h1`, {
              className: `text-h2 font-grtsk-bold-tera my-16 md:my-20 max-w-(--breakpoint-md) mx-auto text-left`,
              children: `Price protection policy`,
            }),
            (0, l.jsx)(`div`, {
              className: `md:max-w-(--breakpoint-md) mx-auto`,
              children:
                e &&
                e.map((e) =>
                  (0, l.jsxs)(
                    `div`,
                    {
                      className: `mb-8`,
                      children: [
                        (0, l.jsx)(`h2`, {
                          className: `text-h2 mt-8 mb-6 md:mt-10 md:mb-8`,
                          children: e.title,
                        }),
                        e.description.map((e, t) =>
                          (0, l.jsx)(
                            c,
                            {
                              options: {
                                forceWrapper: !0,
                                overrides: {
                                  a: { props: { target: `_blank` } },
                                  ul: {
                                    props: { className: `list-disc pl-6 mt-4` },
                                  },
                                  ol: {
                                    props: {
                                      className: `list-decimal pl-6 mt-4`,
                                    },
                                  },
                                  li: { props: { className: `mb-3 pl-1` } },
                                },
                              },
                              className: `block text-body-base`,
                              children: e,
                            },
                            t,
                          ),
                        ),
                      ],
                    },
                    e.id,
                  ),
                ),
            }),
          ],
        }),
        (0, l.jsx)(r.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `price-protection-policy` },
        }),
      ],
    });
  });
export { d as default, u as meta };
