import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { u as r } from "./production-Nazhcks5.js";
var i = e(t(), 1),
  a = n();
function o(e) {
  let [t, n] = (0, i.useState)(void 0),
    o = (0, i.useCallback)((e) => {
      n(e);
    }, []),
    { data: s, children: c, className: l, ...u } = e,
    d = r(
      `/__external/unpkg.com/@google/model-viewer@v1.12.1/dist/model-viewer.min.js`,
      { module: !0 },
    );
  return (
    (0, i.useEffect)(() => {
      let e = {
        error: u.onError,
        load: u.onLoad,
        preload: u.onPreload,
        "model-visibility": u.onModelVisibility,
        progress: u.onProgress,
        "ar-status": u.onArStatus,
        "ar-tracking": u.onArTracking,
        "quick-look-button-tapped": u.onQuickLookButtonTapped,
        "camera-change": u.onCameraChange,
        "environment-change": u.onEnvironmentChange,
        play: u.onPlay,
        pause: u.onPause,
        "scene-graph-ready": u.onSceneGraphReady,
      };
      if (t)
        return (
          Object.entries(e).forEach(([e, n]) => {
            n && t.addEventListener(e, n);
          }),
          () => {
            t != null &&
              Object.entries(e).forEach(([e, n]) => {
                n && t.removeEventListener(e, n);
              });
          }
        );
    }, [
      t,
      u.onArStatus,
      u.onArTracking,
      u.onCameraChange,
      u.onEnvironmentChange,
      u.onError,
      u.onLoad,
      u.onModelVisibility,
      u.onPause,
      u.onPlay,
      u.onPreload,
      u.onProgress,
      u.onQuickLookButtonTapped,
      u.onSceneGraphReady,
    ]),
    d === `done`
      ? s.sources?.[0]?.url
        ? (0, a.jsx)(`model-viewer`, {
            ref: o,
            ...u,
            class: l,
            id: u.id ?? s.id,
            src: s.sources[0].url,
            alt: s.alt ?? null,
            "camera-controls": u.cameraControls ?? !0,
            poster: (u.poster || s.previewImage?.url) ?? null,
            autoplay: u.autoplay ?? !0,
            loading: u.loading,
            reveal: u.reveal,
            ar: u.ar,
            "ar-modes": u.arModes,
            "ar-scale": u.arScale,
            "ar-placement": u.arPlacement,
            "ios-src": u.iosSrc,
            "touch-action": u.touchAction,
            "disable-zoom": u.disableZoom,
            "orbit-sensitivity": u.orbitSensitivity,
            "auto-rotate": u.autoRotate,
            "auto-rotate-delay": u.autoRotateDelay,
            "rotation-per-second": u.rotationPerSecond,
            "interaction-policy": u.interactionPolicy,
            "interaction-prompt": u.interactionPrompt,
            "interaction-prompt-style": u.interactionPromptStyle,
            "interaction-prompt-threshold": u.interactionPromptThreshold,
            "camera-orbit": u.cameraOrbit,
            "camera-target": u.cameraTarget,
            "field-of-view": u.fieldOfView,
            "max-camera-orbit": u.maxCameraOrbit,
            "min-camera-orbit": u.minCameraOrbit,
            "max-field-of-view": u.maxFieldOfView,
            "min-field-of-view": u.minFieldOfView,
            bounds: u.bounds,
            "interpolation-decay": u.interpolationDecay ?? 100,
            "skybox-image": u.skyboxImage,
            "environment-image": u.environmentImage,
            exposure: u.exposure,
            "shadow-intensity": u.shadowIntensity ?? 0,
            "shadow-softness": u.shadowSoftness ?? 0,
            "animation-name": u.animationName,
            "animation-crossfade-duration": u.animationCrossfadeDuration,
            "variant-name": u.variantName,
            orientation: u.orientation,
            scale: u.scale,
            children: c,
          })
        : (console.error(
            `<ModelViewer/> requires 'data.sources' prop to be an array, with an object that has a property 'url' on it. Rendering 'null'`,
          ),
          null)
      : null
  );
}
function s({ model: e, className: t, ...n }) {
  let r = e.sources?.find((e) => e.mimeType === `model/vnd.usdz+zip`)?.url;
  return (0, a.jsx)(a.Fragment, {
    children:
      e &&
      (0, a.jsx)(`div`, {
        className: t,
        children: (0, a.jsx)(o, {
          data: e,
          alt: e.alt,
          interactionPromptThreshold: 0,
          ar: !0,
          arModes: `webxr scene-viewer quick-look`,
          arScale: `auto`,
          arPlacement: `floor`,
          iosSrc: r,
          style: { width: `100%`, height: `100%` },
          ...n,
        }),
      }),
  });
}
export { o as n, s as t };
