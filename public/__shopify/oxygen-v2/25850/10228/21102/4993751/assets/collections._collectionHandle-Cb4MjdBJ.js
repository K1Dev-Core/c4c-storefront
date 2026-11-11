const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/three.module-CG1LuT6S.js",
      "assets/rolldown-runtime-CNC7AqOf.js",
    ]),
) => i.map((i) => d[i]);
import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import {
  G as t,
  H as n,
  I as r,
  K as i,
  N as a,
  W as o,
  a as s,
  j as c,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as l } from "./jsx-runtime-DiK4U9sA.js";
import { n as u, t as d } from "./Icon-CCB7glW2.js";
import { o as f, t as p } from "./production-Nazhcks5.js";
import { t as m } from "./useWindowSize-BZOzxiQx.js";
import { O as h, T as g, a as _, o as v, y } from "./utils-Cq_W-JDE.js";
import { t as b } from "./gsap-Bi_c5vh2.js";
import { t as x } from "./src-BuyXfkzM.js";
import { t as S } from "./CollectionTabs-DecuGTUC.js";
import { t as C } from "./ProductCard-B9RljQzd.js";
import { t as w } from "./ScrollTrigger-BTGKJApg.js";
import { t as T } from "./useScrollTrigger-BIVdmfT-.js";
import { t as E } from "./ShopifyExclusivesBanner-IKf1vGMq.js";
import {
  a as D,
  i as O,
  n as k,
  r as A,
  t as j,
} from "./entrepreneurStories-BGgwf8fg.js";
import { t as M } from "./DefaultCollectionBanner-D4X_hM3l.js";
import { t as N } from "./dist-EiSFboGF.js";
import { n as P, t as F } from "./SortFilter-DpunMdO4.js";
import { t as I } from "./ProductRecommendations-DLcnOpFv.js";
var L = e(i(), 1),
  ee = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-banner-bracket-left-k8Vnft6n.svg`,
  te = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-banner-bracket-right-Cgq81jpy.svg`,
  R = l();
function ne() {
  return (0, R.jsx)(`section`, {
    className: `bg-[#202020] bg-cover bg-center bg-[url(~/assets/images/general/global/collection/dev-mode/dev-mode-banner-bg-mobile.webp)] sm:bg-[url(~/assets/images/general/global/collection/dev-mode/dev-mode-banner-bg-tablet.webp)] lg:bg-[url(~/assets/images/general/global/collection/dev-mode/dev-mode-banner-bg.webp)]`,
    children: (0, R.jsxs)(`div`, {
      className: `relative wrapper flex items-center justify-between h-[150px] sm:h-[300px] md:h-[400px] gap-2 sm:gap-4`,
      children: [
        (0, R.jsx)(`img`, {
          src: ee,
          alt: ``,
          "aria-hidden": `true`,
          className: `w-2.5 h-6 sm:w-7.5 sm:h-18 md:w-9 md:h-22`,
        }),
        (0, R.jsxs)(`p`, {
          className: `font-silverspoon text-[#fbf2e0] uppercase text-[9px] sm:text-[1.15rem] md:text-[1.35rem] leading-[1.06] tracking-[-0.02em] mr-auto`,
          children: [
            `Built here.`,
            (0, R.jsx)(`br`, {}),
            `Deployed everywhere.`,
          ],
        }),
        (0, R.jsxs)(`p`, {
          className: `font-silverspoon text-[#fbf2e0] uppercase text-[9px] sm:text-[1.15rem] md:text-[1.35rem] leading-[1.06] tracking-[-0.02em] text-right ml-auto`,
          children: [`celebrating`, (0, R.jsx)(`br`, {}), `20yrs of liquid`],
        }),
        (0, R.jsx)(`img`, {
          src: te,
          alt: ``,
          "aria-hidden": `true`,
          className: `w-2.5 h-6 sm:w-7.5 sm:h-18 md:w-9 md:h-22`,
        }),
      ],
    }),
  });
}
var re = `#define GLSLIFY 1
attribute vec2 uv;
attribute vec3 position;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
  ie = `// Ported verbatim from the demo (color-depth-grid.js), plus a uOpacity term for
// the end-of-reveal cross-fade. WebGL1-safe GLSL ES 1.00: recursive Bayer (no
// dynamic array indexing), constant loop bound, the full-res texture fetch is
// kept in uniform control flow. uHover/uMouse stay at their rest values here (no
// hover), so the ripple/flip terms all vanish. Output is premultiplied
// (color * uOpacity, uOpacity) to composite correctly over the DOM during fade.
precision highp float;
#define GLSLIFY 1
uniform sampler2D tex;
uniform vec2 uPlaneSize;
uniform vec2 uImageSize;
uniform float uReveal;
uniform float uHover;
uniform vec3 uBg;
uniform float uPixelSize;
uniform vec2 uMouse;
uniform float uOpacity;
varying vec2 vUv;

float Bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}
#define Bayer4(a) (Bayer2(0.5 * (a)) * 0.25 + Bayer2(a))
#define Bayer8(a) (Bayer4(0.5 * (a)) * 0.25 + Bayer2(a))

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

vec3 quantize(vec3 color, float bayer, vec3 levels) {
  vec3 scaled = color * (levels - 1.0);
  vec3 dithered = floor(scaled + bayer);
  dithered = clamp(dithered, vec3(0.0), levels - 1.0);
  return dithered / (levels - 1.0);
}

