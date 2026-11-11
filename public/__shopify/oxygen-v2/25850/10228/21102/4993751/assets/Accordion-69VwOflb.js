import { t as e } from "./jsx-runtime-DiK4U9sA.js";
import { t } from "./AccordionItem-DbiJxgo2.js";
var n = e();
function r({
  title: e,
  items: r,
  theme: i = `general`,
  openFirstItem: a = !1,
  id: o = ``,
  isFaq: s,
}) {
  return (0, n.jsxs)(`div`, {
    className: `max-w-(--breakpoint-md) mx-auto`,
    children: [
      (0, n.jsx)(`h2`, {
        className: `text-h2 mt-12 mb-6 md:mt-16 md:mb-8`,
        id: o,
        children: e,
      }),
      r.map((e, r) =>
        (0, n.jsx)(
          t,
          { item: e, shouldBeOpen: a ? r === 0 : !1, theme: i, isFaq: s },
          e.title,
        ),
      ),
    ],
  });
}
export { r as t };
