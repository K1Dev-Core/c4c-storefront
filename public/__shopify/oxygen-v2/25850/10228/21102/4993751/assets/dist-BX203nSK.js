import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
var n = e(t(), 1),
  r;
function i(e) {
  if (!r)
    if (typeof document < `u`) r = document.createElement(`textarea`);
    else return;
  var t = `&` + e + `;`;
  r.innerHTML = t;
  var n = r.value;
  return n === t ? void 0 : n;
}
var a = 32,
  o = 9,
  s = 13,
  c = 10,
  l = 96,
  u = 126,
  d = 91,
  f = 94,
  p = 62,
  m = 35,
  h = 37,
  g = 45,
  _ = 61,
  v = 92,
  y = 42,
  b = 95,
  x = 60,
  S = 64,
  C = 93,
  w = 33,
  T = 38,
  E = 58,
  D = 70,
  O = 102,
  k = 104,
  A = 119,
  j = 116,
  M = 112,
  N = 115,
  P = 160,
  F = 12,
  I = 44,
  L = 59,
  R = 63,
  ee = 46,
  te = 47,
  z = 39,
  ne = 34,
  B = 43,
  re = 124,
  ie = 123,
  V = 125,
  ae = 40,
  oe = 41,
  se = 30,
  ce = 31,
  H = 48,
  U = 57,
  W = 65,
  G = 90,
  le = 97,
  K = 122,
  ue = 128,
  de = 32,
  q = {
    blockQuote: 0,
    breakLine: 1,
    breakThematic: 2,
    codeBlock: 3,
    codeInline: 4,
    footnote: 5,
    footnoteReference: 6,
    frontmatter: 7,
    gfmTask: 8,
    heading: 9,
    htmlBlock: 10,
    htmlComment: 11,
    htmlSelfClosing: 12,
    image: 13,
    link: 14,
    orderedList: 15,
    paragraph: 16,
    ref: 17,
    refCollection: 18,
    table: 19,
    text: 20,
    textFormatted: 21,
    unorderedList: 22,
  };