void main() {
  float planeAspect = uPlaneSize.x / uPlaneSize.y;
  float imageAspect = uImageSize.x / uImageSize.y;

  // object-fit: cover (crop to the square 1:1 card)
  vec2 scale = vec2(1.0);
  if (imageAspect > planeAspect) {
    scale.x = imageAspect / planeAspect;
  } else {
    scale.y = planeAspect / imageAspect;
  }

  float phase1 = clamp(uReveal / 0.50, 0.0, 1.0);
  float phase2 = clamp((uReveal - 0.25) / 0.75, 0.0, 1.0);

  float zoom = 1.0 + uHover * 0.06;

  vec2 dgrid = uPlaneSize / uPixelSize;
  vec2 dcell = floor(vUv * dgrid);
  vec2 dcellUv = (dcell + 0.5) / dgrid;

  // Mosaic transition: hierarchical blocky split from bottom-center.
  float mpx = 128.0;
  for (int i = 0; i < 7; i++) {
    float px = pow(2.0, float(7 - i));
    vec2 hgrid = uPlaneSize / px;
    vec2 hcell = floor(vUv * hgrid);
    vec2 hcellUv = (hcell + 0.5) / hgrid;
    vec2 toC = hcellUv - vec2(0.5, 0.0);
    toC.x *= planeAspect;
    float hd = length(toC) / length(vec2(0.5 * planeAspect, 1.0));
    float levelPhase = clamp(phase1 * 7.0 - float(i), 0.0, 1.0);
    if (hd < levelPhase) {
      mpx = px * 0.5;
    } else {
      break;
    }
  }

  float samplePx = max(mpx, uPixelSize);
  vec2 sampleGrid = uPlaneSize / samplePx;
  vec2 sampleCell = floor(vUv * sampleGrid);
  // When the plane isn't an exact multiple of the (large) mosaic block, the last
  // partial cell on the top/right edge has its center past 1.0; clamp it back in
  // so that block samples the image edge instead of dropping out to uBg (cream).
  vec2 pUv = clamp((sampleCell + 0.5) / sampleGrid, 0.0, 1.0);

  // Hover ripple (hover-driven; tw == 0 at rest -> no-op here).
  const float RIPPLE_FREQ = 10.0;
  const float RIPPLE_SPEED = 8.0;
  const float RIPPLE_AMP = 0.012;
  const float RIPPLE_RADIUS = 0.75;

  float tw = sin(3.14159 * uHover);
  vec2 cw = dcellUv - uMouse; cw.x *= planeAspect;
  float rwMax = length(vec2(0.5 * planeAspect, 0.5)) * RIPPLE_RADIUS;
  float rw = length(cw) / rwMax;
  vec2 dirw = normalize(cw + 1e-4) * vec2(1.0 / planeAspect, 1.0);
  vec2 warp = dirw * sin(rw * RIPPLE_FREQ - uHover * RIPPLE_SPEED) * tw * RIPPLE_AMP;

  vec2 uvP = (pUv + warp - 0.5) / scale / zoom + 0.5;
  float inBP = step(0.0, uvP.x) * step(uvP.x, 1.0) *
               step(0.0, uvP.y) * step(uvP.y, 1.0);
  vec4 gP = texture2D(tex, uvP);
  vec3 colP = mix(uBg, gP.rgb, gP.a * inBP);
  float bayer = Bayer8(dcell);
  vec3 baseLevels = vec3(4.0, 4.0, 4.0);
  vec3 qCol64 = quantize(colP, bayer, baseLevels);

  float sweep = phase2 * 2.0;
  float depthProgress = clamp(sweep - 1.0 + bayer, 0.0, 1.0);

  const int NUM_LEVELS = 6;
  float levelIdx = clamp(floor(depthProgress * float(NUM_LEVELS)), 0.0, float(NUM_LEVELS - 1));

  vec3 animLevels = baseLevels;
  float rawReveal = 0.0;
  if (levelIdx >= 5.0) {
    rawReveal = 1.0;
  } else if (levelIdx >= 4.0) {
    animLevels = vec3(6.0, 6.0, 7.0);
  } else if (levelIdx >= 3.0) {
    animLevels = vec3(6.0, 6.0, 6.0);
  } else if (levelIdx >= 2.0) {
    animLevels = vec3(5.0, 5.0, 6.0);
  } else if (levelIdx >= 1.0) {
    animLevels = vec3(5.0, 5.0, 5.0);
  }
  vec3 qColAnim = quantize(colP, bayer, animLevels);

  vec2 rawUv = (vUv + warp - 0.5) / scale / zoom + 0.5;
  float inBR = step(0.0, rawUv.x) * step(rawUv.x, 1.0) *
               step(0.0, rawUv.y) * step(rawUv.y, 1.0);
  vec4 gR = texture2D(tex, rawUv);
  vec3 raw = mix(uBg, gR.rgb, gR.a * inBR);

  vec3 color = mix(qColAnim, raw, rawReveal);

  const float HOVER_BAND = 0.5;
  float hoverBayer = bayer;
  float hoverLine = uHover * (1.0 + 2.0 * HOVER_BAND) - HOVER_BAND;
  float hoverThreshold = rw - (hoverBayer - 0.5) * HOVER_BAND;
  float flip = step(hoverThreshold, hoverLine);
  color = mix(mix(color, colP, uHover), qCol64, flip);

  gl_FragColor = vec4(color * uOpacity, uOpacity);
}
`;
t();
var ae = typeof window < `u` ? L.useLayoutEffect : L.useEffect,
  oe = 1500,
  se = 180,
  ce = 100,
  le = 2,
  z = [255 / 255, 251 / 255, 242 / 255];
function B() {
  return (
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
  );
}
function V() {
  try {
    let e = document.createElement(`canvas`);
    return !!(e.getContext(`webgl2`) || e.getContext(`webgl`));
  } catch {
    return !1;
  }
}
function H() {
  try {
    let e = getComputedStyle(document.documentElement)
        .getPropertyValue(`--color-cream`)
        .trim(),
      t = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);
    if (!t) return z;
    let n = t[1];
    return (
      n.length === 3 && (n = n[0] + n[0] + n[1] + n[1] + n[2] + n[2]),
      [
        parseInt(n.slice(0, 2), 16) / 255,
        parseInt(n.slice(2, 4), 16) / 255,
        parseInt(n.slice(4, 6), 16) / 255,
      ]
    );
  } catch {
    return z;
  }
}
function U(e) {
  let t = null,
    n = -1;
  for (let r of e.querySelectorAll(`img`)) {
    let e = r.offsetWidth * r.offsetHeight;
    e > n && ((n = e), (t = r));
  }
  return t;
}
function W({ containerRef: e }) {
  let t = (0, L.useRef)(null);
  return (
    ae(() => {
      if (typeof window > `u` || B() || !V()) return;
      let n = t.current,
        r = e?.current ?? n?.parentElement ?? null;
      if (!r || !n || !r.querySelector(`[data-cd-tile]`)) return;
      let i = !1,
        a = !1,
        s = !1,
        c = null,
        l = null,
        u = null,
        d = 0,
        f = !1,
        p = -1 / 0,
        m = new Map(),
        h = new AbortController(),
        g = (e) => {
          e.hidden &&=
            ((e.img.style.opacity = e.prevOpacity),
            e.img.offsetHeight,
            (e.img.style.transition = e.prevTransition),
            !1);
        },
        _ = () => {
          for (let e of m.values()) g(e);
        },
        v = (e) => {
          let t = e.parallelImg;
          t &&
            ((t.onload = null),
            (t.onerror = null),
            t.removeAttribute(`src`),
            (e.parallelImg = null));
        },
        y =
          window.matchMedia?.(`(pointer: coarse)`).matches ||
          `ontouchstart` in window,
        b = y ? 1280 : 2048,
        x = Math.min(window.devicePixelRatio || 1, y ? 1.25 : 1.5),
        S = H();
      return (
        (async () => {
          let e;
          try {
            e = await o(
              () => import(`./three.module-CG1LuT6S.js`).then((e) => e.n),
              __vite__mapDeps([0, 1]),
            );
          } catch {
            i = !0;
            return;
          }
          if (i) return;
          let t = new e.WebGLRenderer({
            canvas: n,
            alpha: !0,
            premultipliedAlpha: !0,
            antialias: !1,
          });
          ((c = t), t.setPixelRatio(x), t.setClearColor(0, 0));
          let y = t.getContext(),
            C = y.getParameter(y.MAX_RENDERBUFFER_SIZE) || 4096,
            w = new e.PerspectiveCamera(45, 1, 1, 1200);
          w.position.z = 600;
          let T = new e.Scene(),
            E = 1,
            D = 1,
            O = () => {
              let e = r.getBoundingClientRect(),
                n = Math.max(1, e.width),
                i = Math.max(1, e.height),
                a = Math.min(x, C / n, C / i);
              (a > 0 || (a = 1),
                t.setPixelRatio(a),
                t.setSize(n, i),
                (E = n),
                (D = i),
                (w.fov = 2 * Math.atan(i / 2 / w.position.z) * (180 / Math.PI)),
                (w.aspect = n / i),
                (w.near = 1),
                (w.far = w.position.z * 2),
                w.updateProjectionMatrix());
            };
          O();
          let k = (e) => {
              let { mesh: t, img: n } = e;
              if (!t) return;
              let i = r.getBoundingClientRect(),
                a = n.getBoundingClientRect(),
                o = a.width,
                s = a.height;
              ((t.scale.x = o),
                (t.scale.y = s),
                (t.position.x = a.left - i.left + o / 2 - E / 2),
                (t.position.y = -(a.top - i.top + s / 2 - D / 2)),
                (t.material.uniforms.uPlaneSize.value = [o, s]));
            },
            A = (e) => {
              let t = e.mesh;
              if (!t) return;
              ((e.mesh = null), T.remove(t));
              let n = t.material.uniforms.tex.value;
              (t.material.dispose(), t.geometry.dispose(), n?.dispose());
            },
            j = (e) => {
              (A(e), v(e), g(e), (e.done = !0), l && l.unobserve(e.tile), M());
            },
            M = () => {
              if (!s) {
                for (let e of m.values()) if (!e.done) return;
                ((s = !0),
                  (i = !0),
                  d && cancelAnimationFrame(d),
                  (d = 0),
                  (f = !1),
                  l && l.disconnect(),
                  u && u.disconnect(),
                  h.abort(),
                  t.dispose(),
                  t.forceContextLoss(),
                  (n.style.display = `none`));
              }
            },
            N = (n, r, o, s) => {
              if (i || a || n.done) return;
              let c = r,
                l = Math.max(o, s);
              if (l > b) {
                let e = b / l,
                  t = document.createElement(`canvas`);
                ((t.width = Math.max(1, Math.round(o * e))),
                  (t.height = Math.max(1, Math.round(s * e))));
                let n = t.getContext(`2d`);
                n &&
                  ((n.imageSmoothingEnabled = !0),
                  (n.imageSmoothingQuality = `high`),
                  n.drawImage(r, 0, 0, t.width, t.height),
                  (c = t));
              }
              let u = new e.Texture(c);
              ((u.wrapS = e.ClampToEdgeWrapping),
                (u.wrapT = e.ClampToEdgeWrapping),
                (u.minFilter = e.LinearFilter),
                (u.magFilter = e.LinearFilter),
                (u.generateMipmaps = !1),
                (u.needsUpdate = !0));
              let d = new e.RawShaderMaterial({
                  vertexShader: re,
                  fragmentShader: ie,
                  transparent: !0,
                  depthTest: !1,
                  depthWrite: !1,
                  blending: e.CustomBlending,
                  blendEquation: e.AddEquation,
                  blendSrc: e.OneFactor,
                  blendDst: e.OneMinusSrcAlphaFactor,
                  uniforms: {
                    tex: { value: u },
                    uPlaneSize: { value: [1, 1] },
                    uImageSize: { value: [o, s] },
                    uReveal: { value: 0 },
                    uHover: { value: 0 },
                    uBg: { value: S },
                    uPixelSize: { value: le },
                    uMouse: { value: [0.5, 0.5] },
                    uOpacity: { value: 1 },
                  },
                }),
                f = new e.PlaneGeometry(1, 1, 16, 16),
                m = new e.Mesh(f, d);
              ((m.frustumCulled = !1),
                T.add(m),
                (n.mesh = m),
                (n.loading = !1),
                (n.fading = !1));
              let h = performance.now();
              ((n.animStart = Math.max(h, p + ce)),
                (p = n.animStart),
                (n.progress = 0),
                k(n),
                t.render(T, w),
                (n.prevOpacity = n.img.style.opacity),
                (n.prevTransition = n.img.style.transition),
                (n.img.style.transition = `none`),
                (n.img.style.opacity = `0`),
                (n.hidden = !0),
                I());
            },
            P = (e) => {
              if (e.mesh || e.loading || e.done) return;
              e.loading = !0;
              let t = e.img,
                n = () => {
                  if (i || e.done) return;
                  let n = new Image();
                  ((n.crossOrigin = `anonymous`),
                    (n.decoding = `async`),
                    (n.onload = () => {
                      if (i || e.done) return;
                      let t = n.naturalWidth,
                        r = n.naturalHeight;
                      if (!t || !r) {
                        j(e);
                        return;
                      }
                      N(e, n, t, r);
                    }),
                    (n.onerror = () => {
                      i || e.done || ((e.loading = !1), j(e));
                    }),
                    (e.parallelImg = n),
                    (n.src = t.currentSrc || t.src));
                };
              t.complete && t.naturalWidth
                ? n()
                : (t.addEventListener(`load`, n, {
                    once: !0,
                    signal: h.signal,
                  }),
                  t.addEventListener(
                    `error`,
                    () => {
                      i || j(e);
                    },
                    { once: !0, signal: h.signal },
                  ));
            },
            F = () => {
              if (((d = 0), i || a)) {
                f = !1;
                return;
              }
              let e = performance.now(),
                n = !1,
                r = !1,
                o = [];
              for (let t of m.values()) {
                let i = t.mesh;
                if (i)
                  if (((r = !0), t.fading)) {
                    let r = 1 - (e - t.fadeStart) / se;
                    r <= 0
                      ? ((i.material.uniforms.uOpacity.value = 0), o.push(t))
                      : ((i.material.uniforms.uOpacity.value = r), (n = !0));
                  } else {
                    let r = Math.min(1, Math.max(0, (e - t.animStart) / oe));
                    ((t.progress = r),
                      (i.material.uniforms.uReveal.value = r),
                      (n = !0),
                      r >= 1 &&
                        ((t.fading = !0),
                        (t.fadeStart = e),
                        (i.material.uniforms.uReveal.value = 1),
                        g(t)));
                  }
              }
              r && t.render(T, w);
              for (let e of o) j(e);
              n && !i && !a ? (d = requestAnimationFrame(F)) : (f = !1);
            },
            I = () => {
              f || i || a || ((f = !0), (d = requestAnimationFrame(F)));
            };
          l = new IntersectionObserver(
            (e) => {
              for (let t of e) {
                let e = m.get(t.target);
                !e || e.done || (t.isIntersecting && (P(e), I()));
              }
            },
            { rootMargin: `200px 0px` },
          );
          for (let e of r.querySelectorAll(`[data-cd-tile]`)) {
            if (!e.getClientRects().length) continue;
            let t = U(e);
            if (!t || getComputedStyle(t).objectFit === `contain`) continue;
            let n = {
              tile: e,
              img: t,
              prevOpacity: ``,
              prevTransition: ``,
              hidden: !1,
              mesh: null,
              loading: !1,
              done: !1,
              progress: 0,
              animStart: 0,
              fading: !1,
              fadeStart: 0,
              parallelImg: null,
            };
            (m.set(e, n), l.observe(e));
          }
          if (!m.size) return;
          let L = () => {
            O();
            for (let e of m.values()) k(e);
            I();
          };
          (window.addEventListener(`resize`, L, { signal: h.signal }),
            window.addEventListener(`orientationchange`, L, {
              signal: h.signal,
            }),
            document.addEventListener(
              `visibilitychange`,
              () => {
                document.hidden
                  ? (d && cancelAnimationFrame(d), (d = 0), (f = !1))
                  : I();
              },
              { signal: h.signal },
            ),
            n.addEventListener(
              `webglcontextlost`,
              (e) => {
                (e.preventDefault(),
                  (a = !0),
                  (i = !0),
                  d && cancelAnimationFrame(d),
                  (d = 0),
                  (f = !1),
                  _(),
                  l && l.disconnect(),
                  u && u.disconnect());
                for (let e of m.values()) v(e);
                (h.abort(), (n.style.display = `none`));
              },
              { signal: h.signal },
            ),
            (u = new ResizeObserver(L)),
            u.observe(r),
            I());
        })(),
        () => {
          ((i = !0),
            d && cancelAnimationFrame(d),
            (d = 0),
            h.abort(),
            l && l.disconnect(),
            u && u.disconnect());
          for (let e of m.values()) {
            (v(e), g(e));
            let t = e.mesh;
            if (t) {
              e.mesh = null;
              let n = t.material.uniforms.tex.value;
              (t.material.dispose(), t.geometry.dispose(), n?.dispose());
            }
          }
          c && (c.dispose(), c.forceContextLoss());
        }
      );
    }, [e]),
    (0, R.jsx)(`canvas`, {
      ref: t,
      className: `pointer-events-none absolute left-0 top-0 z-10`,
      "aria-hidden": `true`,
    })
  );
}
var ue = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-thomas-wearing-Bh0Wb7U7.webp`,
  de = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-angi-qao-32wphjr9.webp`,
  fe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-harshdeep-hura-CYX9eoNe.webp`,
  pe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-trudy-mcnabb-Dzc3h0OA.webp`,
  me = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-wearing-shoppy-tee-lScTkPC2.webp`,
  he = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-wearing-extension-ls-tee-CRwrXDiO.webp`,
  ge = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-plain-1-qu8RfWca.webp`,
  _e = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-plain-2-D5zzKieU.webp`,
  ve = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-plain-3-CRsv9QY2.webp`,
  ye = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-plain-4-DtjqAu8Q.webp`,
  be = {
    "thomas-wearing-in-production-hat": {
      src: ue,
      caption: { productName: `In Production Hat`, wornBy: `Thomas` },
      productHandle: `in-production-hat-evergreen`,
    },
    "anqi-wearing-iterate-hoodie": {
      src: de,
      caption: { productName: `Iterate Hoodie`, wornBy: `Anqi` },
      productHandle: `iterate-hoodie-sand`,
    },
    "harshdeep-wearing-render-hoodie": {
      src: fe,
      caption: { productName: `Render Hoodie`, wornBy: `Harshdeep` },
      productHandle: `render-hoodie-glow-in-the-dark-washed-black`,
    },
    "trudy-wearing-output-ls-tee": {
      src: pe,
      caption: { productName: `Output Long Sleeve Tee`, wornBy: `Trudy` },
      productHandle: `output-long-sleeve-tee-washed-black`,
    },
    "trudy-wearing-shoppy-tee": {
      src: me,
      caption: { productName: `Shoppy Tee`, wornBy: `Trudy` },
      productHandle: `shoppy-tee-espresso`,
    },
    "anqi-wearing-extension-ls-tee": {
      src: he,
      caption: { productName: `Extension Long Sleeve Tee`, wornBy: `Anqi` },
      productHandle: `extension-long-sleeve-tee-espresso`,
    },
  },
  xe = {
    "plain-1": { src: ge },
    "plain-2": { src: _e },
    "plain-3": { src: ve },
    "plain-4": { src: ye },
  };
function Se({ src: e, caption: t, productHandle: n }) {
  return (0, R.jsx)(s, {
    to: `/products/${n}`,
    className: `block h-full`,
    children: (0, R.jsxs)(`div`, {
      className: `relative h-full bg-[#202020]`,
      children: [
        (0, R.jsx)(`div`, { className: `aspect-square` }),
        (0, R.jsxs)(`div`, {
          className: `p-4 md:p-6 relative z-10`,
          children: [
            (0, R.jsx)(`p`, {
              className: `text-cream text-h6 md:text-left mb-0.5`,
              children: t?.productName ?? `\xA0`,
            }),
            (0, R.jsx)(`p`, {
              className: `text-cream text-body-sm sm:text-body-base md:text-left`,
              children: t ? `Worn by ${t.wornBy}` : `\xA0`,
            }),
          ],
        }),
        (0, R.jsx)(`img`, {
          src: e,
          alt: ``,
          className: `absolute inset-0 w-full h-full object-cover`,
        }),
        (0, R.jsx)(`div`, {
          className: `absolute bottom-0 left-0 right-0 h-[110px] sm:h-[146px] bg-linear-to-b from-transparent from-[8.85%] to-black pointer-events-none`,
        }),
      ],
    }),
  });
}
function Ce({ src: e, alt: t = `` }) {
  return (0, R.jsx)(`div`, {
    className: `relative h-full bg-white`,
    children: (0, R.jsx)(`img`, {
      src: e,
      alt: t,
      className: `absolute inset-0 w-full h-full object-cover`,
    }),
  });
}
function we({ type: e, image: t }) {
  switch (e) {
    case `display`: {
      let e = be[t];
      return e ? (0, R.jsx)(Se, { ...e }) : null;
    }
    case `plain`: {
      let e = xe[t];
      return e ? (0, R.jsx)(Ce, { ...e }) : null;
    }
    default:
      return null;
  }
}
var Te = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/dev-mode-full-width-insert-DDFMGo42.webp`,
  G = (e) => Array.from({ length: e }, () => ({ kind: `product` })),
  Ee = [
    {
      kind: `interstitial`,
      type: `display`,
      image: `thomas-wearing-in-production-hat`,
    },
    ...G(4),
    {
      kind: `interstitial`,
      type: `display`,
      image: `anqi-wearing-iterate-hoodie`,
    },
    ...G(3),
    { kind: `interstitial`, type: `plain`, image: `plain-1` },
    { kind: `product` },
    {
      kind: `interstitial`,
      type: `display`,
      image: `harshdeep-wearing-render-hoodie`,
    },
  ],
  De = [
    {
      kind: `interstitial`,
      type: `display`,
      image: `trudy-wearing-output-ls-tee`,
    },
    ...G(4),
    { kind: `interstitial`, type: `plain`, image: `plain-2` },
    { kind: `interstitial`, type: `plain`, image: `plain-3` },
    ...G(3),
    {
      kind: `interstitial`,
      type: `display`,
      image: `trudy-wearing-shoppy-tee`,
    },
    { kind: `product` },
    {
      kind: `interstitial`,
      type: `display`,
      image: `anqi-wearing-extension-ls-tee`,
      className: `max-sm:hidden`,
    },
    { kind: `product`, className: `max-sm:border-r` },
    {
      kind: `interstitial`,
      type: `plain`,
      image: `plain-4`,
      className: `max-sm:border-r-0`,
    },
  ];
function Oe(e, t, n) {
  let r = `collection-grid-item animate-fade-in ${e.className ?? ``}`;
  return e.kind === `interstitial`
    ? (0, R.jsx)(
        `li`,
        {
          "data-cd-tile": e.type === `display` ? `` : void 0,
          className: r,
          children: (0, R.jsx)(we, { type: e.type, image: e.image }),
        },
        t,
      )
    : n
      ? (0, R.jsx)(
          `li`,
          {
            "data-cd-tile": ``,
            className: r,
            children: (0, R.jsx)(C, {
              product: n,
              imageSizes: `(max-width: 900px) 50vw, 30vw`,
            }),
          },
          t,
        )
      : null;
}
function ke({ products: e }) {
  let t = (0, L.useRef)(null),
    n = 0,
    r = (t) =>
      t.map((t, r) => {
        let i = t.kind === `product` ? e.nodes[n++] : null;
        return Oe(t, `item-${r}`, i);
      });
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(ne, {}),
      (0, R.jsx)(`section`, {
        children: (0, R.jsxs)(`div`, {
          ref: t,
          className: `relative`,
          children: [
            (0, R.jsx)(`ul`, {
              className: `xl:wrapper grid grid-cols-2 sm:grid-cols-3`,
              children: r(Ee),
            }),
            (0, R.jsx)(`img`, {
              src: Te,
              alt: ``,
              className: `xl:wrapper w-full h-[150px] sm:h-[400px] object-cover xl:border-x xl:border-black`,
            }),
            (0, R.jsx)(`ul`, {
              className: `xl:wrapper grid grid-cols-2 sm:grid-cols-3`,
              children: r(De),
            }),
            (0, R.jsx)(W, { containerRef: t }),
          ],
        }),
      }),
    ],
  });
}
var Ae = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-dylan-kwacz-DN2qYkbc.webp`,
  je = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-sarra-tang-D3eQu1l9.webp`,
  Me = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-leandro-baldassarre-CRdzpcdk.webp`,
  Ne = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-jenn-harper-Dz4WGo-3.webp`,
  Pe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-owen-nicole-Cr4fPfIk.webp`,
  K = [
    { ...j, image: Ae },
    { ...D, image: je },
    { ...A, image: Me },
    { ...k, image: Ne },
    { ...O, image: Pe },
  ];
