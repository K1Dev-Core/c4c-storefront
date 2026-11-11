import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t, M as n } from "./chunk-QUQL4437-88Fksy1x.js";
var r = e(t(), 1),
  i = {
    general: {
      name: `general`,
      bannerBackground: `bg-linear-to-r from-[#2BFF8C] via-[#587AE9] to-[#E9ABFF]`,
      bannerTextColor: `text-orchid`,
      tickerBackground: `bg-linear-to-r from-[#2BFF8C] via-[#587AE9] to-[#E9ABFF]`,
      tickerTextColor: `text-black`,
    },
    "best-sellers": {
      name: `best-sellers`,
      bannerBackground: `bg-sapphire`,
      bannerTextColor: `text-sapphire`,
      tickerBackground: `bg-sapphire`,
      tickerTextColor: `text-black`,
    },
    "dev-mode": {
      name: `dev-mode`,
      bannerBackground: `bg-lime`,
      bannerTextColor: `text-white`,
      tickerBackground: `bg-white`,
      tickerTextColor: `text-black`,
    },
    entrepreneur: {
      name: `entrepreneur`,
      bannerBackground: `bg-orchid`,
      bannerTextColor: `text-orchid`,
      tickerBackground: `bg-white`,
      tickerTextColor: `text-black`,
    },
    "shopify-exclusives": {
      name: `shopify-exclusives`,
      bannerBackground: `bg-white`,
      bannerTextColor: `text-white`,
      tickerBackground: `bg-white`,
      tickerTextColor: `text-black`,
    },
    "performance-pack": {
      name: `performance-pack`,
      bannerBackground: `bg-[#6FC992]`,
      bannerTextColor: `text-[#6FC992]`,
      tickerBackground: `bg-[#6FC992]`,
      tickerTextColor: `text-black`,
    },
    "dev-ducks": {
      name: `dev-ducks`,
      bannerBackground: `bg-linear-to-r from-lime via-sapphire-light to-aloe`,
      bannerTextColor: `text-aloe`,
      tickerBackground: `bg-linear-to-r from-lime via-sapphire-light to-aloe`,
      tickerTextColor: `text-black`,
    },
    "entrepreneur-essentials": {
      name: `entrepreneur-essentials`,
      bannerBackground: `bg-aloe`,
      bannerTextColor: `text-aloe`,
      tickerBackground: `bg-aloe`,
      tickerTextColor: `text-black`,
    },
    "founder-fits": {
      name: `founder-fits`,
      bannerBackground: `bg-orchid`,
      bannerTextColor: `text-orchid`,
      tickerBackground: `bg-orchid`,
      tickerTextColor: `text-black`,
    },
    "fast-finds": {
      name: `fast-finds`,
      bannerBackground: `bg-royal`,
      bannerTextColor: `text-royal`,
      tickerBackground: `bg-royal`,
      tickerTextColor: `text-black`,
    },
    "holiday-picks": {
      name: `holiday-picks`,
      bannerBackground: `bg-white`,
      bannerTextColor: `text-white`,
      tickerBackground: `bg-linear-to-r from-[#2B3749] via-[#606B7D] to-black`,
      tickerTextColor: `text-transparent bg-clip-text bg-[linear-gradient(230.25deg,#FFFFFF_7.37%,#8D9091_61.73%,#FFFFFF_95.11%)] [text-shadow:0px_0.7px_0px_#FFFFFF80,0px_-0.7px_0px_#00000040]`,
    },
    "warehouse-sale": {
      name: `warehouse-sale`,
      bannerBackground: `bg-black`,
      bannerTextColor: `text-white`,
      tickerBackground: `bg-white`,
      tickerTextColor: `text-[#FB533D]`,
    },
  };
function a(e) {
  let t = n(),
    a = t.pathname,
    [o, s] = (0, r.useState)(`general`);
  return (
    (0, r.useEffect)(() => {
      if (a.includes(`/products/`) && e)
        Object.keys(i).includes(e) ? s(e) : s(`general`);
      else if (a.includes(`/collections/`)) {
        let e = t.pathname.split(`/`).pop();
        e && Object.keys(i).includes(e) ? s(e) : s(`general`);
      } else
        a.includes(`/counter`) ? s(`entrepreneur-essentials`) : s(`general`);
    }, [t.pathname, e]),
    i[o]
  );
}
export { a as t };
