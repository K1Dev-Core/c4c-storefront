import { t as e } from "./jsx-runtime-DiK4U9sA.js";
import { t } from "./Icon-CCB7glW2.js";
var n = e(),
  r = {
    InstagramIcon: `instagram`,
    TwitterIcon: `twitter`,
    FacebookIcon: `facebook`,
    LinkedInIcon: `linkedin`,
    TikTokIcon: `tiktok`,
    YouTubeIcon: `youtube`,
  },
  i = {
    InstagramIcon: `Instagram`,
    TwitterIcon: `X`,
    FacebookIcon: `Facebook`,
    LinkedInIcon: `LinkedIn`,
    TikTokIcon: `TikTok`,
    YouTubeIcon: `YouTube`,
  };
function a({
  url: e,
  svg: a,
  wrapperStyle: o = ``,
  className: s,
  color: c,
  label: l,
  ...u
}) {
  function d(e, i, a) {
    let o = r[e];
    return o
      ? (0, n.jsx)(t, { name: o, className: `block m-auto ${i}`, color: a })
      : null;
  }
  return (0, n.jsx)(`a`, {
    href: e,
    target: `_blank`,
    rel: `noreferrer`,
    "aria-describedby": `NewWindowExternalSite`,
    className: `block p-3 md:p-4 relative rounded-full ${c === `white` ? `before:border-white` : `before:border-black`} before:content-[''] before:absolute before:inset-0 before:border-1 before:rounded-full before:scale-50 before:opacity-0 before:transition-[transform, opacity] before:duration-300 before:ease-in-out before:pointer-events-none md:hover:before:scale-100 md:hover:before:opacity-100 ${o}`,
    "aria-label": l ?? i[a],
    ...u,
    children: d(a, s, c),
  });
}
export { a as t };