function q({ onPrev: e, onNext: t }) {
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(`button`, {
        type: `button`,
        onClick: e,
        "aria-label": `Previous slide`,
        className: `size-10 sm:size-8 rounded-full bg-white/40 hover:bg-white/60 flex items-center justify-center transition-colors`,
        children: (0, R.jsx)(d, {
          name: `button-arrow`,
          className: `w-[13px] rotate-180`,
        }),
      }),
      (0, R.jsx)(`button`, {
        type: `button`,
        onClick: t,
        "aria-label": `Next slide`,
        className: `size-10 sm:size-8 rounded-full bg-lime hover:bg-[#b8d61f] flex items-center justify-center transition-colors`,
        children: (0, R.jsx)(d, {
          name: `button-arrow`,
          className: `w-[13px]`,
        }),
      }),
    ],
  });
}
function Fe() {
  let [e, t] = (0, L.useState)(0),
    n = K.length,
    r = (e) => t((e + n) % n);
  return (0, R.jsxs)(`section`, {
    className: `xl:wrapper relative bg-[#f2f0e2] xl:border-x xl:border-black`,
    children: [
      (0, R.jsx)(`div`, {
        className: `absolute top-0 left-0 w-full pt-[150%] sm:hidden`,
        children: (0, R.jsx)(`div`, {
          className: `absolute bottom-10 left-6 flex gap-2 sm:gap-1 items-center z-10`,
          children: (0, R.jsx)(q, {
            onPrev: () => r(e - 1),
            onNext: () => r(e + 1),
          }),
        }),
      }),
      (0, R.jsxs)(`div`, {
        className: `grid`,
        children: [
          K.map((t, n) =>
            (0, R.jsxs)(
              `div`,
              {
                "aria-hidden": n !== e,
                className: u(
                  `row-start-1 col-start-1 transition-[opacity,visibility] duration-300 grid grid-cols-1 grid-rows-[auto_1fr] sm:grid-cols-[1fr_2fr] sm:grid-rows-1`,
                  n === e ? `opacity-100 visible` : `opacity-0 invisible`,
                ),
                children: [
                  (0, R.jsx)(`div`, {
                    className: `relative sm:h-full`,
                    children: (0, R.jsx)(`img`, {
                      src: t.image,
                      alt: t.name,
                      className: `w-full max-sm:aspect-[1/1.5] object-cover sm:absolute sm:inset-0 sm:h-full`,
                    }),
                  }),
                  (0, R.jsxs)(`div`, {
                    className: `px-6 sm:px-12 lg:px-24 pt-12 sm:pt-16 pb-28`,
                    children: [
                      (0, R.jsx)(`p`, {
                        className: `font-fraktion uppercase leading-8 mb-2 sm:mb-3`,
                        children: `Featured`,
                      }),
                      (0, R.jsxs)(`h2`, {
                        className: `text-4xl md:text-5xl tracking-[-0.01em] mb-5`,
                        children: [
                          t.name,
                          (0, R.jsx)(`br`, {}),
                          (0, R.jsxs)(`span`, { children: [t.role, `, `] }),
                          (0, R.jsx)(`span`, {
                            className: `text-[#595c4a]/50`,
                            children: t.brand,
                          }),
                        ],
                      }),
                      (0, R.jsx)(`p`, {
                        className: `text-body-lg max-w-[720px]`,
                        children: t.body,
                      }),
                      t.quote &&
                        (0, R.jsx)(`q`, {
                          className: `block italic text-body-lg mt-4 max-w-[720px]`,
                          children: t.quote,
                        }),
                      (0, R.jsxs)(`p`, {
                        className: `text-body-lg max-w-[720px] mt-4 sm:mt-3`,
                        children: [
                          t.companyLabelPrefix,
                          ` `,
                          (0, R.jsx)(`a`, {
                            href: t.companyUrl,
                            target: `_blank`,
                            rel: `noopener`,
                            "aria-describedby": `NewWindowExternalSite`,
                            className: `underline hover:no-underline`,
                            children: t.companyLabel,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              t.name,
            ),
          ),
          (0, R.jsx)(`div`, {
            className: `absolute bottom-12 left-6 sm:left-1/3 sm:ml-12 lg:ml-24 flex gap-2 sm:gap-1`,
            children: (0, R.jsx)(q, {
              onPrev: () => r(e - 1),
              onNext: () => r(e + 1),
            }),
          }),
        ],
      }),
    ],
  });
}
var Ie = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-hero-CJB-OiE7.webp`,
  Le = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-hero-mobile-B4w2dh7V.webp`,
  Re = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-hero-tablet-Cgyqdxo1.webp`,
  ze = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-hero-wide-cdwf3iX9.webp`,
  Be = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/entrepreneur-wordmark-D0KNvBH8.svg`;
function Ve({ products: e }) {
  let t = e.nodes.slice(0, 7),
    n = t.slice(0, 3),
    r = t.slice(3),
    i = (e, t) =>
      (0, R.jsxs)(`ul`, {
        className: `xl:wrapper grid grid-cols-2 sm:grid-cols-3`,
        children: [
          e.map((e) =>
            (0, R.jsx)(
              `li`,
              {
                className: `collection-grid-item animate-fade-in`,
                children: (0, R.jsx)(C, {
                  product: e,
                  imageSizes: `(max-width: 900px) 50vw, 30vw`,
                }),
              },
              e.id,
            ),
          ),
          t,
        ],
      });
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsxs)(`div`, {
        className: `relative h-118.75 sm:h-[calc(100vh-134px)] md:h-[calc(100vh-144px)] lg:h-75 bg-black/10`,
        children: [
          (0, R.jsxs)(`picture`, {
            className: `absolute inset-0`,
            children: [
              (0, R.jsx)(`source`, {
                media: `(min-width: 1600px)`,
                srcSet: ze,
              }),
              (0, R.jsx)(`source`, {
                media: `(min-width: 1200px)`,
                srcSet: Ie,
              }),
              (0, R.jsx)(`source`, { media: `(min-width: 640px)`, srcSet: Re }),
              (0, R.jsx)(`img`, {
                src: Le,
                alt: ``,
                className: `w-full h-full object-cover`,
              }),
            ],
          }),
          (0, R.jsx)(`div`, {
            "aria-hidden": !0,
            className: `max-sm:hidden lg:hidden absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-b from-transparent to-black/60 pointer-events-none`,
          }),
          (0, R.jsxs)(`div`, {
            className: `absolute bottom-8 sm:bottom-20 lg:bottom-12 w-full`,
            children: [
              (0, R.jsx)(`img`, {
                src: Be,
                alt: `Entrepreneur`,
                className: `w-[87%] max-w-100 mx-auto`,
              }),
              (0, R.jsx)(`p`, {
                className: `mt-6 font-bold uppercase text-center text-[#fffdf1] sm:text-body-lg tracking-[10%]`,
                children: `Collection`,
              }),
            ],
          }),
        ],
      }),
      i(
        n,
        (0, R.jsx)(`li`, {
          "aria-hidden": `true`,
          className: `collection-grid-item animate-fade-in sm:hidden bg-[url(~/assets/images/general/global/collection/entrepreneur/entrepreneur-top-row-fill.webp)] bg-cover bg-center`,
        }),
      ),
      (0, R.jsx)(Fe, {}),
      i(
        r,
        (0, R.jsx)(`li`, {
          "aria-hidden": `true`,
          className: `col-span-2 min-h-75 border-b border-black xl:border-r bg-[url(~/assets/images/general/global/collection/entrepreneur/entrepreneur-featured-image.webp)] bg-cover bg-center`,
        }),
      ),
    ],
  });
}
var He = `#version 300 es
precision highp float;

void main() {
  float x = -1.0 + float((gl_VertexID & 1) << 2);
  float y = -1.0 + float((gl_VertexID & 2) << 1);
  gl_Position = vec4(x, y, 0, 1);
}`,
  Ue = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;

