const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/dist-BcKWEGWS.js",
      "assets/rolldown-runtime-CNC7AqOf.js",
      "assets/chunk-QUQL4437-88Fksy1x.js",
    ]),
) => i.map((i) => d[i]);
import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { G as t, K as n, W as r } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as i } from "./jsx-runtime-DiK4U9sA.js";
import { t as a } from "./useClientOnly-B-OmisBs.js";
var o = e(n(), 1),
  s = i();
t();
var c = (0, o.lazy)(async () => {
  let { useRive: t } = await r(
    async () => {
      let { useRive: t } = await import(`./dist-BcKWEGWS.js`).then((t) =>
        e(t.default, 1),
      );
      return { useRive: t };
    },
    __vite__mapDeps([0, 1, 2]),
  );
  return {
    default: function ({
      src: e,
      stateMachines: n,
      autoplay: r = !0,
      options: i = {},
      className: a,
      ...o
    }) {
      let { RiveComponent: c } = t(
        { src: e, stateMachines: n, autoplay: r },
        i,
      );
      return (0, s.jsx)(c, { className: a, ...o });
    },
  };
});
function l({
  src: e,
  stateMachines: t,
  autoplay: n = !0,
  options: r = {},
  className: i,
  fallback: l = null,
  ...u
}) {
  return a()
    ? (0, s.jsx)(o.Suspense, {
        fallback: l,
        children: (0, s.jsx)(c, {
          src: e,
          stateMachines: t,
          autoplay: n,
          options: r,
          className: i,
          ...u,
        }),
      })
    : l;
}
export { l as t };