function fe(e) {
  if (!xe(e, `---`)) return null;
  let t = 3;
  for (; t < e.length && (e[t] === ` ` || e[t] === `	`);) t++;
  if (
    (t < e.length && e[t] === `\r` && t++,
    t >= e.length ||
      e[t] !==
        `
`)
  )
    return null;
  t++;
  let n = !1;
  for (; t < e.length;) {
    let r = t;
    for (
      ;
      t < e.length &&
      e[t] !==
        `
` &&
      e[t] !== `\r`;
    )
      t++;
    if (t >= e.length) break;
    let i = t;
    if (
      (e[t] === `\r` && t++,
      t < e.length &&
        e[t] ===
          `
` &&
        t++,
      xe(e, `---`, r))
    )
      return { endPos: t, hasValidYaml: n };
    if (!n) {
      let t = Re(e, r, i);
      if (t < i) {
        let r = e.charCodeAt(t);
        if (
          (r >= le && r <= K) ||
          (r >= W && r <= G) ||
          (r >= H && r <= U) ||
          r === b
        ) {
          for (
            t++;
            t < i &&
            ((r = e.charCodeAt(t)),
            (r >= le && r <= K) ||
              (r >= W && r <= G) ||
              (r >= H && r <= U) ||
              r === b ||
              r === g ||
              r === ee);
          )
            t++;
          t < i &&
            e.charCodeAt(t) === E &&
            (t++,
            t >= i
              ? (n = !0)
              : ((r = e.charCodeAt(t)), (r === a || r === o) && (n = !0)));
        }
      }
    }
  }
  return null;
}
var pe = /&([a-zA-Z0-9]+|#[0-9]{1,7}|#x[0-9a-fA-F]{1,6});/gi,
  me = {
    class: `className`,
    for: `htmlFor`,
    allowfullscreen: `allowFullScreen`,
    allowtransparency: `allowTransparency`,
    autocomplete: `autoComplete`,
    autofocus: `autoFocus`,
    autoplay: `autoPlay`,
    cellpadding: `cellPadding`,
    cellspacing: `cellSpacing`,
    charset: `charSet`,
    classid: `classId`,
    colspan: `colSpan`,
    contenteditable: `contentEditable`,
    contextmenu: `contextMenu`,
    crossorigin: `crossOrigin`,
    enctype: `encType`,
    formaction: `formAction`,
    formenctype: `formEncType`,
    formmethod: `formMethod`,
    formnovalidate: `formNoValidate`,
    formtarget: `formTarget`,
    frameborder: `frameBorder`,
    hreflang: `hrefLang`,
    inputmode: `inputMode`,
    keyparams: `keyParams`,
    keytype: `keyType`,
    marginheight: `marginHeight`,
    marginwidth: `marginWidth`,
    maxlength: `maxLength`,
    mediagroup: `mediaGroup`,
    minlength: `minLength`,
    novalidate: `noValidate`,
    radiogroup: `radioGroup`,
    readonly: `readOnly`,
    rowspan: `rowSpan`,
    spellcheck: `spellCheck`,
    srcdoc: `srcDoc`,
    srclang: `srcLang`,
    srcset: `srcSet`,
    tabindex: `tabIndex`,
    usemap: `useMap`,
    viewbox: `viewBox`,
  };
function he(e) {
  var t = {};
  for (var n in e) {
    var r = me[n.toLowerCase()];
    if (r) t[r] = e[n];
    else {
      var i = n.indexOf(`:`);
      i === -1
        ? (t[n] = e[n])
        : (t[n.slice(0, i) + n[i + 1].toUpperCase() + n.slice(i + 2)] = e[n]);
    }
  }
  return t;
}
var ge =
  /(\n|^[-*]\s|^#|^ {2,}|^-{2,}|^>\s|^<(div|p|h[1-6]|ul|ol|li|blockquote|pre|table|thead|tbody|tr|td|th|dl|dt|dd|hr|address|article|aside|details|dialog|figure|figcaption|footer|form|header|main|menu|nav|section|summary|textarea|fieldset|legend|center|dir|hgroup|marquee|search|output|template)\b)/i;
function _e(e) {
  return e.indexOf(`&`) === -1
    ? e
    : e.replace(pe, (e, t) => {
        var n = i(t);
        if (n) return n;
        if (t[0] === `#`) {
          var r =
            t[1] === `x` || t[1] === `X`
              ? parseInt(t.slice(2), 16)
              : parseInt(t.slice(1), 10);
          return r === 0 || (r >= 55296 && r <= 57343) || r > 1114111
            ? `�`
            : r <= 65535
              ? String.fromCharCode(r)
              : String.fromCharCode(
                  55296 + ((r - 65536) >> 10),
                  56320 + ((r - 65536) & 1023),
                );
        }
        return e;
      });
}
var ve = /(javascript|vbscript|data(?!:image)):/i;
function J(e) {
  if (ve.test(e)) return null;
  if (e.indexOf(`%`) === -1) return e;
  try {
    let t = decodeURIComponent(e).replace(/[^A-Za-z0-9/:]/g, ``);
    if (ve.test(t)) return null;
  } catch {
    return null;
  }
  return e;
}
var Y = {},
  ye,
  X;
for (
  ye = [192, 193, 194, 195, 196, 197, 224, 225, 226, 227, 228, 229, 230, 198],
    X = 0;
  X < ye.length;
  X++
)
  Y[ye[X]] = `a`;
for (
  Y[231] = Y[199] = `c`,
    Y[240] = Y[208] = `d`,
    ye = [200, 201, 202, 203, 233, 232, 234, 235],
    X = 0;
  X < ye.length;
  X++
)
  Y[ye[X]] = `e`;
for (ye = [207, 239, 206, 238, 205, 237, 204, 236], X = 0; X < ye.length; X++)
  Y[ye[X]] = `i`;
for (
  Y[209] = Y[241] = `n`,
    ye = [248, 216, 339, 338, 213, 245, 212, 244, 211, 243, 210, 242],
    X = 0;
  X < ye.length;
  X++
)
  Y[ye[X]] = `o`;
for (ye = [220, 252, 219, 251, 218, 250, 217, 249], X = 0; X < ye.length; X++)
  Y[ye[X]] = `u`;
Y[376] = Y[255] = Y[221] = Y[253] = `y`;
function be(e) {
  for (var t = ``, n = -1, r = e.length, i = 0; i < r; i++) {
    var o = e.charCodeAt(i);
    if ((o >= le && o <= K) || (o >= H && o <= U)) {
      n < 0 && (n = i);
      continue;
    }
    if (o >= W && o <= G) {
      (n >= 0 && ((t += e.slice(n, i)), (n = -1)),
        (t += String.fromCharCode(o + de)));
      continue;
    }
    if (o === a || o === g) {
      (n >= 0 && ((t += e.slice(n, i)), (n = -1)), (t += `-`));
      continue;
    }
    n >= 0 && ((t += e.slice(n, i)), (n = -1));
    var s = Y[o];
    s && (t += s);
  }
  return (n >= 0 && (t += e.slice(n)), t);
}
function xe(e, t, n) {
  return e.startsWith(t, n);
}
var Se = new Set([
  `area`,
  `base`,
  `br`,
  `col`,
  `embed`,
  `hr`,
  `img`,
  `input`,
  `link`,
  `meta`,
  `param`,
  `source`,
  `track`,
  `wbr`,
  `circle`,
  `ellipse`,
  `line`,
  `path`,
  `polygon`,
  `polyline`,
  `rect`,
  `use`,
  `stop`,
  `animate`,
  `set`,
]);
function Ce(e) {
  let t = e.toLowerCase();
  if (Se.has(t)) return !0;
  let n = t.indexOf(`:`);
  return n === -1 ? !1 : ((t = t.slice(n + 1)), Se.has(t));
}
var Z = 1,
  we = 2,
  Q = 4,
  Te = 8,
  Ee = 16,
  De = 32,
  Oe = 64,
  ke = 1,
  Ae = 2,
  je = 3,
  Me = 4,
  Ne = (function () {
    var e = new Uint8Array(128),
      t;
    for (
      e[o] = Z, e[c] = Z | we, e[F] = Z, e[s] = Z | we, e[a] = Z, t = w;
      t <= te;
      t++
    )
      e[t] = Q;
    for (t = E; t <= S; t++) e[t] = Q;
    for (t = d; t <= l; t++) e[t] = Q;
    for (t = ie; t <= u; t++) e[t] = Q;
    for (t = H; t <= U; t++) e[t] = Ee;
    for (t = W; t <= G; t++) e[t] = Te;
    for (t = le; t <= K; t++) e[t] = Te;
    return e;
  })();
(function () {
  let e = new Uint8Array(128);
  return (
    (e[v] = Ae),
    (e[d] = Me),
    (e[y] = e[b] = e[u] = e[_] = je),
    (e[l] = e[x] = e[S] = e[C] = e[c] = e[a] = e[w] = ke),
    (e[O] = e[k] = e[A] = ke),
    e
  );
})();
var Pe = /[\p{P}\p{S}]/u,
  Fe = /\p{Zs}/u,
  Ie = [];
function Le(e) {
  var t = e.indexOf(`\r`),
    n = e.indexOf(`\0`);
  if (t === -1 && n === -1) return e;
  var r = e.length;
  Ie.length = 0;
  var i = 0,
    a = 0;
  for (a = t === -1 ? n : n === -1 || t < n ? t : n; a < r; a++) {
    var o = e.charCodeAt(a);
    o === s
      ? (i < a && Ie.push(e.slice(i, a)),
        a + 1 < r && e.charCodeAt(a + 1) === c && a++,
        Ie.push(`
`),
        (i = a + 1))
      : o === 0 && (i < a && Ie.push(e.slice(i, a)), Ie.push(`�`), (i = a + 1));
  }
  return (i < r && Ie.push(e.slice(i)), Ie.join(``));
}
function Re(e, t, n) {
  let r = n ?? e.length;
  for (; t < r && (e[t] === ` ` || e[t] === `	`);) t++;
  return t;
}
function ze(e, t, n) {
  for (
    var r = e, i = t.split(`.`), a = 0;
    a < i.length && ((r = r?.[i[a]]), r !== void 0);
  )
    a++;
  return r || n;
}
function Be(e) {
  for (var t = !1, n = 0; n < e.length; n++) {
    var r = e.charCodeAt(n);
    if (
      r <= a ||
      r === ne ||
      r === h ||
      r === x ||
      r === p ||
      r === d ||
      r === v ||
      r === C ||
      r === f ||
      r === l ||
      r >= 123
    ) {
      t = !0;
      break;
    }
  }
  if (!t) return e;
  for (var i = ``, n = 0; n < e.length; n++) {
    var r = e.charCodeAt(n);
    if (r === h && n + 2 < e.length) {
      var o = e.charCodeAt(n + 1),
        s = e.charCodeAt(n + 2);
      if (
        ((o >= H && o <= U) || (o >= W && o <= D) || (o >= le && o <= O)) &&
        ((s >= H && s <= U) || (s >= W && s <= D) || (s >= le && s <= O))
      ) {
        ((i += e[n] + e[n + 1] + e[n + 2]), (n += 2));
        continue;
      }
    }
    i += encodeURI(e[n]);
  }
  return i;
}
function Ve(...e) {
  return e.filter(Boolean).join(` `);
}
var He = new Set([
    `title`,
    `textarea`,
    `style`,
    `xmp`,
    `iframe`,
    `noembed`,
    `noframes`,
    `script`,
    `plaintext`,
  ]),
  Ue =
    /<(\/?)(title|textarea|style|xmp|iframe|noembed|noframes|script|plaintext)(\s|>|\/)/gi;
function We(e) {
  return He.has(e.toLowerCase());
}
function Ge(e) {
  return ((Ue.lastIndex = 0), Ue.test(e));
}
function Ke(e) {
  return (
    (Ue.lastIndex = 0),
    e.replace(Ue, function (e, t, n, r) {
      return `&lt;` + t + n + r;
    })
  );
}
var qe = /^<([a-zA-Z][a-zA-Z0-9-]*)\s[^>]*>/,
  Je = /^<[A-Z]/,
  Ye = [`script`, `pre`, `style`, `textarea`],
  Xe = new Set(Ye),
  Ze = /<(?:pre|script|style|textarea)\b/i,
  Qe = /<(?:pre|script|style|textarea)\b/iy,
  $e = /^(\s{0,3}#[#\s]|\s{0,3}[-*+]\s|\s{0,3}\d+\.\s|\s{0,3}>\s|\s{0,3}```)/m,
  et = /^<([a-z][^ >/\n\r]*) ?([^>]*?)>/im,
  tt = new Uint8Array(128);
(function () {
  for (
    var e = [l, y, b, u, _, d, w, x, v, ce, k, A, O], t = 0;
    t < e.length;
    t++
  )
    tt[e[t]] = 1;
})();
var nt = /([a-zA-Z_][a-zA-Z0-9_-]*)=(?:"([^"]*)"|'([^']*)')/g;
function rt(e) {
  return Xe.has(e);
}
function it(e) {
  return Ze.test(e);
}
function at(e, t, n) {
  for (
    var r = t, i = n;
    r < i && (e.charCodeAt(r) === a || e.charCodeAt(r) === o);
  )
    r++;
  if (r >= i) return !1;
  e.charCodeAt(r) === re && r++;
  for (var s = 0; r < i;) {
    for (; r < i && (e.charCodeAt(r) === a || e.charCodeAt(r) === o);) r++;
    if (r >= i) break;
    if (e.charCodeAt(r) === re && s > 0) {
      for (
        var c = r + 1;
        c < i && (e.charCodeAt(c) === a || e.charCodeAt(c) === o);
      )
        c++;
      if (c >= i) return !0;
    }
    if ((e.charCodeAt(r) === E && r++, r >= i || e.charCodeAt(r) !== g))
      return !1;
    for (; r < i && e.charCodeAt(r) === g;) r++;
    for (
      r < i && e.charCodeAt(r) === E && r++, s++;
      r < i && (e.charCodeAt(r) === a || e.charCodeAt(r) === o);
    )
      r++;
    if (r < i)
      if (e.charCodeAt(r) === re) r++;
      else return !1;
  }
  return s > 0;
}
function ot(e, t) {
  if (e.charCodeAt(t) !== x) return null;
  let n = t + 1,
    r = e.length,
    i = !1;
  e.charCodeAt(n) === te && (n++, (i = !0));
  let s = n,
    u = e.charCodeAt(n);
  if (!((u >= le && u <= K) || (u >= W && u <= G))) return null;
  for (
    ;
    n < r &&
    ((e.charCodeAt(n) >= le && e.charCodeAt(n) <= K) ||
      (e.charCodeAt(n) >= W && e.charCodeAt(n) <= G) ||
      (e.charCodeAt(n) >= H && e.charCodeAt(n) <= U) ||
      e.charCodeAt(n) === g);
  )
    n++;
  let d = e.slice(s, n);
  if (!d) return null;
  let f = n;
  for (
    ;
    n < r &&
    (e.charCodeAt(n) === a || e.charCodeAt(n) === o || e.charCodeAt(n) === c);
  )
    n++;
  let m = e.slice(f, n);
  if (n === f && n < r) {
    var h = e.charCodeAt(n);
    if (h !== p && h !== te) return null;
  }
  let v = n,
    y = {},
    S = !1;
  for (; n < r;) {
    let t = e.charCodeAt(n);
    if (t === p) {
      let t = e.slice(v, n);
      return {
        tag: d,
        attrs: y,
        selfClosing: !1,
        end: n + 1,
        rawAttrs: t,
        whitespaceBeforeAttrs: m,
        isClosing: i,
        hasSpaceBeforeSlash: S,
      };
    }
    if (t === a || t === o || t === c) {
      n++;
      continue;
    }
    if (t === te && n + 1 < r && e.charCodeAt(n + 1) === p) {
      let t = e.slice(v, n);
      return (
        (S = n > v && e.charCodeAt(n - 1) === a),
        {
          tag: d,
          attrs: y,
          selfClosing: !0,
          end: n + 2,
          rawAttrs: t,
          whitespaceBeforeAttrs: m,
          isClosing: i,
          hasSpaceBeforeSlash: S,
        }
      );
    }
    var C = n,
      w = e.charCodeAt(n);
    if (!((w >= le && w <= K) || (w >= W && w <= G) || w === b || w === E))
      return null;
    for (n++; n < r;) {
      var T = e.charCodeAt(n);
      if (
        (T >= le && T <= K) ||
        (T >= W && T <= G) ||
        (T >= H && T <= U) ||
        T === b ||
        T === ee ||
        T === E ||
        T === g
      )
        n++;
      else break;
    }
    for (
      var D = e.slice(C, n);
      n < r && (e.charCodeAt(n) === a || e.charCodeAt(n) === o);
    )
      n++;
    if (e.charCodeAt(n) !== _) {
      y[D] = ``;
      continue;
    }
    for (n++; n < r && (e.charCodeAt(n) === a || e.charCodeAt(n) === o);) n++;
    var O = e.charCodeAt(n);
    if (O === ne || O === z) {
      n++;
      for (var k = n; n < r && e.charCodeAt(n) !== O;) n++;
      if (n >= r) return null;
      if (((y[D] = e.slice(k, n)), n++, n < r)) {
        var A = e.charCodeAt(n);
        if (A !== a && A !== o && A !== c && A !== p && A !== te) return null;
      }
    } else if (O === ie) {
      var j = 1,
        k = n;
      for (n++; n < r && j > 0;) {
        var T = e.charCodeAt(n);
        (T === ie ? j++ : T === V && j--, n++);
      }
      y[D] = e.slice(k, n);
    } else {
      for (var k = n; n < r;) {
        var M = e.charCodeAt(n);
        if (
          M === a ||
          M === o ||
          M === p ||
          M === c ||
          M === ne ||
          M === z ||
          M === _ ||
          M === x ||
          M === l
        )
          break;
        n++;
      }
      if (n === k) return null;
      y[D] = e.slice(k, n);
    }
  }
  return null;
}
function st(e, t, n) {
  if (!n.streaming && !n.optimizeForStreaming && e.indexOf(`[`) === -1)
    return !1;
  for (var r = 0, i = e.length, s = !1, h = !1; r < i;) {
    for (
      var _ = e.indexOf(
          `
`,
          r,
        ),
        v = _ < 0 ? i : _,
        x = r,
        S = 0;
      x < v && S < 4;
    )
      if (e.charCodeAt(x) === a) (S++, x++);
      else if (e.charCodeAt(x) === o) ((S += 4), x++);
      else break;
    if (x >= v) {
      ((s = !1), (r = _ < 0 ? i : _ + 1));
      continue;
    }
    if (S < 4) {
      var C = e.charCodeAt(x);
      if (C === l || C === u) {
        for (var w = C, T = 0, E = x; E < v && e.charCodeAt(E) === w;)
          (T++, E++);
        if (T >= 3) {
          var D = !0;
          if (w === l) {
            for (var O = E; O < v; O++)
              if (e.charCodeAt(O) === l) {
                D = !1;
                break;
              }
          }
          if (D) {
            s = !1;
            for (var k = _ < 0 ? i : _ + 1; k < i;) {
              for (var A = k, j = 0; A < i && j < 4;) {
                var M = e.charCodeAt(A);
                if (M === a) (j++, A++);
                else if (M === o) ((j += 4), A++);
                else break;
              }
              if (j < 4 && A < i && e.charCodeAt(A) === w) {
                for (var N = 0; A < i && e.charCodeAt(A) === w;) (N++, A++);
                if (N >= T) {
                  for (
                    ;
                    A < i && (e.charCodeAt(A) === a || e.charCodeAt(A) === o);
                  )
                    A++;
                  if (A >= i || e.charCodeAt(A) === c) {
                    r = A >= i ? i : A + 1;
                    break;
                  }
                }
              }
              for (; k < i && e.charCodeAt(k) !== c;) k++;
              k < i && k++;
            }
            k >= i && ((r = i), (h = !0));
            continue;
          }
        }
      }
    }
    for (var P = x; P < v && e.charCodeAt(P) === p;) {
      (P++, P < v && e.charCodeAt(P) === a && P++);
      for (var F = 0; P < v && F < 4;)
        if (e.charCodeAt(P) === a) (F++, P++);
        else if (e.charCodeAt(P) === o) ((F += 4), P++);
        else break;
      if (F >= 4) break;
      s = !1;
    }
    if (
      !s &&
      S < 4 &&
      P < v &&
      e.charCodeAt(P) === d &&
      !(P + 1 < i && e.charCodeAt(P + 1) === f)
    ) {
      var I = ct(e, P, t);
      if (I) {
        ((r = I), (s = !1));
        continue;
      }
    }
    var L = e.charCodeAt(x);
    if (L === m && S < 4) s = !1;
    else if (S < 4 && (L === g || L === y || L === b)) {
      for (var R = x, ee = 0; R < v;) {
        var te = e.charCodeAt(R);
        if (te === L) ee++;
        else if (te !== a && te !== o) break;
        R++;
      }
      s = !(ee >= 3 && R >= v);
    } else s = !0;
    r = _ < 0 ? i : _ + 1;
  }
  return h;
}
function ct(e, t, n) {
  let r = e.length;
  if (e.charCodeAt(t) !== d) return null;
  let i = t + 1 < r && e.charCodeAt(t + 1) === f,
    s = t + 1;
  for (; s < r;) {
    var l = e.charCodeAt(s);
    if (l === C) {
      s++;
      break;
    }
    if (l === d) return null;
    (l === v && s + 1 < r && s++, s++);
  }
  if (s > r || e.charCodeAt(s - 1) !== C) return null;
  let u = e.slice(t + 1, s - 1);
  if (u.length > 999) return null;
  let m = ft(u);
  if (!m || s >= r || e.charCodeAt(s) !== E) return null;
  s++;
  let h = !1;
  for (; s < r;) {
    let t = e.charCodeAt(s);
    if (t === a || t === o) s++;
    else if (t === c && !h) ((h = !0), s++);
    else break;
  }
  if (i) {
    let t = e.indexOf(
        `
`,
        s,
      ),
      i = t < 0 ? r : t;
    return (
      (n[m] = { target: e.slice(s, i).trim(), title: void 0 }),
      t < 0 ? r : t + 1
    );
  }
  var g;
  if (s < r && e.charCodeAt(s) === x) {
    s++;
    for (var _ = s; s < r && e.charCodeAt(s) !== p && e.charCodeAt(s) !== c;)
      (e.charCodeAt(s) === v && s + 1 < r && s++, s++);
    if (s >= r || e.charCodeAt(s) !== p) return null;
    ((g = e.slice(_, s)), s++);
    for (
      var y = e.indexOf(
          `
`,
          s,
        ),
        b = y < 0 ? r : y,
        S = s;
      S < b && (e.charCodeAt(S) === a || e.charCodeAt(S) === o);
    )
      S++;
    if (S < b) {
      if (S === s) return null;
      var w = e.charCodeAt(S);
      if (w !== ne && w !== z && w !== ae) return null;
    }
  } else {
    for (var _ = s, T = 0; s < r;) {
      var l = e.charCodeAt(s);
      if (l === ae) T++;
      else if (l === oe) {
        if (T === 0) break;
        T--;
      } else {
        if (l === a || l === o || l === c) break;
        l === v && s + 1 < r && s++;
      }
      s++;
    }
    if (((g = e.slice(_, s)), !g)) return null;
  }
  for (; s < r && (e.charCodeAt(s) === a || e.charCodeAt(s) === o);) s++;
  var D = e.indexOf(
      `
`,
      s,
    ),
    O = D < 0 ? r : D,
    k,
    A = !1,
    j = s,
    M = s;
  if (s === O && s < r)
    for (M = s + 1; M < r && (e.charCodeAt(M) === a || e.charCodeAt(M) === o);)
      M++;
  if (M < r) {
    var N = e.charCodeAt(M);
    if (N === ne || N === z || N === ae) {
      for (var P = N === ae ? 41 : N, F = M + 1, I = F; F < r;) {
        var L = e.charCodeAt(F);
        if (L === P) {
          for (
            var R = F + 1;
            R < r && (e.charCodeAt(R) === a || e.charCodeAt(R) === o);
          )
            R++;
          (R >= r || e.charCodeAt(R) === c) &&
            ((k = e.slice(I, F)), (A = !0), (j = R < r ? R + 1 : r));
          break;
        }
        if (L === v && F + 1 < r) {
          F += 2;
          continue;
        }
        if (L === c && F + 1 < r && e.charCodeAt(F + 1) === c) break;
        F++;
      }
      if (!A && M === s) return null;
    }
  }
  if (A)
    return (
      n[m] || (n[m] = { target: mt(g), title: k === void 0 ? k : _e(mt(k)) }),
      j
    );
  for (; s < O && (e.charCodeAt(s) === a || e.charCodeAt(s) === o);) s++;
  return s < O
    ? null
    : (n[m] || (n[m] = { target: mt(g), title: k }), D < 0 ? r : D + 1);
}
var lt = new Uint8Array(Ne);
for (
  lt[ce] = Z,
    lt[m] |= De,
    lt[p] |= De,
    lt[g] |= De | Oe,
    lt[B] |= De,
    lt[y] |= De | Oe,
    lt[b] |= De | Oe,
    lt[l] |= De | Oe,
    lt[u] |= De | Oe,
    lt[x] |= De | Oe,
    lt[d] |= Oe,
    lt[w] |= Oe,
    lt[re] |= De,
    ut = H;
  ut <= U;
  ut++
)
  lt[ut] |= De;
var ut;
function dt(e) {
  if (e.indexOf(`[`) < 0 && e.indexOf(`]`) < 0) return !1;
  for (var t = 0; t < e.length; t++) {
    if (e.charCodeAt(t) === v) {
      t++;
      continue;
    }
    if (e.charCodeAt(t) === d || e.charCodeAt(t) === C) return !0;
  }
  return !1;
}
function ft(e) {
  var t = e.replace(/\s+/g, ` `).trim();
  return t.indexOf(`ẞ`) === -1
    ? t.toLowerCase()
    : t.replace(/\u1E9E/g, `ss`).toLowerCase();
}
function pt(e) {
  return e < ue ? lt[e] : e === P ? Z : 0;
}
function mt(e) {
  return e.replace(/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, `$1`);
}
var ht = null,
  gt = -1,
  _t = -1;
function vt(e, t) {
  if (t === gt && e === ht) return _t;
  var n = e.indexOf(
    `
`,
    t,
  );
  return n < 0 ? e.length : n;
}
function $(e, t) {
  let n = vt(e, t);
  return n < e.length ? n + 1 : n;
}
function yt(e, t, n) {
  for (; t < n;) {
    let n = e.charCodeAt(t);
    if (n !== a && n !== o) break;
    t++;
  }
  return t;
}
function bt(e, t) {
  let n = $(e, t);
  for (; n < e.length;) {
    let t = vt(e, n);
    if (Tt(e, n, t)) return n;
    n = $(e, n);
  }
  return e.length;
}
function xt(e, t, n, r) {
  let i = 0;
  for (; t + i < n && e.charCodeAt(t + i) === r;) i++;
  return i;
}
var St = 0,
  Ct = 0;
function wt(e, t, n) {
  for (St = 0, Ct = 0; t + Ct < n;) {
    let n = e.charCodeAt(t + Ct);
    if (n === o) St += 4 - (St % 4);
    else if (n === a) St++;
    else break;
    Ct++;
  }
}
function Tt(e, t, n) {
  return yt(e, t, n) >= n;
}
function Et(e, t, n, r) {
  let i = vt(e, t);
  if ((wt(e, t, i), St > 3)) return null;
  let s = t + Ct;
  if (e.charCodeAt(s) !== m) return null;
  let c = xt(e, s, i, 35);
  if (
    c < 1 ||
    c > 6 ||
    ((s += c), s < i && e.charCodeAt(s) !== a && e.charCodeAt(s) !== o)
  )
    return null;
  s = yt(e, s, i);
  for (var l = i; l > s && e.charCodeAt(l - 1) === a;) l--;
  for (var u = l; l > s && e.charCodeAt(l - 1) === m;) l--;
  if (l < u)
    if (l === s || e.charCodeAt(l - 1) === a)
      for (; l > s && e.charCodeAt(l - 1) === a;) l--;
    else l = u;
  let d = e.slice(s, l),
    f = vn(d, 0, d.length, n, r),
    p = (r?.slugify || be)(d);
  return {
    node: { type: q.heading, level: c, children: f, id: p },
    end: $(e, i),
  };
}
function Dt(e, t, n) {
  var r = e.charCodeAt(t);
  if (r !== _ && r !== g) return !1;
  for (var i = t; i < n && e.charCodeAt(i) === r;) i++;
  for (; i < n && (e.charCodeAt(i) === a || e.charCodeAt(i) === o);) i++;
  return i >= n;
}
function Ot(e, t) {
  let n = vt(e, t);
  if ((wt(e, t, n), St > 3)) return null;
  let r = t + Ct,
    i = e.charCodeAt(r);
  if (i !== g && i !== y && i !== b) return null;
  let s = 0;
  for (; r < n;) {
    let t = e.charCodeAt(r);
    if (t === i) s++;
    else if (t !== a && t !== o) return null;
    r++;
  }
  return s < 3 ? null : { node: { type: q.breakThematic }, end: $(e, n) };
}
function kt(e, t, n) {
  let r = vt(e, t);
  if ((wt(e, t, r), St > 3)) return null;
  let i = St,
    s = t + Ct,
    d = e.charCodeAt(s);
  if (d !== l && d !== u) return null;
  let f = xt(e, s, r, d);
  if (f < 3) return null;
  s += f;
  let p = yt(e, s, r),
    m = r;
  if (d === l) {
    for (let t = p; t < r; t++) if (e.charCodeAt(t) === l) return null;
  }
  for (; m > p && (e.charCodeAt(m - 1) === a || e.charCodeAt(m - 1) === o);)
    m--;
  let h = e.slice(p, m),
    g = ``,
    _ = ``,
    v = h.indexOf(` `);
  (v === -1 ? (g = h) : ((g = h.slice(0, v)), (_ = h.slice(v + 1).trim())),
    (g = mt(g)));
  var y = void 0;
  if (_) {
    nt.lastIndex = 0;
    for (var b; (b = nt.exec(_)) !== null;)
      ((y ||= {}), (y[b[1]] = b[2] === void 0 ? b[3] : b[2]));
  }
  let x = $(e, r),
    S = x,
    C = e.length;
  for (; S < e.length;) {
    let t = vt(e, S);
    if ((wt(e, S, t), St < 4)) {
      let n = S + Ct;
      var w = xt(e, n, t, d);
      if (w >= f && Tt(e, n + w, t)) {
        C = $(e, t);
        break;
      }
    }
    S = $(e, t);
  }
  var T;
  if (i === 0)
    T = S > x && e.charCodeAt(S - 1) === c ? e.slice(x, S - 1) : e.slice(x, S);
  else {
    T = ``;
    for (var E = x; E < S;) {
      var D = vt(e, E);
      wt(e, E, D);
      var O = Math.min(Ct, i);
      ((T +=
        e.slice(E + O, D) +
        `
`),
        (E = $(e, D)));
    }
    T.length > 0 && T.charCodeAt(T.length - 1) === c && (T = T.slice(0, -1));
  }
  return {
    node: {
      type: q.codeBlock,
      lang: g || void 0,
      text: T,
      infoString: _ || void 0,
      attrs: y,
    },
    end: C,
  };
}
function At(e, t) {
  if ((wt(e, t, vt(e, t)), St < 4)) return null;
  let n = ``,
    r = t;
  for (; r < e.length;) {
    let t = vt(e, r);
    if ((wt(e, r, t), Tt(e, r, t))) {
      for (var i = 0, a = $(e, t); a < e.length;) {
        var s = vt(e, a);
        if (Tt(e, a, s)) {
          (i++, (a = $(e, s)));
          continue;
        }
        if ((wt(e, a, s), St >= 4)) {
          for (var l = 0; l <= i; l++)
            n += `
`;
          r = a;
          break;
        }
        break;
      }
      if (r !== a) break;
      continue;
    }
    if (St < 4) break;
    let c = 0,
      m = 0;
    var u = 0;
    for (let n = r; n < t && m < 4; n++) {
      if (e.charCodeAt(n) === o) {
        var d = 4 - (m % 4);
        (m + d > 4 && (u = m + d - 4), (m += d));
      } else m++;
      c++;
    }
    var f = ``;
    if (u > 0) for (var p = 0; p < u; p++) f += ` `;
    ((f += e.slice(r + c, t)),
      (n +=
        f +
        `
`),
      (r = $(e, t)));
  }
  for (; n.length > 0 && n.charCodeAt(n.length - 1) === c;) n = n.slice(0, -1);
  for (; n.length > 0 && n.charCodeAt(n.length - 1) === c;) n = n.slice(0, -1);
  return n
    ? {
        node: {
          type: q.codeBlock,
          lang: void 0,
          text: n,
          infoString: void 0,
          attrs: void 0,
        },
        end: r,
      }
    : null;
}
function jt(e, t, n, r) {
  if ((wt(e, t, vt(e, t)), St > 3)) return null;
  let i = t + Ct;
  if (e.charCodeAt(i) !== p) return null;
  let s = ``,
    c = t,
    d,
    f = !1,
    h = !1,
    _ = !1;
  for (; c < e.length;) {
    let t = vt(e, c);
    wt(e, c, t);
    let n = c + Ct;
    if (e.charCodeAt(n) === p) {
      let r = n + 1;
      var v = St + 1,
        S = !1;
      if (r < t) {
        var C = e.charCodeAt(r);
        C === a ? (r++, v++, (S = !0)) : C === o && (S = !0);
      }
      for (var w = ``, T = !1, E = r; E < t; E++)
        if (e.charCodeAt(E) === o) {
          T = !0;
          break;
        }
      if (T) {
        var D = v;
        if (S && r < t && e.charCodeAt(r) === o) {
          for (var O = 4 - (D % 4), k = 0; k < O - 1; k++) w += ` `;
          ((D += O), r++);
        }
        for (var A = r; A < t; A++)
          if (e.charCodeAt(A) === o) {
            for (var j = 4 - (D % 4), M = 0; M < j; M++) w += ` `;
            D += j;
          } else ((w += e[A]), D++);
      } else w = e.slice(r, t);
      if (!s && !d) {
        let n = w.match(/^\[!([A-Za-z]+)\]\s*$/);
        if (n) {
          ((d = n[1].toUpperCase()), (c = $(e, t)));
          continue;
        }
      }
      s +=
        w +
        `
`;
      var N = w.trimStart();
      (N.startsWith("```") || N.startsWith(`~~~`)
        ? (_ = !_)
        : w.startsWith(`    `) || w.startsWith(`	`)
          ? (_ = !0)
          : N.length > 0 && !_ && (_ = !1),
        (h = N.length > 0),
        (c = $(e, t)));
    } else if (s && !Tt(e, c, t) && h) {
      if (St < 4) {
        var P = c + Ct,
          F = P < t ? e.charCodeAt(P) : 0;
        if (
          F === m ||
          F === p ||
          F === l ||
          F === u ||
          F === x ||
          ((F === g || F === y || F === b) && Ot(e, c)) ||
          ((F === g || F === y || F === B) &&
            P + 1 < t &&
            (e.charCodeAt(P + 1) === a || e.charCodeAt(P + 1) === o))
        )
          break;
        if (F >= H && F <= U) {
          for (
            var I = P;
            I < t && e.charCodeAt(I) >= H && e.charCodeAt(I) <= U;
          )
            I++;
          if (I < t && (e.charCodeAt(I) === ee || e.charCodeAt(I) === oe))
            break;
        }
      }
      if (_) break;
      ((s +=
        e.slice(c, t) +
        `
`),
        (f = !0),
        (c = $(e, t)));
    } else break;
  }
  if (!s && !d) return null;
  var { inBlockQuote: L, g: R } = n;
  ((n.inBlockQuote = !0), f && (n.g = !0));
  let te = bn(s || ``, n, r);
  return (
    (n.inBlockQuote = L),
    (n.g = R),
    { node: { type: q.blockQuote, children: te, alert: d || void 0 }, end: c }
  );
}
function Mt(e, t, n) {
  for (var r = 0, i = t; i < n; i++)
    e.charCodeAt(i) === o ? (r += 4 - (r % 4)) : r++;
  return r;
}
function Nt(e, t, n) {
  if ((wt(e, t, n), St > 3)) return null;
  var r = t + Ct;
  if (r >= n) return null;
  var i = e.charCodeAt(r),
    s = St,
    l = r;
  if (i === g || i === y || i === B) {
    if (
      ((l = r + 1),
      l < n &&
        e.charCodeAt(l) !== a &&
        e.charCodeAt(l) !== o &&
        e.charCodeAt(l) !== c)
    )
      return null;
  } else if (i >= H && i <= U) {
    for (var u = r; u < n && u - r < 9;) {
      var d = e.charCodeAt(u);
      if (d < H || d > U) break;
      u++;
    }
    if (u > r && u < n) {
      var f = e.charCodeAt(u);
      if (f === ee || f === oe) {
        if (
          ((l = u + 1),
          l < n &&
            e.charCodeAt(l) !== a &&
            e.charCodeAt(l) !== o &&
            e.charCodeAt(l) !== c)
        )
          return null;
      } else return null;
    } else return null;
  } else return null;
  var p = l,
    m = Mt(e, t, l),
    h = 0,
    _ = p,
    v = m;
  if (p >= n)
    return {
      ordered: i >= H && i <= U,
      marker: i >= H && i <= U ? e[u] : e[r],
      start: i >= H && i <= U ? parseInt(e.slice(r, u), 10) : void 0,
      contentStart: p,
      contentCol: m + 1,
      markerCol: s,
      isEmpty: !0,
    };
  for (; _ < n && (e.charCodeAt(_) === a || e.charCodeAt(_) === o);) {
    if (e.charCodeAt(_) === o) {
      var b = 4 - (v % 4);
      v += b;
    } else v++;
    (_++, h++);
  }
  var x = _ >= n,
    S = v - m;
  return (
    x || S > 4
      ? ((v = m + 1), (_ = p + 1), (h = 1))
      : h === 0 && ((v = m + 1), (_ = p), (h = 1)),
    {
      ordered: i >= H && i <= U,
      marker: i >= H && i <= U ? e[u] : e[r],
      start: i >= H && i <= U ? parseInt(e.slice(r, u), 10) : void 0,
      contentStart: _,
      contentCol: v,
      markerCol: s,
      isEmpty: x,
    }
  );
}
var Pt = 0;
function Ft(e, t, n, r) {
  var i = 0,
    s = t;
  for (Pt = 0; s < n && i < r;) {
    var c = e.charCodeAt(s);
    if (c === o) {
      var l = 4 - (i % 4);
      if (i + l > r) {
        ((Pt = i + l - r), s++, (i = r));
        break;
      }
      i += l;
    } else if (c === a) i++;
    else break;
    s++;
  }
  return s;
}
function It(e, t, n, r) {
  var i = vt(e, t),
    f = Nt(e, t, i);
  if (!f) return null;
  var h = [],
    _ = t,
    v = f.contentCol,
    S = ``,
    w = f.isEmpty,
    T = !1,
    E = !1;
  if (!f.isEmpty) {
    for (var D = !1, O = f.contentStart; O < i; O++)
      if (e.charCodeAt(O) === o) {
        D = !0;
        break;
      }
    if (D) {
      var k = ``,
        A = Mt(e, t, f.contentStart),
        j = A - f.contentCol;
      if (j > 0) for (var M = 0; M < j; M++) k += ` `;
      for (var N = f.contentStart; N < i; N++)
        if (e.charCodeAt(N) === o) {
          for (var P = 4 - (A % 4), F = 0; F < P; F++) k += ` `;
          A += P;
        } else ((k += e[N]), A++);
      S =
        k +
        `
`;
    } else
      S =
        e.slice(f.contentStart, i) +
        `
`;
  }
  for (_ = $(e, i); _ < e.length;) {
    var I = vt(e, _);
    wt(e, _, I);
    var L = e.charCodeAt(_ + Ct);
    if (St < v && (L === g || L === y || L === b) && St <= 3 && Ot(e, _)) break;
    var R = Nt(e, _, I);
    if (
      R &&
      R.ordered === f.ordered &&
      R.marker === f.marker &&
      R.markerCol < v
    ) {
      (h.push({ contentCol: v, raw: S, hasBlankAfter: T, isEmpty: w }),
        T && (E = !0),
        (v = R.contentCol),
        (w = R.isEmpty),
        (T = !1),
        (S = R.isEmpty
          ? ``
          : e.slice(R.contentStart, I) +
            `
`),
        (_ = $(e, I)));
      continue;
    }
    if (Tt(e, _, I)) {
      ((S += `
`),
        (_ = $(e, I)));
      for (var ee = !1, te = 0; te < S.length; te++) {
        var z = S.charCodeAt(te);
        if (z !== c && z !== s && z !== a && z !== o) {
          ee = !0;
          break;
        }
      }
      if (w && !ee)
        if (_ < e.length) {
          var ne = vt(e, _),
            re = Nt(e, _, ne);
          if (!re || re.ordered !== f.ordered || re.marker !== f.marker) break;
          T = !0;
        } else break;
      if (_ < e.length) {
        var ie = vt(e, _);
        wt(e, _, ie);
        var V = e.charCodeAt(_ + Ct);
        if ((V === g || V === y || V === b) && St <= 3 && Ot(e, _)) break;
        var ae = Nt(e, _, ie);
        if (
          ae &&
          ae.ordered === f.ordered &&
          ae.marker === f.marker &&
          ae.markerCol < v
        ) {
          T = !0;
          continue;
        }
        if (!Tt(e, _, ie) && St < v) break;
      }
      continue;
    }
    if (St >= v) {
      var oe = Ft(e, _, I, v);
      if (Pt > 0) {
        for (var se = ``, ce = v, W = 0; W < Pt; W++) ((se += ` `), ce++);
        for (var G = oe; G < I; G++)
          if (e.charCodeAt(G) === o) {
            for (var le = 4 - (ce % 4), K = 0; K < le; K++) se += ` `;
            ce += le;
          } else ((se += e[G]), ce++);
        S +=
          se +
          `
`;
      } else
        S +=
          e.slice(oe, I) +
          `
`;
      _ = $(e, I);
      continue;
    }
    for (var ue = !1, de = 0; de < S.length; de++) {
      var fe = S.charCodeAt(de);
      if (fe !== c && fe !== s && fe !== a && fe !== o) {
        ue = !0;
        break;
      }
    }
    if (!T && ue && !w) {
      var pe = _ + Ct,
        me = e.charCodeAt(pe);
      if (!(
        me === m ||
        me === p ||
        me === x ||
        me === l ||
        me === u ||
        ((me === g || me === y || me === b || me === B) &&
          (Ot(e, _) !== null || Nt(e, _, I) !== null)) ||
        (me >= H && me <= U && Nt(e, _, I) !== null)
      )) {
        ((S +=
          `` +
          e.slice(pe, I) +
          `
`),
          (_ = $(e, I)));
        continue;
      }
    }
    break;
  }
  if (
    (h.push({ contentCol: v, raw: S, hasBlankAfter: T, isEmpty: w }),
    h.length === 0)
  )
    return null;
  var he = E;
  if (!he)
    for (var ge = 0; ge < h.length; ge++) {
      if (h[ge].hasBlankAfter && ge < h.length - 1) {
        he = !0;
        break;
      }
      if (!h[ge].isEmpty) {
        for (
          var _e = h[ge].raw,
            ve = _e.length,
            J = 0,
            Y = !1,
            ye = !1,
            X = !1,
            be = !1,
            xe = 0,
            Se = 0,
            Ce = -1;
          J < ve;
        ) {
          var Z = _e.indexOf(
            `
`,
            J,
          );
          if ((Z < 0 && (Z = ve), be)) {
            wt(_e, J, Z);
            for (
              var we = _e.slice(J + Ct, Z), Q = 0;
              Q < we.length && we.charCodeAt(Q) === xe;
            )
              Q++;
            (Q >= Se && we.slice(Q).trim() === `` && (be = !1),
              (J = Z < ve ? Z + 1 : ve));
            continue;
          }
          if (Tt(_e, J, Z)) {
            (Ce >= 0 ? (X = !0) : Y && (ye = !0), (J = Z < ve ? Z + 1 : ve));
            continue;
          }
          if ((wt(_e, J, Z), Ce >= 0)) {
            if (St >= Ce) {
              J = Z < ve ? Z + 1 : ve;
              continue;
            }
            var Te = Nt(_e, J, Z);
            if (Te && Te.markerCol < Ce && Te.contentCol <= Ce) {
              J = Z < ve ? Z + 1 : ve;
              continue;
            }
            if (Te) {
              J = Z < ve ? Z + 1 : ve;
              continue;
            }
            ((Ce = -1), (X &&= ((ye = !0), !1)));
          }
          var Ee = _e.slice(J + Ct, Z),
            De = Ee.charCodeAt(0);
          if ((De === l || De === u) && St <= 3) {
            for (var Oe = 0; Oe < Ee.length && Ee.charCodeAt(Oe) === De;) Oe++;
            if (Oe >= 3) {
              if (ye && Y) {
                he = !0;
                break;
              }
              ((be = !0),
                (xe = De),
                (Se = Oe),
                (Y = !0),
                (J = Z < ve ? Z + 1 : ve));
              continue;
            }
          }
          var ke = St <= 3 ? Nt(_e, J, Z) : null;
          if (ke && Y) {
            if (ye) {
              he = !0;
              break;
            }
            ((Ce = ke.contentCol),
              (X = !1),
              (J = Z < ve ? Z + 1 : ve),
              (Y = !0));
            continue;
          }
          if (ye) {
            he = !0;
            break;
          }
          ((Y = !0), (J = Z < ve ? Z + 1 : ve));
        }
        if (he) break;
      }
    }
  for (var Ae = [], je = 0; je < h.length; je++) {
    for (
      var Me = h[je], Ne = Me.raw, Pe = Ne.length;
      Pe > 0 && Ne.charCodeAt(Pe - 1) === c;
    )
      Pe--;
    var Fe = Pe < Ne.length ? Ne.slice(0, Pe) : Ne,
      Ie = null;
    if (Fe.length >= 3 && Fe.charCodeAt(0) === d) {
      var Le = Fe[1];
      (Le === ` ` || Le === `x` || Le === `X`) &&
        Fe.charCodeAt(2) === C &&
        ((Ie = { type: q.gfmTask, completed: Le === `x` || Le === `X` }),
        (Fe = Fe.slice(3)));
    }
    var Re;
    if (Me.isEmpty && Fe.trim() === ``) Re = [];
    else if (he) {
      var ze = n.inList;
      ((n.inList = !0), (Re = bn(Fe, n, r)), (n.inList = ze));
    } else {
      var Be = n.inList;
      if (
        ((n.inList = !0),
        (Re = bn(Fe, n, r)),
        (n.inList = Be),
        Re.length === 1 && Re[0].type === q.paragraph)
      )
        Re = Re[0].children;
      else {
        for (var Ve = [], He = 0; He < Re.length; He++)
          if (Re[He].type === q.paragraph)
            for (var Ue = Re[He].children, We = 0; We < Ue.length; We++)
              Ve.push(Ue[We]);
          else Ve.push(Re[He]);
        Re = Ve;
      }
    }
    Ie ? Ae.push([Ie, { type: q.text, text: ` ` }, ...Re]) : Ae.push(Re);
  }
  return {
    node: {
      type: f.ordered ? q.orderedList : q.unorderedList,
      start: f.ordered ? f.start : void 0,
      items: Ae,
    },
    end: _,
  };
}
var Lt = new Set(
  `address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(
    `.`,
  ),
);
function Rt(e, t, n) {
  let r = {};
  for (let [o, s] of Object.entries(e)) {
    let e = o,
      c = o.toLowerCase();
    if (c === `style` && typeof s == `string`) {
      let t = {},
        n = [],
        i = 0,
        a = 0;
      for (let e = 0; e < s.length; e++) {
        let t = s.charCodeAt(e);
        t === ae
          ? i++
          : t === oe
            ? i--
            : t === L && i === 0 && (n.push(s.slice(a, e)), (a = e + 1));
      }
      a < s.length && n.push(s.slice(a));
      let o = !1;
      (n.forEach((e) => {
        let n = e.indexOf(`:`);
        if (n === -1) return;
        let r = e.slice(0, n).trim(),
          i = e.slice(n + 1).trim();
        if (r && i) {
          if (/url\s*\(\s*(javascript|vbscript|data:(?!image\/))/i.test(i)) {
            o = !0;
            return;
          }
          let e =
            r.indexOf(`-`) === -1
              ? r
              : r.replace(/-([a-z])/g, (e, t) => t.toUpperCase());
          t[e] = i;
        }
      }),
        !o && Object.keys(t).length > 0 && (r[e] = t));
    } else if ((c === `href` || c === `src`) && n?.sanitizer) {
      let i = n.sanitizer(s, t, c);
      i !== null && (r[e] = i);
    } else if (s === ``) r[e] = !0;
    else if (
      s.length >= 2 &&
      s.charCodeAt(0) === ie &&
      s.charCodeAt(s.length - 1) === V
    ) {
      var i = s.slice(1, -1);
      if (i.length > 0) {
        var a = i.charCodeAt(0);
        if (a === d || a === ie)
          try {
            r[e] = JSON.parse(i);
            continue;
          } catch {}
      }
      if (i === `true`) {
        r[e] = !0;
        continue;
      }
      if (i === `false`) {
        r[e] = !1;
        continue;
      }
      if (n?.evalUnserializableExpressions)
        try {
          r[e] = (0, eval)(`(` + i + `)`);
          continue;
        } catch {}
      r[e] = i;
    } else r[e] = s;
  }
  return r;
}
function zt(e, t, n) {
  let r = t.length;
  if (r === 0) return n;
  var i = t.charCodeAt(0);
  if (!((i >= W && i <= G) || (i >= le && i <= K))) {
    for (var a = String.fromCharCode(i), o = e.length - r, s = n; s <= o;) {
      var c = e.indexOf(a, s);
      if (c === -1 || c > o) return -1;
      for (var l = !0, u = 1; u < r; u++) {
        var d = e.charCodeAt(c + u),
          f = t.charCodeAt(u);
        if (
          (d >= W && d <= G && (d += de),
          f >= W && f <= G && (f += de),
          d !== f)
        ) {
          l = !1;
          break;
        }
      }
      if (l) return c;
      s = c + 1;
    }
    return -1;
  }
  i >= W && i <= G && (i += de);
  for (let a = n; a <= e.length - r; a++) {
    var p = e.charCodeAt(a);
    if ((p >= W && p <= G && (p += de), p !== i)) continue;
    let n = !0;
    for (let i = 1; i < r; i++) {
      let r = e.charCodeAt(a + i),
        o = t.charCodeAt(i);
      if (
        (r >= W && r <= G && (r += de), o >= W && o <= G && (o += de), r !== o)
      ) {
        n = !1;
        break;
      }
    }
    if (n) return a;
  }
  return -1;
}
function Bt(e, t, n) {
  let r = t.length;
  var i = t.charCodeAt(0);
  i >= W && i <= G && (i += de);
  for (let o = Math.min(n, e.length - r); o >= 0; o--) {
    var a = e.charCodeAt(o);
    if ((a >= W && a <= G && (a += de), a !== i)) continue;
    let n = !0;
    for (let i = 1; i < r; i++) {
      let r = e.charCodeAt(o + i),
        a = t.charCodeAt(i);
      if (
        (r >= W && r <= G && (r += de), a >= W && a <= G && (a += de), r !== a)
      ) {
        n = !1;
        break;
      }
    }
    if (n) return o;
  }
  return -1;
}
var Vt = -1;
function Ht(e, t, n) {
  let r = n.toLowerCase(),
    i = `<` + r,
    s = `</` + r,
    l = 1,
    u = t,
    d = e.length;
  for (Vt = -1; u < d && l > 0;) {
    let t = zt(e, i, u),
      n = zt(e, s, u);
    if (n === -1) return -1;
    if (t !== -1 && t < n) {
      let n = ot(e, t);
      n
        ? (n.tag.toLowerCase() === r &&
            !n.isClosing &&
            !n.selfClosing &&
            !Ce(n.tag) &&
            l++,
          (u = n.end))
        : (u = t + 1);
    } else {
      var f = n + s.length,
        m = f < d ? e.charCodeAt(f) : 62;
      if ((m === p || m === a || m === o || m === c) && (l--, l === 0)) {
        Vt = n;
        let t = n + s.length;
        for (; t < d && e.charCodeAt(t) !== p;) t++;
        return t + 1;
      }
      u = n + 1;
    }
  }
  return -1;
}
function Ut(e, t, n, r) {
  if (r.ignoreHTMLBlocks || r.disableParsingRawHTML) return null;
  var i = vt(e, t);
  if ((wt(e, t, i), St > 3 && !n.inHTML)) return null;
  var s = t + Ct;
  if (e.charCodeAt(s) !== x) return null;
  var l = e.indexOf(`>`, s + 1);
  if (l !== -1 && l < i) {
    var u = e.slice(s + 1, l);
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(u) || /^[^\s@]+@[^\s@]+$/.test(u))
      return null;
  }
  var d = Wt(e, s);
  if (d >= 1 && d <= 5) {
    var f = e.length;
    if (d === 1) {
      for (var m = e.length, h = 0; h < Ye.length; h++) {
        var g = zt(e, `</` + Ye[h] + `>`, s);
        g >= 0 && g < m && (m = g);
      }
      if (m < e.length) {
        var _ = e.indexOf(`>`, m);
        f = _ >= 0 ? $(e, _ + 1) : e.length;
      }
    } else {
      var v = d === 2 ? `-->` : d === 3 ? `?>` : d === 4 ? `>` : `]]>`,
        y = e.indexOf(v, s);
      y >= 0 && (f = $(e, y + v.length));
    }
    var b = e.slice(s, f);
    if (d >= 2)
      return {
        node: { type: q.htmlComment, text: b, h: !1, raw: !0, endPos: f },
        end: f,
      };
    var S = `div`,
      C = b.match(/^<\/?([a-zA-Z][a-zA-Z0-9-]*)/);
    C && (S = C[1]);
    var w = ot(e, s),
      T = {},
      E;
    w &&
      !w.isClosing &&
      ((T = Rt(w.attrs, S, r)), (E = w.whitespaceBeforeAttrs + w.rawAttrs));
    var D = [],
      O = zt(b, `</` + S.toLowerCase(), 0),
      k = b,
      A = ``;
    if (w && w.isClosing)
      for (
        k = b.slice(w.end - s);
        k.length > 0 && k.charCodeAt(k.length - 1) === c;
      )
        k = k.slice(0, -1);
    else if (w && !w.isClosing) {
      var P = w.end - s;
      if (O !== -1)
        for (
          k = b.slice(P), k.charCodeAt(0) === c && (k = k.slice(1));
          k.length > 0 && k.charCodeAt(k.length - 1) === c;
        )
          k = k.slice(0, -1);
      else
        for (k = b; k.length > 0 && k.charCodeAt(k.length - 1) === c;)
          k = k.slice(0, -1);
      O !== -1 && (A = b.slice(P, O).trim());
    }
    var F = w ? w.isClosing : !1;
    return {
      node: {
        type: q.htmlBlock,
        tag: S,
        attrs: T,
        f: E,
        children: D,
        a: k,
        text: A,
        c: !0,
        b: F,
        endPos: f,
        e: !0,
      },
      end: f,
    };
  }
  if (d === 6 || d === 7) {
    var I = bt(e, t),
      L = I < e.length ? I : e.length,
      R = e.slice(s, L),
      ee = I < e.length ? $(e, I) : e.length,
      z = ot(e, s);
    if (z) {
      var ne = z.tag,
        B = ne.toLowerCase();
      if (z.isClosing) {
        var re = e.slice(z.end, L);
        return {
          node: {
            type: q.htmlBlock,
            tag: ne,
            attrs: {},
            children: [],
            a: re,
            text: re,
            c: !0,
            b: !0,
            endPos: L,
            e: d === 6,
          },
          end: ee,
        };
      }
      if (z.selfClosing || Ce(ne))
        return {
          node: {
            type: q.htmlBlock,
            tag: ne,
            attrs: Rt(z.attrs, ne, r),
            f: z.whitespaceBeforeAttrs + z.rawAttrs,
            children: [],
            a: ``,
            text: ``,
            c: !1,
            b: !1,
            endPos: z.end,
            e: d === 6,
          },
          end:
            z.end < e.length && e.charCodeAt(z.end) === c ? z.end + 1 : z.end,
        };
      var ie = n.d || 0,
        V = e.slice(s, L),
        ae = -1,
        oe = -1;
      if (ie < 10) {
        for (
          var se = `</` + B, ce = z.end - s, H = 1, U = ce;
          U < V.length && H > 0;
        ) {
          var le = zt(V, `<` + B, U),
            K = zt(V, se, U);
          if (K === -1) break;
          if (le !== -1 && le < K) {
            var ue = le + B.length + 1;
            if (ue < V.length) {
              var de = V.charCodeAt(ue);
              (de === a || de === o || de === c || de === p || de === te) &&
                H++;
            }
            U = le + 1;
          } else {
            var fe = K + se.length;
            if (fe < V.length) {
              var pe = V.charCodeAt(fe);
              if (
                (pe === p || pe === a || pe === o || pe === c) &&
                (H--, H === 0)
              ) {
                ae = K;
                for (var me = fe; me < V.length && V.charCodeAt(me) !== p;)
                  me++;
                oe = me + 1;
                break;
              }
            } else if ((H--, H === 0)) {
              ((ae = K), (oe = V.length));
              break;
            }
            U = K + 1;
          }
        }
        var he = !1;
        if (ae === -1 && d === 6 && !z.isClosing) {
          var ge = Ht(e, z.end, B);
          if (ge !== -1) {
            for (
              var _e = Vt,
                ve = z.end,
                J = !1,
                Y = !1,
                ye = !1,
                X = 0,
                be = !1,
                xe = !1,
                Se = ve;
              Se < _e;
            ) {
              var Z = e.charCodeAt(Se);
              if (Z === c) (xe && (J = !0), be || X++, (xe = !0), Se++);
              else if (Z === a || Z === o) Se++;
              else {
                if (!be && ((be = !0), X >= 2 && Z === x)) {
                  ye = !0;
                  break;
                }
                if (((xe = !1), Z === x)) {
                  var we = e.charCodeAt(Se + 1) | 32;
                  if (
                    (we === M || we === N || we === j) &&
                    ((Qe.lastIndex = Se), Qe.test(e))
                  ) {
                    Y = !0;
                    break;
                  }
                }
                Se++;
              }
            }
            if (J && !ye && !Y) {
              var Q = vt(e, ge);
              ((L = Q),
                (ee = $(e, Q)),
                (V = e.slice(s, L)),
                (R = e.slice(s, L)),
                (ae = _e - s),
                (oe = ge - s),
                (he = !0));
            }
          }
        }
      }
      var Te =
          z.rawAttrs.indexOf(`
`) !== -1 ||
          z.whitespaceBeforeAttrs.indexOf(`
`) !== -1,
        Ee = !1;
      ae !== -1 && (Ee = V.slice(oe).trim().length === 0);
      var De = !1,
        Oe = L,
        ke = ee;
      if (ae !== -1) {
        var Ae = s + oe,
          je = vt(e, Ae - 1);
        if (Ae < je) {
          for (
            var Me = Ae;
            Me < je && (e.charCodeAt(Me) === a || e.charCodeAt(Me) === o);
          )
            Me++;
          if (Me < je && e.charCodeAt(Me) === x) {
            var Ne = ot(e, Me);
            Ne && !Ne.isClosing && ((De = !0), (Oe = Ae), (ke = Ae), (Ee = !0));
          }
        }
        if (!De) {
          var Pe = $(e, je);
          if (Pe < L) {
            for (
              var Fe = Pe;
              Fe < L && (e.charCodeAt(Fe) === a || e.charCodeAt(Fe) === o);
            )
              Fe++;
            Fe < L &&
              e.charCodeAt(Fe) === x &&
              ot(e, Fe) &&
              ((De = !0), (Oe = je), (ke = Pe), (Ee = !0));
          }
        }
        !De &&
          n.inHTML &&
          ((De = !0),
          (Oe = je),
          (ke = $(e, je)),
          (Ee = e.slice(Ae, je).trim().length === 0));
      }
      var Ie = [],
        Le = ``;
      if (ae !== -1) {
        Le = V.slice(z.end - s, ae);
        var Re = Le.trim();
        if (Re) {
          var { inline: ze, inHTML: Be, d: Ve } = n;
          if (((n.inHTML = !0), (n.d = ie + 1), B === `p`))
            ((n.inline = !0), (Ie = vn(Re, 0, Re.length, n, r)));
          else {
            var He =
                Le.indexOf(`

`) !== -1,
              Ue = $e.test(Re),
              We = et.test(Re),
              Ge = He || Ue || (n.inHTML && We);
            Le.length >= 2 &&
            Le.charCodeAt(0) === c &&
            Le.charCodeAt(Le.length - 1) === c &&
            !He &&
            !Ue &&
            !We
              ? (Ie = [{ type: q.text, text: Re }])
              : Ge || We
                ? ((n.inline = !1), (Ie = bn(Le, n, r)))
                : ((n.inline = !0), (Ie = vn(Re, 0, Re.length, n, r)));
          }
          ((n.inline = ze), (n.inHTML = Be), (n.d = Ve));
        }
      }
      var Ke = !1;
      if (d === 6 && ae !== -1 && !n.inHTML && !Te) {
        var qe = Le,
          Je = /<[a-zA-Z][^>]*>/.test(qe),
          Ze =
            /\n\n/.test(qe) ||
            /^(\s{0,3}#[#\s]|\s{0,3}[-*+]\s|\s{0,3}\d+\.\s|\s{0,3}>\s|\s{0,3}```)/m.test(
              qe,
            );
        Je && !Ze && (Ke = !0);
      }
      if (!he && (n.inHTML || d === 7 || Te || !Ee || Ke)) {
        var tt,
          nt = !1;
        if (ae !== -1 && De) {
          var rt = !1;
          if (n.inHTML && oe < V.length) {
            for (var it = oe; it < V.length && V.charCodeAt(it) !== c;) it++;
            var at = V.slice(oe, it).trim();
            rt =
              at.length > 1 &&
              at.charCodeAt(0) === x &&
              at.charCodeAt(1) !== te;
          }
          ((tt = rt ? V.slice(z.end - s) : Le), (nt = !0));
        } else
          (d === 7 || n.inHTML) && ae !== -1
            ? ((tt = V.slice(z.end - s)),
              tt.charCodeAt(0) === c && (tt = tt.slice(1)))
            : De
              ? (tt = e.slice(s, Oe))
              : Te
                ? (tt = R)
                : ((tt = V.slice(z.end - s)),
                  tt.charCodeAt(0) === c && (tt = tt.slice(1)));
        var st = {
          type: q.htmlBlock,
          tag: ne,
          attrs: Rt(z.attrs, ne, r),
          f: z.whitespaceBeforeAttrs + z.rawAttrs,
          children: Ie,
          a: tt,
          text: tt,
          c: !0,
          b: !1,
          endPos: Oe,
          e: d === 6,
        };
        return (nt && (st.k = !0), { node: st, end: ke });
      }
      return {
        node: {
          type: q.htmlBlock,
          tag: ne,
          attrs: Rt(z.attrs, ne, r),
          f: z.whitespaceBeforeAttrs + z.rawAttrs,
          children: Ie,
          a: he ? `` : Le,
          text: Le,
          c: !1,
          b: !1,
          endPos: Oe,
          e: d === 6,
        },
        end: ke,
      };
    }
    var ct = R.match(/^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)/),
      lt = ct ? ct[2] : `div`,
      ut = ct ? ct[1] === `/` : !1,
      dt = R;
    if (ut) {
      var ft = R.indexOf(`>`);
      ft !== -1 && (dt = R.slice(ft + 1));
    }
    return {
      node: {
        type: q.htmlBlock,
        tag: lt,
        attrs: {},
        children: [],
        a: dt,
        text: dt,
        c: !0,
        b: ut,
        endPos: L,
        e: d === 6,
      },
      end: ee,
    };
  }
  var pt = ot(e, s);
  if (!pt) return null;
  var mt = pt.tag,
    ht = mt.toLowerCase(),
    gt = mt.charCodeAt(0),
    _t = gt >= W && gt <= G;
  if (!_t && !Lt.has(ht) && !Xe.has(ht) && !ht.includes(`-`)) return null;
  if (pt.isClosing)
    return {
      node: {
        type: q.htmlSelfClosing,
        tag: mt,
        attrs: {},
        a: e.slice(s, pt.end),
        b: !0,
        endPos: pt.end,
      },
      end: pt.end,
    };
  var yt = Ht(e, pt.end, mt),
    xt = [];
  if (yt !== -1) {
    var Tt = Vt,
      Et = e.slice(pt.end, Tt),
      Dt = Et.trim();
    if (Dt) {
      var Ot =
          Et.indexOf(`

`) !== -1,
        kt = $e.test(Dt),
        At = et.test(Dt),
        jt = n.inline,
        Mt = n.inHTML,
        Nt = n.d;
      ((n.inHTML = !0),
        (n.d = (n.d || 0) + 1),
        Ot || kt || At
          ? ((n.inline = !1), (xt = bn(Et, n, r)))
          : ((n.inline = !0), (xt = vn(Dt, 0, Dt.length, n, r))),
        (n.inline = jt),
        (n.inHTML = Mt),
        (n.d = Nt));
    }
    var Pt = vt(e, yt),
      Ft = e.slice(yt, Pt).trim() ? yt : $(e, yt),
      It = _t ? e.slice(s, yt) : e.slice(s, Ft),
      Bt = _t ? yt : Ft;
    return {
      node: {
        type: q.htmlBlock,
        tag: mt,
        attrs: Rt(pt.attrs, mt, r),
        f: pt.whitespaceBeforeAttrs + pt.rawAttrs,
        children: xt,
        a: It,
        text: _t ? Et : It,
        c: !0,
        b: !1,
        endPos: Bt,
        e: !1,
      },
      end: Ft,
    };
  }
  var Ut = bt(e, pt.end),
    Gt = Ut < e.length ? $(e, Ut) : Ut,
    Kt = e.slice(pt.end, Ut);
  if (Kt.trim()) {
    var { inline: qt, inHTML: Jt, d: Yt } = n;
    ((n.inline = !1),
      (n.inHTML = !0),
      (n.d = (n.d || 0) + 1),
      (xt = bn(Kt, n, r)),
      (n.inline = qt),
      (n.inHTML = Jt),
      (n.d = Yt));
  }
  var Xt = e.slice(pt.end, Ut);
  return {
    node: {
      type: q.htmlBlock,
      tag: mt,
      attrs: Rt(pt.attrs, mt, r),
      f: pt.whitespaceBeforeAttrs + pt.rawAttrs,
      children: xt,
      a: Xt,
      text: Kt,
      c: !0,
      b: !1,
      endPos: Ut,
      e: !1,
    },
    end: Gt,
  };
}
function Wt(e, t) {
  if (e.charCodeAt(t) !== x) return 0;
  var n = t + 1,
    r = e.length;
  if (
    e.charCodeAt(n) === w &&
    e.charCodeAt(n + 1) === g &&
    e.charCodeAt(n + 2) === g
  )
    return 2;
  if (e.charCodeAt(n) === R) return 3;
  if (e.charCodeAt(n) === w) {
    var i = e.charCodeAt(n + 1);
    if (i >= W && i <= G) return 4;
    if (e.slice(n + 1, n + 8) === `[CDATA[`) return 5;
  }
  for (var s = e.charCodeAt(n) === te, l = s ? n + 1 : n, u = l; u < r;) {
    var d = e.charCodeAt(u);
    if (
      (d >= W && d <= G) ||
      (d >= le && d <= K) ||
      (d >= H && d <= U) ||
      d === g
    )
      u++;
    else break;
  }
  if (u === l) return 0;
  var f = e.slice(l, u);
  if (Xe.has(f.toLowerCase())) {
    if (s) return 0;
    var m = e.charCodeAt(u);
    return +(m === a || m === o || m === p || m === c || u >= r);
  }
  if (Lt.has(f.toLowerCase())) {
    if (s) {
      for (
        var h = u;
        h < r && (e.charCodeAt(h) === a || e.charCodeAt(h) === o);
      )
        h++;
      return h < r && e.charCodeAt(h) === p ? 6 : 0;
    }
    var _ = u < r ? e.charCodeAt(u) : -1;
    return _ === a || _ === o || _ === p || _ === c || _ === te || _ === -1
      ? 6
      : 0;
  }
  if (s) {
    for (var v = u; v < r && (e.charCodeAt(v) === a || e.charCodeAt(v) === o);)
      v++;
    if (v < r && e.charCodeAt(v) === p) {
      var y = vt(e, t);
      if (e.slice(v + 1, y).trim() === ``) return 7;
    }
  } else {
    var b = vt(e, t),
      S = ot(e, t);
    if (S && S.end <= b && e.slice(S.end, b).trim() === ``) return 7;
  }
  return 0;
}
function Gt(e, t, n) {
  for (
    var r = 0, i = e.length;
    r < i && (e.charCodeAt(r) === a || e.charCodeAt(r) === o);
  )
    r++;
  for (; i > r && (e.charCodeAt(i - 1) === a || e.charCodeAt(i - 1) === o);)
    i--;
  (r < i && e.charCodeAt(r) === re && r++,
    i > r &&
      e.charCodeAt(i - 1) === re &&
      (i - 2 < r || e.charCodeAt(i - 2) !== v) &&
      i--);
  for (var s = [], c = r, u = !1, d = [], f = r; f < i;) {
    var p = e.charCodeAt(f);
    if (p === v && f + 1 < i) {
      e.charCodeAt(f + 1) === re
        ? (u || ((u = !0), (d = [])),
          d.push(e.slice(c, f)),
          d.push(`|`),
          (f += 2),
          (c = f))
        : (f += 2);
      continue;
    }
    if (p === l) {
      for (var m = 0; f < i && e.charCodeAt(f) === l;) (m++, f++);
      for (var h = !1; f < i && !h;) {
        for (var g = 0; f < i && e.charCodeAt(f) === l;) (g++, f++);
        g === m ? (h = !0) : g === 0 && f++;
      }
      continue;
    }
    if (p === re) {
      var _ = u ? (d.push(e.slice(c, f)), d.join(``)) : e.slice(c, f);
      (s.push(_.trim()), f++, (c = f), (u = !1), (d = []));
      continue;
    }
    f++;
  }
  var y = u ? (d.push(e.slice(c, i)), d.join(``)) : e.slice(c, i);
  return (
    s.push(y.trim()),
    s.map(function (e) {
      var r = e.indexOf(`\\|`) === -1 ? e : e.replace(/\\\|/g, `|`);
      return vn(r, 0, r.length, t, n);
    })
  );
}
function Kt(e, t, n, r) {
  let i = vt(e, t);
  var s = e.indexOf(`|`, t);
  if (s < 0 || s >= i) return null;
  let c = $(e, i);
  if (c >= e.length) return null;
  let d = vt(e, c);
  if (!at(e, c, d)) return null;
  let f = e.slice(t, i),
    h = e.slice(c, d);
  for (
    var _ = [], v = 0, x = h.length;
    v < x && (h.charCodeAt(v) === a || h.charCodeAt(v) === o);
  )
    v++;
  for (v < x && h.charCodeAt(v) === re && v++; v < x;) {
    for (; v < x && (h.charCodeAt(v) === a || h.charCodeAt(v) === o);) v++;
    if (v >= x || h.charCodeAt(v) === re) break;
    var S = h.charCodeAt(v) === E;
    for (S && v++; v < x && h.charCodeAt(v) === g;) v++;
    var C = v < x && h.charCodeAt(v) === E;
    for (
      C && v++, _.push(S && C ? `center` : C ? `right` : S ? `left` : null);
      v < x && (h.charCodeAt(v) === a || h.charCodeAt(v) === o);
    )
      v++;
    v < x && h.charCodeAt(v) === re && v++;
  }
  let w = Gt(f, n, r);
  if (_.length !== w.length) return null;
  let T = [],
    D = $(e, d);
  for (; D < e.length;) {
    let t = vt(e, D),
      i = e.slice(D, t);
    if (Tt(e, D, t)) break;
    if ((wt(e, D, t), St < 4)) {
      var O = e.charCodeAt(D + Ct);
      if (O === p || O === m || ((O === g || O === y || O === b) && Ot(e, D)))
        break;
      if (O === l || O === u) {
        for (var k = D + Ct, A = 0; k < t && e.charCodeAt(k) === O;) (A++, k++);
        if (A >= 3) break;
      }
    }
    (T.push(Gt(i, n, r)), (D = $(e, t)));
  }
  if ((r.streaming || r.optimizeForStreaming) && T.length === 0) return null;
  for (var j = w.length, M = 0; M < T.length; M++)
    if (T[M].length < j) for (; T[M].length < j;) T[M].push([]);
    else T[M].length > j && (T[M].length = j);
  return { node: { type: q.table, header: w, cells: T, align: _ }, end: D };
}
function qt(e, t, n) {
  if ((wt(e, t, vt(e, t)), St > 3)) return null;
  var r = t + Ct;
  if (e.charCodeAt(r) !== d) return null;
  if (r + 1 < e.length && e.charCodeAt(r + 1) === f) return Jt(e, r, n) || null;
  n.refs ||= {};
  var i = ct(e, r, n.refs);
  return i === null ? null : { node: { type: q.refCollection }, end: i };
}
function Jt(e, t, n) {
  var r = e.length;
  if (e.charCodeAt(t) !== d || t + 1 >= r || e.charCodeAt(t + 1) !== f)
    return null;
  for (var i = t + 2, s = i; i < r && e.charCodeAt(i) !== C;) {
    if (e.charCodeAt(i) === c) return null;
    i++;
  }
  if (i >= r) return null;
  var l = (`^` + e.slice(s, i)).toLowerCase();
  if ((i++, i >= r || e.charCodeAt(i) !== E)) return null;
  for (i++; i < r && (e.charCodeAt(i) === a || e.charCodeAt(i) === o);) i++;
  if (i < r && e.charCodeAt(i) === c)
    for (i++; i < r && (e.charCodeAt(i) === a || e.charCodeAt(i) === o);) i++;
  var u = e.indexOf(
    `
`,
    i,
  );
  u < 0 && (u = r);
  for (var p = e.slice(i, u).trim(), m = u < r ? u + 1 : r; m < r;) {
    var h = vt(e, m);
    if ((wt(e, m, h), St >= 2 && !Tt(e, m, h)))
      ((p +=
        `
` + e.slice(m, h)),
        (m = $(e, h)));
    else if (Tt(e, m, h)) {
      var g = $(e, h);
      if (g < r && (wt(e, g, vt(e, g)), St >= 2)) {
        ((p += `
`),
          (m = $(e, h)));
        continue;
      }
      break;
    } else break;
  }
  return (
    n.refs[l] || (n.refs[l] = { target: p, title: void 0 }),
    { node: { type: q.footnote }, end: m }
  );
}
function Yt(e, t, n, r) {
  let i = t,
    d = 0,
    f = 0,
    h = -1;
  for (; i < e.length;) {
    let t = h >= 0 ? h : vt(e, i);
    if (((h = -1), Tt(e, i, t))) break;
    if ((wt(e, i, t), St < 4 && f > 0 && !n.g)) {
      let n = e.charCodeAt(i + Ct);
      if (n === _ || n === g) {
        let r = i + Ct;
        for (; r < t && e.charCodeAt(r) === n;) r++;
        for (; r < t && (e.charCodeAt(r) === a || e.charCodeAt(r) === o);) r++;
        if (r >= t) {
          ((d = n === _ ? 1 : 2), (i = $(e, t)));
          break;
        }
      }
    }
    f = t;
    let s = $(e, t);
    if (s < e.length) {
      if (e.charCodeAt(s) === se) {
        var v = vt(e, s);
        ((i = $(e, v)), (f = v));
        continue;
      }
      let t = vt(e, s);
      if (((h = t), wt(e, s, t), St < 4)) {
        let c = e.charCodeAt(s + Ct);
        if (c === p) {
          i = s;
          break;
        }
        if (c === m && Et(e, s, n, r)) {
          i = s;
          break;
        }
        if (c === l || c === u) {
          for (var S = s + Ct, C = 0; S < t && e.charCodeAt(S) === c;)
            (C++, S++);
          if (C >= 3) {
            i = s;
            break;
          }
        }
        if (c === x) {
          var T = s + Ct + 1,
            E = T < t ? e.charCodeAt(T) : 0,
            D = E === w || E === R;
          if (!D && E === te) {
            for (
              var O = T + 1, k = O;
              k < t &&
              ((e.charCodeAt(k) >= W && e.charCodeAt(k) <= G) ||
                (e.charCodeAt(k) >= le && e.charCodeAt(k) <= K) ||
                (e.charCodeAt(k) >= H && e.charCodeAt(k) <= U) ||
                e.charCodeAt(k) === g);
            )
              k++;
            k > O && (D = Lt.has(e.slice(O, k).toLowerCase()));
          } else if (!D) {
            for (
              var A = T;
              A < t &&
              ((e.charCodeAt(A) >= W && e.charCodeAt(A) <= G) ||
                (e.charCodeAt(A) >= le && e.charCodeAt(A) <= K) ||
                (e.charCodeAt(A) >= H && e.charCodeAt(A) <= U) ||
                e.charCodeAt(A) === g);
            )
              A++;
            if (A > T) {
              var j = e.slice(T, A).toLowerCase();
              D = Lt.has(j) || Xe.has(j);
            }
          }
          if (D && Ut(e, s, n, r)) {
            i = s;
            break;
          }
        }
        if (c === g || c === y || c === B) {
          let n = s + Ct + 1;
          if (
            n < t &&
            (e.charCodeAt(n) === a || e.charCodeAt(n) === o) &&
            yt(e, n, t) < t &&
            !Ot(e, s)
          ) {
            i = s;
            break;
          }
        }
        if (c >= H && c <= U) {
          let n = s + Ct;
          for (; n < t && e.charCodeAt(n) >= H && e.charCodeAt(n) <= U;) n++;
          if (
            n < t &&
            (e.charCodeAt(n) === ee || e.charCodeAt(n) === oe) &&
            n - (s + Ct) === 1 &&
            e.charCodeAt(s + Ct) === 49
          ) {
            var M = n + 1;
            if (
              M < t &&
              (e.charCodeAt(M) === a || e.charCodeAt(M) === o) &&
              yt(e, M, t) < t
            ) {
              i = s;
              break;
            }
          }
        }
        if (c === re) {
          let n = $(e, t);
          if (n < e.length && at(e, n, vt(e, n))) {
            i = s;
            break;
          }
        }
        if ((c === g || c === y || c === b) && Ot(e, s)) {
          if (c !== g) {
            i = s;
            break;
          }
          let n = 0,
            r = s + Ct;
          for (; r < t && e.charCodeAt(r) === g;) (n++, r++);
          for (; r < t && (e.charCodeAt(r) === a || e.charCodeAt(r) === o);)
            r++;
          if (r < t) {
            i = s;
            break;
          }
        }
      }
    }
    i = $(e, t);
  }
  for (
    var N = d ? f : i;
    N > t &&
    (e.charCodeAt(N - 1) === c ||
      e.charCodeAt(N - 1) === s ||
      e.charCodeAt(N - 1) === a ||
      e.charCodeAt(N - 1) === o);
  )
    N--;
  for (var P = t; P < N && (e.charCodeAt(P) === a || e.charCodeAt(P) === o);)
    P++;
  if (P >= N) return null;
  for (var F = !1, I = P; I < N; I++)
    if (e.charCodeAt(I) === se) {
      F = !0;
      break;
    }
  var L = F ? e.slice(P, N).replace(/\u001E/g, ``) : e.slice(P, N);
  if (!L) return null;
  let z = Xt(L, 0, L.length, n, r);
  if (d) {
    let e = (r?.slugify || be)(L);
    return { node: { type: q.heading, level: d, children: z, id: e }, end: i };
  }
  return { node: { type: q.paragraph, children: z }, end: i };
}
function Xt(e, t, n, r, i) {
  var o = e.indexOf(
    `
`,
    t,
  );
  if (o < 0 || o >= n) return vn(e, t, n, r, i);
  for (var s = ``, u = t, d = t; d < n;) {
    var f = e.charCodeAt(d);
    if (f === l) {
      var p = Qt(e, d, n);
      if (p > d) {
        for (var m = !1, h = d; h < p; h++)
          if (e.charCodeAt(h) === c) {
            m = !0;
            break;
          }
        (m &&
          ((s += e.slice(u, d)),
          (s += e.slice(d, p).replace(/\n/g, ` `)),
          (u = p)),
          (d = p));
        continue;
      }
    }
    if (f === x) {
      var g = $t(e, d, n);
      if (g > d) {
        d = g;
        continue;
      }
    }
    if (f === c) {
      var _ = !1,
        y = 0;
      if (d > t && e.charCodeAt(d - 1) === v) ((_ = !0), (y = 1));
      else {
        for (var b = 0, S = d - 1; S >= t && e.charCodeAt(S) === a;) (b++, S--);
        b >= 2 && ((_ = !0), (y = b));
      }
      if (_) ((s += e.slice(u, d - y)), (s += ``));
      else {
        for (var C = d; C > u && e.charCodeAt(C - 1) === a;) C--;
        s +=
          e.slice(u, C) +
          `
`;
      }
      for (d++; d < n && e.charCodeAt(d) === a;) d++;
      u = d;
      continue;
    }
    d++;
  }
  return (u < n && (s += e.slice(u, n)), vn(s, 0, s.length, r, i));
}
function Zt(e, t, n) {
  if (e.charCodeAt(t) !== l) return null;
  let r = xt(e, t, n, 96),
    i = t + r;
  for (; i < n;) {
    let a = e.indexOf("`", i);
    if (a < 0 || a >= n) return null;
    let o = xt(e, a, n, 96);
    if (o === r) {
      let n = e.slice(t + r, a);
      return (
        (n = n.replace(/\n/g, ` `)),
        n.length > 0 &&
          n[0] === ` ` &&
          n[n.length - 1] === ` ` &&
          n.trim().length > 0 &&
          (n = n.slice(1, -1)),
        { node: { type: q.codeInline, text: n }, end: a + o }
      );
    }
    i = a + o;
  }
  return null;
}
function Qt(e, t, n) {
  if (e.charCodeAt(t) !== l) return t;
  let r = xt(e, t, n, 96),
    i = t + r;
  for (; i < n;) {
    let a = e.indexOf("`", i);
    if (a < 0 || a >= n) return t;
    let o = xt(e, a, n, 96);
    if (o === r) return a + o;
    i = a + o;
  }
  return t;
}
function $t(e, t, n) {
  if (e.charCodeAt(t) !== x) return t;
  if (t + 1 < n && e.charCodeAt(t + 1) === te) {
    let r = t + 2;
    for (; r < n && e.charCodeAt(r) !== p;) r++;
    return r < n ? r + 1 : t;
  }
  if (
    t + 3 < n &&
    e.charCodeAt(t + 1) === w &&
    e.charCodeAt(t + 2) === g &&
    e.charCodeAt(t + 3) === g
  ) {
    let n = e.indexOf(`-->`, t + 4);
    return n >= 0 ? n + 3 : t;
  }
  let r = t + 1,
    i = r;
  for (; r < n;) {
    let t = e.charCodeAt(r);
    if (
      (t >= W && t <= G) ||
      (t >= le && t <= K) ||
      (t >= H && t <= U) ||
      t === g
    )
      r++;
    else break;
  }
  if (r === i) return t;
  let a = e.slice(i, r).toLowerCase(),
    o = !1;
  for (; r < n;) {
    let i = e.charCodeAt(r);
    if (i === p) {
      r++;
      break;
    }
    if (i === te && r + 1 < n && e.charCodeAt(r + 1) === p) {
      ((r += 2), (o = !0));
      break;
    }
    if (i === ne || i === z) {
      var s = i;
      for (r++; r < n && e.charCodeAt(r) !== s;) r++;
      r < n && r++;
      continue;
    }
    if (i === c) return t;
    r++;
  }
  if (o || Ce(a)) return r;
  let l = 1;
  for (; r < n && l > 0;)
    if (e.charCodeAt(r) === x)
      if (r + 1 < n && e.charCodeAt(r + 1) === te) {
        let t = r + 2,
          i = t;
        for (
          ;
          i < n &&
          ((e.charCodeAt(i) >= W && e.charCodeAt(i) <= G) ||
            (e.charCodeAt(i) >= le && e.charCodeAt(i) <= K));
        )
          i++;
        if (e.slice(t, i).toLowerCase() === a) {
          for (; i < n && e.charCodeAt(i) !== p;) i++;
          if ((i < n && i++, l--, l === 0)) return i;
        }
        r = i;
      } else {
        let t = r + 1,
          i = t;
        for (
          ;
          i < n &&
          ((e.charCodeAt(i) >= W && e.charCodeAt(i) <= G) ||
            (e.charCodeAt(i) >= le && e.charCodeAt(i) <= K));
        )
          i++;
        (e.slice(t, i).toLowerCase() === a && l++, r++);
      }
    else r++;
  return r;
}
function en(e, t, n, r, i) {
  if (e.charCodeAt(t) !== u || t + 1 >= n || e.charCodeAt(t + 1) !== u)
    return null;
  let a = t + 2;
  for (; a + 1 < n;) {
    let o = e.charCodeAt(a);
    if (o === l) {
      let t = Qt(e, a, n);
      if (t > a) {
        a = t;
        continue;
      }
    }
    if (o === u && e.charCodeAt(a + 1) === u) {
      let n = e.slice(t + 2, a),
        o = vn(n, 0, n.length, r, i);
      return {
        node: { type: q.textFormatted, tag: `del`, children: o },
        end: a + 2,
      };
    }
    (o === v && a + 1 < n && a++, a++);
  }
  return null;
}
function tn(e, t, n, r, i) {
  if (e.charCodeAt(t) !== _ || t + 1 >= n || e.charCodeAt(t + 1) !== _)
    return null;
  let a = t + 2;
  for (; a + 1 < n;) {
    let o = e.charCodeAt(a);
    if (o === l) {
      let t = Qt(e, a, n);
      if (t > a) {
        a = t;
        continue;
      }
    }
    if (o === _ && e.charCodeAt(a + 1) === _ && a > t + 2) {
      let n = e.slice(t + 2, a),
        o = vn(n, 0, n.length, r, i);
      return {
        node: { type: q.textFormatted, tag: `mark`, children: o },
        end: a + 2,
      };
    }
    (o === v && a + 1 < n && a++, a++);
  }
  return null;
}
function nn(e, t, n) {
  return e < ue ? !!(pt(e) & Q) : Pe.test(t[n]);
}
function rn(e, t, n) {
  return e < ue ? !!(pt(e) & Z) : Fe.test(t[n]);
}
function an(e, t, n) {
  var r = e.charCodeAt(t);
  if (r !== y && r !== b) return null;
  var i = xt(e, t, n, r);
  if (i === 0) return null;
  var a = t > 0 ? e.charCodeAt(t - 1) : 32,
    o = t + i < n ? e.charCodeAt(t + i) : 32,
    s = rn(a, e, t - 1),
    c = rn(o, e, t + i),
    l = t > 0 && nn(a, e, t - 1),
    u = t + i < n && nn(o, e, t + i),
    d = !c && (!u || s || l),
    f = !s && (!l || c || u),
    p,
    m;
  return (
    r === y ? ((p = d), (m = f)) : ((p = d && (!f || l)), (m = f && (!d || u))),
    { len: i, canOpen: p, canClose: m }
  );
}
function on(e, t, n, r) {
  if (t.length !== 0) {
    for (var i = [], a = 0; a < 12; a++) i[a] = -1;
    for (var o = 0; o < t.length;) {
      var s = t[o];
      if (!s.active || !s.canClose) {
        o++;
        continue;
      }
      for (
        var c = (s.ch === y ? 0 : 1) * 6 + (s.len % 3) * 2 + +!!s.canOpen,
          l = i[c] === void 0 ? -1 : i[c],
          u = -1,
          d = o - 1;
        d > l;
        d--
      ) {
        var f = t[d];
        if (
          !(!f.active || f.ch !== s.ch || !f.canOpen) &&
          !(
            (s.canOpen || f.canClose) &&
            (f.len + s.len) % 3 == 0 &&
            f.len % 3 != 0
          )
        ) {
          u = d;
          break;
        }
      }
      if (u < 0) {
        ((i[c] = o - 1), !s.canOpen && (s.active = !1), o++);
        continue;
      }
      var p = t[u],
        m = p.len >= 2 && s.len >= 2,
        h = m ? 2 : 1;
      ((p.len -= h), (s.len -= h));
      var g = e[p.idx],
        _ = e[s.idx];
      ((g.text = g.text.slice(0, g.text.length - h)),
        (_.text = _.text.slice(h)));
      var v = p.idx + 1,
        b = s.idx,
        x = e.slice(v, b),
        S = { type: q.textFormatted, tag: m ? `strong` : `em`, children: x };
      e.splice(v, b - v, S);
      for (var C = b - v - 1, w = 0; w < t.length; w++)
        t[w].idx > p.idx && (t[w].idx -= C);
      for (var T = u + 1; T < o; T++) t[T].active = !1;
      if (p.len === 0 && ((p.active = !1), g.text === ``)) {
        e.splice(p.idx, 1);
        for (var E = 0; E < t.length; E++)
          t[E].idx > p.idx ? t[E].idx-- : t[E].idx === p.idx && (t[E].idx = -1);
      }
      if (s.len === 0) {
        s.active = !1;
        var D = s.idx;
        if (_.text === ``) {
          e.splice(D, 1);
          for (var O = 0; O < t.length; O++)
            t[O].idx > D ? t[O].idx-- : t[O].idx === D && (t[O].idx = -1);
        }
      } else continue;
      o++;
    }
    for (var k = 0, A = 0; A < e.length; A++) {
      var j = e[A];
      if (j.type === q.text) {
        var M = j;
        if (M.text === ``) continue;
        if (k > 0 && e[k - 1].type === q.text) {
          e[k - 1].text += M.text;
          continue;
        }
      }
      e[k++] = j;
    }
    e.length = k;
  }
}
function sn(e, t, n, r, i) {
  let o = e.charCodeAt(t) === w,
    s = o ? t + 1 : t;
  if (e.charCodeAt(s) !== d) return null;
  var u = e.indexOf(`]`, s + 1);
  if (u < 0 || u >= n) return null;
  for (var f = s + 1, m = 1; f < n && m > 0;) {
    var h = e.charCodeAt(f);
    if (h === v && f + 1 < n) {
      f += 2;
      continue;
    }
    if (h === l) {
      var g = Qt(e, f, n);
      if (g > f) {
        f = g;
        continue;
      }
    }
    if (h === x) {
      var _ = cn(e, f, n);
      if (_) {
        f = _.end;
        continue;
      }
      var y = $t(e, f, n);
      if (y > f) {
        f = y;
        continue;
      }
    }
    (h === d ? m++ : h === C && m--, f++);
  }
  if (m !== 0) return null;
  var b = f - 1,
    S = e.slice(s + 1, b),
    T = f < n ? e.charCodeAt(f) : 0,
    E = !1;
  if (T === ae) {
    var D = !0;
    for (f++; f < n && (e.charCodeAt(f) === a || e.charCodeAt(f) === c);) f++;
    var O = ``,
      k = f;
    if (f < n && e.charCodeAt(f) === x) {
      for (f++, k = f; k < n && e.charCodeAt(k) !== p;) {
        if (e.charCodeAt(k) === v && k + 1 < n) {
          k += 2;
          continue;
        }
        if (e.charCodeAt(k) === c) {
          D = !1;
          break;
        }
        k++;
      }
      (D && (k >= n || e.charCodeAt(k) !== p) && (D = !1),
        D && ((O = e.slice(f, k)), k++));
    } else if (D) {
      for (var A = 0; k < n;) {
        var j = e.charCodeAt(k);
        if (j === v && k + 1 < n) {
          k += 2;
          continue;
        }
        if (j === ae) A++;
        else if (j === oe) {
          if (A === 0) break;
          A--;
        } else if (j === a || j === c) break;
        k++;
      }
      O = e.slice(f, k);
    }
    if (D) {
      for (f = k; f < n && (e.charCodeAt(f) === a || e.charCodeAt(f) === c);)
        f++;
      var M;
      if (f < n) {
        var N = e.charCodeAt(f);
        if (N === ne || N === z || N === ae) {
          var P = N === ae ? 41 : N;
          f++;
          for (var F = f; f < n && e.charCodeAt(f) !== P;)
            (e.charCodeAt(f) === v && f + 1 < n && f++, f++);
          f >= n ? (D = !1) : ((M = e.slice(F, f)), f++);
        }
      }
      if (D) {
        for (; f < n && (e.charCodeAt(f) === a || e.charCodeAt(f) === c);) f++;
        (f >= n || e.charCodeAt(f) !== oe) && (D = !1);
      }
    }
    if (D) {
      (f++, (O = mt(O)), M !== void 0 && (M = _e(mt(M))));
      var I =
        (i?.sanitizer || J)(O, o ? `img` : `a`, o ? `src` : `href`) === null
          ? null
          : O;
      if (o) {
        var L = pn(vn(S, 0, S.length, r, i));
        return { node: { type: q.image, target: I, alt: L, title: M }, end: f };
      } else {
        var R = r.inAnchor;
        r.inAnchor = !0;
        var ee = R ? [{ type: q.text, text: S }] : vn(S, 0, S.length, r, i);
        return (
          (r.inAnchor = R),
          !r.inAnchor && fn(ee)
            ? null
            : {
                node: { type: q.link, target: I, title: M, children: ee },
                end: f,
              }
        );
      }
    } else ((f = b + 1), (E = !0));
  }
  var te = ``,
    B = f;
  if (!E && T === d) {
    var re = f + 1;
    B = re;
    for (var ie = !1; B < n && e.charCodeAt(B) !== C;) {
      if (e.charCodeAt(B) === v && B + 1 < n) {
        B += 2;
        continue;
      }
      if (e.charCodeAt(B) === d) {
        ie = !0;
        break;
      }
      B++;
    }
    if (ie || B >= n) return null;
    var V = e.slice(re, B);
    if (V.trim()) te = ft(V);
    else {
      if (dt(S)) return null;
      te = ft(S);
    }
    B += 1;
  } else {
    if (dt(S)) return null;
    te = ft(S);
  }
  var se = r.refs[te];
  if (!se) return null;
  if (o)
    return {
      node: {
        type: q.image,
        target: se.target,
        alt: pn(vn(S, 0, S.length, r, i)),
        title: se.title,
      },
      end: B,
    };
  var ce = r.inAnchor;
  r.inAnchor = !0;
  var ee = ce ? [{ type: q.text, text: S }] : vn(S, 0, S.length, r, i);
  return (
    (r.inAnchor = ce),
    !r.inAnchor && fn(ee)
      ? null
      : {
          node: {
            type: q.link,
            target: se.target,
            title: se.title,
            children: ee,
          },
          end: B,
        }
  );
}
function cn(e, t, n) {
  if (e.charCodeAt(t) !== x) return null;
  for (var r = t + 1; r < n;) {
    var i = e.charCodeAt(r);
    if (i === p) break;
    if (i === a || i === c || i === s || i === x) return null;
    r++;
  }
  if (r >= n || e.charCodeAt(r) !== p) return null;
  var o = e.slice(t + 1, r);
  return o.match(/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^\x00-\x20]*)$/)
    ? {
        node: {
          type: q.link,
          target: o,
          title: void 0,
          children: [{ type: q.text, text: o }],
        },
        end: r + 1,
      }
    : o.indexOf(`@`) !== -1 &&
        /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(
          o,
        )
      ? {
          node: {
            type: q.link,
            target: `mailto:` + o,
            title: void 0,
            children: [{ type: q.text, text: o }],
          },
          end: r + 1,
        }
      : null;
}
function ln(e, t, n, r) {
  if (e.charCodeAt(t) !== d || t + 1 >= n || e.charCodeAt(t + 1) !== f)
    return null;
  let i = t + 2;
  for (; i < n && e.charCodeAt(i) !== C && e.charCodeAt(i) !== c;) i++;
  if (i >= n || e.charCodeAt(i) !== C) return null;
  let a = e.slice(t + 2, i);
  return a
    ? {
        node: { type: q.footnoteReference, target: `#` + be(a), text: a },
        end: i + 1,
      }
    : null;
}
function un(e, t, n, r) {
  if (r.disableBareUrls) return null;
  var i = ``,
    l = !1,
    d = e.charCodeAt(t);
  if (
    (d === k || d === 72
      ? t + 8 <= n &&
        e.charCodeAt(t + 1) === j &&
        e.charCodeAt(t + 2) === j &&
        e.charCodeAt(t + 3) === M &&
        (e.charCodeAt(t + 4) === N &&
        e.charCodeAt(t + 5) === E &&
        e.charCodeAt(t + 6) === te &&
        e.charCodeAt(t + 7) === te
          ? (i = `https://`)
          : e.charCodeAt(t + 4) === E &&
            e.charCodeAt(t + 5) === te &&
            e.charCodeAt(t + 6) === te &&
            (i = `http://`))
      : d === O || d === 70
        ? t + 6 <= n &&
          e.charCodeAt(t + 1) === j &&
          e.charCodeAt(t + 2) === M &&
          e.charCodeAt(t + 3) === E &&
          e.charCodeAt(t + 4) === te &&
          e.charCodeAt(t + 5) === te &&
          (i = `ftp://`)
        : (d === A || d === 87) &&
          t + 4 <= n &&
          e.charCodeAt(t + 1) === A &&
          e.charCodeAt(t + 2) === A &&
          e.charCodeAt(t + 3) === ee &&
          ((i = `www.`), (l = !0)),
    !i)
  )
    return null;
  let f = t + i.length;
  for (; f < n;) {
    let t = e.charCodeAt(f);
    if (t === a || t === c || t === o || t === s || t === x || t === p) break;
    f++;
  }
  for (var m = 0, h = 0, g = t; g < f; g++) {
    var _ = e.charCodeAt(g);
    _ === ae ? m++ : _ === oe && h++;
  }
  let v = f;
  for (; v > t + i.length;) {
    let n = e.charCodeAt(v - 1);
    if (
      n === ee ||
      n === I ||
      n === E ||
      n === w ||
      n === R ||
      n === oe ||
      n === y ||
      n === b ||
      n === u
    ) {
      if (n === oe) {
        if (m >= h) break;
        h--;
      }
      v--;
    } else if (n === L) {
      for (
        var S = v - 2;
        S > t &&
        ((e.charCodeAt(S) >= W && e.charCodeAt(S) <= G) ||
          (e.charCodeAt(S) >= le && e.charCodeAt(S) <= K) ||
          (e.charCodeAt(S) >= H && e.charCodeAt(S) <= U));
      )
        S--;
      S >= t && e.charCodeAt(S) === T ? (v = S) : v--;
    } else break;
  }
  if (v <= t + i.length) return null;
  var C = t + (l ? 4 : i.length),
    D = e.indexOf(`/`, C);
  if (((D < 0 || D > v) && (D = v), l && e.indexOf(`.`, C) === -1)) return null;
  for (var P = -1, F = -1, z = D - 1; z >= C; z--)
    if (e.charCodeAt(z) === ee)
      if (P < 0) P = z;
      else {
        F = z;
        break;
      }
  for (var z = F >= 0 ? F + 1 : C; z < D; z++)
    if (e.charCodeAt(z) === b) return null;
  var ne = e.slice(t, v),
    B = l ? `http://` + ne : ne;
  return {
    node: {
      type: q.link,
      target: B,
      title: void 0,
      children: [{ type: q.text, text: ne }],
    },
    end: v,
  };
}
function dn(e, t, n, r) {
  if (r.disableBareUrls) return null;
  for (var i = t, a = i; i < n;) {
    var o = e.charCodeAt(i);
    if (
      (o >= W && o <= G) ||
      (o >= le && o <= K) ||
      (o >= H && o <= U) ||
      o === ee ||
      o === w ||
      o === m ||
      o === 36 ||
      o === h ||
      o === T ||
      o === z ||
      o === y ||
      o === B ||
      o === te ||
      o === _ ||
      o === R ||
      o === f ||
      o === b ||
      o === l ||
      o === ie ||
      o === re ||
      o === V ||
      o === u ||
      o === g
    )
      i++;
    else break;
  }
  if (i === a || i >= n || e.charCodeAt(i) !== S) return null;
  i++;
  for (var s = i, c = -1, d = i; i < n;) {
    var o = e.charCodeAt(i);
    if ((o >= W && o <= G) || (o >= le && o <= K) || (o >= H && o <= U)) i++;
    else if ((o === g || o === b) && i > s) i++;
    else if (o === ee) {
      if (i === s) break;
      var p = e.charCodeAt(i - 1);
      if (p === g || p === b || i - d > 63) break;
      if (i + 1 < n) {
        var v = e.charCodeAt(i + 1);
        if ((v >= W && v <= G) || (v >= le && v <= K) || (v >= H && v <= U))
          ((c = i), (d = i + 1), i++);
        else break;
      } else break;
    } else break;
  }
  if (i - d > 63 || c < 0) return null;
  var x = e.charCodeAt(i - 1);
  if (
    !((x >= W && x <= G) || (x >= le && x <= K) || (x >= H && x <= U)) ||
    i <= c + 1
  )
    return null;
  for (var C = -1, E = c - 1; E >= s; E--)
    if (e.charCodeAt(E) === ee) {
      C = E;
      break;
    }
  for (var E = C >= 0 ? C + 1 : s; E < i; E++)
    if (e.charCodeAt(E) === b) return null;
  var D = e.slice(t, i);
  return {
    node: {
      type: q.link,
      target: `mailto:` + D,
      title: void 0,
      children: [{ type: q.text, text: D }],
    },
    end: i,
  };
}
function fn(e) {
  for (var t = 0; t < e.length; t++)
    if (
      e[t].type === q.link ||
      (`children` in e[t] && Array.isArray(e[t].children) && fn(e[t].children))
    )
      return !0;
  return !1;
}
function pn(e) {
  for (var t = ``, n = 0; n < e.length; n++) {
    var r = e[n];
    r.type === q.text
      ? (t += r.text)
      : r.type === q.breakLine
        ? (t += ` `)
        : r.type === q.codeInline
          ? (t += r.text)
          : `children` in r && Array.isArray(r.children)
            ? (t += pn(r.children))
            : r.type === q.image
              ? (t += r.alt || ``)
              : r.type === q.link && (t += pn(r.children));
  }
  return t;
}
function mn(e) {
  let t = e.includes(`&`) ? _e(e) : e;
  return { type: q.text, text: t };
}
function hn(e, t, n, r, i) {
  if (e.charCodeAt(t) !== x) return null;
  var s = t + 1;
  if (s >= n) return null;
  var l = e.charCodeAt(s);
  if (
    l === w &&
    s + 1 < n &&
    e.charCodeAt(s + 1) === g &&
    s + 2 < n &&
    e.charCodeAt(s + 2) === g
  ) {
    var u = s + 3;
    if (u < n && e.charCodeAt(u) === p)
      return { node: { type: q.htmlComment, text: ``, h: !0 }, end: u + 1 };
    if (u + 1 < n && e.charCodeAt(u) === g && e.charCodeAt(u + 1) === p)
      return { node: { type: q.htmlComment, text: `-`, h: !0 }, end: u + 2 };
    var f = e.indexOf(`-->`, u);
    return f !== -1 && f <= n - 3
      ? {
          node: { type: q.htmlComment, text: e.slice(t + 4, f), h: !1 },
          end: f + 3,
        }
      : null;
  }
  if (l === R) {
    var m = e.indexOf(`?>`, s + 1);
    return m !== -1 && m < n
      ? {
          node: {
            type: q.htmlSelfClosing,
            tag: `?`,
            attrs: {},
            a: e.slice(t, m + 2),
            b: !1,
          },
          end: m + 2,
        }
      : null;
  }
  if (l === w && s + 1 < n) {
    var h = e.charCodeAt(s + 1);
    if (h === d && e.slice(s + 1, s + 8) === `[CDATA[`) {
      var _ = e.indexOf(`]]>`, s + 8);
      return _ !== -1 && _ < n
        ? {
            node: {
              type: q.htmlSelfClosing,
              tag: `![CDATA[`,
              attrs: {},
              a: e.slice(t, _ + 3),
              b: !1,
            },
            end: _ + 3,
          }
        : null;
    }
    if (h >= W && h <= G) {
      var v = e.indexOf(`>`, s + 2);
      return v !== -1 && v < n
        ? {
            node: {
              type: q.htmlSelfClosing,
              tag: `!` + e.slice(s + 1, v),
              attrs: {},
              a: e.slice(t, v + 1),
              b: !1,
            },
            end: v + 1,
          }
        : null;
    }
  }
  if (l === te) {
    var y = s + 1;
    if (y >= n) return null;
    var b = e.charCodeAt(y);
    if (!((b >= W && b <= G) || (b >= le && b <= K))) return null;
    for (y++; y < n;) {
      var S = e.charCodeAt(y);
      if (
        (S >= W && S <= G) ||
        (S >= le && S <= K) ||
        (S >= H && S <= U) ||
        S === g
      )
        y++;
      else break;
    }
    for (
      ;
      y < n &&
      (e.charCodeAt(y) === a || e.charCodeAt(y) === o || e.charCodeAt(y) === c);
    )
      y++;
    if (y < n && e.charCodeAt(y) === p) {
      var C = e.slice(s + 1, y).trim();
      return {
        node: {
          type: q.htmlSelfClosing,
          tag: C,
          attrs: {},
          a: e.slice(t, y + 1),
          b: !0,
        },
        end: y + 1,
      };
    }
    return null;
  }
  if (!((l >= W && l <= G) || (l >= le && l <= K))) return null;
  var T = ot(e, t);
  if (!T) return null;
  var E = T.tag,
    D = E.toLowerCase();
  if (T.selfClosing || Ce(E))
    return {
      node: {
        type: q.htmlSelfClosing,
        tag: E,
        attrs: Rt(T.attrs, E, i),
        a: e.slice(t, T.end),
        b: !1,
      },
      end: T.end,
    };
  var O = Xe.has(D),
    k = Ht(e.slice(0, n), T.end, E);
  if (k === -1)
    return {
      node: {
        type: q.htmlSelfClosing,
        tag: E,
        attrs: Rt(T.attrs, E, i),
        a: e.slice(t, T.end),
        b: !1,
      },
      end: T.end,
    };
  var A = Bt(e, `</` + D, k),
    j = e.slice(T.end, A),
    M = [];
  if (O) j.trim() && (M = [{ type: q.text, text: j }]);
  else {
    var N = j.trim();
    if (N) {
      var { inAnchor: P, inline: F } = r;
      (D === `a` && (r.inAnchor = !0),
        N.indexOf(`

`) !== -1 || /^#{1,6}\s/.test(N)
          ? ((r.inline = !1), (M = bn(N, r, i)))
          : (M = vn(N, 0, N.length, r, i)),
        (r.inAnchor = P),
        (r.inline = F));
    }
  }
  return {
    node: {
      type: q.htmlBlock,
      tag: E,
      attrs: Rt(T.attrs, E, i),
      f: T.rawAttrs,
      children: M,
      a: void 0,
      text: j,
      c: !1,
      b: !1,
      endPos: k,
      e: !1,
    },
    end: k,
  };
}
var gn = 200,
  _n = 0;