out vec4 fragColor;

const float uDitherSize = 10.;
const float uDitherScale = 4.;
const bool uUseComposite = false;

const float BAYER_MATRIX[16] = float[](
    0.0,  8.0/16.0,  2.0/16.0, 10.0/16.0,
   12.0/16.0,  4.0/16.0, 14.0/16.0,  6.0/16.0,
    3.0/16.0, 11.0/16.0,  1.0/16.0,  9.0/16.0,
   15.0/16.0,  7.0/16.0, 13.0/16.0,  5.0/16.0
);


const vec3 colA = vec3(0.816,0.949,0.141);
const vec3 colC = vec3(0.294,0.996,0.522);
const vec3 colB = vec3(0.573,0.655,1.);

float getDither(vec2 pos) {
	vec2 scaled = pos / uDitherSize * uDitherScale;
	int index = int(mod(scaled.x, 4.0)) + int(mod(scaled.y, 4.0)) * 4;

	return BAYER_MATRIX[index];
}

vec3 gradient(vec2 uv){

    float direction = 1.-length(uv-vec2(1.,.5));
    vec3 color = vec3(0.);
    if(direction < 0.5){
        color = mix(colA, colB, direction * 2.0);
    }else{
        color = mix(colB, colC, (direction - 0.5) * 2.0);
    }
    return color ;
}

