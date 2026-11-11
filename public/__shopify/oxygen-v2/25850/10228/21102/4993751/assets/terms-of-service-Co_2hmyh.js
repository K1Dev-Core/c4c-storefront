import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { H as t, K as n, j as r } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as i } from "./jsx-runtime-DiK4U9sA.js";
import { t as a } from "./production-Nazhcks5.js";
import { D as o, O as s, a as c, o as l, y as u } from "./utils-Cq_W-JDE.js";
import { t as d } from "./dist-BX203nSK.js";
var f = e(n(), 1),
  p = i(),
  m = ({ matches: e }) => {
    let t = `${o} Terms of service`,
      n = `Shopify Supply Terms of service puts all the important fine print in one place for you to read.`,
      r = u(e),
      i = c(t, n, r, `${s}/terms-of-service`),
      a = l(t, n, r);
    return [{ title: t }, { name: `description`, content: n }, ...i, ...a];
  },
  h = t(function () {
    let { tosContent: e } = r();
    return (0, p.jsxs)(p.Fragment, {
      children: [
        (0, p.jsxs)(`div`, {
          className: `wrapper mb-10 md:mb-32 animate-fade-in`,
          children: [
            (0, p.jsx)(`h2`, {
              className: `text-h2 font-grtsk-bold-tera my-16 md:my-20 max-w-(--breakpoint-md) mx-auto text-left`,
              children: b.pageTitle,
            }),
            (0, p.jsx)(`div`, {
              className: `max-w-(--breakpoint-md) mx-auto bg-off-white p-7 space-y-5 mb-7 md:mb-14`,
              children: (0, p.jsx)(y, { content: x }),
            }),
            (0, p.jsx)(`div`, {
              className: `max-w-(--breakpoint-md) mx-auto md:visible-scrollbar overflow-y-scroll overflow-x-clip space-y-5 h-[50vh] underline-links`,
              children: (0, p.jsx)(y, { content: e }),
            }),
          ],
        }),
        (0, p.jsx)(a.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `terms-of-service` },
        }),
      ],
    });
  });
function g(e) {
  return (0, p.jsx)(`h5`, { className: `pt-5 text-h5`, children: e.title });
}
function _(e) {
  return (0, p.jsx)(`ol`, {
    className: `${e.listStyle || `list-decimal`} space-y-5 ml-7`,
    children: e.list.map((e, t) =>
      (0, p.jsx)(
        f.Fragment,
        {
          children: Array.isArray(e)
            ? (0, p.jsx)(_, { list: e, listStyle: `list-[lower-alpha]` })
            : (0, p.jsx)(`li`, {
                className: `pl-2`,
                children: (0, p.jsx)(d, {
                  options: { disableParsingRawHTML: !0 },
                  children: e,
                }),
              }),
        },
        t,
      ),
    ),
  });
}
function v(e) {
  return (0, p.jsxs)(`div`, {
    className: `bg-off-white p-7 space-y-5 mb-14`,
    children: [
      (0, p.jsx)(`h6`, {
        className: `text-lg font-bold`,
        children: b.tosSummary,
      }),
      (0, p.jsx)(y, { content: e.content }),
    ],
  });
}
function y(e) {
  return e.content.map((e, t) =>
    typeof e == `object` && !Array.isArray(e) && `summary` in e
      ? (0, p.jsx)(v, { content: e.summary }, t)
      : typeof e == `object` && !Array.isArray(e) && `title` in e
        ? (0, p.jsx)(g, { title: e.title }, t)
        : Array.isArray(e)
          ? (0, p.jsx)(_, { list: e }, t)
          : (0, p.jsx)(
              `p`,
              {
                children: (0, p.jsx)(d, {
                  options: { disableParsingRawHTML: !0 },
                  children: e,
                }),
              },
              t,
            ),
  );
}
var b = {
    pageTitle: `Terms of service`,
    tosSummary: `Everyday language summary`,
  },
  x = [
    `This website is operated by Shopify Inc. By visiting Shopify.supply (the "Site") or purchasing something from us, you engage in our "Service" and agree to be bound by the following terms and conditions (the "Terms"), including those additional terms and conditions and policies referenced herein or available by hyperlink. This document is a legally binding agreement between you as the user of the Service (referred to as "you" or "your") and Shopify Inc. (referred to as "we", "our", "us" or "Shopify"). These Terms apply to all users of the Site, including without limitation users who are browsers, vendors, customers, or merchants.`,
    `These Terms apply to all users of the Site, including without limitation users who are browsers, vendors, customers, or merchants.`,
  ];
export { h as default, m as meta };
