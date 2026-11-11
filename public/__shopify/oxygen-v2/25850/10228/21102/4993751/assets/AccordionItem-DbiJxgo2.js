import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { n as r } from "./Icon-CCB7glW2.js";
import { b as i } from "./utils-Cq_W-JDE.js";
import { t as a } from "./Toggle-B0x1nkPj.js";
import { t as o } from "./dist-BX203nSK.js";
var s = e(t(), 1),
  c = n(),
  l = {
    general: {
      disclosure: `relative after:absolute after:bottom-0 after:h-px after:w-screen after:bg-black after:-left-4 sm:after:content-none sm:border-b sm:border-black py-6 md:py-8 grid grid-rows-[min-content_0fr] transition-all duration-300`,
      disclosureButtonWrapper: `group w-full flex justify-between items-center leading-5`,
      disclosureButtonText: `text-left text-h5 group-hover:text-dark-gray pr-8`,
      disclosureButtonToggle: {
        wrapperClassName: `w-[18px] h-[18px] min-w-[18px] md:w-[24px] md:h-[24px] hover:animate-bloop`,
        strokeClassName: `w-[18px] h-[2px] md:w-[24px]`,
      },
      disclosurePanel: `overflow-hidden`,
      disclosurePanelContent: `mt-3`,
    },
    setup: {
      disclosure: ``,
      disclosureButtonWrapper: ``,
      disclosureButtonText: ``,
      disclosureButtonToggle: { wrapperClassName: ``, strokeClassName: `` },
      disclosurePanel: `overflow-hidden`,
      disclosurePanelContent: `mt-4 md:mt-6`,
    },
    keyboard: {
      disclosure: `relative sm:border-b sm:border-dashed sm:border-black py-6 md:py-8 keyboard__block-dashed-border keyboard__block-decoration--faq grid grid-rows-[min-content_0fr] transition-all duration-300`,
      disclosureButtonWrapper: `group w-full flex justify-between items-center leading-5`,
      disclosureButtonText: `text-left text-h5 group-hover:text-dark-gray pr-8`,
      disclosureButtonToggle: {
        wrapperClassName: `w-[18px] h-[18px] min-w-[18px] md:w-[24px] md:h-[24px] hover:animate-bloop`,
        strokeClassName: `w-[18px] h-[2px] md:w-[24px]`,
      },
      disclosurePanel: `overflow-hidden`,
      disclosurePanelContent: `mt-3`,
    },
  };
function u({ item: e, shouldBeOpen: t = !1, theme: n = `general`, isFaq: u }) {
  let [d, f] = (0, s.useState)(t);
  return (0, c.jsx)(c.Fragment, {
    children: (0, c.jsxs)(`div`, {
      className: `${l[n].disclosure} ${d ? `grid-rows-[min-content_1fr]` : ``}`,
      ...(u && i.question),
      ...(u === `page` && i.mainEntity),
      children: [
        (0, c.jsxs)(`button`, {
          onClick: () => f(!d),
          className: l[n].disclosureButtonWrapper,
          children: [
            (0, c.jsx)(`h3`, {
              className: `${l[n].disclosureButtonText} ${d && `group-hover:text-inherit`}`,
              ...(u && i.name),
              children: e.title,
            }),
            (0, c.jsx)(a, {
              open: d,
              wrapperClassName: l[n].disclosureButtonToggle.wrapperClassName,
              strokeClassName: l[n].disclosureButtonToggle.strokeClassName,
            }),
          ],
        }),
        (0, c.jsx)(`div`, {
          className: l[n].disclosurePanel,
          "aria-hidden": !d,
          ...(u && i.answer),
          children: (0, c.jsxs)(`div`, {
            className: l[n].disclosurePanelContent,
            ...(u && i.text),
            children: [
              e.description.map((e, t) =>
                (0, c.jsx)(
                  o,
                  {
                    options: {
                      overrides: { a: { props: { target: `_blank` } } },
                    },
                    className: r(
                      `block ${l[n].disclosurePanelContent}`,
                      t !== 0 && `pt-4`,
                    ),
                    children: e,
                  },
                  t,
                ),
              ),
              e.list &&
                e.list.map((t, r) =>
                  (0, c.jsx)(
                    `li`,
                    {
                      className: `${r + 1 === e.list?.length ? `pb-4` : ``} ${l[n].disclosurePanelContent}`,
                      children: (0, c.jsx)(o, {
                        options: {
                          disableParsingRawHTML: !0,
                          overrides: { a: { props: { target: `_blank` } } },
                        },
                        children: t,
                      }),
                    },
                    r,
                  ),
                ),
            ],
          }),
        }),
      ],
    }),
  });
}
export { l as n, u as t };
