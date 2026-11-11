var e = Object.freeze({
    SIZE_XS: 320,
    SIZE_SM: 640,
    SIZE_MD: 900,
    SIZE_LG: 1200,
    SIZE_XL: 1600,
    SIZE_2XL: 2560,
  }),
  t = `/__shopify/s/files/1/0458/4836/3030/files/Supply-DevMode-Social-Image-1200x630_6a0e43db-1156-45e8-948e-8246725f7aba.jpg`,
  n = `Shopify Supply`,
  r = `https://shopify.supply`,
  i = `Shopify Supply—the store designed for the commerce community. Our store runs on Hydrogen, Shopify’s React-based headless commerce stack, deployed on Oxygen.`,
  a = {
    key: `__shopify_send_gift_card_to_recipient`,
    name: `Recipient name`,
    email: `Recipient email`,
    message: `Message`,
    date: `Send on`,
  },
  o = {
    retired: {
      priority: 7,
      background: `bg-black`,
      textGradient: `text-transparent bg-clip-text bg-[linear-gradient(110.04deg,#92A7FF_13.06%,#4BFE85_54.6%,#D0F224_92.06%)]`,
      shownWhenSoldOut: !0,
    },
    "coming soon": {
      priority: 6,
      background: `bg-[#ecceff]`,
      text: `text-black`,
      shownWhenSoldOut: !0,
    },
    "pre-order": {
      priority: 5,
      background: `bg-[#becafc]`,
      text: `text-black`,
      shownWhenSoldOut: !1,
    },
    new: {
      priority: 4,
      background: `bg-aloe`,
      text: `text-black`,
      shownWhenSoldOut: !1,
    },
    bestseller: {
      priority: 3,
      background: `bg-orchid`,
      text: `text-black`,
      shownWhenSoldOut: !1,
    },
    "limited edition": {
      priority: 2,
      background: `bg-sapphire`,
      text: `text-white`,
      shownWhenSoldOut: !1,
    },
    "back in stock": {
      priority: 1,
      background: `bg-aloe-light`,
      text: `text-black`,
      shownWhenSoldOut: !1,
    },
  },
  s = `GTM-TVCN57L`,
  c = { name: `Title`, value: `Default Title` },
  l = { IMAGE: `IMAGE`, VIDEO: `VIDEO` },
  u = `filter.`,
  d = {
    page: { itemScope: !0, itemType: `https://schema.org/FAQPage` },
    question: { itemScope: !0, itemType: `https://schema.org/Question` },
    mainEntity: { itemProp: `mainEntity` },
    name: { itemProp: `name` },
    answer: {
      itemScope: !0,
      itemProp: `acceptedAnswer`,
      itemType: `https://schema.org/Answer`,
    },
    text: { itemProp: `text` },
  };
function f(e, t) {
  return e === t - 1;
}
function p(e, t, r, i) {
  return [
    { property: `og:type`, content: `website` },
    { property: `og:site_name`, content: n },
    { property: `og:title`, content: e ?? `Shopify Supply` },
    {
      property: `og:description`,
      content:
        t ??
        `Shopify Supply—the store designed for the commerce community. Our store runs on Hydrogen, Shopify’s React-based headless commerce stack, deployed on Oxygen.`,
    },
    {
      property: `og:image`,
      content:
        r ??
        `/__shopify/s/files/1/0458/4836/3030/files/Supply-DevMode-Social-Image-1200x630_6a0e43db-1156-45e8-948e-8246725f7aba.jpg`,
    },
    { property: `og:url`, content: i ?? `https://shopify.supply/` },
  ];
}
function m(e, t, r) {
  return [
    { property: `twitter:card`, content: `summary_large_image` },
    { property: `twitter:site`, content: n },
    { property: `twitter:title`, content: e ?? `Shopify Supply` },
    {
      property: `twitter:description`,
      content:
        t ??
        `Shopify Supply—the store designed for the commerce community. Our store runs on Hydrogen, Shopify’s React-based headless commerce stack, deployed on Oxygen.`,
    },
    {
      property: `twitter:image`,
      content:
        r ??
        `/__shopify/s/files/1/0458/4836/3030/files/Supply-DevMode-Social-Image-1200x630_6a0e43db-1156-45e8-948e-8246725f7aba.jpg`,
    },
  ];
}
function h(e) {
  return (
    e?.find((e) => e.id === `root`)?.data?.socialShareImage ||
    `/__shopify/s/files/1/0458/4836/3030/files/Supply-DevMode-Social-Image-1200x630_6a0e43db-1156-45e8-948e-8246725f7aba.jpg`
  );
}
function g(e, [t, n], [r, i]) {
  return ((e - t) * (i - r)) / (n - t) + r;
}
function _([e, t], [n, r]) {
  return Math.sqrt((n - e) ** 2 + (r - t) ** 2);
}
function v(e) {
  return new Promise((t) => setTimeout(t, e));
}
function y(e) {
  let t = String(e.getDate()).padStart(2, `0`),
    n = String(e.getMonth() + 1).padStart(2, `0`);
  return `${e.getFullYear()}-${n}-${t}`;
}
function b() {
  throw new Response(`Not Found`, { status: 404 });
}
function x(e) {
  return e?.tags?.includes(`pre-order`) || e?.tags?.includes(`Pre-order`);
}
function S(e) {
  return e?.collections?.nodes?.some((e) => e.handle === `performance-pack`);
}
function C(e) {
  if (!e?.variants) return !0;
  let { title: t } = e.variants.nodes[0];
  return t === c.value && e.variants.nodes.length === 1;
}
function w(e) {
  return !!e?.variantsPro;
}
function T(e, t) {
  return !t || !e
    ? `#ffffff`
    : t.options
        ?.find(
          (e) =>
            e.name.toLowerCase() === `color` ||
            e.name.toLowerCase() === `colour`,
        )
        ?.optionValues?.find((t) => t.name === e)?.swatch?.color || `#ffffff`;
}
function E(e) {
  return e?.tags?.includes(`retired`);
}
function D(e) {
  return e?.tags?.includes(`coming soon`);
}
function O(e) {
  return e ? !!(e.device?.type && e.device?.type === `smartphone`) : !1;
}
function k() {
  let e = document.createElement(`div`);
  ((e.className = `fixed inset-0 bg-transparent z-20`),
    (e.onclick = () => document.activeElement && document.activeElement.blur()),
    (e.id = `backdrop`),
    document.body.appendChild(e));
}
function A() {
  let e = document.getElementById(`backdrop`);
  e && e.remove();
}
export {
  o as A,
  s as C,
  n as D,
  i as E,
  r as O,
  a as S,
  e as T,
  f as _,
  p as a,
  d as b,
  C as c,
  O as d,
  S as f,
  g,
  v as h,
  y as i,
  t as k,
  w as l,
  E as m,
  k as n,
  m as o,
  x as p,
  _ as r,
  T as s,
  b as t,
  D as u,
  A as v,
  l as w,
  u as x,
  h as y,
};