function vn(e, t, n, r, i) {
  if ((_n++, _n > gn)) return (_n--, [{ type: q.text, text: e.slice(t, n) }]);
  let a = r;
  if (i.streaming || i.optimizeForStreaming) {
    let r = function (e, t) {
        for (var n = 1, r = t + 1; r < e.length; r++) {
          var i = e.charCodeAt(r);
          if (i === d) n++;
          else if (i === C && (n--, n === 0)) return r;
        }
        return -1;
      },
      i = e.slice(t, n),
      a = i;
    for (
      var o = 0,
        s = 0,
        c = 0,
        p = 0,
        m = 0,
        h = -1,
        g = -1,
        S = -1,
        T = -1,
        E = -1,
        D = 0;
      D < i.length;
      D++
    ) {
      var M = i.charCodeAt(D);
      M === y
        ? D + 1 < i.length && i.charCodeAt(D + 1) === y
          ? (o++, (h = D), D++)
          : (s++, (g = D))
        : M === b
          ? D + 1 < i.length && i.charCodeAt(D + 1) === b
            ? (c++, (S = D), D++)
            : (p++, (T = D))
          : M === u &&
            D + 1 < i.length &&
            i.charCodeAt(D + 1) === u &&
            (m++, (E = D), D++);
    }
    var N = [];
    (m % 2 == 1 && E >= 0 && N.push([E, 2]),
      c % 2 == 1 && S >= 0 && N.push([S, 2]),
      p % 2 == 1 && T >= 0 && N.push([T, 1]),
      o % 2 == 1 && h >= 0 && N.push([h, 2]),
      s % 2 == 1 && g >= 0 && N.push([g, 1]),
      N.sort(function (e, t) {
        return t[0] - e[0];
      }));
    for (var P = 0; P < N.length; P++) {
      var F = N[P][0],
        I = N[P][1];
      i = i.slice(0, F) + i.slice(F + I);
    }
    let f = 0,
      _ = -1;
    for (let e = 0; e < i.length; e++) i.charCodeAt(e) === l && (f++, (_ = e));
    if (f % 2 == 1 && _ !== -1) {
      let e = !1,
        t = -1,
        n = 0;
      for (; n < i.length;)
        (i.charCodeAt(n) === l &&
          (e ? ((e = !1), (t = -1)) : ((t = n), (e = !0))),
          n++);
      e && t !== -1 && (i = i.slice(0, t));
    }
    for (var L = !0; L;) {
      L = !1;
      for (var R = -1, ee = -1, z = -1, ne = !1, B = 0; B < i.length; B++)
        if (i.charCodeAt(B) === d && (B === 0 || i.charCodeAt(B - 1) !== v)) {
          var re = B > 0 && i.charCodeAt(B - 1) === w,
            ie = re ? B - 1 : B,
            V = r(i, B);
          if (V === -1) ((R = ie), (ne = re), (ee = B + 1), (z = i.length));
          else {
            var oe = V + 1;
            if (oe >= i.length) ((R = ie), (ne = re), (ee = B + 1), (z = V));
            else if (i.charCodeAt(oe) === ae) {
              var se = i.indexOf(`)`, oe + 1);
              se === -1
                ? ((R = ie), (ne = re), (ee = B + 1), (z = V), (B = i.length))
                : (B = se);
            } else if (i.charCodeAt(oe) === d) {
              var de = i.indexOf(`]`, oe + 1);
              de === -1
                ? ((R = ie), (ne = re), (ee = B + 1), (z = V), (B = i.length))
                : (B = de);
            } else B = V;
          }
        }
      if (R >= 0) {
        var fe = ne ? `` : i.slice(ee, z);
        ((i = i.slice(0, R) + fe), (L = !0));
      }
    }
    let x = i.match(/<([A-Z][A-Za-z0-9]*)(?:\s[^>]*)?>([^<]*)$/);
    if (x && x.index !== void 0) {
      var pe = x[0].length - x[2].length;
      if (!(pe >= 2 && x[0].charCodeAt(pe - 2) === te)) {
        for (var me = !1, he = 0, ge = 0; ge < x.index; ge++)
          i.charCodeAt(ge) === l && he++;
        if (((me = he % 2 == 1), !me)) {
          let e = x[1];
          zt(i, `</` + e, 0) === -1 &&
            (i = i.replace(/<[A-Z][A-Za-z0-9]*(?:\s[^>]*)?>([^<]*)$/, `$1`));
        }
      }
    }
    i !== a && ((e = e.slice(0, t) + i), (n = t + i.length));
  }
  let _e = [];
  var ve = [];
  let J = t;
  var Y =
    i.disableAutoLink || i.disableBareUrls || a.inAnchor
      ? -1
      : e.indexOf(`@`, t);
  for (Y >= n && (Y = -1); t < n;) {
    let r = e.charCodeAt(t),
      o = null;
    if (r === l) {
      if (((o = Zt(e, t, n)), !o)) {
        var ye = xt(e, t, n, l);
        t += ye - 1;
      }
    } else if (r === y || r === b) {
      var X = an(e, t, n);
      if (X) {
        if (X.canOpen || X.canClose) {
          t > J && _e.push(mn(e.slice(J, t)));
          var be = mn(e.slice(t, t + X.len));
          (ve.push({
            idx: _e.length,
            ch: r,
            len: X.len,
            canOpen: X.canOpen,
            canClose: X.canClose,
            active: !0,
          }),
            _e.push(be),
            (t += X.len),
            (J = t));
          continue;
        }
        t += X.len - 1;
      }
    } else if (r === u) o = en(e, t, n, a, i);
    else if (r === _) o = tn(e, t, n, a, i);
    else if (r === d)
      (t + 1 < n && e.charCodeAt(t + 1) === f && (o = ln(e, t, n, a)),
        (o ||= sn(e, t, n, a, i)));
    else if (r === w && t + 1 < n && e.charCodeAt(t + 1) === d)
      o = sn(e, t, n, a, i);
    else if (r === x)
      ((o = cn(e, t, n)),
        !o &&
          !i.disableParsingRawHTML &&
          !i.ignoreHTMLBlocks &&
          (o = hn(e, t, n, a, i)));
    else if (
      (r === k || r === A || r === O) &&
      !a.inAnchor &&
      !i.disableAutoLink &&
      (t === 0 || e.charCodeAt(t - 1) !== x)
    ) {
      var xe = t + 1 < n ? e.charCodeAt(t + 1) : 0;
      ((r === k && xe === j) ||
        (r === O && xe === j) ||
        (r === A && xe === A)) &&
        (o = un(e, t, n, i));
    }
    if (
      (!o &&
        Y >= 0 &&
        Y - t <= 64 &&
        !a.inAnchor &&
        !i.disableAutoLink &&
        !i.disableBareUrls &&
        ((r >= W && r <= G) || (r >= le && r <= K) || (r >= H && r <= U)) &&
        ((o = dn(e, t, n, i)),
        !o && t >= Y && ((Y = e.indexOf(`@`, t + 1)), Y >= n && (Y = -1))),
      r === ce)
    ) {
      (t > J && _e.push(mn(e.slice(J, t))),
        _e.push({ type: q.breakLine }),
        t++,
        (J = t));
      continue;
    }
    if (o)
      (t > J && _e.push(mn(e.slice(J, t))),
        _e.push(o.node),
        (t = o.end),
        (J = t));
    else {
      if (r === v && t + 1 < n && pt(e.charCodeAt(t + 1)) & Q) {
        (t > J && _e.push(mn(e.slice(J, t))),
          _e.push(mn(e[t + 1])),
          (t += 2),
          (J = t));
        continue;
      }
      if ((t++, Y < 0 || Y - t > 64))
        for (; t < n;) {
          var Se = e.charCodeAt(t);
          if (Se < ue && !tt[Se]) t++;
          else break;
        }
    }
  }
  if (n > J) {
    let t = e.slice(J, n);
    t && _e.push(mn(t));
  }
  return (ve.length > 0 && on(_e, ve, r, i), _n--, _e);
}
var yn = 500;
function bn(e, t, n) {
  var r = t.i || 0;
  if (r > yn) return [{ type: q.text, text: e }];
  if (((t.i = r + 1), (n.streaming || n.optimizeForStreaming) && !t.j)) {
    var i = e.length;
    i > 0 && e.charCodeAt(i - 1) === c && i--;
    for (var s = i; s > 0 && e.charCodeAt(s - 1) !== c;) s--;
    if (s > 0 && e.charCodeAt(s) === re) {
      for (var f = !0, h = s; h < i; h++) {
        var _ = e.charCodeAt(h);
        if (_ !== a && _ !== o && _ !== g && _ !== E && _ !== re) {
          f = !1;
          break;
        }
      }
      if (f) {
        for (var v = s - 1; v > 0 && e.charCodeAt(v - 1) !== c;) v--;
        e.charCodeAt(v) === re && (e = e.slice(0, v).trimEnd());
      }
    }
    var S = e.trim(),
      C = S.lastIndexOf(`
`),
      w = C === -1 ? S : S.slice(C + 1);
    if (w.length > 0 && w.charCodeAt(0) === re) {
      for (var T = !1, D = !1, O = 1; O < w.length; O++) {
        var k = w.charCodeAt(O);
        (k === re && (T = !0), k === g && (D = !0));
      }
      T && D && (e = C === -1 ? `` : e.slice(0, e.lastIndexOf(w)).trimEnd());
    }
    for (var A = -1, j = -1, M = -1, N = e.length - 1; N >= 0; N--)
      if (e.charCodeAt(N) === x) {
        var P = N + 1 < e.length ? e.charCodeAt(N + 1) : 0;
        if ((P >= W && P <= G) || (P >= le && P <= K)) {
          for (var F = N + 2; F < e.length;) {
            var I = e.charCodeAt(F);
            if ((I >= W && I <= G) || (I >= le && I <= K) || (I >= H && I <= U))
              F++;
            else break;
          }
          for (var L = F; L < e.length && e.charCodeAt(L) !== p;) L++;
          if (L < e.length && e.charCodeAt(L - 1) !== te) {
            for (var R = !1, z = L + 1; z < e.length; z++)
              if (e.charCodeAt(z) === x) {
                R = !0;
                break;
              }
            R || ((A = N), (j = F), (M = L + 1));
          }
        }
        break;
      }
    if (A >= 0) {
      for (var ne = 0, ie = 0; ie < A; ie++) e.charCodeAt(ie) === l && ne++;
      if (ne % 2 == 0) {
        var V = e.slice(A + 1, j);
        zt(e, `</` + V, 0) === -1 && (e = e.slice(0, A) + e.slice(M));
      }
    }
    for (var ae = e.length; ae > 0 && e.charCodeAt(ae - 1) === c;) ae--;
    if (ae > 0) {
      for (var ce = ae; ce > 0 && e.charCodeAt(ce - 1) !== c;) ce--;
      for (var ue = ce, de = 0; ue < ae && e.charCodeAt(ue) === a && de < 3;)
        (ue++, de++);
      if (ce > 0 && ue < ae && Dt(e, ue, ae)) {
        for (var pe = ce - 1, me = pe; me > 0 && e.charCodeAt(me - 1) !== c;)
          me--;
        Tt(e, me, pe) || (e = e.slice(0, ce).trimEnd());
      }
    }
    var he = e.length;
    if (he > 0) {
      for (
        var ge = e.lastIndexOf(`
`),
          _e = ge === -1 ? 0 : ge + 1,
          ve = he,
          J = _e,
          Y = 0;
        J < ve && e.charCodeAt(J) === a && Y < 3;
      )
        (J++, Y++);
      if (J < ve) {
        var ye = e.charCodeAt(J),
          X = !1;
        if (ye === y || ye === g || ye === B) {
          var be = J + 1;
          if (be >= ve || e.charCodeAt(be) === a || e.charCodeAt(be) === o) {
            for (
              var xe = be;
              xe < ve && (e.charCodeAt(xe) === a || e.charCodeAt(xe) === o);
            )
              xe++;
            xe >= ve && (X = !0);
          }
        } else if (ye >= H && ye <= U) {
          for (
            var Se = J;
            Se < ve && e.charCodeAt(Se) >= H && e.charCodeAt(Se) <= U;
          )
            Se++;
          if (Se < ve && (e.charCodeAt(Se) === ee || e.charCodeAt(Se) === oe)) {
            var Ce = Se + 1;
            if (Ce >= ve || e.charCodeAt(Ce) === a || e.charCodeAt(Ce) === o) {
              for (
                var Z = Ce;
                Z < ve && (e.charCodeAt(Z) === a || e.charCodeAt(Z) === o);
              )
                Z++;
              Z >= ve && (X = !0);
            }
          }
        }
        X && (e = e.slice(0, _e).trimEnd());
      }
    }
  }
  if (t.inline) return vn(e, 0, e.length, t, n);
  let we = [],
    Q = 0,
    Te = e.length;
  if (Q === 0 && !n.disableFrontmatter && e.startsWith(`---`)) {
    let t = fe(e);
    if (t && t.hasValidYaml) {
      if (n.preserveFrontmatter !== !1) {
        let n = e.slice(0, t.endPos).trimEnd();
        we.push({ type: q.frontmatter, text: n });
      }
      Q = t.endPos;
    }
  }
  for (; Q < Te;) {
    for (
      var Ee = e.indexOf(
          `
`,
          Q,
        ),
        De = Ee < 0 ? Te : Ee;
      Q < Te && Tt(e, Q, De);
    )
      ((Q = De < Te ? De + 1 : De),
        Q < Te &&
          ((Ee = e.indexOf(
            `
`,
            Q,
          )),
          (De = Ee < 0 ? Te : Ee)));
    if (Q >= Te) break;
    (e.charCodeAt(Q), wt(e, Q, De));
    let r = null;
    if (
      ((ht = e),
      (gt = Q),
      (_t = De),
      e.charCodeAt(Q) !== se && St >= 4 && !t.inHTML)
    )
      r = At(e, Q);
    else if (e.charCodeAt(Q) !== se) {
      let i = Q + Ct,
        a = e.charCodeAt(i);
      a === m
        ? (r = Et(e, Q, t, n))
        : a === p
          ? (r = jt(e, Q, t, n))
          : a === l || a === u
            ? (r = kt(e, Q, t))
            : a === g || a === y || a === b
              ? ((r = Ot(e, Q)), !r && (r = It(e, Q, t, n)))
              : a === B || (a >= H && a <= U)
                ? (r = It(e, Q, t, n))
                : a === x
                  ? (r = Ut(e, Q, t, n))
                  : a === re
                    ? (r = Kt(e, Q, t, n))
                    : a === d && (r = qt(e, Q, t));
    }
    if (!r) {
      for (var Oe = !1, ke = Q; ke < De; ke++)
        if (e.charCodeAt(ke) === re) {
          Oe = !0;
          break;
        }
      Oe && (r = Kt(e, Q, t, n));
    }
    if (((r ||= Yt(e, Q, t, n)), r))
      (r.node.type !== q.refCollection && we.push(r.node), (Q = r.end));
    else {
      var Ae = e.indexOf(
        `
`,
        Q,
      );
      Q = Ae < 0 ? Te : Ae + 1;
    }
  }
  return ((t.i = r), we);
}
function xn(e, t, n, r) {
  var i = ot(e, t);
  return i
    ? {
        tagName: i.tag,
        tagLower: i.tag.toLowerCase(),
        attrs: i.rawAttrs,
        whitespaceBeforeAttrs: i.whitespaceBeforeAttrs,
        isSelfClosing: i.selfClosing,
        hasSpaceBeforeSlash: i.hasSpaceBeforeSlash,
        isClosing: i.isClosing,
        hasNewline:
          i.whitespaceBeforeAttrs.includes(`
`) ||
          i.rawAttrs.includes(`
`),
        endPos: i.end,
      }
    : null;
}
function Sn(e, t, n) {
  ((_n = 0), (e = Le(e)), !t.refs && (t.refs = {}), (t.j = st(e, t.refs, n)));
  let r = bn(e, t, n);
  return t.refs && Object.keys(t.refs).length > 0
    ? [{ type: q.refCollection, refs: t.refs }, ...r]
    : r;
}
var Cn = /^\n+/,
  wn;
