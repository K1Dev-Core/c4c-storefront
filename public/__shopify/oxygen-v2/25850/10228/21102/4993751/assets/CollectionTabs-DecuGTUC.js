import { I as e, M as t, a as n } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as r } from "./jsx-runtime-DiK4U9sA.js";
import { n as i } from "./LayoutProvider-2809Hy-E.js";
import { t as a } from "./useScrollTabLinkIntoView-Dw-mRhCD.js";
var o = r();
function s({ collections: r }) {
  let { collectionHandle: s } = e(),
    c = t(),
    { darkMode: l } = i(),
    u = s || c.pathname.split(`/`).pop();
  return (
    a(),
    (0, o.jsxs)(`div`, {
      className: `sticky z-60 top-[60px] md:top-[70px] ${l ? `bg-black border-b border-dark-gray text-dark-theme-white` : `bg-white border-b border-black text-black`}`,
      children: [
        (0, o.jsx)(`div`, {
          className: `wrapper py-2.5 lg:py-3 overflow-auto whitespace-nowrap collection-tab-wrapper`,
          children: r?.map((e) => {
            if (e)
              return (0, o.jsx)(
                n,
                {
                  to: `/collections/${e.handle}`,
                  prefetch: `intent`,
                  className: `mr-8 text-lg font-medium ${u === e.handle ? `${l ? `text-dark-theme-white` : `text-black`} active-link` : `text-middle-gray`}`,
                  children: e.title,
                },
                e.id,
              );
          }),
        }),
        (0, o.jsx)(`div`, {
          className: `pointer-events-none absolute right-0 top-0 w-12 h-[calc(100%-1px)] ${l ? `bg-[linear-gradient(to_left,rgba(0,0,0,1),rgba(0,0,0,0))]` : `bg-[linear-gradient(to_left,rgba(255,255,255,1),rgba(255,255,255,0))]`}`,
        }),
      ],
    })
  );
}
export { s as t };