float ease(float t) {
    return t < 0.5
        ? 2.0 * t * t
        : -1.0 + (4.0 - 2.0 * t) * t;
}


void main() {
  vec2 uv = gl_FragCoord.xy/u_resolution;
  uv.x *= u_resolution.x/u_resolution.y;
  vec2 pixelSize = vec2(uDitherSize/u_resolution.x, uDitherSize/u_resolution.y);
  vec2 position = floor(uv/pixelSize)*pixelSize;
  float motion = mix(0.95, 1.12 ,ease(sin(u_time ) * .5 + .5));
  vec2 vuv = ((uv-.5) * motion)+.5;
  float sdf = 1.-length(vuv-vec2(1. + motion * .1,0.5));
  float threshold = getDither(gl_FragCoord.xy);
  float dither = mix( 0., 1., step(threshold, sdf));
  vec4 color = vec4(gradient( uv),1.);
  fragColor = mix(vec4(0.), color, dither);
}

`;
function We({
  fragmentShader: e = Ue,
  vertexShader: t = He,
  uniforms: n = {},
  className: r = ``,
}) {
  let i = (0, L.useRef)(null),
    a = (0, L.useRef)(null),
    o = (0, L.useRef)(null),
    s = (0, L.useRef)(null),
    c = (0, L.useRef)(Date.now()),
    [l, u] = (0, L.useState)(null);
  return (
    (0, L.useEffect)(() => {
      let r = i.current;
      if (!r) return;
      let l = r.getContext(`webgl2`);
      if (!l) {
        u(`WebGL2 not supported`);
        return;
      }
      a.current = l;
      let d = (e, t) => {
        let n = l.createShader(t);
        if (!n) throw Error(`Failed to create shader`);
        if (
          (l.shaderSource(n, e),
          l.compileShader(n),
          !l.getShaderParameter(n, l.COMPILE_STATUS))
        ) {
          let e = l.getShaderInfoLog(n);
          throw (l.deleteShader(n), Error(`Shader compilation error: ${e}`));
        }
        return n;
      };
      try {
        let n = d(t, l.VERTEX_SHADER),
          r = d(e, l.FRAGMENT_SHADER),
          i = l.createProgram();
        if (
          (l.attachShader(i, n),
          l.attachShader(i, r),
          l.linkProgram(i),
          !l.getProgramParameter(i, l.LINK_STATUS))
        )
          throw Error(`Program linking error: ${l.getProgramInfoLog(i)}`);
        ((o.current = i), l.useProgram(i));
        let a = l.createVertexArray();
        (l.bindVertexArray(a), u(null));
      } catch (e) {
        u(e instanceof Error ? e.message : `Unknown error`);
        return;
      }
      let f = new ResizeObserver(() => {
          if (!r || !l) return;
          let e = r.getBoundingClientRect(),
            t = window.devicePixelRatio || 2;
          ((r.width = e.width * t),
            (r.height = e.height * t),
            l.viewport(0, 0, r.width, r.height));
        }),
        p = r.parentElement;
      p && f.observe(p);
      let m = () => {
        if (!o.current || !a.current || !r) return;
        let e = a.current,
          t = o.current;
        e.useProgram(t);
        let i = e.getUniformLocation(t, `u_resolution`);
        i && e.uniform2f(i, r.width, r.height);
        let l = e.getUniformLocation(t, `u_time`);
        (l && e.uniform1f(l, (Date.now() - c.current) / 1e3),
          Object.entries(n).forEach(([n, r]) => {
            let i = e.getUniformLocation(t, n);
            if (i)
              if (Array.isArray(r))
                switch (r.length) {
                  case 2:
                    e.uniform2f(i, r[0], r[1]);
                    break;
                  case 3:
                    e.uniform3f(i, r[0], r[1], r[2]);
                    break;
                  case 4:
                    e.uniform4f(i, r[0], r[1], r[2], r[3]);
                    break;
                }
              else e.uniform1f(i, r);
          }),
          e.drawArrays(e.TRIANGLES, 0, 3),
          (s.current = requestAnimationFrame(m)));
      };
      return (
        m(),
        () => {
          (f.disconnect(),
            s.current && cancelAnimationFrame(s.current),
            o.current && l.deleteProgram(o.current));
        }
      );
    }, [e, t, n]),
    l
      ? (0, R.jsxs)(`div`, {
          className: `bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded ${r}`,
          children: [
            (0, R.jsx)(`strong`, { children: `Shader Error:` }),
            ` `,
            l,
          ],
        })
      : (0, R.jsx)(`canvas`, {
          ref: i,
          className: `w-full h-full ${r}`,
          style: { display: `block` },
        })
  );
}
function Ge() {
  return (0, R.jsx)(`div`, {
    className: `bg-black h-[var(--banner-height-mobile)] sm:h-[var(--banner-height-desktop)]`,
    children: (0, R.jsxs)(`div`, {
      className: `relative wrapper h-full flex max-xl:mr-0`,
      children: [
        (0, R.jsxs)(`div`, {
          className: `pt-5 sm:pt-10 w-full sm:w-[70%] md:w-[60%] lg:w-[60%]`,
          children: [
            (0, R.jsxs)(`div`, {
              className: `flex items-center space-x-2 mb-4 sm:mb-6`,
              children: [
                (0, R.jsx)(s, {
                  to: `/`,
                  className: `text-middle-gray text-sm hover:text-white hover:underline`,
                  children: `Home`,
                }),
                (0, R.jsx)(`span`, {
                  className: `w-1 h-1 bg-white rounded-full`,
                }),
                (0, R.jsx)(s, {
                  to: `/collections/shop-all`,
                  className: `text-white text-sm hover:underline`,
                  children: `Collections`,
                }),
              ],
            }),
            (0, R.jsx)(`h1`, {
              className: `font-pixter-architect text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-3 sm:mb-4`,
              children: `Dev Ducks`,
            }),
            (0, R.jsx)(`p`, {
              className: `relative text-white max-w-[65ch] mr-3 text-sm sm:text-base md:text-lg z-[1]`,
              children: `Meet Dev Ducks, a series of collectibles that's designed for the minds behind the code. Limited-edition ducks will regularly join this growing flock. Act fast and collect them all before they migrate for good.`,
            }),
          ],
        }),
        (0, R.jsxs)(`div`, {
          className: `block absolute top-0 w-[200px] sm:w-[300px] md:w-[600px] xl:w-[700px] h-full -right-4 sm:-right-[7.5rem] md:translate-x-[15%] xl:translate-x-1/4`,
          children: [
            (0, R.jsx)(d, {
              name: `dev-ducks`,
              className: `hidden md:block w-[160px] absolute top-1/2 right-0 md:right-1/2 md:translate-x-[75%] xl:translate-x-[45%] -translate-y-1/2`,
            }),
            (0, R.jsx)(We, {}),
          ],
        }),
      ],
    }),
  });
}
function Ke() {
  return (0, R.jsx)(`div`, {
    className: `bg-white h-[var(--banner-height-mobile)] sm:h-[var(--banner-height-desktop)]`,
    children: (0, R.jsxs)(`div`, {
      className: `relative wrapper h-full flex flex-col`,
      children: [
        (0, R.jsxs)(`div`, {
          className: `pt-5 sm:pt-10 flex items-center space-x-2 mb-4 sm:mb-6`,
          children: [
            (0, R.jsx)(s, {
              to: `/`,
              className: `text-middle-gray text-sm hover:text-black hover:underline`,
              children: `Home`,
            }),
            (0, R.jsx)(`span`, {
              className: `w-1 h-1 bg-middle-gray rounded-full`,
            }),
            (0, R.jsx)(s, {
              to: `/collections/shop-all`,
              className: `text-sm hover:underline`,
              children: `Collections`,
            }),
          ],
        }),
        (0, R.jsx)(`h1`, {
          className: `font-grtsk-bold-tera text-h1 grow`,
          children: `Shop All`,
        }),
      ],
    }),
  });
}
var J = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/banner-duck-BEc0ONNV.webp`;
function Y(e) {
  let t = Math.sin(e) * 1e4;
  return t - Math.floor(t);
}
var qe = Array.from({ length: 100 }, (e, t) => {
  let n = Math.round((2 + Y(t * 2) * 5) * 1e3) / 1e3,
    r = (n - 2) / 5;
  return {
    left: Math.round(Y(t) * 100),
    size: n,
    startOpacity: Math.round((0.3 + r * 0.6) * 1e3) / 1e3,
    endOpacity: Math.round(r * 0.6 * 1e3) / 1e3,
    blur: Math.round((1.5 - r * 1.5) * 1e3) / 1e3,
    duration: Math.round((4.8 + Y(t * 3) * 2.5 * (1 - r)) * 1e3) / 1e3,
    delay: Math.round(Y(t * 4) * 10 * 1e3) / 1e3,
    sway: Y(t * 5) > 0.6,
    swayDistance: 5 + Math.round(Y(t * 6) * 10 * 1e3) / 1e3,
  };
});
function X() {
  return (0, R.jsx)(R.Fragment, {
    children: qe.map((e, t) =>
      (0, R.jsx)(
        `div`,
        {
          className: `absolute rounded-full bg-white`,
          style: {
            left: `${e.left}%`,
            top: `-20%`,
            width: `${e.size}px`,
            height: `${e.size}px`,
            filter: e.blur > 0 ? `blur(${e.blur}px)` : void 0,
            "--start-opacity": e.startOpacity,
            "--end-opacity": e.endOpacity,
            "--sway-distance": `${e.swayDistance}px`,
            animation: `${e.sway ? `snowfall-sway` : `snowfall`} ${e.duration}s linear ${e.delay}s infinite`,
          },
        },
        t,
      ),
    ),
  });
}
function Je() {
  let e = (0, L.useRef)(null),
    t = (0, L.useRef)(null),
    { width: n } = m();
  function r(r) {
    !n ||
      n < g.SIZE_MD ||
      !e.current ||
      !t.current ||
      ((e.current.style.backgroundPosition = `${r.pageX / 2}px ${r.pageY / 2}px`),
      (t.current.style.backgroundPosition = `${r.pageX / 2}px ${r.pageY / 2}px`));
  }
  return (0, R.jsx)(`div`, {
    className: `relative overflow-hidden bg-[linear-gradient(90deg,#000_52.81%,#2B3749_85.84%,#606B7D_100%)] h-(--banner-height-mobile) sm:h-(--banner-height-desktop)`,
    onMouseMove: r,
    children: (0, R.jsxs)(`div`, {
      className: `wrapper h-full flex max-xl:pr-0`,
      children: [
        (0, R.jsxs)(`div`, {
          className: `self-center sm:self-auto sm:pt-10 flex-1 flex flex-col sm:pr-8`,
          children: [
            (0, R.jsxs)(`div`, {
              className: `flex items-center space-x-2 mb-3 sm:mb-6`,
              children: [
                (0, R.jsx)(s, {
                  to: `/`,
                  className: `text-middle-gray text-sm hover:text-white hover:underline`,
                  children: `Home`,
                }),
                (0, R.jsx)(`span`, {
                  className: `w-1 h-1 bg-white rounded-full`,
                }),
                (0, R.jsx)(s, {
                  to: `/collections/shop-all`,
                  className: `text-white text-sm hover:underline`,
                  children: `Collections`,
                }),
              ],
            }),
            (0, R.jsx)(`h1`, {
              ref: e,
              className: `font-grtsk-bold-tera text-2xl sm:text-3xl md:text-4xl xl:text-5xl mb-[9px] sm:mb-4 leading-normal bg-[linear-gradient(90deg,#ffffff_0%,#a8a8a8_50%,#ffffff_100%)] bg-clip-text bg-repeat text-transparent bg-cover`,
              children: `Holiday Picks`,
            }),
            (0, R.jsx)(`p`, {
              ref: t,
              className: `relative max-w-[40ch] lg:max-w-[60ch] text-sm sm:text-base lg:text-lg z-[1] bg-[linear-gradient(90deg,#ffffff_0%,#a8a8a8_50%,#ffffff_100%)] bg-clip-text bg-repeat text-transparent bg-cover`,
              children: `You’ve made your list, checked the code twice, and found Supply gifts that are sure to entice.`,
            }),
          ],
        }),
        (0, R.jsx)(`div`, {
          className: `sm:hidden absolute top-0 right-0 h-full left-[30%]`,
          children: (0, R.jsx)(X, {}),
        }),
        (0, R.jsxs)(`div`, {
          className: `hidden sm:block absolute top-0 right-0 h-full left-[30%] lg:left-[55%] xl:left-[65%]`,
          children: [
            (0, R.jsx)(`img`, {
              src: J,
              alt: `Holiday Picks snowy dev duck`,
              className: `w-full h-full object-cover object-left`,
            }),
            (0, R.jsx)(X, {}),
          ],
        }),
      ],
    }),
  });
}
function Z() {
  return (0, R.jsxs)(`div`, {
    className: `flex flex-col uppercase font-semibold`,
    children: [
      (0, R.jsxs)(`div`, {
        className: `flex items-center space-x-[6px]`,
        children: [
          (0, R.jsx)(`p`, { children: `Shopify` }),
          (0, R.jsx)(`span`, { className: `w-1 h-1 bg-white rounded-full` }),
          (0, R.jsx)(`p`, { children: `Supply` }),
        ],
      }),
      (0, R.jsx)(`p`, { children: `Warehouse Sale` }),
    ],
  });
}
function Q() {
  return (0, R.jsx)(`div`, {
    className: `border-2 border-white rounded-xl p-2 sm:p-3 md:p-2 xl:p-3 uppercase font-grtsk-bold-tera`,
    children: (0, R.jsx)(`p`, { children: `Up to 50% off` }),
  });
}
function Ye() {
  let e = (0, L.useRef)(null);
  return (
    T(),
    (0, L.useEffect)(() => {
      let t = e.current,
        n = b.to(t, {
          keyframes: [
            { rotation: 0, duration: 0 },
            { rotation: 720, duration: 0.5 },
            { rotation: 0, duration: 0.5 },
          ],
          ease: `none`,
          scrollTrigger: {
            trigger: t,
            start: `top bottom`,
            end: `bottom top`,
            scrub: 0.5,
          },
        });
      return () => {
        (n.scrollTrigger?.kill(), n.kill());
      };
    }, []),
    (0, R.jsxs)(`div`, {
      className: `bg-black h-[var(--banner-height-mobile)] sm:h-[var(--banner-height-desktop)] flex items-center justify-center text-white px-4 md:px-8 lg:px-16 xl:px-24`,
      children: [
        (0, R.jsxs)(`div`, {
          className: `md:hidden flex items-center gap-3 sm:gap-6 text-xs sm:text-base`,
          children: [
            (0, R.jsx)(d, {
              ref: e,
              className: `w-9 h-9 sm:w-14 sm:h-14`,
              name: `entrepreneur-essentials`,
            }),
            (0, R.jsx)(Z, {}),
            (0, R.jsx)(Q, {}),
          ],
        }),
        (0, R.jsxs)(`div`, {
          className: `hidden md:flex md:flex-1 justify-between items-center gap-4 xl:gap-6 text-sm xl:text-base`,
          children: [
            (0, R.jsx)(Z, {}),
            (0, R.jsx)(Q, {}),
            (0, R.jsx)(d, {
              className: `w-12 h-12 xl:w-14 xl:h-14 hover:animate-spin`,
              name: `entrepreneur-essentials`,
            }),
            (0, R.jsx)(Z, {}),
            (0, R.jsx)(Q, {}),
            (0, R.jsx)(d, {
              className: `w-12 h-12 xl:w-14 xl:h-14 hover:animate-spin-with-momentum`,
              name: `best-sellers`,
            }),
            (0, R.jsx)(Z, {}),
            (0, R.jsx)(Q, {}),
          ],
        }),
      ],
    })
  );
}
function Xe({ collectionHandle: e, title: t }) {
  switch (e) {
    case `shop-all`:
      return (0, R.jsx)(Ke, {});
    case `dev-ducks`:
      return (0, R.jsx)(Ge, {});
    case `shopify-exclusives`:
      return (0, R.jsx)(E, {});
    case `holiday-picks`:
      return (0, R.jsx)(Je, {});
    case `warehouse-sale`:
      return (0, R.jsx)(Ye, {});
    default:
      return (0, R.jsx)(M, { title: t });
  }
}
function Ze({
  nodes: e,
  hasNextPage: t,
  nextPageUrl: n,
  state: r,
  children: i,
}) {
  let { ref: o, inView: s } = N(),
    c = a();
  return (
    (0, L.useEffect)(() => {
      s && t && c(n, { replace: !0, preventScrollReset: !0, state: r });
    }, [s, c, r, n, t]),
    (0, R.jsxs)(`ul`, {
      className: `xl:wrapper grid grid-cols-2 gap-0 m-auto sm:grid-cols-3`,
      children: [
        e.map((e, t) =>
          (0, R.jsxs)(
            L.Fragment,
            {
              children: [
                t === 1 &&
                  (0, R.jsx)(`li`, {
                    className: `featured-grid-item animate-fade-in`,
                    children: i,
                  }),
                (0, R.jsx)(`li`, {
                  className: `featured-grid-item animate-fade-in`,
                  children: (0, R.jsx)(C, {
                    product: e,
                    imageSizes: `(max-width: 900px) 50vw, 30vw`,
                  }),
                }),
              ],
            },
            e.id,
          ),
        ),
        (0, R.jsx)(`li`, { className: `w-0 h-0`, ref: o }),
      ],
    })
  );
}
var Qe = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/duck-spotlight-q77bvh34.webp`;
function $e() {
  (b.registerPlugin(x), b.registerPlugin(w));
  let { width: e } = m(),
    t = (0, L.useRef)(null),
    n = (0, L.useRef)(null),
    [r, i] = (0, L.useState)(null);
  (0, L.useEffect)(() => {
    t.current && i(t.current.getBoundingClientRect());
  }, [e]);
  let { contextSafe: a } = x(
      () => {
        e &&
          e <= g.SIZE_SM &&
          n.current &&
          t.current &&
          r &&
          b.fromTo(
            n.current,
            { "--r": `0px` },
            {
              "--r": `${r.width * 1.5}px`,
              scrollTrigger: {
                trigger: t.current,
                start: `top 70%`,
                end: `bottom 20%`,
                scrub: 0.5,
              },
            },
          );
      },
      { dependencies: [e], scope: t, revertOnUpdate: !0 },
    ),
    o = a((e) => {
      if (!t.current || !r || !n.current) return;
      let i = t.current.getBoundingClientRect(),
        a = e.clientX - i.left,
        o = e.clientY - i.top,
        s = (a / i.width) * 100,
        c = (o / i.height) * 100;
      b.to(n.current, {
        background: `radial-gradient(circle ${r.width / 4}px at ${s}% ${c}%, transparent 0%, rgba(255,255,255,0.2) 50%, white 100%)`,
        duration: 0.3,
      });
    }),
    s = a(() => {
      !r ||
        !n.current ||
        b.to(n.current, {
          background: `radial-gradient(circle ${r.width / 10}px at 40% 30%, transparent 0%, rgba(0,0,0,0.2) 50%, white 100%)`,
          duration: 0.4,
          ease: `expo.inOut`,
        });
    });
  return (0, R.jsxs)(`div`, {
    className: `relative w-full h-full aspect-[48/29] sm:aspect-auto overflow-hidden`,
    onPointerMove: e && e >= g.SIZE_MD ? o : void 0,
    onPointerLeave: e && e >= g.SIZE_MD ? s : void 0,
    ref: t,
    children: [
      (0, R.jsx)(`img`, {
        src: Qe,
        alt: `Duck Spotlight`,
        className: `w-full h-full object-cover`,
      }),
      (0, R.jsx)(`div`, {
        className: `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] sm:w-[130%] sm:h-[130%] bg-white sm:hidden md:block blur-[30px]`,
        ref: n,
        style: {
          "--r": `0px`,
          background: `${e && e >= g.SIZE_MD && r ? `radial-gradient(circle ${r.width / 10}px at 40% 30%, transparent 0%, rgba(255,255,255,0.2) 50%, white 100%)` : `radial-gradient(circle var(--r) at 50% 50%, transparent 0%, rgba(255,255,255,0.2) 50%, white 100%)`}`,
        },
      }),
    ],
  });
}
function et({
  collectionHandle: e,
  nodes: t,
  hasNextPage: n,
  nextPageUrl: r,
  state: i,
}) {
  switch (e) {
    case `dev-ducks`:
      return (0, R.jsx)(Ze, {
        nodes: t,
        hasNextPage: n,
        nextPageUrl: r,
        state: i,
        children: (0, R.jsx)($e, {}),
      });
    default:
      return (0, R.jsx)(P, {
        nodes: t,
        hasNextPage: n,
        nextPageUrl: r,
        state: i,
      });
  }
}
var $ = { "dev-mode": ke, entrepreneur: Ve },
  tt = ({ data: e, location: t, matches: n }) => {
    if (e) {
      let r;
      r = e.collection.socialShareImage?.reference?.image?.originalSrc
        ? e.collection.socialShareImage?.reference.image.originalSrc
        : y(n);
      let i = e.collection?.seo?.title ?? e.collection?.title,
        a = e?.collection?.seo?.description ?? e?.collection?.title,
        o = r,
        s = _(i, a, o, `${h}${t.pathname}`),
        c = v(i, a, o);
      return [{ title: i }, { name: `description`, content: a }, ...s, ...c];
    }
  },
  nt = n(function () {
    let {
        collections: e,
        collection: t,
        products: n,
        allFilters: i,
        bestSellersCollection: a,
      } = c(),
      { collectionHandle: o } = r(),
      s = o && Object.hasOwn($, o) ? $[o] : void 0;
    return (0, R.jsxs)(R.Fragment, {
      children: [
        (0, R.jsx)(`div`, {
          className: `animate-fade-in`,
          children: s
            ? (0, R.jsxs)(R.Fragment, {
                children: [
                  (0, R.jsx)(`h1`, { className: `sr-only`, children: t.title }),
                  (0, R.jsx)(S, { collections: e }),
                  (0, R.jsx)(s, { products: { nodes: n.nodes } }),
                ],
              })
            : (0, R.jsxs)(R.Fragment, {
                children: [
                  (0, R.jsx)(S, { collections: e }),
                  (0, R.jsx)(Xe, { collectionHandle: o ?? ``, title: t.title }),
                  (0, R.jsx)(F, {
                    pageHandle: o,
                    filters: i,
                    noResults: a !== void 0,
                    children: (0, R.jsx)(f, {
                      connection: n,
                      children: ({
                        nodes: e,
                        NextLink: t,
                        hasNextPage: n,
                        nextPageUrl: r,
                        PreviousLink: i,
                        state: s,
                        isLoading: c,
                      }) =>
                        (0, R.jsx)(`div`, {
                          className:
                            o === `shopify-exclusives` || o === `shop-all`
                              ? ``
                              : `mb-16 md:mb-20`,
                          children:
                            e.length === 0
                              ? (0, R.jsxs)(R.Fragment, {
                                  children: [
                                    (0, R.jsx)(`div`, {
                                      className: `wrapper py-12`,
                                      children: (0, R.jsx)(`div`, {
                                        className: `max-w-2xl mx-auto text-center`,
                                        children: (0, R.jsx)(`p`, {
                                          className: `text-gray-500 text-lg`,
                                          children: `No results found for your selected filters.`,
                                        }),
                                      }),
                                    }),
                                    a &&
                                      (0, R.jsx)(I, {
                                        data: a,
                                        numberShown: 3,
                                        title: `Trending Products`,
                                        className: ``,
                                      }),
                                  ],
                                })
                              : (0, R.jsxs)(R.Fragment, {
                                  children: [
                                    (0, R.jsx)(`div`, {
                                      className: `xl:wrapper`,
                                      children: (0, R.jsx)(i, {
                                        className: `block bg-black text-white text-center py-3 text-h6`,
                                        children: c
                                          ? `Loading...`
                                          : `Load previous products`,
                                      }),
                                    }),
                                    (0, R.jsx)(et, {
                                      collectionHandle: o ?? ``,
                                      nodes: e,
                                      hasNextPage: n,
                                      nextPageUrl: r,
                                      state: s,
                                    }),
                                    (0, R.jsx)(`div`, {
                                      className: `xl:wrapper`,
                                      children: (0, R.jsx)(t, {
                                        className: `block text-black text-center py-3 text-h6 border-b border-l border-black`,
                                        children: c
                                          ? `Loading...`
                                          : `Load more`,
                                      }),
                                    }),
                                  ],
                                }),
                        }),
                    }),
                  }),
                ],
              }),
        }),
        (0, R.jsx)(p.CollectionView, {
          data: { collection: { id: t.id, handle: t.handle } },
        }),
      ],
    });
  });
export { nt as default, tt as meta };