try {
  wn = n.createElement(`div`).$$typeof;
} catch {
  wn = Symbol.for(`react.transitional.element`);
}
function Tn(e, t, n) {
  return {
    $$typeof: wn,
    type: e,
    key: n == null ? null : `` + n,
    ref: null,
    props: t,
    _owner: null,
    _store: {},
    _debugStack: null,
    _debugTask: null,
  };
}
var En = typeof n.createContext < `u` ? n.createContext(void 0) : void 0;
function Dn(e, t, r, i, a, o, s, c, l) {
  switch (e.type) {
    case q.blockQuote: {
      let n = { key: r.key };
      return (
        e.alert &&
          ((n.className = `markdown-alert-` + o(e.alert.toLowerCase(), be)),
          e.children.unshift({
            attrs: {},
            children: [{ type: q.text, text: e.alert }],
            c: !0,
            type: q.htmlBlock,
            tag: `header`,
          })),
        i(`blockquote`, n, t(e.children, r))
      );
    }
    case q.breakLine:
      return i(`br`, { key: r.key });
    case q.breakThematic:
      return i(`hr`, { key: r.key });
    case q.frontmatter:
      return c.preserveFrontmatter ? i(`pre`, { key: r.key }, e.text) : null;
    case q.codeBlock:
      let g = e.lang ? _e(e.lang) : ``;
      return i(
        `pre`,
        { key: r.key },
        i(
          `code`,
          {
            ...he(e.attrs || {}),
            className: g ? `language-${g} lang-${g}` : ``,
          },
          e.text,
        ),
      );
    case q.codeInline:
      return i(`code`, { key: r.key }, e.text);
    case q.footnoteReference:
      return i(
        `a`,
        { key: r.key, href: a(e.target, `a`, `href`) || void 0 },
        i(`sup`, { key: r.key }, e.text),
      );
    case q.gfmTask:
      return i(`input`, {
        checked: e.completed,
        key: r.key,
        readOnly: !0,
        type: `checkbox`,
      });
    case q.heading:
      return i(`h${e.level}`, { id: e.id, key: r.key }, t(e.children, r));
    case q.htmlBlock: {
      let g = e;
      if (c.tagfilter && We(g.tag)) {
        var u = ``;
        if (g.attrs)
          for (var d in g.attrs) {
            var f = g.attrs[d];
            f === !0
              ? (u += ` ` + d)
              : f != null &&
                f !== !1 &&
                (u += ` ` + d + `="` + String(f) + `"`);
          }
        return i(`span`, { key: r.key }, `<` + g.tag + u + `>`);
      }
      if (g.a && g.c) {
        let i = function (e) {
            if ((e.type === q.htmlSelfClosing || e.type === q.htmlBlock) && e.b)
              return [];
            if (e.type === q.paragraph) {
              let t = e.children;
              return t ? t.flatMap(i) : [];
            }
            return e.type === q.text
              ? e.text?.trim()
                ? [e]
                : []
              : e.type === q.htmlBlock && e.children
                ? [{ ...e, children: e.children?.flatMap(i) }]
                : [e];
          },
          u = function (e) {
            for (var t = 0; t < e.length; t++)
              (e[t].type === q.htmlBlock && (e[t].c = !1),
                `children` in e[t] && e[t].children && u(e[t].children));
          },
          d = function (e, t) {
            for (var n = 0; n < e.length; n++) {
              var r = e[n];
              if (r.type === q.paragraph && r.children)
                for (var i = r.children, a = 0; a < i.length; a++) {
                  var o = i[a];
                  if (
                    o.type === q.htmlSelfClosing &&
                    o.b &&
                    o.tag.toLowerCase() === t
                  ) {
                    var s = e.slice(0, n);
                    a > 0 &&
                      s.push({ type: q.paragraph, children: i.slice(0, a) });
                    var c = [];
                    if (a + 1 < i.length) {
                      var l = i.slice(a + 1);
                      ((l = l.filter(function (e) {
                        return !(e.type === q.htmlSelfClosing && e.b);
                      })),
                        l.length > 0 && (c = l));
                    }
                    return (
                      (c = c.concat(e.slice(n + 1))),
                      { found: !0, beforeClose: s, afterClose: c }
                    );
                  }
                }
              if (
                (r.type === q.htmlSelfClosing || r.type === q.htmlBlock) &&
                r.b &&
                r.tag.toLowerCase() === t
              )
                return {
                  found: !0,
                  beforeClose: e.slice(0, n),
                  afterClose: e.slice(n + 1),
                };
            }
            return { found: !1, beforeClose: e, afterClose: [] };
          },
          f = g.tag.toLowerCase(),
          _ = rt(f),
          v = g.children && g.children.length > 0,
          y = /<[a-z][^>]{0,100}>/i.test(g.a);
        if (_) {
          let t = g.a.replace(RegExp(`\\s*</` + f + `>\\s*$`, `i`), ``);
          return (
            c.tagfilter && (t = Ke(t)),
            y
              ? l(e.tag, {
                  key: r.key,
                  ...he(e.attrs || {}),
                  dangerouslySetInnerHTML: { __html: t },
                })
              : l(e.tag, { key: r.key, ...he(e.attrs || {}) }, t)
          );
        }
        let b = RegExp(`^<${g.tag}(\\s|>)`, `i`).test(g.a);
        if (v && !b && c.tagfilter && Ge(g.a))
          return l(
            e.tag,
            { key: r.key, ...he(e.attrs || {}) },
            t(g.children, r),
          );
        if (it(g.a)) {
          let t = c.tagfilter ? Ke(g.a) : g.a;
          return l(e.tag, {
            key: r.key,
            ...he(e.attrs || {}),
            dangerouslySetInnerHTML: { __html: t },
          });
        }
        let x = { slugify: (e) => o(e, be), sanitizer: a, tagfilter: !0 },
          S = g.a.replace(/>\s+</g, `><`).replace(/\n+/g, ` `).trim();
        if (RegExp(`^<${g.tag}(\\s[^>]*)?>(\\s*</${g.tag}>)?$`, `i`).test(S))
          return g.children && g.children.length > 0
            ? l(e.tag, { key: r.key, ...he(e.attrs || {}) }, t(g.children, r))
            : l(e.tag, { key: r.key, ...he(e.attrs || {}) });
        let C = Sn(S, { inline: !1, refs: s, inHTML: !1 }, x);
        u(C);
        let w = g.tag.toLowerCase(),
          T = `</` + w + `>`,
          E = RegExp(`^<${g.tag}(\\s|>)`, `i`).test(S),
          D = S.toLowerCase().trimEnd().endsWith(T),
          O = E && D;
        if (O && v)
          return l(
            e.tag,
            { key: r.key, ...he(e.attrs || {}) },
            t(g.children, r),
          );
        if (O) return t(C.flatMap(i), r);
        var p = d(C, w);
        if (p.found && p.afterClose.length > 0) {
          var m = p.beforeClose.flatMap(i),
            h = p.afterClose.flatMap(i);
          return Tn(
            n.Fragment,
            {
              children: [
                l(e.tag, { key: r.key, ...he(e.attrs || {}) }, t(m, r)),
                t(h, r),
              ],
            },
            null,
          );
        }
        return l(
          e.tag,
          { key: r.key, ...he(e.attrs || {}) },
          t(C.flatMap(i), r),
        );
      }
      return Ce(e.tag)
        ? l(e.tag, { key: r.key, ...he(e.attrs || {}) })
        : l(
            e.tag,
            { key: r.key, ...he(e.attrs || {}) },
            e.children ? t(e.children, r) : ``,
          );
    }
    case q.htmlSelfClosing: {
      let t = e;
      if (c.tagfilter && We(t.tag)) {
        var u = ``;
        if (t.attrs)
          for (var d in t.attrs) {
            var f = t.attrs[d];
            f === !0
              ? (u += ` ` + d)
              : f != null &&
                f !== !1 &&
                (u += ` ` + d + `="` + String(f) + `"`);
          }
        return i(`span`, { key: r.key }, `<` + t.tag + u + ` />`);
      }
      return l(e.tag, { key: r.key, ...he(e.attrs || {}) });
    }
    case q.image: {
      let t = e.target == null ? null : a(e.target, `img`, `src`);
      return i(`img`, {
        key: r.key,
        alt: e.alt && e.alt.length > 0 ? e.alt : void 0,
        title: e.title || void 0,
        src: t || void 0,
      });
    }
    case q.link: {
      let n = { key: r.key };
      return (
        e.target != null && (n.href = Be(e.target)),
        e.title && (n.title = e.title),
        i(`a`, n, t(e.children, r))
      );
    }
    case q.table: {
      let n = e;
      return i(
        `table`,
        { key: r.key },
        i(
          `thead`,
          { key: `thead` },
          i(
            `tr`,
            null,
            n.header.map(function (e, a) {
              return i(
                `th`,
                {
                  key: a,
                  style: n.align[a] == null ? {} : { textAlign: n.align[a] },
                },
                t(e, r),
              );
            }),
          ),
        ),
        n.cells.length > 0 &&
          i(
            `tbody`,
            { key: `tbody` },
            n.cells.map(function (e, a) {
              return i(
                `tr`,
                { key: a },
                e.map(function (e, a) {
                  return i(
                    `td`,
                    {
                      key: a,
                      style:
                        n.align[a] == null ? {} : { textAlign: n.align[a] },
                    },
                    t(e, r),
                  );
                }),
              );
            }),
          ),
      );
    }
    case q.text:
      return e.text;
    case q.textFormatted:
      return i(e.tag, { key: r.key }, t(e.children, r));
    case q.orderedList:
    case q.unorderedList:
      return i(
        e.type === q.orderedList ? `ol` : `ul`,
        { key: r.key, start: e.type === q.orderedList ? e.start : void 0 },
        e.items.map(function (e, n) {
          return i(`li`, { key: n }, t(e, r));
        }),
      );
    case q.paragraph:
      return i(`p`, { key: r.key }, t(e.children, r));
    case q.ref:
      return null;
    default:
      return null;
  }
}
var On = (e, t, n, r, i, a, o) => {
    var s = (e) =>
        e.map(function (e) {
          return `text` in e ? e.text : ``;
        }),
      c = (l, u = {}) => {
        var d = (u.renderDepth || 0) + 1;
        if (d > 2500) return s(l);
        u.renderDepth = d;
        for (var f = u.key, p = [], m = !1, h = 0; h < l.length; h++) {
          u.key = h;
          var g = e
              ? e(Dn.bind(null, l[h], c, u, t, n, r, i, a, o), l[h], c, u)
              : Dn(l[h], c, u, t, n, r, i, a, o),
            _ = typeof g == `string`;
          if (_ && m) p[p.length - 1] += g;
          else if (g !== null)
            if (Array.isArray(g))
              for (var v = 0; v < g.length; v++) p.push(g[v]);
            else p.push(g);
          m = _;
        }
        return ((u.key = f), (u.renderDepth = d - 1), p);
      };
    return c;
  },
  kn = (e, t) => {
    let n = ze(t, e, void 0);
    return n
      ? typeof n == `function` || (typeof n == `object` && `render` in n)
        ? n
        : ze(t, `${e}.component`, e)
      : e;
  };
