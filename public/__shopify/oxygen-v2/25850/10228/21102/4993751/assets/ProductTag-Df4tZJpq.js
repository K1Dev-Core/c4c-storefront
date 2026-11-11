import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { d as r } from "./production-Nazhcks5.js";
import { A as i } from "./utils-Cq_W-JDE.js";
var a = e(t(), 1),
  o = n();
function s({ product: e, className: t = `` }) {
  let n = r(e.variants),
    s = e.selectedVariant || n[0],
    c = e.handle === `editions-air-freshener-2025`,
    l = e.tags?.some((e) => i[e.toLowerCase()]?.shownWhenSoldOut),
    u = !e.availableForSale && !l,
    d = (0, a.useMemo)(() => {
      if (u)
        return {
          content: `Sold out`,
          background: c
            ? `bg-[url('~/assets/images/general/global/air-refreshener-badge-background.webp')] bg-cover`
            : `bg-[#F2F2F2]`,
          text: c ? `` : `text-dark-gray`,
          textGradient: c
            ? `text-transparent bg-clip-text bg-gradient-to-b from-[#F2B5FF] to-white`
            : ``,
        };
      if (s?.compareAtPrice) {
        let e = Number(s.price.amount),
          t = Number(s.compareAtPrice.amount);
        if (e < t)
          return {
            content: `Save ${Math.round(100 - (e / t) * 100)}%`,
            background: `bg-[#FB533D]`,
            text: `text-white`,
            textGradient: ``,
          };
      }
      if (e.tags?.length) {
        let t = e.tags
          .map((e) => e.toLowerCase())
          .filter((e) => e in i)
          .sort((e, t) => (i[t].priority || 0) - (i[e].priority || 0))[0];
        if (t) {
          let e = i[t];
          return {
            content: t,
            background: e.background,
            text: `text` in e ? e.text : ``,
            textGradient: `textGradient` in e ? e.textGradient : ``,
          };
        }
      }
      return { content: ``, background: ``, text: ``, textGradient: `` };
    }, [u, c, s, e.tags]);
  return (
    d.content &&
    (0, o.jsx)(`span`, {
      className: `inline-block p-2 rounded-[4px] uppercase text-xs font-medium ${d.background} ${d.text} ${t}`,
      children: (0, o.jsx)(`span`, {
        className: `relative top-px ${d.textGradient}`,
        children: d.content,
      }),
    })
  );
}
export { s as t };
