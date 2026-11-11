import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
var n = e(t(), 1),
  r = typeof window < `u` ? n.useLayoutEffect : n.useEffect;
function i() {
  let [e, t] = (0, n.useState)({ width: void 0, height: void 0 });
  return (
    r(() => {
      function e() {
        t({ width: window.innerWidth, height: window.innerHeight });
      }
      return (
        window.addEventListener(`resize`, e),
        e(),
        () => window.removeEventListener(`resize`, e)
      );
    }, []),
    e
  );
}
export { i as t };
