import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { H as t, K as n, j as r, t as i } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as a } from "./jsx-runtime-DiK4U9sA.js";
import { d as o, t as s } from "./production-Nazhcks5.js";
import { n as c, t as l } from "./photoswipe-8KskOTK-.js";
import { O as u, a as d, o as f } from "./utils-Cq_W-JDE.js";
import { t as p } from "./ProductRecommendations-DLcnOpFv.js";
var m = e(n(), 1),
  h = a(),
  g = 3,
  _ = ({ data: e, location: t }) => {
    if (e) {
      let n;
      n = e.product.socialShareImage?.reference?.image?.originalSrc
        ? e.product.socialShareImage.reference.image.originalSrc
        : o(e.product.media).find((e) => e.__typename === `MediaImage`)?.image
            ?.url;
      let r = e.product?.seo?.title ?? e.product?.title,
        i = e?.product?.seo?.description ?? e?.product?.title,
        a = n,
        s = d(r, i, a, `${u}${t.pathname}`),
        c = f(r, i, a);
      return [
        { title: r },
        { name: `description`, content: i },
        ...s,
        ...c,
        ...(e.product.seoHidden?.value === `1`
          ? [{ name: `robots`, content: `noindex` }]
          : []),
      ];
    }
  },
  v = () => [{ rel: `stylesheet`, href: l }],
  y = t(function () {
    let { product: e, related: t } = r();
    return (0, h.jsxs)(h.Fragment, {
      children: [
        (0, h.jsx)(m.Suspense, {
          fallback: (0, h.jsx)(h.Fragment, {}),
          children: (0, h.jsx)(i, {
            resolve: e,
            children: (e) => (0, h.jsx)(c, { product: e }),
          }),
        }),
        e.suppressRelatedProducts?.value
          ? null
          : (0, h.jsx)(p, {
              data: t,
              numberShown: g,
              title: `You may also like`,
            }),
        (0, h.jsx)(s.ProductView, {
          data: {
            products: [
              {
                id: e.id,
                title: e.title,
                vendor: e.vendor,
                price: e.selectedVariant?.price.amount || `0`,
                variantId: e.selectedVariant?.id || ``,
                variantTitle: e.selectedVariant?.title || ``,
                quantity: 1,
              },
            ],
          },
        }),
      ],
    });
  });
export { y as default, v as links, _ as meta };
