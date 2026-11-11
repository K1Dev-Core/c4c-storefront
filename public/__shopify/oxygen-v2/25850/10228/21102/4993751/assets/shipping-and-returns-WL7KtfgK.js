import { H as e, j as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { t as r } from "./production-Nazhcks5.js";
import { D as i, O as a, a as o, o as s, y as c } from "./utils-Cq_W-JDE.js";
import { t as l } from "./dist-BX203nSK.js";
var u = n(),
  d = ({ matches: e }) => {
    let t = `${i} Shipping and returns`,
      n = `Shipping and returns is the source for shipping information to complete a Shopify Supply order.`,
      r = c(e),
      l = o(t, n, r, `${a}/shipping-and-returns`),
      u = s(t, n, r);
    return [{ title: t }, { name: `description`, content: n }, ...l, ...u];
  },
  f = e(function () {
    let { text: e } = t();
    return (0, u.jsxs)(u.Fragment, {
      children: [
        (0, u.jsxs)(`div`, {
          className: `wrapper mb-10 md:mb-20 underline-links animate-fade-in`,
          children: [
            (0, u.jsx)(`h1`, {
              className: `text-h2 font-grtsk-bold-tera my-16 md:my-20 max-w-(--breakpoint-md) mx-auto text-left`,
              children: `Shipping and returns`,
            }),
            (0, u.jsx)(`div`, {
              className: `md:max-w-(--breakpoint-md) mx-auto`,
              children:
                e &&
                e.map((e) =>
                  (0, u.jsxs)(
                    `div`,
                    {
                      className: `mb-8`,
                      children: [
                        (0, u.jsx)(`h2`, {
                          className: `text-h2 mt-8 mb-6 md:mt-10 md:mb-8`,
                          children: e.title,
                        }),
                        e.description.map((e, t) =>
                          (0, u.jsx)(
                            l,
                            {
                              options: {
                                overrides: {
                                  a: { props: { target: `_blank` } },
                                },
                              },
                              className: `block text-body-base pb-5`,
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
        (0, u.jsx)(r.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `shipping-and-returns` },
        }),
      ],
    });
  });
export { f as default, d as meta };