function An(e, t) {
  let n = { ...(t || {}) };
  n.overrides = n.overrides || {};
  let r = n.slugify || be,
    i = n.sanitizer || J,
    a = n.createElement,
    o = n.overrides && Object.keys(n.overrides).length > 0,
    s = (e) => jn(e, { ...n, wrapper: null });
  function c(e) {
    for (var t in e) {
      var n = e[t];
      if (
        typeof n == `string` &&
        n.length > 0 &&
        n.charCodeAt(0) === x &&
        (qe.test(n) || Je.test(n) || xn(n, 0))
      ) {
        var r = s(n.trim());
        e[t] = t === `innerHTML` && Array.isArray(r) ? r[0] : r;
      }
    }
  }
  function l(e, t, ...r) {
    var i = t || {},
      s = e;
    if (o) {
      var c = ze(n.overrides, e + `.props`, {});
      ((s = kn(e, n.overrides)),
        (i = {
          ...i,
          ...c,
          className: Ve(i.className, c.className) || void 0,
        }));
    }
    if (!a) {
      var l = i.key;
      return (
        l != null && delete i.key,
        r.length === 1 ? (i.children = r[0]) : r.length > 1 && (i.children = r),
        Tn(s, i, l)
      );
    }
    return a(s, i, ...r);
  }
  function u(e, t, ...n) {
    return (t && c(t), l(e, t, ...n));
  }
  let d = {
      ...n,
      slugify: n.slugify ? (e) => n.slugify(e, be) : be,
      sanitizer: i,
      tagfilter: n.tagfilter !== !1,
    },
    p = e[0] && e[0].type === q.refCollection ? e[0].refs : {},
    m = On(n.renderRule, l, i, r, p, n, u),
    h = m(e, { inline: n.forceInline, refs: p }),
    g = [];
  for (let e in p)
    e.charCodeAt(0) === f && g.push({ identifier: e, footnote: p[e].target });
  if (
    (g.length &&
      h.push(
        l(
          `footer`,
          { key: `footer` },
          g.map(function (e) {
            let t =
                e.identifier.charCodeAt(0) === f
                  ? e.identifier.slice(1)
                  : e.identifier,
              n = Sn(e.footnote, { inline: !0, refs: p }, d);
            return l(
              `div`,
              { id: r(t, be), key: e.identifier },
              t + `: `,
              m(n, { inline: !0, refs: p }),
            );
          }),
        ),
      ),
    n.wrapper === null)
  )
    return h;
  let _ = n.wrapper || (n.forceInline ? `span` : `div`),
    v;
  if (h.length > 1 || n.forceWrapper) v = h;
  else return h.length === 1 ? h[0] : null;
  var y = n.wrapperProps ? { ...n.wrapperProps } : {};
  return ((y.children = v), Tn(_, y, `outer`));
}
function jn(e = ``, t = {}) {
  let n = { ...(t || {}) };
  ((n.overrides = n.overrides || {}), n.slugify);
  let r = n.sanitizer || J;
  function i(e) {
    let t = n.forceInline || (!n.forceBlock && !ge.test(e)),
      i = {
        ...n,
        slugify: n.slugify ? (e) => n.slugify(e, be) : be,
        sanitizer: r,
        tagfilter: n.tagfilter !== !1,
      },
      o = e;
    if (!t) {
      let e = o.length;
      for (
        ;
        e > 0 &&
        (o[e - 1] ===
          `
` ||
          o[e - 1] === `\r`);
      )
        e--;
      ((o = o.slice(0, e)),
        (o = `${o.replace(Cn, ``)}

`));
    }
    if (n.optimizeForStreaming) {
      var s = o.lastIndexOf(`<`);
      (s !== -1 && o.indexOf(`>`, s) === -1 && (o = o.slice(0, s)),
        (s = e.lastIndexOf(`<`)),
        s !== -1 && e.indexOf(`>`, s) === -1 && (e = e.slice(0, s)));
    }
    return An(Sn(t ? e : o, { inline: t, refs: a }, i), {
      ...i,
      forceInline: t,
    });
  }
  let a = {};
  return i(e);
}
var Mn = ({ children: e, options: t, ...r }) => {
  if (!(typeof n.useContext < `u`)) {
    let n = {
      ...t,
      overrides: { ...t?.overrides },
      wrapperProps: { ...t?.wrapperProps, ...r },
    };
    return jn(e ?? ``, n);
  }
  let i = n.useContext(En),
    a = n.useMemo(
      () => ({
        ...i,
        ...t,
        overrides: { ...i?.overrides, ...t?.overrides },
        wrapperProps: { ...i?.wrapperProps, ...t?.wrapperProps, ...r },
      }),
      [i, t, r],
    ),
    o = e ?? ``;
  return n.useMemo(() => jn(o, a), [o, a]);
};
export { Mn as t };
