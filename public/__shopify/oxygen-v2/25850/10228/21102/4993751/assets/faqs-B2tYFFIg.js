import { H as e, j as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { t as r } from "./Icon-CCB7glW2.js";
import { t as i } from "./production-Nazhcks5.js";
import { t as a } from "./ExternalLink-wWXKRR-_.js";
import {
  D as o,
  O as s,
  a as c,
  b as l,
  o as u,
  y as d,
} from "./utils-Cq_W-JDE.js";
import { t as f } from "./Accordion-69VwOflb.js";
var p = n(),
  m = ({ matches: e }) => {
    let t = `${o} FAQs`,
      n = `Find the answers to your most frequently asked Shopify Supply questions.`,
      r = d(e),
      i = c(t, n, r, `${s}/faqs`),
      a = u(t, n, r);
    return [{ title: t }, { name: `description`, content: n }, ...i, ...a];
  },
  h = e(function () {
    let { faqs: e } = t();
    return (0, p.jsxs)(p.Fragment, {
      children: [
        (0, p.jsxs)(`div`, {
          className: `wrapper mb-20 animate-fade-in`,
          children: [
            (0, p.jsx)(`h1`, {
              className: `text-h1 font-grtsk-bold-tera mt-12 md:mt-16 max-w-(--breakpoint-md) mx-auto`,
              children: `FAQs`,
            }),
            (0, p.jsx)(`div`, {
              className: `underline-links`,
              ...l.page,
              children:
                e &&
                e.map((e, t) =>
                  (0, p.jsx)(
                    f,
                    {
                      title: e.title,
                      items: e.items,
                      id: e.id,
                      openFirstItem: t === 0,
                      isFaq: `page`,
                    },
                    e.title,
                  ),
                ),
            }),
            (0, p.jsx)(`div`, {
              className: `max-w-(--breakpoint-md) mx-auto`,
              children: (0, p.jsx)(`div`, {
                className: `relative after:absolute after:bottom-0 after:h-px after:w-screen after:bg-black after:-left-4 sm:after:content-none sm:border-b sm:border-black py-6 md:py-8`,
                children: (0, p.jsxs)(a, {
                  to: `mailto:supply@shopify.com`,
                  className: `group w-full flex justify-between items-center leading-5 accordion-link-out`,
                  children: [
                    (0, p.jsxs)(`h3`, {
                      className: `text-left text-h4 group-hover:text-dark-gray pr-8 null`,
                      children: [
                        (0, p.jsx)(`b`, { children: `Need more help?` }),
                        ` Get in touch.`,
                      ],
                    }),
                    (0, p.jsx)(r, {
                      name: `link-out-arrow`,
                      className: `shrink-0`,
                    }),
                  ],
                }),
              }),
            }),
          ],
        }),
        (0, p.jsx)(i.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `faqs` },
        }),
      ],
    });
  });
export { h as default, m as meta };
