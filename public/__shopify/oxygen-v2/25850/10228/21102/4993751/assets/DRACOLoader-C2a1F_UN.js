import {
  $ as e,
  A as t,
  At as n,
  B as r,
  Dt as i,
  Et as a,
  G as o,
  H as s,
  Ht as c,
  I as l,
  J as u,
  Jt as d,
  K as f,
  Kt as p,
  L as m,
  Lt as h,
  N as g,
  Ot as _,
  Q as v,
  R as ee,
  Rt as y,
  St as te,
  T as ne,
  Tt as re,
  U as b,
  Ut as ie,
  V as ae,
  Vt as oe,
  X as se,
  Y as ce,
  Yt as le,
  Z as ue,
  _ as de,
  _t as x,
  an as S,
  at as fe,
  b as C,
  ct as w,
  d as pe,
  dt as me,
  et as T,
  ft as he,
  in as E,
  it as D,
  jt as O,
  lt as k,
  m as A,
  mt as ge,
  o as _e,
  on as j,
  ot as M,
  p as N,
  pt as ve,
  q as ye,
  st as be,
  u as xe,
  ut as P,
  vt as F,
  y as I,
  yt as Se,
  z as Ce,
} from "./three.module-CG1LuT6S.js";
function L(e, t) {
  if (t === 0)
    return (
      console.warn(
        `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`,
      ),
      e
    );
  if (t === 2 || t === 1) {
    let n = e.getIndex();
    if (n === null) {
      let t = [],
        r = e.getAttribute(`position`);
      if (r !== void 0) {
        for (let e = 0; e < r.count; e++) t.push(e);
        (e.setIndex(t), (n = e.getIndex()));
      } else
        return (
          console.error(
            `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`,
          ),
          e
        );
    }
    let r = n.count - 2,
      i = [];
    if (t === 2)
      for (let e = 1; e <= r; e++)
        (i.push(n.getX(0)), i.push(n.getX(e)), i.push(n.getX(e + 1)));
    else
      for (let e = 0; e < r; e++)
        e % 2 == 0
          ? (i.push(n.getX(e)), i.push(n.getX(e + 1)), i.push(n.getX(e + 2)))
          : (i.push(n.getX(e + 2)), i.push(n.getX(e + 1)), i.push(n.getX(e)));
    i.length / 3 !== r &&
      console.error(
        `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`,
      );
    let a = e.clone();
    return (a.setIndex(i), a.clearGroups(), a);
  } else
    return (
      console.error(
        `THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,
        t,
      ),
      e
    );
}
var we = class extends e {
  constructor(e) {
    (super(e),
      (this.dracoLoader = null),
      (this.ktx2Loader = null),
      (this.meshoptDecoder = null),
      (this.pluginCallbacks = []),
      this.register(function (e) {
        return new ke(e);
      }),
      this.register(function (e) {
        return new Ae(e);
      }),
      this.register(function (e) {
        return new ze(e);
      }),
      this.register(function (e) {
        return new Be(e);
      }),
      this.register(function (e) {
        return new Ve(e);
      }),
      this.register(function (e) {
        return new Me(e);
      }),
      this.register(function (e) {
        return new Ne(e);
      }),
      this.register(function (e) {
        return new Pe(e);
      }),
      this.register(function (e) {
        return new Fe(e);
      }),
      this.register(function (e) {
        return new Oe(e);
      }),
      this.register(function (e) {
        return new Ie(e);
      }),
      this.register(function (e) {
        return new je(e);
      }),
      this.register(function (e) {
        return new Re(e);
      }),
      this.register(function (e) {
        return new Le(e);
      }),
      this.register(function (e) {
        return new Ee(e);
      }),
      this.register(function (e) {
        return new He(e);
      }),
      this.register(function (e) {
        return new Ue(e);
      }));
  }
  load(e, n, r, i) {
    let a = this,
      o;
    if (this.resourcePath !== ``) o = this.resourcePath;
    else if (this.path !== ``) {
      let t = T.extractUrlBase(e);
      o = T.resolveURL(t, this.path);
    } else o = T.extractUrlBase(e);
    this.manager.itemStart(e);
    let s = function (t) {
        (i ? i(t) : console.error(t),
          a.manager.itemError(e),
          a.manager.itemEnd(e));
      },
      c = new t(this.manager);
    (c.setPath(this.path),
      c.setResponseType(`arraybuffer`),
      c.setRequestHeader(this.requestHeader),
      c.setWithCredentials(this.withCredentials),
      c.load(
        e,
        function (t) {
          try {
            a.parse(
              t,
              o,
              function (t) {
                (n(t), a.manager.itemEnd(e));
              },
              s,
            );
          } catch (e) {
            s(e);
          }
        },
        r,
        s,
      ));
  }
  setDRACOLoader(e) {
    return ((this.dracoLoader = e), this);
  }
  setKTX2Loader(e) {
    return ((this.ktx2Loader = e), this);
  }
  setMeshoptDecoder(e) {
    return ((this.meshoptDecoder = e), this);
  }
  register(e) {
    return (
      this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e),
      this
    );
  }
  unregister(e) {
    return (
      this.pluginCallbacks.indexOf(e) !== -1 &&
        this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
      this
    );
  }
  parse(e, t, n, r) {
    let i,
      a = {},
      o = {},
      s = new TextDecoder();
    if (typeof e == `string`) i = JSON.parse(e);
    else if (e instanceof ArrayBuffer)
      if (s.decode(new Uint8Array(e, 0, 4)) === z) {
        try {
          a[R.KHR_BINARY_GLTF] = new Ge(e);
        } catch (e) {
          r && r(e);
          return;
        }
        i = JSON.parse(a[R.KHR_BINARY_GLTF].content);
      } else i = JSON.parse(s.decode(e));
    else i = e;
    if (i.asset === void 0 || i.asset.version[0] < 2) {
      r &&
        r(
          Error(
            `THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`,
          ),
        );
      return;
    }
    let c = new at(i, {
      path: t || this.resourcePath || ``,
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder,
    });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let e = 0; e < this.pluginCallbacks.length; e++) {
      let t = this.pluginCallbacks[e](c);
      (t.name ||
        console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),
        (o[t.name] = t),
        (a[t.name] = !0));
    }
    if (i.extensionsUsed)
      for (let e = 0; e < i.extensionsUsed.length; ++e) {
        let t = i.extensionsUsed[e],
          n = i.extensionsRequired || [];
        switch (t) {
          case R.KHR_MATERIALS_UNLIT:
            a[t] = new De();
            break;
          case R.KHR_DRACO_MESH_COMPRESSION:
            a[t] = new Ke(i, this.dracoLoader);
            break;
          case R.KHR_TEXTURE_TRANSFORM:
            a[t] = new qe();
            break;
          case R.KHR_MESH_QUANTIZATION:
            a[t] = new Je();
            break;
          default:
            n.indexOf(t) >= 0 &&
              o[t] === void 0 &&
              console.warn(`THREE.GLTFLoader: Unknown extension "` + t + `".`);
        }
      }
    (c.setExtensions(a), c.setPlugins(o), c.parse(n, r));
  }
  parseAsync(e, t) {
    let n = this;
    return new Promise(function (r, i) {
      n.parse(e, t, r, i);
    });
  }
};
function Te() {
  let e = {};
  return {
    get: function (t) {
      return e[t];
    },
    add: function (t, n) {
      e[t] = n;
    },
    remove: function (t) {
      delete e[t];
    },
    removeAll: function () {
      e = {};
    },
  };
}
var R = {
    KHR_BINARY_GLTF: `KHR_binary_glTF`,
    KHR_DRACO_MESH_COMPRESSION: `KHR_draco_mesh_compression`,
    KHR_LIGHTS_PUNCTUAL: `KHR_lights_punctual`,
    KHR_MATERIALS_CLEARCOAT: `KHR_materials_clearcoat`,
    KHR_MATERIALS_DISPERSION: `KHR_materials_dispersion`,
    KHR_MATERIALS_IOR: `KHR_materials_ior`,
    KHR_MATERIALS_SHEEN: `KHR_materials_sheen`,
    KHR_MATERIALS_SPECULAR: `KHR_materials_specular`,
    KHR_MATERIALS_TRANSMISSION: `KHR_materials_transmission`,
    KHR_MATERIALS_IRIDESCENCE: `KHR_materials_iridescence`,
    KHR_MATERIALS_ANISOTROPY: `KHR_materials_anisotropy`,
    KHR_MATERIALS_UNLIT: `KHR_materials_unlit`,
    KHR_MATERIALS_VOLUME: `KHR_materials_volume`,
    KHR_TEXTURE_BASISU: `KHR_texture_basisu`,
    KHR_TEXTURE_TRANSFORM: `KHR_texture_transform`,
    KHR_MESH_QUANTIZATION: `KHR_mesh_quantization`,
    KHR_MATERIALS_EMISSIVE_STRENGTH: `KHR_materials_emissive_strength`,
    EXT_MATERIALS_BUMP: `EXT_materials_bump`,
    EXT_TEXTURE_WEBP: `EXT_texture_webp`,
    EXT_TEXTURE_AVIF: `EXT_texture_avif`,
    EXT_MESHOPT_COMPRESSION: `EXT_meshopt_compression`,
    EXT_MESH_GPU_INSTANCING: `EXT_mesh_gpu_instancing`,
  },
  Ee = class {
    constructor(e) {
      ((this.parser = e),
        (this.name = R.KHR_LIGHTS_PUNCTUAL),
        (this.cache = { refs: {}, uses: {} }));
    }
    _markDefs() {
      let e = this.parser,
        t = this.parser.json.nodes || [];
      for (let n = 0, r = t.length; n < r; n++) {
        let r = t[n];
        r.extensions &&
          r.extensions[this.name] &&
          r.extensions[this.name].light !== void 0 &&
          e._addNodeRef(this.cache, r.extensions[this.name].light);
      }
    }
    _loadLight(e) {
      let t = this.parser,
        n = `light:` + e,
        r = t.cache.get(n);
      if (r) return r;
      let i = t.json,
        a = (((i.extensions && i.extensions[this.name]) || {}).lights || [])[e],
        o,
        s = new I(16777215);
      a.color !== void 0 && s.setRGB(a.color[0], a.color[1], a.color[2], v);
      let c = a.range === void 0 ? 0 : a.range;
      switch (a.type) {
        case `directional`:
          ((o = new ne(s)), o.target.position.set(0, 0, -1), o.add(o.target));
          break;
        case `point`:
          ((o = new re(s)), (o.distance = c));
          break;
        case `spot`:
          ((o = new p(s)),
            (o.distance = c),
            (a.spot = a.spot || {}),
            (a.spot.innerConeAngle =
              a.spot.innerConeAngle === void 0 ? 0 : a.spot.innerConeAngle),
            (a.spot.outerConeAngle =
              a.spot.outerConeAngle === void 0
                ? Math.PI / 4
                : a.spot.outerConeAngle),
            (o.angle = a.spot.outerConeAngle),
            (o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle),
            o.target.position.set(0, 0, -1),
            o.add(o.target));
          break;
        default:
          throw Error(`THREE.GLTFLoader: Unexpected light type: ` + a.type);
      }
      return (
        o.position.set(0, 0, 0),
        X(o, a),
        a.intensity !== void 0 && (o.intensity = a.intensity),
        (o.name = t.createUniqueName(a.name || `light_` + e)),
        (r = Promise.resolve(o)),
        t.cache.add(n, r),
        r
      );
    }
    getDependency(e, t) {
      if (e === `light`) return this._loadLight(t);
    }
    createNodeAttachment(e) {
      let t = this,
        n = this.parser,
        r = n.json.nodes[e],
        i = ((r.extensions && r.extensions[this.name]) || {}).light;
      return i === void 0
        ? null
        : this._loadLight(i).then(function (e) {
            return n._getNodeRef(t.cache, i, e);
          });
    }
  },
  De = class {
    constructor() {
      this.name = R.KHR_MATERIALS_UNLIT;
    }
    getMaterialType() {
      return w;
    }
    extendParams(e, t, n) {
      let r = [];
      ((e.color = new I(1, 1, 1)), (e.opacity = 1));
      let i = t.pbrMetallicRoughness;
      if (i) {
        if (Array.isArray(i.baseColorFactor)) {
          let t = i.baseColorFactor;
          (e.color.setRGB(t[0], t[1], t[2], v), (e.opacity = t[3]));
        }
        i.baseColorTexture !== void 0 &&
          r.push(n.assignTexture(e, `map`, i.baseColorTexture, y));
      }
      return Promise.all(r);
    }
  },
  Oe = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_EMISSIVE_STRENGTH));
    }
    extendMaterialParams(e, t) {
      let n = this.parser.json.materials[e];
      if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
      let r = n.extensions[this.name].emissiveStrength;
      return (r !== void 0 && (t.emissiveIntensity = r), Promise.resolve());
    }
  },
  ke = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_CLEARCOAT));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [],
        a = r.extensions[this.name];
      if (
        (a.clearcoatFactor !== void 0 && (t.clearcoat = a.clearcoatFactor),
        a.clearcoatTexture !== void 0 &&
          i.push(n.assignTexture(t, `clearcoatMap`, a.clearcoatTexture)),
        a.clearcoatRoughnessFactor !== void 0 &&
          (t.clearcoatRoughness = a.clearcoatRoughnessFactor),
        a.clearcoatRoughnessTexture !== void 0 &&
          i.push(
            n.assignTexture(
              t,
              `clearcoatRoughnessMap`,
              a.clearcoatRoughnessTexture,
            ),
          ),
        a.clearcoatNormalTexture !== void 0 &&
          (i.push(
            n.assignTexture(t, `clearcoatNormalMap`, a.clearcoatNormalTexture),
          ),
          a.clearcoatNormalTexture.scale !== void 0))
      ) {
        let e = a.clearcoatNormalTexture.scale;
        t.clearcoatNormalScale = new E(e, e);
      }
      return Promise.all(i);
    }
  },
  Ae = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_DISPERSION));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser.json.materials[e];
      if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
      let r = n.extensions[this.name];
      return (
        (t.dispersion = r.dispersion === void 0 ? 0 : r.dispersion),
        Promise.resolve()
      );
    }
  },
  je = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_IRIDESCENCE));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [],
        a = r.extensions[this.name];
      return (
        a.iridescenceFactor !== void 0 && (t.iridescence = a.iridescenceFactor),
        a.iridescenceTexture !== void 0 &&
          i.push(n.assignTexture(t, `iridescenceMap`, a.iridescenceTexture)),
        a.iridescenceIor !== void 0 && (t.iridescenceIOR = a.iridescenceIor),
        t.iridescenceThicknessRange === void 0 &&
          (t.iridescenceThicknessRange = [100, 400]),
        a.iridescenceThicknessMinimum !== void 0 &&
          (t.iridescenceThicknessRange[0] = a.iridescenceThicknessMinimum),
        a.iridescenceThicknessMaximum !== void 0 &&
          (t.iridescenceThicknessRange[1] = a.iridescenceThicknessMaximum),
        a.iridescenceThicknessTexture !== void 0 &&
          i.push(
            n.assignTexture(
              t,
              `iridescenceThicknessMap`,
              a.iridescenceThicknessTexture,
            ),
          ),
        Promise.all(i)
      );
    }
  },
  Me = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_SHEEN));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [];
      ((t.sheenColor = new I(0, 0, 0)), (t.sheenRoughness = 0), (t.sheen = 1));
      let a = r.extensions[this.name];
      if (a.sheenColorFactor !== void 0) {
        let e = a.sheenColorFactor;
        t.sheenColor.setRGB(e[0], e[1], e[2], v);
      }
      return (
        a.sheenRoughnessFactor !== void 0 &&
          (t.sheenRoughness = a.sheenRoughnessFactor),
        a.sheenColorTexture !== void 0 &&
          i.push(n.assignTexture(t, `sheenColorMap`, a.sheenColorTexture, y)),
        a.sheenRoughnessTexture !== void 0 &&
          i.push(
            n.assignTexture(t, `sheenRoughnessMap`, a.sheenRoughnessTexture),
          ),
        Promise.all(i)
      );
    }
  },
  Ne = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_TRANSMISSION));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [],
        a = r.extensions[this.name];
      return (
        a.transmissionFactor !== void 0 &&
          (t.transmission = a.transmissionFactor),
        a.transmissionTexture !== void 0 &&
          i.push(n.assignTexture(t, `transmissionMap`, a.transmissionTexture)),
        Promise.all(i)
      );
    }
  },
  Pe = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_VOLUME));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [],
        a = r.extensions[this.name];
      ((t.thickness = a.thicknessFactor === void 0 ? 0 : a.thicknessFactor),
        a.thicknessTexture !== void 0 &&
          i.push(n.assignTexture(t, `thicknessMap`, a.thicknessTexture)),
        (t.attenuationDistance = a.attenuationDistance || 1 / 0));
      let o = a.attenuationColor || [1, 1, 1];
      return (
        (t.attenuationColor = new I().setRGB(o[0], o[1], o[2], v)),
        Promise.all(i)
      );
    }
  },
  Fe = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_IOR));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser.json.materials[e];
      if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
      let r = n.extensions[this.name];
      return ((t.ior = r.ior === void 0 ? 1.5 : r.ior), Promise.resolve());
    }
  },
  Ie = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_SPECULAR));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [],
        a = r.extensions[this.name];
      ((t.specularIntensity =
        a.specularFactor === void 0 ? 1 : a.specularFactor),
        a.specularTexture !== void 0 &&
          i.push(
            n.assignTexture(t, `specularIntensityMap`, a.specularTexture),
          ));
      let o = a.specularColorFactor || [1, 1, 1];
      return (
        (t.specularColor = new I().setRGB(o[0], o[1], o[2], v)),
        a.specularColorTexture !== void 0 &&
          i.push(
            n.assignTexture(t, `specularColorMap`, a.specularColorTexture, y),
          ),
        Promise.all(i)
      );
    }
  },
  Le = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.EXT_MATERIALS_BUMP));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [],
        a = r.extensions[this.name];
      return (
        (t.bumpScale = a.bumpFactor === void 0 ? 1 : a.bumpFactor),
        a.bumpTexture !== void 0 &&
          i.push(n.assignTexture(t, `bumpMap`, a.bumpTexture)),
        Promise.all(i)
      );
    }
  },
  Re = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_MATERIALS_ANISOTROPY));
    }
    getMaterialType(e) {
      let t = this.parser.json.materials[e];
      return !t.extensions || !t.extensions[this.name] ? null : k;
    }
    extendMaterialParams(e, t) {
      let n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      let i = [],
        a = r.extensions[this.name];
      return (
        a.anisotropyStrength !== void 0 &&
          (t.anisotropy = a.anisotropyStrength),
        a.anisotropyRotation !== void 0 &&
          (t.anisotropyRotation = a.anisotropyRotation),
        a.anisotropyTexture !== void 0 &&
          i.push(n.assignTexture(t, `anisotropyMap`, a.anisotropyTexture)),
        Promise.all(i)
      );
    }
  },
  ze = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.KHR_TEXTURE_BASISU));
    }
    loadTexture(e) {
      let t = this.parser,
        n = t.json,
        r = n.textures[e];
      if (!r.extensions || !r.extensions[this.name]) return null;
      let i = r.extensions[this.name],
        a = t.options.ktx2Loader;
      if (!a) {
        if (
          n.extensionsRequired &&
          n.extensionsRequired.indexOf(this.name) >= 0
        )
          throw Error(
            `THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`,
          );
        return null;
      }
      return t.loadTextureImage(e, i.source, a);
    }
  },
  Be = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.EXT_TEXTURE_WEBP));
    }
    loadTexture(e) {
      let t = this.name,
        n = this.parser,
        r = n.json,
        i = r.textures[e];
      if (!i.extensions || !i.extensions[t]) return null;
      let a = i.extensions[t],
        o = r.images[a.source],
        s = n.textureLoader;
      if (o.uri) {
        let e = n.options.manager.getHandler(o.uri);
        e !== null && (s = e);
      }
      return n.loadTextureImage(e, a.source, s);
    }
  },
  Ve = class {
    constructor(e) {
      ((this.parser = e), (this.name = R.EXT_TEXTURE_AVIF));
    }
    loadTexture(e) {
      let t = this.name,
        n = this.parser,
        r = n.json,
        i = r.textures[e];
      if (!i.extensions || !i.extensions[t]) return null;
      let a = i.extensions[t],
        o = r.images[a.source],
        s = n.textureLoader;
      if (o.uri) {
        let e = n.options.manager.getHandler(o.uri);
        e !== null && (s = e);
      }
      return n.loadTextureImage(e, a.source, s);
    }
  },
  He = class {
    constructor(e) {
      ((this.name = R.EXT_MESHOPT_COMPRESSION), (this.parser = e));
    }
    loadBufferView(e) {
      let t = this.parser.json,
        n = t.bufferViews[e];
      if (n.extensions && n.extensions[this.name]) {
        let e = n.extensions[this.name],
          r = this.parser.getDependency(`buffer`, e.buffer),
          i = this.parser.options.meshoptDecoder;
        if (!i || !i.supported) {
          if (
            t.extensionsRequired &&
            t.extensionsRequired.indexOf(this.name) >= 0
          )
            throw Error(
              `THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`,
            );
          return null;
        }
        return r.then(function (t) {
          let n = e.byteOffset || 0,
            r = e.byteLength || 0,
            a = e.count,
            o = e.byteStride,
            s = new Uint8Array(t, n, r);
          return i.decodeGltfBufferAsync
            ? i
                .decodeGltfBufferAsync(a, o, s, e.mode, e.filter)
                .then(function (e) {
                  return e.buffer;
                })
            : i.ready.then(function () {
                let t = new ArrayBuffer(a * o);
                return (
                  i.decodeGltfBuffer(
                    new Uint8Array(t),
                    a,
                    o,
                    s,
                    e.mode,
                    e.filter,
                  ),
                  t
                );
              });
        });
      } else return null;
    }
  },
  Ue = class {
    constructor(e) {
      ((this.name = R.EXT_MESH_GPU_INSTANCING), (this.parser = e));
    }
    createNodeMesh(e) {
      let t = this.parser.json,
        r = t.nodes[e];
      if (!r.extensions || !r.extensions[this.name] || r.mesh === void 0)
        return null;
      let i = t.meshes[r.mesh];
      for (let e of i.primitives)
        if (
          e.mode !== V.TRIANGLES &&
          e.mode !== V.TRIANGLE_STRIP &&
          e.mode !== V.TRIANGLE_FAN &&
          e.mode !== void 0
        )
          return null;
      let a = r.extensions[this.name].attributes,
        o = [],
        s = {};
      for (let e in a)
        o.push(
          this.parser
            .getDependency(`accessor`, a[e])
            .then((t) => ((s[e] = t), s[e])),
        );
      return o.length < 1
        ? null
        : (o.push(this.parser.createNodeMesh(e)),
          Promise.all(o).then((e) => {
            let t = e.pop(),
              r = t.isGroup ? t.children : [t],
              i = e[0].count,
              a = [];
            for (let e of r) {
              let t = new M(),
                r = new S(),
                o = new n(),
                c = new S(1, 1, 1),
                l = new ee(e.geometry, e.material, i);
              for (let e = 0; e < i; e++)
                (s.TRANSLATION && r.fromBufferAttribute(s.TRANSLATION, e),
                  s.ROTATION && o.fromBufferAttribute(s.ROTATION, e),
                  s.SCALE && c.fromBufferAttribute(s.SCALE, e),
                  l.setMatrixAt(e, t.compose(r, o, c)));
              for (let t in s)
                if (t === `_COLOR_0`) {
                  let e = s[t];
                  l.instanceColor = new m(e.array, e.itemSize, e.normalized);
                } else
                  t !== `TRANSLATION` &&
                    t !== `ROTATION` &&
                    t !== `SCALE` &&
                    e.geometry.setAttribute(t, s[t]);
              (F.prototype.copy.call(l, e),
                this.parser.assignFinalMaterial(l),
                a.push(l));
            }
            return t.isGroup ? (t.clear(), t.add(...a), t) : a[0];
          }));
    }
  },
  z = `glTF`,
  B = 12,
  We = { JSON: 1313821514, BIN: 5130562 },
  Ge = class {
    constructor(e) {
      ((this.name = R.KHR_BINARY_GLTF),
        (this.content = null),
        (this.body = null));
      let t = new DataView(e, 0, B),
        n = new TextDecoder();
      if (
        ((this.header = {
          magic: n.decode(new Uint8Array(e.slice(0, 4))),
          version: t.getUint32(4, !0),
          length: t.getUint32(8, !0),
        }),
        this.header.magic !== z)
      )
        throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);
      if (this.header.version < 2)
        throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);
      let r = this.header.length - B,
        i = new DataView(e, B),
        a = 0;
      for (; a < r;) {
        let t = i.getUint32(a, !0);
        a += 4;
        let r = i.getUint32(a, !0);
        if (((a += 4), r === We.JSON)) {
          let r = new Uint8Array(e, B + a, t);
          this.content = n.decode(r);
        } else if (r === We.BIN) {
          let n = B + a;
          this.body = e.slice(n, n + t);
        }
        a += t;
      }
      if (this.content === null)
        throw Error(`THREE.GLTFLoader: JSON content not found.`);
    }
  },
  Ke = class {
    constructor(e, t) {
      if (!t)
        throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);
      ((this.name = R.KHR_DRACO_MESH_COMPRESSION),
        (this.json = e),
        (this.dracoLoader = t),
        this.dracoLoader.preload());
    }
    decodePrimitive(e, t) {
      let n = this.json,
        r = this.dracoLoader,
        i = e.extensions[this.name].bufferView,
        a = e.extensions[this.name].attributes,
        o = {},
        s = {},
        c = {};
      for (let e in a) {
        let t = K[e] || e.toLowerCase();
        o[t] = a[e];
      }
      for (let t in e.attributes) {
        let r = K[t] || t.toLowerCase();
        if (a[t] !== void 0) {
          let i = n.accessors[e.attributes[t]];
          ((c[r] = H[i.componentType].name), (s[r] = i.normalized === !0));
        }
      }
      return t.getDependency(`bufferView`, i).then(function (e) {
        return new Promise(function (t, n) {
          r.decodeDracoFile(
            e,
            function (e) {
              for (let t in e.attributes) {
                let n = e.attributes[t],
                  r = s[t];
                r !== void 0 && (n.normalized = r);
              }
              t(e);
            },
            o,
            c,
            v,
            n,
          );
        });
      });
    }
  },
  qe = class {
    constructor() {
      this.name = R.KHR_TEXTURE_TRANSFORM;
    }
    extendTexture(e, t) {
      return (t.texCoord === void 0 || t.texCoord === e.channel) &&
        t.offset === void 0 &&
        t.rotation === void 0 &&
        t.scale === void 0
        ? e
        : ((e = e.clone()),
          t.texCoord !== void 0 && (e.channel = t.texCoord),
          t.offset !== void 0 && e.offset.fromArray(t.offset),
          t.rotation !== void 0 && (e.rotation = t.rotation),
          t.scale !== void 0 && e.repeat.fromArray(t.scale),
          (e.needsUpdate = !0),
          e);
    }
  },
  Je = class {
    constructor() {
      this.name = R.KHR_MESH_QUANTIZATION;
    }
  },
  Ye = class extends ae {
    constructor(e, t, n, r) {
      super(e, t, n, r);
    }
    copySampleValue_(e) {
      let t = this.resultBuffer,
        n = this.sampleValues,
        r = this.valueSize,
        i = e * r * 3 + r;
      for (let e = 0; e !== r; e++) t[e] = n[i + e];
      return t;
    }
    interpolate_(e, t, n, r) {
      let i = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        s = o * 2,
        c = o * 3,
        l = r - t,
        u = (n - t) / l,
        d = u * u,
        f = d * u,
        p = e * c,
        m = p - c,
        h = -2 * f + 3 * d,
        g = f - d,
        _ = 1 - h,
        v = g - d + u;
      for (let e = 0; e !== o; e++) {
        let t = a[m + e + o],
          n = a[m + e + s] * l,
          r = a[p + e + o],
          c = a[p + e] * l;
        i[e] = _ * t + v * n + h * r + g * c;
      }
      return i;
    }
  },
  Xe = new n(),
  Ze = class extends Ye {
    interpolate_(e, t, n, r) {
      let i = super.interpolate_(e, t, n, r);
      return (Xe.fromArray(i).normalize().toArray(i), i);
    }
  },
  V = {
    FLOAT: 5126,
    FLOAT_MAT3: 35675,
    FLOAT_MAT4: 35676,
    FLOAT_VEC2: 35664,
    FLOAT_VEC3: 35665,
    FLOAT_VEC4: 35666,
    LINEAR: 9729,
    REPEAT: 10497,
    SAMPLER_2D: 35678,
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6,
    UNSIGNED_BYTE: 5121,
    UNSIGNED_SHORT: 5123,
  },
  H = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  },
  U = { 9728: he, 9729: ce, 9984: ge, 9985: ue, 9986: ve, 9987: se },
  W = { 33071: de, 33648: me, 10497: h },
  G = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 },
  K = {
    POSITION: `position`,
    NORMAL: `normal`,
    TANGENT: `tangent`,
    TEXCOORD_0: `uv`,
    TEXCOORD_1: `uv1`,
    TEXCOORD_2: `uv2`,
    TEXCOORD_3: `uv3`,
    COLOR_0: `color`,
    WEIGHTS_0: `skinWeight`,
    JOINTS_0: `skinIndex`,
  },
  q = {
    scale: `scale`,
    translation: `position`,
    rotation: `quaternion`,
    weights: `morphTargetInfluences`,
  },
  Qe = { CUBICSPLINE: void 0, LINEAR: b, STEP: s },
  J = { OPAQUE: `OPAQUE`, MASK: `MASK`, BLEND: `BLEND` };
function $e(e) {
  return (
    e.DefaultMaterial === void 0 &&
      (e.DefaultMaterial = new P({
        color: 16777215,
        emissive: 0,
        metalness: 1,
        roughness: 1,
        transparent: !1,
        depthTest: !0,
        side: 0,
      })),
    e.DefaultMaterial
  );
}
function Y(e, t, n) {
  for (let r in n.extensions)
    e[r] === void 0 &&
      ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}),
      (t.userData.gltfExtensions[r] = n.extensions[r]));
}
function X(e, t) {
  t.extras !== void 0 &&
    (typeof t.extras == `object`
      ? Object.assign(e.userData, t.extras)
      : console.warn(
          `THREE.GLTFLoader: Ignoring primitive type .extras, ` + t.extras,
        ));
}
function et(e, t, n) {
  let r = !1,
    i = !1,
    a = !1;
  for (let e = 0, n = t.length; e < n; e++) {
    let n = t[e];
    if (
      (n.POSITION !== void 0 && (r = !0),
      n.NORMAL !== void 0 && (i = !0),
      n.COLOR_0 !== void 0 && (a = !0),
      r && i && a)
    )
      break;
  }
  if (!r && !i && !a) return Promise.resolve(e);
  let o = [],
    s = [],
    c = [];
  for (let l = 0, u = t.length; l < u; l++) {
    let u = t[l];
    if (r) {
      let t =
        u.POSITION === void 0
          ? e.attributes.position
          : n.getDependency(`accessor`, u.POSITION);
      o.push(t);
    }
    if (i) {
      let t =
        u.NORMAL === void 0
          ? e.attributes.normal
          : n.getDependency(`accessor`, u.NORMAL);
      s.push(t);
    }
    if (a) {
      let t =
        u.COLOR_0 === void 0
          ? e.attributes.color
          : n.getDependency(`accessor`, u.COLOR_0);
      c.push(t);
    }
  }
  return Promise.all([Promise.all(o), Promise.all(s), Promise.all(c)]).then(
    function (t) {
      let n = t[0],
        o = t[1],
        s = t[2];
      return (
        r && (e.morphAttributes.position = n),
        i && (e.morphAttributes.normal = o),
        a && (e.morphAttributes.color = s),
        (e.morphTargetsRelative = !0),
        e
      );
    },
  );
}
function tt(e, t) {
  if ((e.updateMorphTargets(), t.weights !== void 0))
    for (let n = 0, r = t.weights.length; n < r; n++)
      e.morphTargetInfluences[n] = t.weights[n];
  if (t.extras && Array.isArray(t.extras.targetNames)) {
    let n = t.extras.targetNames;
    if (e.morphTargetInfluences.length === n.length) {
      e.morphTargetDictionary = {};
      for (let t = 0, r = n.length; t < r; t++)
        e.morphTargetDictionary[n[t]] = t;
    } else
      console.warn(
        `THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`,
      );
  }
}
function nt(e) {
  let t,
    n = e.extensions && e.extensions[R.KHR_DRACO_MESH_COMPRESSION];
  if (
    ((t = n
      ? `draco:` + n.bufferView + `:` + n.indices + `:` + Z(n.attributes)
      : e.indices + `:` + Z(e.attributes) + `:` + e.mode),
    e.targets !== void 0)
  )
    for (let n = 0, r = e.targets.length; n < r; n++)
      t += `:` + Z(e.targets[n]);
  return t;
}
function Z(e) {
  let t = ``,
    n = Object.keys(e).sort();
  for (let r = 0, i = n.length; r < i; r++) t += n[r] + `:` + e[n[r]] + `;`;
  return t;
}
function Q(e) {
  switch (e) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw Error(
        `THREE.GLTFLoader: Unsupported normalized accessor component type.`,
      );
  }
}
function rt(e) {
  return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0
    ? `image/jpeg`
    : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0
      ? `image/webp`
      : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0
        ? `image/ktx2`
        : `image/png`;
}
var it = new M(),
  at = class {
    constructor(e = {}, n = {}) {
      ((this.json = e),
        (this.extensions = {}),
        (this.plugins = {}),
        (this.options = n),
        (this.cache = new Te()),
        (this.associations = new Map()),
        (this.primitiveCache = {}),
        (this.nodeCache = {}),
        (this.meshCache = { refs: {}, uses: {} }),
        (this.cameraCache = { refs: {}, uses: {} }),
        (this.lightCache = { refs: {}, uses: {} }),
        (this.sourceCache = {}),
        (this.textureCache = {}),
        (this.nodeNamesUsed = {}));
      let r = !1,
        i = -1,
        a = !1,
        o = -1;
      if (typeof navigator < `u`) {
        let e = navigator.userAgent;
        r = /^((?!chrome|android).)*safari/i.test(e) === !0;
        let t = e.match(/Version\/(\d+)/);
        ((i = r && t ? parseInt(t[1], 10) : -1),
          (a = e.indexOf(`Firefox`) > -1),
          (o = a ? e.match(/Firefox\/([0-9]+)\./)[1] : -1));
      }
      (typeof createImageBitmap > `u` || (r && i < 17) || (a && o < 98)
        ? (this.textureLoader = new le(this.options.manager))
        : (this.textureLoader = new l(this.options.manager)),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        (this.fileLoader = new t(this.options.manager)),
        this.fileLoader.setResponseType(`arraybuffer`),
        this.options.crossOrigin === `use-credentials` &&
          this.fileLoader.setWithCredentials(!0));
    }
    setExtensions(e) {
      this.extensions = e;
    }
    setPlugins(e) {
      this.plugins = e;
    }
    parse(e, t) {
      let n = this,
        r = this.json,
        i = this.extensions;
      (this.cache.removeAll(),
        (this.nodeCache = {}),
        this._invokeAll(function (e) {
          return e._markDefs && e._markDefs();
        }),
        Promise.all(
          this._invokeAll(function (e) {
            return e.beforeRoot && e.beforeRoot();
          }),
        )
          .then(function () {
            return Promise.all([
              n.getDependencies(`scene`),
              n.getDependencies(`animation`),
              n.getDependencies(`camera`),
            ]);
          })
          .then(function (t) {
            let a = {
              scene: t[0][r.scene || 0],
              scenes: t[0],
              animations: t[1],
              cameras: t[2],
              asset: r.asset,
              parser: n,
              userData: {},
            };
            return (
              Y(i, a, r),
              X(a, r),
              Promise.all(
                n._invokeAll(function (e) {
                  return e.afterRoot && e.afterRoot(a);
                }),
              ).then(function () {
                for (let e of a.scenes) e.updateMatrixWorld();
                e(a);
              })
            );
          })
          .catch(t));
    }
    _markDefs() {
      let e = this.json.nodes || [],
        t = this.json.skins || [],
        n = this.json.meshes || [];
      for (let n = 0, r = t.length; n < r; n++) {
        let r = t[n].joints;
        for (let t = 0, n = r.length; t < n; t++) e[r[t]].isBone = !0;
      }
      for (let t = 0, r = e.length; t < r; t++) {
        let r = e[t];
        (r.mesh !== void 0 &&
          (this._addNodeRef(this.meshCache, r.mesh),
          r.skin !== void 0 && (n[r.mesh].isSkinnedMesh = !0)),
          r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera));
      }
    }
    _addNodeRef(e, t) {
      t !== void 0 &&
        (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
    }
    _getNodeRef(e, t, n) {
      if (e.refs[t] <= 1) return n;
      let r = n.clone(),
        i = (e, t) => {
          let n = this.associations.get(e);
          n != null && this.associations.set(t, n);
          for (let [n, r] of e.children.entries()) i(r, t.children[n]);
        };
      return (i(n, r), (r.name += `_instance_` + e.uses[t]++), r);
    }
    _invokeOne(e) {
      let t = Object.values(this.plugins);
      t.push(this);
      for (let n = 0; n < t.length; n++) {
        let r = e(t[n]);
        if (r) return r;
      }
      return null;
    }
    _invokeAll(e) {
      let t = Object.values(this.plugins);
      t.unshift(this);
      let n = [];
      for (let r = 0; r < t.length; r++) {
        let i = e(t[r]);
        i && n.push(i);
      }
      return n;
    }
    getDependency(e, t) {
      let n = e + `:` + t,
        r = this.cache.get(n);
      if (!r) {
        switch (e) {
          case `scene`:
            r = this.loadScene(t);
            break;
          case `node`:
            r = this._invokeOne(function (e) {
              return e.loadNode && e.loadNode(t);
            });
            break;
          case `mesh`:
            r = this._invokeOne(function (e) {
              return e.loadMesh && e.loadMesh(t);
            });
            break;
          case `accessor`:
            r = this.loadAccessor(t);
            break;
          case `bufferView`:
            r = this._invokeOne(function (e) {
              return e.loadBufferView && e.loadBufferView(t);
            });
            break;
          case `buffer`:
            r = this.loadBuffer(t);
            break;
          case `material`:
            r = this._invokeOne(function (e) {
              return e.loadMaterial && e.loadMaterial(t);
            });
            break;
          case `texture`:
            r = this._invokeOne(function (e) {
              return e.loadTexture && e.loadTexture(t);
            });
            break;
          case `skin`:
            r = this.loadSkin(t);
            break;
          case `animation`:
            r = this._invokeOne(function (e) {
              return e.loadAnimation && e.loadAnimation(t);
            });
            break;
          case `camera`:
            r = this.loadCamera(t);
            break;
          default:
            if (
              ((r = this._invokeOne(function (n) {
                return n != this && n.getDependency && n.getDependency(e, t);
              })),
              !r)
            )
              throw Error(`Unknown type: ` + e);
            break;
        }
        this.cache.add(n, r);
      }
      return r;
    }
    getDependencies(e) {
      let t = this.cache.get(e);
      if (!t) {
        let n = this,
          r = this.json[e + (e === `mesh` ? `es` : `s`)] || [];
        ((t = Promise.all(
          r.map(function (t, r) {
            return n.getDependency(e, r);
          }),
        )),
          this.cache.add(e, t));
      }
      return t;
    }
    loadBuffer(e) {
      let t = this.json.buffers[e],
        n = this.fileLoader;
      if (t.type && t.type !== `arraybuffer`)
        throw Error(
          `THREE.GLTFLoader: ` + t.type + ` buffer type is not supported.`,
        );
      if (t.uri === void 0 && e === 0)
        return Promise.resolve(this.extensions[R.KHR_BINARY_GLTF].body);
      let r = this.options;
      return new Promise(function (e, i) {
        n.load(T.resolveURL(t.uri, r.path), e, void 0, function () {
          i(Error(`THREE.GLTFLoader: Failed to load buffer "` + t.uri + `".`));
        });
      });
    }
    loadBufferView(e) {
      let t = this.json.bufferViews[e];
      return this.getDependency(`buffer`, t.buffer).then(function (e) {
        let n = t.byteLength || 0,
          r = t.byteOffset || 0;
        return e.slice(r, r + n);
      });
    }
    loadAccessor(e) {
      let t = this,
        n = this.json,
        i = this.json.accessors[e];
      if (i.bufferView === void 0 && i.sparse === void 0) {
        let e = G[i.type],
          t = H[i.componentType],
          n = i.normalized === !0,
          r = new t(i.count * e);
        return Promise.resolve(new N(r, e, n));
      }
      let a = [];
      return (
        i.bufferView === void 0
          ? a.push(null)
          : a.push(this.getDependency(`bufferView`, i.bufferView)),
        i.sparse !== void 0 &&
          (a.push(
            this.getDependency(`bufferView`, i.sparse.indices.bufferView),
          ),
          a.push(this.getDependency(`bufferView`, i.sparse.values.bufferView))),
        Promise.all(a).then(function (e) {
          let a = e[0],
            o = G[i.type],
            s = H[i.componentType],
            c = s.BYTES_PER_ELEMENT,
            l = c * o,
            u = i.byteOffset || 0,
            d =
              i.bufferView === void 0
                ? void 0
                : n.bufferViews[i.bufferView].byteStride,
            f = i.normalized === !0,
            p,
            m;
          if (d && d !== l) {
            let e = Math.floor(u / d),
              n =
                `InterleavedBuffer:` +
                i.bufferView +
                `:` +
                i.componentType +
                `:` +
                e +
                `:` +
                i.count,
              l = t.cache.get(n);
            (l ||
              ((p = new s(a, e * d, (i.count * d) / c)),
              (l = new Ce(p, d / c)),
              t.cache.add(n, l)),
              (m = new r(l, o, (u % d) / c, f)));
          } else
            ((p = a === null ? new s(i.count * o) : new s(a, u, i.count * o)),
              (m = new N(p, o, f)));
          if (i.sparse !== void 0) {
            let t = G.SCALAR,
              n = H[i.sparse.indices.componentType],
              r = i.sparse.indices.byteOffset || 0,
              c = i.sparse.values.byteOffset || 0,
              l = new n(e[1], r, i.sparse.count * t),
              u = new s(e[2], c, i.sparse.count * o);
            (a !== null &&
              (m = new N(m.array.slice(), m.itemSize, m.normalized)),
              (m.normalized = !1));
            for (let e = 0, t = l.length; e < t; e++) {
              let t = l[e];
              if (
                (m.setX(t, u[e * o]),
                o >= 2 && m.setY(t, u[e * o + 1]),
                o >= 3 && m.setZ(t, u[e * o + 2]),
                o >= 4 && m.setW(t, u[e * o + 3]),
                o >= 5)
              )
                throw Error(
                  `THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`,
                );
            }
            m.normalized = f;
          }
          return m;
        })
      );
    }
    loadTexture(e) {
      let t = this.json,
        n = this.options,
        r = t.textures[e].source,
        i = t.images[r],
        a = this.textureLoader;
      if (i.uri) {
        let e = n.manager.getHandler(i.uri);
        e !== null && (a = e);
      }
      return this.loadTextureImage(e, r, a);
    }
    loadTextureImage(e, t, n) {
      let r = this,
        i = this.json,
        a = i.textures[e],
        o = i.images[t],
        s = (o.uri || o.bufferView) + `:` + a.sampler;
      if (this.textureCache[s]) return this.textureCache[s];
      let c = this.loadImageSource(t, n)
        .then(function (t) {
          ((t.flipY = !1),
            (t.name = a.name || o.name || ``),
            t.name === `` &&
              typeof o.uri == `string` &&
              o.uri.startsWith(`data:image/`) === !1 &&
              (t.name = o.uri));
          let n = (i.samplers || {})[a.sampler] || {};
          return (
            (t.magFilter = U[n.magFilter] || 1006),
            (t.minFilter = U[n.minFilter] || 1008),
            (t.wrapS = W[n.wrapS] || 1e3),
            (t.wrapT = W[n.wrapT] || 1e3),
            (t.generateMipmaps =
              !t.isCompressedTexture &&
              t.minFilter !== 1003 &&
              t.minFilter !== 1006),
            r.associations.set(t, { textures: e }),
            t
          );
        })
        .catch(function () {
          return null;
        });
      return ((this.textureCache[s] = c), c);
    }
    loadImageSource(e, t) {
      let n = this,
        r = this.json,
        i = this.options;
      if (this.sourceCache[e] !== void 0)
        return this.sourceCache[e].then((e) => e.clone());
      let a = r.images[e],
        o = self.URL || self.webkitURL,
        s = a.uri || ``,
        c = !1;
      if (a.bufferView !== void 0)
        s = n.getDependency(`bufferView`, a.bufferView).then(function (e) {
          c = !0;
          let t = new Blob([e], { type: a.mimeType });
          return ((s = o.createObjectURL(t)), s);
        });
      else if (a.uri === void 0)
        throw Error(
          `THREE.GLTFLoader: Image ` + e + ` is missing URI and bufferView`,
        );
      let l = Promise.resolve(s)
        .then(function (e) {
          return new Promise(function (n, r) {
            let a = n;
            (t.isImageBitmapLoader === !0 &&
              (a = function (e) {
                let t = new d(e);
                ((t.needsUpdate = !0), n(t));
              }),
              t.load(T.resolveURL(e, i.path), a, void 0, r));
          });
        })
        .then(function (e) {
          return (
            c === !0 && o.revokeObjectURL(s),
            X(e, a),
            (e.userData.mimeType = a.mimeType || rt(a.uri)),
            e
          );
        })
        .catch(function (e) {
          throw (
            console.error(`THREE.GLTFLoader: Couldn't load texture`, s),
            e
          );
        });
      return ((this.sourceCache[e] = l), l);
    }
    assignTexture(e, t, n, r) {
      let i = this;
      return this.getDependency(`texture`, n.index).then(function (a) {
        if (!a) return null;
        if (
          (n.texCoord !== void 0 &&
            n.texCoord > 0 &&
            ((a = a.clone()), (a.channel = n.texCoord)),
          i.extensions[R.KHR_TEXTURE_TRANSFORM])
        ) {
          let e =
            n.extensions === void 0
              ? void 0
              : n.extensions[R.KHR_TEXTURE_TRANSFORM];
          if (e) {
            let t = i.associations.get(a);
            ((a = i.extensions[R.KHR_TEXTURE_TRANSFORM].extendTexture(a, e)),
              i.associations.set(a, t));
          }
        }
        return (r !== void 0 && (a.colorSpace = r), (e[t] = a), a);
      });
    }
    assignFinalMaterial(e) {
      let t = e.geometry,
        n = e.material,
        r = t.attributes.tangent === void 0,
        a = t.attributes.color !== void 0,
        o = t.attributes.normal === void 0;
      if (e.isPoints) {
        let e = `PointsMaterial:` + n.uuid,
          t = this.cache.get(e);
        (t ||
          ((t = new i()),
          D.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          (t.sizeAttenuation = !1),
          this.cache.add(e, t)),
          (n = t));
      } else if (e.isLine) {
        let e = `LineBasicMaterial:` + n.uuid,
          t = this.cache.get(e);
        (t ||
          ((t = new f()),
          D.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          this.cache.add(e, t)),
          (n = t));
      }
      if (r || a || o) {
        let e = `ClonedMaterial:` + n.uuid + `:`;
        (r && (e += `derivative-tangents:`),
          a && (e += `vertex-colors:`),
          o && (e += `flat-shading:`));
        let t = this.cache.get(e);
        (t ||
          ((t = n.clone()),
          a && (t.vertexColors = !0),
          o && (t.flatShading = !0),
          r &&
            (t.normalScale && (t.normalScale.y *= -1),
            t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)),
          this.cache.add(e, t),
          this.associations.set(t, this.associations.get(n))),
          (n = t));
      }
      e.material = n;
    }
    getMaterialType() {
      return P;
    }
    loadMaterial(e) {
      let t = this,
        n = this.json,
        r = this.extensions,
        i = n.materials[e],
        a,
        o = {},
        s = i.extensions || {},
        c = [];
      if (s[R.KHR_MATERIALS_UNLIT]) {
        let e = r[R.KHR_MATERIALS_UNLIT];
        ((a = e.getMaterialType()), c.push(e.extendParams(o, i, t)));
      } else {
        let n = i.pbrMetallicRoughness || {};
        if (
          ((o.color = new I(1, 1, 1)),
          (o.opacity = 1),
          Array.isArray(n.baseColorFactor))
        ) {
          let e = n.baseColorFactor;
          (o.color.setRGB(e[0], e[1], e[2], v), (o.opacity = e[3]));
        }
        (n.baseColorTexture !== void 0 &&
          c.push(t.assignTexture(o, `map`, n.baseColorTexture, y)),
          (o.metalness = n.metallicFactor === void 0 ? 1 : n.metallicFactor),
          (o.roughness = n.roughnessFactor === void 0 ? 1 : n.roughnessFactor),
          n.metallicRoughnessTexture !== void 0 &&
            (c.push(
              t.assignTexture(o, `metalnessMap`, n.metallicRoughnessTexture),
            ),
            c.push(
              t.assignTexture(o, `roughnessMap`, n.metallicRoughnessTexture),
            )),
          (a = this._invokeOne(function (t) {
            return t.getMaterialType && t.getMaterialType(e);
          })),
          c.push(
            Promise.all(
              this._invokeAll(function (t) {
                return t.extendMaterialParams && t.extendMaterialParams(e, o);
              }),
            ),
          ));
      }
      i.doubleSided === !0 && (o.side = 2);
      let l = i.alphaMode || J.OPAQUE;
      if (
        (l === J.BLEND
          ? ((o.transparent = !0), (o.depthWrite = !1))
          : ((o.transparent = !1),
            l === J.MASK &&
              (o.alphaTest = i.alphaCutoff === void 0 ? 0.5 : i.alphaCutoff)),
        i.normalTexture !== void 0 &&
          a !== w &&
          (c.push(t.assignTexture(o, `normalMap`, i.normalTexture)),
          (o.normalScale = new E(1, 1)),
          i.normalTexture.scale !== void 0))
      ) {
        let e = i.normalTexture.scale;
        o.normalScale.set(e, e);
      }
      if (
        (i.occlusionTexture !== void 0 &&
          a !== w &&
          (c.push(t.assignTexture(o, `aoMap`, i.occlusionTexture)),
          i.occlusionTexture.strength !== void 0 &&
            (o.aoMapIntensity = i.occlusionTexture.strength)),
        i.emissiveFactor !== void 0 && a !== w)
      ) {
        let e = i.emissiveFactor;
        o.emissive = new I().setRGB(e[0], e[1], e[2], v);
      }
      return (
        i.emissiveTexture !== void 0 &&
          a !== w &&
          c.push(t.assignTexture(o, `emissiveMap`, i.emissiveTexture, y)),
        Promise.all(c).then(function () {
          let n = new a(o);
          return (
            i.name && (n.name = i.name),
            X(n, i),
            t.associations.set(n, { materials: e }),
            i.extensions && Y(r, n, i),
            n
          );
        })
      );
    }
    createUniqueName(e) {
      let t = _.sanitizeNodeName(e || ``);
      return t in this.nodeNamesUsed
        ? t + `_` + ++this.nodeNamesUsed[t]
        : ((this.nodeNamesUsed[t] = 0), t);
    }
    loadGeometries(e) {
      let t = this,
        n = this.extensions,
        r = this.primitiveCache;
      function i(e) {
        return n[R.KHR_DRACO_MESH_COMPRESSION]
          .decodePrimitive(e, t)
          .then(function (n) {
            return st(n, e, t);
          });
      }
      let a = [];
      for (let n = 0, o = e.length; n < o; n++) {
        let o = e[n],
          s = nt(o),
          c = r[s];
        if (c) a.push(c.promise);
        else {
          let e;
          ((e =
            o.extensions && o.extensions[R.KHR_DRACO_MESH_COMPRESSION]
              ? i(o)
              : st(new A(), o, t)),
            (r[s] = { primitive: o, promise: e }),
            a.push(e));
        }
      }
      return Promise.all(a);
    }
    loadMesh(e) {
      let t = this,
        n = this.json,
        r = this.extensions,
        i = n.meshes[e],
        s = i.primitives,
        l = [];
      for (let e = 0, t = s.length; e < t; e++) {
        let t =
          s[e].material === void 0
            ? $e(this.cache)
            : this.getDependency(`material`, s[e].material);
        l.push(t);
      }
      return (
        l.push(t.loadGeometries(s)),
        Promise.all(l).then(function (n) {
          let l = n.slice(0, n.length - 1),
            d = n[n.length - 1],
            f = [];
          for (let n = 0, p = d.length; n < p; n++) {
            let p = d[n],
              m = s[n],
              h,
              g = l[n];
            if (
              m.mode === V.TRIANGLES ||
              m.mode === V.TRIANGLE_STRIP ||
              m.mode === V.TRIANGLE_FAN ||
              m.mode === void 0
            )
              ((h = i.isSkinnedMesh === !0 ? new c(p, g) : new be(p, g)),
                h.isSkinnedMesh === !0 && h.normalizeSkinWeights(),
                m.mode === V.TRIANGLE_STRIP
                  ? (h.geometry = L(h.geometry, 1))
                  : m.mode === V.TRIANGLE_FAN &&
                    (h.geometry = L(h.geometry, 2)));
            else if (m.mode === V.LINES) h = new u(p, g);
            else if (m.mode === V.LINE_STRIP) h = new o(p, g);
            else if (m.mode === V.LINE_LOOP) h = new ye(p, g);
            else if (m.mode === V.POINTS) h = new a(p, g);
            else
              throw Error(
                `THREE.GLTFLoader: Primitive mode unsupported: ` + m.mode,
              );
            (Object.keys(h.geometry.morphAttributes).length > 0 && tt(h, i),
              (h.name = t.createUniqueName(i.name || `mesh_` + e)),
              X(h, i),
              m.extensions && Y(r, h, m),
              t.assignFinalMaterial(h),
              f.push(h));
          }
          for (let n = 0, r = f.length; n < r; n++)
            t.associations.set(f[n], { meshes: e, primitives: n });
          if (f.length === 1) return (i.extensions && Y(r, f[0], i), f[0]);
          let p = new g();
          (i.extensions && Y(r, p, i), t.associations.set(p, { meshes: e }));
          for (let e = 0, t = f.length; e < t; e++) p.add(f[e]);
          return p;
        })
      );
    }
    loadCamera(e) {
      let t,
        n = this.json.cameras[e],
        r = n[n.type];
      if (!r) {
        console.warn(`THREE.GLTFLoader: Missing camera parameters.`);
        return;
      }
      return (
        n.type === `perspective`
          ? (t = new te(
              fe.radToDeg(r.yfov),
              r.aspectRatio || 1,
              r.znear || 1,
              r.zfar || 2e6,
            ))
          : n.type === `orthographic` &&
            (t = new Se(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)),
        n.name && (t.name = this.createUniqueName(n.name)),
        X(t, n),
        Promise.resolve(t)
      );
    }
    loadSkin(e) {
      let t = this.json.skins[e],
        n = [];
      for (let e = 0, r = t.joints.length; e < r; e++)
        n.push(this._loadNodeShallow(t.joints[e]));
      return (
        t.inverseBindMatrices === void 0
          ? n.push(null)
          : n.push(this.getDependency(`accessor`, t.inverseBindMatrices)),
        Promise.all(n).then(function (e) {
          let n = e.pop(),
            r = e,
            i = [],
            a = [];
          for (let e = 0, o = r.length; e < o; e++) {
            let o = r[e];
            if (o) {
              i.push(o);
              let t = new M();
              (n !== null && t.fromArray(n.array, e * 16), a.push(t));
            } else
              console.warn(
                `THREE.GLTFLoader: Joint "%s" could not be found.`,
                t.joints[e],
              );
          }
          return new oe(i, a);
        })
      );
    }
    loadAnimation(e) {
      let t = this.json,
        n = this,
        r = t.animations[e],
        i = r.name ? r.name : `animation_` + e,
        a = [],
        o = [],
        s = [],
        c = [],
        l = [];
      for (let e = 0, t = r.channels.length; e < t; e++) {
        let t = r.channels[e],
          n = r.samplers[t.sampler],
          i = t.target,
          u = i.node,
          d = r.parameters === void 0 ? n.input : r.parameters[n.input],
          f = r.parameters === void 0 ? n.output : r.parameters[n.output];
        i.node !== void 0 &&
          (a.push(this.getDependency(`node`, u)),
          o.push(this.getDependency(`accessor`, d)),
          s.push(this.getDependency(`accessor`, f)),
          c.push(n),
          l.push(i));
      }
      return Promise.all([
        Promise.all(a),
        Promise.all(o),
        Promise.all(s),
        Promise.all(c),
        Promise.all(l),
      ]).then(function (e) {
        let t = e[0],
          r = e[1],
          a = e[2],
          o = e[3],
          s = e[4],
          c = [];
        for (let e = 0, i = t.length; e < i; e++) {
          let i = t[e],
            l = r[e],
            u = a[e],
            d = o[e],
            f = s[e];
          if (i === void 0) continue;
          i.updateMatrix && i.updateMatrix();
          let p = n._createAnimationTracks(i, l, u, d, f);
          if (p) for (let e = 0; e < p.length; e++) c.push(p[e]);
        }
        return new _e(i, void 0, c);
      });
    }
    createNodeMesh(e) {
      let t = this.json,
        n = this,
        r = t.nodes[e];
      return r.mesh === void 0
        ? null
        : n.getDependency(`mesh`, r.mesh).then(function (e) {
            let t = n._getNodeRef(n.meshCache, r.mesh, e);
            return (
              r.weights !== void 0 &&
                t.traverse(function (e) {
                  if (e.isMesh)
                    for (let t = 0, n = r.weights.length; t < n; t++)
                      e.morphTargetInfluences[t] = r.weights[t];
                }),
              t
            );
          });
    }
    loadNode(e) {
      let t = this.json,
        n = this,
        r = t.nodes[e],
        i = n._loadNodeShallow(e),
        a = [],
        o = r.children || [];
      for (let e = 0, t = o.length; e < t; e++)
        a.push(n.getDependency(`node`, o[e]));
      let s =
        r.skin === void 0
          ? Promise.resolve(null)
          : n.getDependency(`skin`, r.skin);
      return Promise.all([i, Promise.all(a), s]).then(function (e) {
        let t = e[0],
          n = e[1],
          r = e[2];
        r !== null &&
          t.traverse(function (e) {
            e.isSkinnedMesh && e.bind(r, it);
          });
        for (let e = 0, r = n.length; e < r; e++) t.add(n[e]);
        return t;
      });
    }
    _loadNodeShallow(e) {
      let t = this.json,
        n = this.extensions,
        r = this;
      if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
      let i = t.nodes[e],
        a = i.name ? r.createUniqueName(i.name) : ``,
        o = [],
        s = r._invokeOne(function (t) {
          return t.createNodeMesh && t.createNodeMesh(e);
        });
      return (
        s && o.push(s),
        i.camera !== void 0 &&
          o.push(
            r.getDependency(`camera`, i.camera).then(function (e) {
              return r._getNodeRef(r.cameraCache, i.camera, e);
            }),
          ),
        r
          ._invokeAll(function (t) {
            return t.createNodeAttachment && t.createNodeAttachment(e);
          })
          .forEach(function (e) {
            o.push(e);
          }),
        (this.nodeCache[e] = Promise.all(o).then(function (t) {
          let o;
          if (
            ((o =
              i.isBone === !0
                ? new xe()
                : t.length > 1
                  ? new g()
                  : t.length === 1
                    ? t[0]
                    : new F()),
            o !== t[0])
          )
            for (let e = 0, n = t.length; e < n; e++) o.add(t[e]);
          if (
            (i.name && ((o.userData.name = i.name), (o.name = a)),
            X(o, i),
            i.extensions && Y(n, o, i),
            i.matrix !== void 0)
          ) {
            let e = new M();
            (e.fromArray(i.matrix), o.applyMatrix4(e));
          } else
            (i.translation !== void 0 && o.position.fromArray(i.translation),
              i.rotation !== void 0 && o.quaternion.fromArray(i.rotation),
              i.scale !== void 0 && o.scale.fromArray(i.scale));
          if (!r.associations.has(o)) r.associations.set(o, {});
          else if (i.mesh !== void 0 && r.meshCache.refs[i.mesh] > 1) {
            let e = r.associations.get(o);
            r.associations.set(o, { ...e });
          }
          return ((r.associations.get(o).nodes = e), o);
        })),
        this.nodeCache[e]
      );
    }
    loadScene(e) {
      let t = this.extensions,
        n = this.json.scenes[e],
        r = this,
        i = new g();
      (n.name && (i.name = r.createUniqueName(n.name)),
        X(i, n),
        n.extensions && Y(t, i, n));
      let a = n.nodes || [],
        o = [];
      for (let e = 0, t = a.length; e < t; e++)
        o.push(r.getDependency(`node`, a[e]));
      return Promise.all(o).then(function (e) {
        for (let t = 0, n = e.length; t < n; t++) i.add(e[t]);
        return (
          (r.associations = ((e) => {
            let t = new Map();
            for (let [e, n] of r.associations)
              (e instanceof D || e instanceof d) && t.set(e, n);
            return (
              e.traverse((e) => {
                let n = r.associations.get(e);
                n != null && t.set(e, n);
              }),
              t
            );
          })(i)),
          i
        );
      });
    }
    _createAnimationTracks(e, t, n, r, i) {
      let a = [],
        o = e.name ? e.name : e.uuid,
        s = [];
      q[i.path] === q.weights
        ? e.traverse(function (e) {
            e.morphTargetInfluences && s.push(e.name ? e.name : e.uuid);
          })
        : s.push(o);
      let c;
      switch (q[i.path]) {
        case q.weights:
          c = x;
          break;
        case q.rotation:
          c = O;
          break;
        case q.translation:
        case q.scale:
          c = j;
          break;
        default:
          switch (n.itemSize) {
            case 1:
              c = x;
              break;
            default:
              c = j;
              break;
          }
          break;
      }
      let l = r.interpolation === void 0 ? b : Qe[r.interpolation],
        u = this._getArrayFromAccessor(n);
      for (let e = 0, n = s.length; e < n; e++) {
        let n = new c(s[e] + `.` + q[i.path], t.array, u, l);
        (r.interpolation === `CUBICSPLINE` &&
          this._createCubicSplineTrackInterpolant(n),
          a.push(n));
      }
      return a;
    }
    _getArrayFromAccessor(e) {
      let t = e.array;
      if (e.normalized) {
        let e = Q(t.constructor),
          n = new Float32Array(t.length);
        for (let r = 0, i = t.length; r < i; r++) n[r] = t[r] * e;
        t = n;
      }
      return t;
    }
    _createCubicSplineTrackInterpolant(e) {
      ((e.createInterpolant = function (e) {
        return new (this instanceof O ? Ze : Ye)(
          this.times,
          this.values,
          this.getValueSize() / 3,
          e,
        );
      }),
        (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
    }
  };
function ot(e, t, n) {
  let r = t.attributes,
    i = new pe();
  if (r.POSITION !== void 0) {
    let e = n.json.accessors[r.POSITION],
      t = e.min,
      a = e.max;
    if (t !== void 0 && a !== void 0) {
      if (
        (i.set(new S(t[0], t[1], t[2]), new S(a[0], a[1], a[2])), e.normalized)
      ) {
        let t = Q(H[e.componentType]);
        (i.min.multiplyScalar(t), i.max.multiplyScalar(t));
      }
    } else {
      console.warn(
        `THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`,
      );
      return;
    }
  } else return;
  let a = t.targets;
  if (a !== void 0) {
    let e = new S(),
      t = new S();
    for (let r = 0, i = a.length; r < i; r++) {
      let i = a[r];
      if (i.POSITION !== void 0) {
        let r = n.json.accessors[i.POSITION],
          a = r.min,
          o = r.max;
        if (a !== void 0 && o !== void 0) {
          if (
            (t.setX(Math.max(Math.abs(a[0]), Math.abs(o[0]))),
            t.setY(Math.max(Math.abs(a[1]), Math.abs(o[1]))),
            t.setZ(Math.max(Math.abs(a[2]), Math.abs(o[2]))),
            r.normalized)
          ) {
            let e = Q(H[r.componentType]);
            t.multiplyScalar(e);
          }
          e.max(t);
        } else
          console.warn(
            `THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`,
          );
      }
    }
    i.expandByVector(e);
  }
  e.boundingBox = i;
  let o = new ie();
  (i.getCenter(o.center),
    (o.radius = i.min.distanceTo(i.max) / 2),
    (e.boundingSphere = o));
}
function st(e, t, n) {
  let r = t.attributes,
    i = [];
  function a(t, r) {
    return n.getDependency(`accessor`, t).then(function (t) {
      e.setAttribute(r, t);
    });
  }
  for (let t in r) {
    let n = K[t] || t.toLowerCase();
    n in e.attributes || i.push(a(r[t], n));
  }
  if (t.indices !== void 0 && !e.index) {
    let r = n.getDependency(`accessor`, t.indices).then(function (t) {
      e.setIndex(t);
    });
    i.push(r);
  }
  return (
    C.workingColorSpace !== `srgb-linear` &&
      `COLOR_0` in r &&
      console.warn(
        `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${C.workingColorSpace}" not supported.`,
      ),
    X(e, t),
    ot(e, t, n),
    Promise.all(i).then(function () {
      return t.targets === void 0 ? e : et(e, t.targets, n);
    })
  );
}
var $ = new WeakMap(),
  ct = class extends e {
    constructor(e) {
      (super(e),
        (this.decoderPath = ``),
        (this.decoderConfig = {}),
        (this.decoderBinary = null),
        (this.decoderPending = null),
        (this.workerLimit = 4),
        (this.workerPool = []),
        (this.workerNextTaskID = 1),
        (this.workerSourceURL = ``),
        (this.defaultAttributeIDs = {
          position: `POSITION`,
          normal: `NORMAL`,
          color: `COLOR`,
          uv: `TEX_COORD`,
        }),
        (this.defaultAttributeTypes = {
          position: `Float32Array`,
          normal: `Float32Array`,
          color: `Float32Array`,
          uv: `Float32Array`,
        }));
    }
    setDecoderPath(e) {
      return ((this.decoderPath = e), this);
    }
    setDecoderConfig(e) {
      return ((this.decoderConfig = e), this);
    }
    setWorkerLimit(e) {
      return ((this.workerLimit = e), this);
    }
    load(e, n, r, i) {
      let a = new t(this.manager);
      (a.setPath(this.path),
        a.setResponseType(`arraybuffer`),
        a.setRequestHeader(this.requestHeader),
        a.setWithCredentials(this.withCredentials),
        a.load(
          e,
          (e) => {
            this.parse(e, n, i);
          },
          r,
          i,
        ));
    }
    parse(e, t, n = () => {}) {
      this.decodeDracoFile(e, t, null, null, y, n).catch(n);
    }
    decodeDracoFile(e, t, n, r, i = v, a = () => {}) {
      let o = {
        attributeIDs: n || this.defaultAttributeIDs,
        attributeTypes: r || this.defaultAttributeTypes,
        useUniqueIDs: !!n,
        vertexColorSpace: i,
      };
      return this.decodeGeometry(e, o).then(t).catch(a);
    }
    decodeGeometry(e, t) {
      let n = JSON.stringify(t);
      if ($.has(e)) {
        let t = $.get(e);
        if (t.key === n) return t.promise;
        if (e.byteLength === 0)
          throw Error(
            `THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`,
          );
      }
      let r,
        i = this.workerNextTaskID++,
        a = e.byteLength,
        o = this._getWorker(i, a)
          .then(
            (n) => (
              (r = n),
              new Promise((n, a) => {
                ((r._callbacks[i] = { resolve: n, reject: a }),
                  r.postMessage(
                    { type: `decode`, id: i, taskConfig: t, buffer: e },
                    [e],
                  ));
              })
            ),
          )
          .then((e) => this._createGeometry(e.geometry));
      return (
        o
          .catch(() => !0)
          .then(() => {
            r && i && this._releaseTask(r, i);
          }),
        $.set(e, { key: n, promise: o }),
        o
      );
    }
    _createGeometry(e) {
      let t = new A();
      e.index && t.setIndex(new N(e.index.array, 1));
      for (let n = 0; n < e.attributes.length; n++) {
        let r = e.attributes[n],
          i = r.name,
          a = r.array,
          o = r.itemSize,
          s = new N(a, o);
        (i === `color` &&
          (this._assignVertexColorSpace(s, r.vertexColorSpace),
          (s.normalized = !(a instanceof Float32Array))),
          t.setAttribute(i, s));
      }
      return t;
    }
    _assignVertexColorSpace(e, t) {
      if (t !== `srgb`) return;
      let n = new I();
      for (let t = 0, r = e.count; t < r; t++)
        (n.fromBufferAttribute(e, t),
          C.colorSpaceToWorking(n, y),
          e.setXYZ(t, n.r, n.g, n.b));
    }
    _loadLibrary(e, n) {
      let r = new t(this.manager);
      return (
        r.setPath(this.decoderPath),
        r.setResponseType(n),
        r.setWithCredentials(this.withCredentials),
        new Promise((t, n) => {
          r.load(e, t, void 0, n);
        })
      );
    }
    preload() {
      return (this._initDecoder(), this);
    }
    _initDecoder() {
      if (this.decoderPending) return this.decoderPending;
      let e =
          typeof WebAssembly != `object` || this.decoderConfig.type === `js`,
        t = [];
      return (
        e
          ? t.push(this._loadLibrary(`draco_decoder.js`, `text`))
          : (t.push(this._loadLibrary(`draco_wasm_wrapper.js`, `text`)),
            t.push(this._loadLibrary(`draco_decoder.wasm`, `arraybuffer`))),
        (this.decoderPending = Promise.all(t).then((t) => {
          let n = t[0];
          e || (this.decoderConfig.wasmBinary = t[1]);
          let r = lt.toString(),
            i = [
              `/* draco decoder */`,
              n,
              ``,
              `/* worker */`,
              r.substring(r.indexOf(`{`) + 1, r.lastIndexOf(`}`)),
            ].join(`
`);
          this.workerSourceURL = URL.createObjectURL(new Blob([i]));
        })),
        this.decoderPending
      );
    }
    _getWorker(e, t) {
      return this._initDecoder().then(() => {
        if (this.workerPool.length < this.workerLimit) {
          let e = new Worker(this.workerSourceURL);
          ((e._callbacks = {}),
            (e._taskCosts = {}),
            (e._taskLoad = 0),
            e.postMessage({ type: `init`, decoderConfig: this.decoderConfig }),
            (e.onmessage = function (t) {
              let n = t.data;
              switch (n.type) {
                case `decode`:
                  e._callbacks[n.id].resolve(n);
                  break;
                case `error`:
                  e._callbacks[n.id].reject(n);
                  break;
                default:
                  console.error(
                    `THREE.DRACOLoader: Unexpected message, "` + n.type + `"`,
                  );
              }
            }),
            this.workerPool.push(e));
        } else
          this.workerPool.sort(function (e, t) {
            return e._taskLoad > t._taskLoad ? -1 : 1;
          });
        let n = this.workerPool[this.workerPool.length - 1];
        return ((n._taskCosts[e] = t), (n._taskLoad += t), n);
      });
    }
    _releaseTask(e, t) {
      ((e._taskLoad -= e._taskCosts[t]),
        delete e._callbacks[t],
        delete e._taskCosts[t]);
    }
    debug() {
      console.log(
        `Task load: `,
        this.workerPool.map((e) => e._taskLoad),
      );
    }
    dispose() {
      for (let e = 0; e < this.workerPool.length; ++e)
        this.workerPool[e].terminate();
      return (
        (this.workerPool.length = 0),
        this.workerSourceURL !== `` &&
          URL.revokeObjectURL(this.workerSourceURL),
        this
      );
    }
  };
function lt() {
  let e, t;
  onmessage = function (r) {
    let i = r.data;
    switch (i.type) {
      case `init`:
        ((e = i.decoderConfig),
          (t = new Promise(function (t) {
            ((e.onModuleLoaded = function (e) {
              t({ draco: e });
            }),
              DracoDecoderModule(e));
          })));
        break;
      case `decode`:
        let r = i.buffer,
          a = i.taskConfig;
        t.then((e) => {
          let t = e.draco,
            o = new t.Decoder();
          try {
            let e = n(t, o, new Int8Array(r), a),
              s = e.attributes.map((e) => e.array.buffer);
            (e.index && s.push(e.index.array.buffer),
              self.postMessage({ type: `decode`, id: i.id, geometry: e }, s));
          } catch (e) {
            (console.error(e),
              self.postMessage({ type: `error`, id: i.id, error: e.message }));
          } finally {
            t.destroy(o);
          }
        });
        break;
    }
  };
  function n(e, t, n, a) {
    let o = a.attributeIDs,
      s = a.attributeTypes,
      c,
      l,
      u = t.GetEncodedGeometryType(n);
    if (u === e.TRIANGULAR_MESH)
      ((c = new e.Mesh()), (l = t.DecodeArrayToMesh(n, n.byteLength, c)));
    else if (u === e.POINT_CLOUD)
      ((c = new e.PointCloud()),
        (l = t.DecodeArrayToPointCloud(n, n.byteLength, c)));
    else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);
    if (!l.ok() || c.ptr === 0)
      throw Error(`THREE.DRACOLoader: Decoding failed: ` + l.error_msg());
    let d = { index: null, attributes: [] };
    for (let n in o) {
      let r = self[s[n]],
        l,
        u;
      if (a.useUniqueIDs) ((u = o[n]), (l = t.GetAttributeByUniqueId(c, u)));
      else {
        if (((u = t.GetAttributeId(c, e[o[n]])), u === -1)) continue;
        l = t.GetAttribute(c, u);
      }
      let f = i(e, t, c, n, r, l);
      (n === `color` && (f.vertexColorSpace = a.vertexColorSpace),
        d.attributes.push(f));
    }
    return (u === e.TRIANGULAR_MESH && (d.index = r(e, t, c)), e.destroy(c), d);
  }
  function r(e, t, n) {
    let r = n.num_faces() * 3,
      i = r * 4,
      a = e._malloc(i);
    t.GetTrianglesUInt32Array(n, i, a);
    let o = new Uint32Array(e.HEAPF32.buffer, a, r).slice();
    return (e._free(a), { array: o, itemSize: 1 });
  }
  function i(e, t, n, r, i, o) {
    let s = o.num_components(),
      c = n.num_points() * s,
      l = c * i.BYTES_PER_ELEMENT,
      u = a(e, i),
      d = e._malloc(l);
    t.GetAttributeDataArrayForAllPoints(n, o, u, l, d);
    let f = new i(e.HEAPF32.buffer, d, c).slice();
    return (e._free(d), { name: r, array: f, itemSize: s });
  }
  function a(e, t) {
    switch (t) {
      case Float32Array:
        return e.DT_FLOAT32;
      case Int8Array:
        return e.DT_INT8;
      case Int16Array:
        return e.DT_INT16;
      case Int32Array:
        return e.DT_INT32;
      case Uint8Array:
        return e.DT_UINT8;
      case Uint16Array:
        return e.DT_UINT16;
      case Uint32Array:
        return e.DT_UINT32;
    }
  }
}
export { we as n, ct as t };
