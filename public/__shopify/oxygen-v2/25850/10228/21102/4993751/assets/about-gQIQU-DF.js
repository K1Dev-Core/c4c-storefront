import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { H as t, K as n, a as r, j as i } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as a } from "./jsx-runtime-DiK4U9sA.js";
import { t as o } from "./Icon-CCB7glW2.js";
import { d as s, t as c } from "./production-Nazhcks5.js";
import { t as l } from "./ExternalLink-wWXKRR-_.js";
import { D as u, O as d, a as f, o as p, y as m } from "./utils-Cq_W-JDE.js";
import { t as h } from "./Button-C8XvwiMm.js";
var g = e(n(), 1),
  _ = a();
function v({ blog: e, className: t }) {
  let n = (0, g.useMemo)(
    () =>
      new Date(e.publishedAt).toLocaleString(`en-US`, {
        year: `numeric`,
        month: `short`,
        day: `numeric`,
      }),
    [e],
  );
  return (0, _.jsxs)(`div`, {
    className: `flex flex-col items-start md:flex-row md:justify-start md:items-center md:gap-[10%] ${t}`,
    children: [
      (0, _.jsx)(`div`, {
        className: `w-full md:w-[45%] xl:w-[40%] mb-8 md:mb-0 aspect-[3/1.9] overflow-hidden`,
        children: (0, _.jsx)(l, {
          to: e.content,
          children: (0, _.jsx)(`img`, {
            src: e.image?.url,
            alt: e.title,
            className: `block w-full lg:transition-transform lg:scale-100 lg:duration-700 lg:hover:scale-105`,
            width: 1022,
            height: 661,
          }),
        }),
      }),
      (0, _.jsxs)(`div`, {
        className: `w-full md:w-[45%]`,
        children: [
          (0, _.jsxs)(l, {
            to: e.content,
            children: [
              (0, _.jsxs)(`p`, {
                className: `text-body-sm mb-2 flex items-center`,
                children: [
                  e.tags[0] === `Merchant Story`
                    ? (0, _.jsx)(o, {
                        name: `blog-card-commerce-story`,
                        className: `text-orchid`,
                      })
                    : (0, _.jsx)(o, { name: `blog-card-shopify` }),
                  ` `,
                  (0, _.jsx)(`span`, {
                    className: `ml-2`,
                    children: e.tags[0] || `Shopify Product`,
                  }),
                ],
              }),
              (0, _.jsx)(`h3`, {
                className: `text-xl sm:text-2xl font-normal tracking-[-0.01em] sm:tracking-[-0.01em]`,
                children: e.title,
              }),
              (0, _.jsxs)(`div`, {
                className: `flex flex-wrap items-center text-body-sm lg:text-body-base relative`,
                children: [
                  (0, _.jsx)(`span`, {
                    className: `mt-2 md:mt-4`,
                    children: n,
                  }),
                  (0, _.jsx)(`span`, {
                    className: `inline-block w-[4px] h-[4px] bg-black rounded-full mx-2 mt-2 md:mt-4`,
                  }),
                  (0, _.jsxs)(`span`, {
                    className: `mt-2 md:mt-4`,
                    children: [
                      `By `,
                      (0, _.jsx)(`span`, {
                        className: `lg:font-semibold`,
                        children: e.author?.value,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, _.jsx)(l, {
            to: e.content,
            children: (0, _.jsx)(h, {
              appearance: `secondary`,
              className: `mt-6 md:mt-10 lg:mt-20`,
              children: `Read now`,
            }),
          }),
        ],
      }),
    ],
  });
}
var y = ({ matches: e }) => {
    let t = `About ${u}`,
      n = `Learn about ${u}’s mission to empower the commerce community.`,
      r = m(e),
      i = f(t, n, r, `${d}/about`),
      a = p(t, n, r);
    return [{ title: t }, { name: `description`, content: n }, ...i, ...a];
  },
  b = t(function () {
    let e = (0, g.useRef)(null),
      {
        data: { blogs: t },
      } = i(),
      n = s((t && s(t)[0])?.articles);
    return (0, _.jsxs)(_.Fragment, {
      children: [
        (0, _.jsxs)(`div`, {
          className: `wrapper my-12 md:my-18 animate-fade-in`,
          children: [
            (0, _.jsxs)(`div`, {
              children: [
                (0, _.jsx)(`h1`, {
                  className: `text-h5 mb-2`,
                  children: `About Us`,
                }),
                (0, _.jsx)(`p`, {
                  className: `font-grtsk-bold-tera text-h1 mb-12 max-w-[16ch]`,
                  children: `For the commerce community, by the commerce community`,
                }),
                (0, _.jsx)(`p`, {
                  className: `text-h5 mb-12 max-w-[61ch]`,
                  children: `Most of our products are in collaboration with Shopify merchants. From digital counters that showcase your store’s data to delightful clothing designs—our merch celebrates the innovation, diversity, and passion that defines the commerce community.`,
                }),
                (0, _.jsxs)(`p`, {
                  className: `text-h5 max-w-[61ch]`,
                  children: [
                    `We’re also all about celebrating the best tech—our site runs on`,
                    ` `,
                    (0, _.jsx)(l, {
                      to: `https://hydrogen.shopify.dev/`,
                      className: `underline`,
                      children: `Hydrogen`,
                    }),
                    `, Shopify’s React-based headless commerce stack, and we’ve deployed it on`,
                    ` `,
                    (0, _.jsx)(l, {
                      to: `https://shopify.dev/docs/custom-storefronts/oxygen`,
                      className: `underline`,
                      children: `Oxygen`,
                    }),
                    `, our global hosting solution, so you can enjoy a speedy and seamless experience no matter where you are in the world.`,
                  ],
                }),
                (0, _.jsx)(r, {
                  to: `#blog-section`,
                  onClick: (t) => {
                    (t.preventDefault(),
                      e.current.scrollIntoView({ behavior: `smooth` }));
                  },
                  children: (0, _.jsx)(o, {
                    name: `about-page-arrow`,
                    className: `w-[32px] md:w-[46px] mt-10 lg:transition-transform lg:translate-y-0 lg:duration-700 lg:hover:translate-y-2`,
                  }),
                }),
              ],
            }),
            (0, _.jsxs)(`div`, {
              id: `blog-section`,
              className: `pt-20 md:pt-36`,
              ref: e,
              children: [
                (0, _.jsxs)(`div`, {
                  className: `mb-4 md:mb-10`,
                  children: [
                    (0, _.jsx)(`p`, {
                      className: `text-h5 mb-2 md:mb-3`,
                      children: `Commerce Stories`,
                    }),
                    (0, _.jsx)(`h2`, {
                      className: `text-h2`,
                      children: `Learn more from the commerce community`,
                    }),
                  ],
                }),
                n.map((e) =>
                  (0, _.jsx)(v, { blog: e, className: `py-5 md:py-8` }, e.id),
                ),
              ],
            }),
          ],
        }),
        (0, _.jsx)(c.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `about` },
        }),
      ],
    });
  });
export { b as default, y as meta };
