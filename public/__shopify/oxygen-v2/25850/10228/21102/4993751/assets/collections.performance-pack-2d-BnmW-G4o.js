import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { H as t, K as n, j as r, z as i } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as a } from "./jsx-runtime-DiK4U9sA.js";
import { t as o } from "./useWindowSize-BZOzxiQx.js";
import {
  O as s,
  T as c,
  a as l,
  d as u,
  o as d,
  y as f,
} from "./utils-Cq_W-JDE.js";
import { t as p } from "./gsap-Bi_c5vh2.js";
import { t as m } from "./CollectionTabs-DecuGTUC.js";
import {
  Bt as h,
  Nt as g,
  Rt as _,
  S as v,
  Y as y,
  Yt as b,
  _ as x,
  an as S,
  h as C,
  in as w,
  j as T,
  sn as E,
  st as D,
  t as O,
  v as k,
  wt as A,
  yt as j,
  zt as M,
} from "./three.module-CG1LuT6S.js";
import { t as N } from "./ProductCard-B9RljQzd.js";
import { t as P } from "./useScrollTrigger-BIVdmfT-.js";
import { n as F, t as I } from "./ShopAll-BoI1Iwb2.js";
var L = e(n(), 1),
  R = class {
    options;
    renderer;
    camera;
    scene;
    readTarget;
    writeTarget;
    geometry;
    material;
    mesh;
    constructor(e, t = {}) {
      ((this.options = {
        textureSize: t.textureSize ?? 256,
        swap: t.swap ?? !0,
        fragment: t.fragment ?? B(),
        vertex: t.vertex ?? z(),
        uniforms: t.uniforms ?? {
          uFalloff: { value: 0.3 },
          uAlpha: { value: 1 },
          uDissipation: { value: 0.98 },
          uVelocityFactor: { value: { x: 10, y: 10 } },
        },
      }),
        (this.renderer = e),
        (this.camera = new C()),
        (this.scene = new M()));
      let n = {
        minFilter: y,
        magFilter: y,
        format: g,
        type: T,
        depthBuffer: !1,
        stencilBuffer: !1,
      };
      ((this.readTarget = new E(
        this.options.textureSize,
        this.options.textureSize,
        n,
      )),
        (this.writeTarget = new E(
          this.options.textureSize,
          this.options.textureSize,
          n,
        )),
        (this.geometry = new A(2, 2)),
        (this.material = new h({
          uniforms: {
            uBuffer: { value: this.readTarget.texture },
            uResolution: { value: new w(0, 0) },
            uAspect: { value: 0 },
            uMouse: { value: new S(0.5, 0.5, 0) },
            uVelocity: { value: new w(0, 0) },
            ...this.options.uniforms,
          },
          vertexShader: this.options.vertex,
          fragmentShader: this.options.fragment,
        })),
        (this.mesh = new D(this.geometry, this.material)),
        this.scene.add(this.mesh));
    }
    swapTexture() {
      let e = this.readTarget;
      ((this.readTarget = this.writeTarget),
        (this.writeTarget = e),
        (this.material.uniforms.uBuffer.value = this.readTarget.texture));
    }
    update() {
      (this.renderer.setRenderTarget(this.writeTarget),
        this.renderer.render(this.scene, this.camera),
        this.renderer.setRenderTarget(null),
        this.options.swap && this.swapTexture());
      let e = 1e-4,
        t = 0.9,
        n = this.material.uniforms.uVelocity.value,
        r = n.x * t,
        i = n.y * t;
      (Math.abs(r) < e && (r = 0),
        Math.abs(i) < e && (i = 0),
        this.material.uniforms.uVelocity.value.set(r, i));
    }
    setMousePosition(e, t) {
      let n = this.material.uniforms.uMouse.value;
      n.set(e, t, n.z);
    }
    setMousePressed(e) {
      let t = this.material.uniforms.uMouse.value;
      t.z = e;
    }
    setVelocity(e, t) {
      this.material.uniforms.uVelocity.value.set(e, t);
    }
    setAspect(e) {
      this.material.uniforms.uAspect.value = e;
    }
    setResolution(e, t) {
      this.material.uniforms.uResolution.value.set(e, t);
    }
    setSize(e, t) {
      (this.readTarget.setSize(e, t), this.writeTarget.setSize(e, t));
    }
  };
