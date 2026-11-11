import { H as e, j as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { O as r, a as i, o as a, y as o } from "./utils-Cq_W-JDE.js";
import { t as s } from "./CollectionTabs-DecuGTUC.js";
import { t as c } from "./ProductCard-B9RljQzd.js";
import { t as l } from "./ShopifyExclusivesBanner-IKf1vGMq.js";
import { t as u } from "./ImageSwiper-RAJka5df.js";
var d = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/featured-wallet-desktop-BBAmEhT3.webp`,
  f = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/nik-bentel-exclusives-BXx-3yat.webp`,
  p = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/wary-meyers-exclusives-00-DF7iTwGR.webp`,
  m = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/wary-meyers-exclusives-01-21Y0MHfD.webp`,
  h = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/wary-meyers-exclusives-02-tjScz24i.webp`,
  g = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/wary-meyers-exclusives-03-C3lHkklF.webp`,
  _ = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dad-gang-hat-exclusives-00-DYIT7iJB.webp`,
  v = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dad-gang-hat-exclusives-01-7VmJBIsd.webp`,
  y = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dad-gang-hat-exclusives-02-Dbi2AU8c.webp`,
  b = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dad-gang-hat-exclusives-03-zkOjjcBR.webp`,
  x = n(),
  S = [
    {
      src: _,
      alt: `Dad and child sitting together while the dad wears the Shopify × Dad Gang hat`,
    },
    {
      src: v,
      alt: `Dad in a burgundy jacket wearing the Shopify × Dad Gang hat with a child beside him`,
    },
    {
      src: y,
      alt: `Child reaching for the brim of a dad’s Shopify × Dad Gang hat`,
    },
    {
      src: b,
      alt: `Child on a dad’s shoulders holding the Shopify × Dad Gang hat`,
    },
  ],
  C = [
    { src: p, alt: `Wary Meyers studio photo` },
    { src: m, alt: `Wary Meyers studio photo` },
    { src: h, alt: `Wary Meyers studio photo` },
    { src: g, alt: `Wary Meyers studio photo` },
  ],
  w = [{ src: d, alt: `Ridge wallet` }],
  T = ({ data: e, location: t, matches: n }) => {
    if (!e) return [];
    let s = e.collection?.seo?.title ?? e.collection?.title,
      c = e.collection?.seo?.description ?? e.collection?.title,
      l = e.collection?.socialShareImage?.reference?.image?.originalSrc ?? o(n),
      u = `${r}${t.pathname}`;
    return [
      { title: s },
      { name: `description`, content: c },
      ...i(s, c, l, u),
      ...a(s, c, l),
    ];
  },
  E = e(function () {
    let { collectionsMenu: e, collabProducts: n } = t();
    return (0, x.jsxs)(`div`, {
      className: `animate-fade-in bg-white text-black`,
      children: [
        (0, x.jsx)(s, { collections: e }),
        (0, x.jsx)(l, {}),
        (0, x.jsx)(D, {
          title: `Shopify × Nik Bentel Studio`,
          subtitle: `Handle with care`,
          products: n[`nik-bentel`],
          numberOfProducts: 2,
          carouselImages: [
            {
              src: f,
              alt: `A hand holds the Nik Bentel x Shopify Shipping Strap Handbag with the Container Bag Charm attached out of a taxi window at night.`,
            },
          ],
        }),
        (0, x.jsx)(D, {
          title: `Shopify × Dad Gang`,
          subtitle: `Designed by dads, for dads`,
          products: n[`dad-gang`],
          numberOfProducts: 1,
          carouselImages: S,
        }),
        (0, x.jsx)(D, {
          title: `Shopify × Wary Meyers`,
          subtitle: `Spark fresh ideas`,
          products: n[`wary-meyers`],
          numberOfProducts: 1,
          carouselImages: C,
        }),
        (0, x.jsx)(D, {
          title: `Shopify × Ridge`,
          subtitle: `Protect your ChaChing with style`,
          products: n.ridge,
          numberOfProducts: 1,
          carouselImages: w,
        }),
      ],
    });
  });
function D({
  title: e,
  subtitle: t,
  products: n,
  numberOfProducts: r,
  carouselImages: i,
}) {
  let a = (n ?? []).slice(0, Math.max(0, r || 0)),
    o = !!i?.length,
    s =
      a.length === 1 && o
        ? (0, x.jsxs)(`div`, {
            className: `grid grid-cols-1 md:grid-cols-12 md:divide-x md:divide-black border-black border-t`,
            children: [
              (0, x.jsx)(`div`, {
                className: `md:col-span-4`,
                children: (0, x.jsx)(c, {
                  product: a[0],
                  imageSizes: `(max-width: 768px) 100vw, 33vw`,
                }),
              }),
              (0, x.jsx)(`div`, {
                className: `relative md:col-span-8 min-h-[512px] border-black border-t md:border-t-0`,
                children: (0, x.jsx)(u, { label: `${e} images`, images: i }),
              }),
            ],
          })
        : (0, x.jsxs)(`div`, {
            className: `grid grid-cols-1 md:divide-x md:divide-black md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] border-black border-t`,
            style: { "--cols": String(Math.max(a.length + +!!o, 1)) },
            children: [
              a.map((e) =>
                (0, x.jsx)(
                  `div`,
                  {
                    className: `h-full border-black border-t md:border-t-0 first:border-t-0`,
                    children: (0, x.jsx)(c, {
                      product: e,
                      imageSizes: `(max-width: 768px) 100vw, 33vw`,
                    }),
                  },
                  e?.id ?? e?.handle,
                ),
              ),
              o
                ? (0, x.jsx)(`div`, {
                    className: `relative min-h-[512px] border-black border-t md:border-t-0`,
                    children: (0, x.jsx)(u, {
                      label: `${e} images`,
                      images: i,
                    }),
                  })
                : null,
            ],
          });
  return (0, x.jsxs)(`section`, {
    className: `border-black border-y border-t-0 xl:border-x last:border-b-0 xl:wrapper`,
    children: [(0, x.jsx)(O, { title: e, subtitle: t }), a.length ? s : null],
  });
}
function O({ title: e, subtitle: t }) {
  return (0, x.jsxs)(`div`, {
    className: `wrapper pt-16 pb-10 xl:max-w-[90%] xl:mx-auto`,
    children: [
      (0, x.jsx)(`h2`, { className: `mt-1 text-h2 md:text-h1`, children: e }),
      (0, x.jsx)(`p`, {
        className: `mt-2 text-body-sm md:text-body-base`,
        children: t,
      }),
    ],
  });
}
export { E as default, T as meta };