function z() {
  return `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
        }
    `;
}
function B() {
  return `
        precision highp float;
        uniform sampler2D uBuffer;
        uniform float uFalloff;
        uniform float uAlpha;
        uniform float uDissipation;
        uniform float uAspect;
        uniform vec3 uMouse;
        uniform vec2 uVelocity;
        uniform vec2 uVelocityFactor;
        varying vec2 vUv;

        void main() {
            vec4 color = texture2D(uBuffer, vUv) * uDissipation;
            vec2 cursor = vUv - uMouse.xy;
            cursor.x *= uAspect;
            vec3 stamp = vec3(uVelocity *uVelocityFactor * vec2(1, -1), 1.0 - pow(1.0 - min(1.0, length(uVelocity*uVelocityFactor)), 3.0));
            float falloff = smoothstep(uFalloff, 0.0, length(cursor)) * uAlpha;
            //if(uMouse.z > 0.) color.rgb = mix(color.rgb, stamp, vec3(falloff));
            color.rgb = clamp(vec3(0.), vec3(1.),mix(color.rgb, stamp, vec3(falloff)));
            gl_FragColor = color;
        }
    `;
}
var V = a(),
  H = `
          uniform sampler2D uImage;
          uniform sampler2D uFlow;
          uniform vec2 uImageRepeat;
          uniform vec2 uImageOffset;
          uniform vec2 uSlices;
          uniform vec2 uDist;
          uniform bool uUseAlpha;
          uniform bool uUseSpectrum;
          varying vec2 vUv;


		vec3 spectrum(float x) {
        return (vec3( 1.220023e0,-1.933277e0, 1.623776e0)
          +(vec3(-2.965000e1, 6.806567e1,-3.606269e1)
          +(vec3( 5.451365e2,-7.921759e2, 6.966892e2)
          +(vec3(-4.121053e3, 4.432167e3,-4.463157e3)
          +(vec3( 1.501655e4,-1.264621e4, 1.375260e4)
          +(vec3(-2.904744e4, 1.969591e4,-2.330431e4)
          +(vec3( 3.068214e4,-1.698411e4, 2.229810e4)
          +(vec3(-1.675434e4, 7.594470e3,-1.131826e4)
          + vec3( 3.707437e3,-1.366175e3, 2.372779e3)
            *x)*x)*x)*x)*x)*x)*x)*x)*x;
        }
vec4 add(vec4 src, vec4 dst, bool clamped) {
    if (!clamped) return src + dst;
    return clamp(src + dst, 0.0, 1.0);
}

vec4 blend(vec4 src, vec4 dst, float f) {
    return mix(src, dst, f);
}

vec4 screen(vec4 src, vec4 dst, bool clamped) {
    if (!clamped) return vec4(1.0) - (vec4(1.0) - src) * (vec4(1.0) - dst);
    return clamp(vec4(1.0) - (vec4(1.0) - src) * (vec4(1.0) - dst), 0.0, 1.0);
}

float hash12(vec2 p)
{
	vec3 p3  = fract(vec3(p.xyx) * .1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}
		void main() {

        vec2 uv = vUv;
        vec2 slices = vec2(128.,9.);

        vec2 m = floor(uv*slices);

        float n = floor(uv.x*slices.x);

        vec3 flow = texture2D(uFlow, uv).rgb;
        vec3 tex = texture2D(uFlow,vec2(m/slices)).rgb;

        vec2 dist = vec2(6.1);
        vec2 off = ((tex.xy)*.65)*(pow(tex.z,2.)*0.125);

        float v = vec2(uv-(off*dist)).x;
        float salt = hash12(gl_FragCoord.xy);
        vec3 d = uUseSpectrum ? spectrum(fract(off.x*dist.x+salt*off.x*dist.x)) : vec3(0.0);
        vec3 col = texture2D(uImage,fract(vec2(v,uv.y))).rgb;

        vec4 render = screen(vec4(col, 1.), vec4(d *.75,1.0), true);
        if(uUseAlpha) render.a = render.x + render.y + render.z;
        gl_FragColor = render;

		}

`;
function U({ src: e, alt: t, useAlpha: n = !1 }) {
  let r = (0, L.useRef)(null),
    i = (0, L.useRef)(null),
    a = (0, L.useRef)(null),
    o = (0, L.useRef)(null),
    s = (0, L.useRef)(null),
    c = (0, L.useRef)(null),
    l = (0, L.useRef)(null),
    u = (0, L.useRef)(null),
    d = (0, L.useRef)({ x: 0.5, y: 0.5 }),
    [f, p] = (0, L.useState)(!1);
  return (
    (0, L.useEffect)(() => {
      let t = r.current,
        f = i.current;
      if (!t || !f) return;
      let m = new O({
        canvas: f,
        antialias: !0,
        alpha: !0,
        premultipliedAlpha: !1,
      });
      ((m.outputColorSpace = _), (o.current = m));
      let y = new M();
      s.current = y;
      let S = new j();
      ((S.near = -10), (S.far = 10), S.position.set(0, 0, 1), (c.current = S));
      let C = new A(1, 1),
        E = new b().load(e, (e) => {
          ((e.needsUpdate = !0), z(), B(), p(!0));
        });
      ((E.wrapS = x), (E.wrapT = x));
      let N = new v(new Float32Array([0, 0, 0, 1]), 1, 1, g, T);
      N.needsUpdate = !0;
      let P = new h({
          uniforms: {
            uImage: { value: E },
            uFlow: { value: N },
            uImageRepeat: { value: new w(8, 1) },
            uImageOffset: { value: new w(0, 0) },
            uUseSpectrum: { value: !0 },
            uSlices: { value: new w(32, 1) },
            uDist: { value: new w(2.15, 1.15) },
            uUseAlpha: { value: n },
          },
          vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
          fragmentShader: H,
          transparent: !1,
          depthTest: !1,
          depthWrite: !1,
          toneMapped: !0,
        }),
        F = new D(C, P);
      ((l.current = F), y.add(F));
      let I = new R(m, { textureSize: 512 });
      u.current = I;
      let L = I.readTarget.texture;
      P.uniforms.uFlow.value = L;
      function z() {
        if (!t) return;
        let e = Math.min(window.devicePixelRatio || 1, 1.5),
          n = t.clientWidth || 1,
          r = t.clientHeight || 1;
        (m.setPixelRatio(e),
          m.setSize(n, r, !1),
          (S.left = -n / 2),
          (S.right = n / 2),
          (S.top = r / 2),
          (S.bottom = -r / 2),
          S.updateProjectionMatrix(),
          F.scale.set(n, r, 1),
          I.setResolution(n, r),
          I.setAspect(n / r));
      }
      function B() {
        if (!t) return;
        let e = t.clientWidth || 1,
          n = t.clientHeight || 1;
        if (!E.image || !e || !n) return;
        let r = E.image.width / E.image.height,
          i = e / n;
        if (r > i) {
          let e = i / r;
          (E.repeat.set(e, 1),
            E.offset.set((1 - e) / 2, 0),
            P.uniforms.uImageRepeat.value.set(e, 1),
            P.uniforms.uImageOffset.value.set((1 - e) / 2, 0));
        } else {
          let e = r / i;
          (E.repeat.set(1, e),
            E.offset.set(0, (1 - e) / 2),
            P.uniforms.uImageRepeat.value.set(1, e),
            P.uniforms.uImageOffset.value.set(0, (1 - e) / 2));
        }
        E.needsUpdate = !0;
      }
      function V(e) {
        if (!f) return;
        let t = f.getBoundingClientRect(),
          n = (e.clientX - t.left) / t.width,
          r = 1 - (e.clientY - t.top) / t.height,
          i = d.current,
          a = n - i.x,
          o = r - i.y;
        (I.setMousePosition(n, r),
          I.setVelocity(a, o),
          (d.current = { x: n, y: r }));
      }
      function U() {
        I.setMousePressed(1);
      }
      function W() {
        I.setMousePressed(0);
      }
      function G() {
        (z(), B());
      }
      (f.addEventListener(`pointermove`, V),
        f.addEventListener(`pointerdown`, U),
        window.addEventListener(`pointerup`, W),
        window.addEventListener(`resize`, G),
        z());
      let K = new k();
      function q() {
        ((a.current = requestAnimationFrame(q)),
          K.getDelta(),
          I.update(),
          (P.uniforms.uFlow.value = I.readTarget.texture),
          m.render(y, S));
      }
      return (
        q(),
        () => {
          (a.current !== null && cancelAnimationFrame(a.current),
            f.removeEventListener(`pointermove`, V),
            f.removeEventListener(`pointerdown`, U),
            window.removeEventListener(`pointerup`, W),
            window.removeEventListener(`resize`, G),
            C.dispose(),
            P.dispose(),
            E && E.dispose(),
            m.dispose());
        }
      );
    }, [e, n]),
    (0, V.jsxs)(`div`, {
      ref: r,
      className: `absolute inset-0 w-full h-full`,
      children: [
        !f && (0, V.jsx)(`img`, { src: e, alt: t, className: `w-full h-full` }),
        (0, V.jsx)(`canvas`, {
          ref: i,
          className: `w-full h-full`,
          style: { visibility: f ? `visible` : `hidden` },
        }),
      ],
    })
  );
}
var W = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/banner-image-DGomePar.webp`;
function G() {
  let { device: e } = i(`root`) ?? {},
    t = u(e),
    { width: n } = o();
  return (0, V.jsxs)(`div`, {
    className: `bg-black border-b border-dark-gray overflow-hidden after:absolute after:top-0 after:left-0 after:w-full after:h-full after:pointer-events-none after:bg-[url('~/assets/images/performance-pack/noise.png')] after:bg-repeat
      before:absolute before:top-0 before:left-0 before:w-full before:h-full before:pointer-events-none before:bg-[url('~/assets/images/performance-pack/stripe.webp')] before:bg-repeat-x before:bg-size-[auto_100%] before:bg-bottom`,
    children: [
      (0, V.jsx)(`div`, {
        className: `w-full h-[1px] bg-[#eeece2]/10 absolute top-[15%] sm:top-[13%] md:top-[10%] left-0`,
      }),
      (0, V.jsx)(`div`, {
        className: `w-full h-[1px] bg-[#eeece2]/10 absolute top-[29%] sm:top-[25%] md:top-[21%] left-0`,
      }),
      (0, V.jsx)(`div`, {
        className: `w-full h-[1px] bg-[#eeece2]/10 absolute top-[70%] sm:top-[75%] md:top-[79%] left-0`,
      }),
      (0, V.jsxs)(`div`, {
        className: `relative wrapper md:border-x md:border-[#eeece2]/10 overflow-hidden z-10`,
        children: [
          (0, V.jsx)(`div`, {
            className: `w-[1px] h-full bg-[#eeece2]/10 absolute left-[10%] md:left-[20%] top-0`,
          }),
          (0, V.jsx)(`div`, {
            className: `w-[1px] h-full bg-[#eeece2]/10 absolute left-[55%] md:left-[45%] top-0`,
          }),
          (0, V.jsx)(`div`, {
            className: `w-[1px] h-full bg-[#eeece2]/10 absolute left-[85%] md:left-[70%] top-0`,
          }),
          (0, V.jsx)(`div`, {
            className: `my-[10%] sm:my-[5%] md:my-[2%]`,
            children: (0, V.jsx)(`div`, {
              className: `aspect-[1440/500]`,
              children: (0, V.jsx)(`div`, {
                className: `relative w-full h-full`,
                children:
                  t || (n !== void 0 && n < c.SIZE_MD)
                    ? (0, V.jsx)(`img`, {
                        src: W,
                        alt: `Performance Pack`,
                        className: `absolute inset-0 w-full h-full object-cover`,
                      })
                    : (0, V.jsx)(U, {
                        src: W,
                        alt: `Performance Pack`,
                        useAlpha: !0,
                      }),
              }),
            }),
          }),
        ],
      }),
    ],
  });
}
function K({ product: e }) {
  return (0, V.jsx)(N, {
    product: e,
    imageSizes: `(max-width: 900px) 50vw, 30vw`,
    className: `bg-black text-white [&_span]:text-black`,
  });
}
function q({
  image: e,
  alt: t,
  aspectRatio: n = `aspect-square`,
  parallaxStart: r = `-20%`,
  parallaxEnd: a = `20%`,
}) {
  let o = (0, L.useRef)(null),
    s = (0, L.useRef)(null),
    { device: c } = i(`root`) ?? {},
    l = u(c);
  return (
    P(),
    (0, L.useEffect)(() => {
      if (l && s.current && o.current) {
        let e = p.context(() => {
          p.fromTo(
            s.current,
            { y: r },
            {
              scrollTrigger: {
                trigger: o.current,
                start: `top bottom`,
                end: `bottom top`,
                scrub: !0,
                invalidateOnRefresh: !0,
              },
              y: a,
              ease: `none`,
            },
          );
        });
        return () => e.revert();
      }
    }, [l, r, a]),
    (0, V.jsx)(`div`, {
      className: `w-full h-full ${n} relative overflow-hidden`,
      ref: o,
      children: l
        ? (0, V.jsx)(`img`, {
            ref: s,
            src: e,
            alt: t,
            className: `w-full h-full object-cover scale-115`,
          })
        : (0, V.jsx)(`div`, {
            className: `relative w-full h-full`,
            children: (0, V.jsx)(U, { src: e, alt: t, useAlpha: !1 }),
          }),
    })
  );
}
var J = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/collection-lifestyle-1-BUfOWbMS.webp`,
  Y = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/collection-lifestyle-2-CTuXIhyY.webp`,
  X = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/collection-lifestyle-3-BVEJQUcm.webp`;
function Z({ products: e }) {
  return (0, V.jsx)(`div`, {
    className: `xl:max-w-[var(--max-content-width)] mx-auto bg-dark-gray p-0 xl:p-px xl:py-0`,
    children: (0, V.jsx)(`div`, {
      className: `grid grid-cols-2 sm:grid-cols-6 gap-px pb-px`,
      children: [
        { type: `product`, product: e[0] },
        {
          type: `image`,
          image: J,
          aspectRatio: `aspect-square sm:aspect-[2/1]`,
          alt: `Shopify tees lifestyle photo`,
        },
        { type: `product`, product: e[1] },
        { type: `product`, product: e[2] },
        { type: `product`, product: e[3] },
        {
          type: `image`,
          image: Y,
          aspectRatio: `aspect-square`,
          alt: `Sprint quarter zip lifestyle photo`,
        },
        { type: `product`, product: e[4] },
        { type: `product`, product: e[5] },
        { type: `product`, product: e[6] },
        { type: `product`, product: e[7] },
        { type: `product`, product: e[8] },
        {
          type: `image`,
          image: X,
          aspectRatio: `aspect-square sm:aspect-[2/1]`,
          alt: `Duffel, crew, and tees lifestyle photo`,
        },
      ].map((e, t) =>
        e.type === `product` && e.product
          ? (0, V.jsx)(
              `div`,
              {
                className: `performance-pack__collection-grid-item`,
                children: (0, V.jsx)(K, { product: e.product }),
              },
              `product-${t}`,
            )
          : e.type === `image` && e.image
            ? (0, V.jsx)(
                `div`,
                {
                  className: `performance-pack__collection-grid-item`,
                  children: (0, V.jsx)(q, {
                    image: e.image,
                    alt: e.alt,
                    aspectRatio: e.aspectRatio,
                  }),
                },
                `image-${t}`,
              )
            : null,
      ),
    }),
  });
}
var Q = () => [{ rel: `stylesheet`, href: F }],
  $ = ({ data: e, location: t, matches: n }) => {
    if (e) {
      let r;
      r = e.collection?.socialShareImage?.reference?.image?.originalSrc
        ? e.collection.socialShareImage?.reference.image.originalSrc
        : f(n);
      let i = e.collection?.seo?.title ?? e.collection?.title,
        a = e?.collection?.seo?.description ?? e?.collection?.title,
        o = r,
        c = l(i, a, o, `${s}${t.pathname}`),
        u = d(i, a, o);
      return [{ title: i }, { name: `description`, content: a }, ...c, ...u];
    }
    return [{ title: `Performance Pack Collection` }];
  },
  ee = t(function () {
    let { collectionsMenu: e, collection: t } = r(),
      n = t.products.nodes;
    return (0, V.jsxs)(`div`, {
      className: `animate-fade-in bg-black`,
      children: [
        (0, V.jsx)(I, {
          url: `/collections/performance-pack`,
          icon: `shop-in-3d`,
          className: `fixed bottom-4 left-4 2xl:bottom-8 2xl:left-8 z-10`,
        }),
        (0, V.jsx)(m, { collections: e }),
        (0, V.jsx)(G, {}),
        (0, V.jsx)(Z, { products: n }),
      ],
    });
  });
export { ee as default, Q as links, $ as meta };
