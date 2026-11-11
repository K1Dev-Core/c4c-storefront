import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import {
  G as t,
  K as n,
  L as r,
  M as i,
  N as a,
  O as o,
  P as s,
  W as c,
  _ as l,
  a as u,
  k as d,
} from "./chunk-QUQL4437-88Fksy1x.js";
import { t as f } from "./jsx-runtime-DiK4U9sA.js";
import { n as p, t as m } from "./ShopifyProvider-CUTZ5Op6.js";
function h(e) {
  if (!e) {
    let t = `flattenConnection(): needs a 'connection' to flatten, but received '${e ?? ``}' instead.`;
    return (console.error(t + ` Returning an empty array`), []);
  }
  return `nodes` in e
    ? e.nodes
    : `edges` in e && Array.isArray(e.edges)
      ? e.edges.map((e) => {
          if (!e?.node)
            throw Error(
              `flattenConnection(): Connection edges must contain nodes`,
            );
          return e.node;
        })
      : [];
}
var g = `_shopify_y`,
  _ = `_shopify_s`,
  v = `X-Shopify-VisitToken`,
  ee = `X-Shopify-UniqueToken`,
  y = { current: null };
function b() {
  let e;
  if (typeof window < `u` && window.performance !== void 0)
    try {
      let t =
          /^https?:\/\/([^/]+)(\/api\/(?:unstable|2\d{3}-\d{2})\/graphql\.json(?=$|\?))?/,
        n = performance.getEntriesByType(`resource`),
        r;
      for (let e = n.length - 1; e >= 0; e--) {
        let i = n[e];
        if (i.initiatorType !== `fetch`) continue;
        let a = window.location.host,
          o = i.name.match(t);
        if (!o) continue;
        let [, s, c] = o;
        if (s === a || (c && s?.endsWith(`.${a}`))) {
          let e = te(i);
          if (e) {
            r = e;
            break;
          }
        }
      }
      if (
        (r && (e = r), e ? (y.current = e) : y.current && (e = y.current), !e)
      ) {
        let t = performance.getEntriesByType(`navigation`)[0];
        e = te(t, !1);
      }
    } catch {}
  if (!e) {
    let t =
      typeof arguments[0] == `string`
        ? arguments[0]
        : typeof document < `u`
          ? document.cookie
          : ``;
    e = {
      uniqueToken: t.match(/\b_shopify_y=([^;]+)/)?.[1] || ``,
      visitToken: t.match(/\b_shopify_s=([^;]+)/)?.[1] || ``,
      consent: t.match(/\b_tracking_consent=([^;]+)/)?.[1] || ``,
    };
  }
  return e;
}
function te(e, t = !0) {
  let n = ``,
    r = ``,
    i = ``,
    a = e.serverTiming;
  if (a && a.length >= 3)
    for (let e = a.length - 1; e >= 0; e--) {
      let { name: t, description: o } = a[e];
      if (
        !(!t || !o) &&
        (t === `_y` ? (n = o) : t === `_s` ? (r = o) : t === `_cmp` && (i = o),
        n && r && i)
      )
        break;
    }
  return n && r && (!t || i)
    ? { uniqueToken: n, visitToken: r, consent: i }
    : void 0;
}
var x = {
    PAGE_VIEW: `PAGE_VIEW`,
    ADD_TO_CART: `ADD_TO_CART`,
    PAGE_VIEW_2: `PAGE_VIEW_2`,
    COLLECTION_VIEW: `COLLECTION_VIEW`,
    PRODUCT_VIEW: `PRODUCT_VIEW`,
    SEARCH_VIEW: `SEARCH_VIEW`,
  },
  S = {
    article: `article`,
    blog: `blog`,
    captcha: `captcha`,
    cart: `cart`,
    collection: `collection`,
    customersAccount: `customers/account`,
    customersActivateAccount: `customers/activate_account`,
    customersAddresses: `customers/addresses`,
    customersLogin: `customers/login`,
    customersOrder: `customers/order`,
    customersRegister: `customers/register`,
    customersResetPassword: `customers/reset_password`,
    giftCard: `gift_card`,
    home: `index`,
    listCollections: `list-collections`,
    forbidden: `403`,
    notFound: `404`,
    page: `page`,
    password: `password`,
    product: `product`,
    policy: `policy`,
    search: `search`,
  },
  ne = { hydrogen: `hydrogen`, headless: `headless` },
  re = { hydrogen: `6167201`, headless: `12875497473` };
function C(e, t) {
  return {
    schema_id: e,
    payload: t,
    metadata: { event_created_at_ms: Date.now() },
  };
}
function w(e) {
  let t = {
    id: ``,
    resource: null,
    resourceId: null,
    search: ``,
    searchParams: new URLSearchParams(),
    hash: ``,
  };
  if (typeof e != `string`) return t;
  try {
    let { search: n, searchParams: r, pathname: i, hash: a } = new URL(e),
      o = i.split(`/`),
      s = o[o.length - 1],
      c = o[o.length - 2];
    return !s || !c
      ? t
      : {
          id: `${s}${n}${a}` || ``,
          resource: c ?? null,
          resourceId: s || null,
          search: n,
          searchParams: r,
          hash: a,
        };
  } catch {
    return t;
  }
}
function T(e, t) {
  return typeof e == `object`
    ? (Object.entries(e).forEach(([e, n]) => {
        n && (t[e] = n);
      }),
      t)
    : {};
}
function ie(e) {
  return typeof document > `u`
    ? (console.error(
        `${e} should only be used within the useEffect callback or event handlers`,
      ),
      !0)
    : !1;
}
var ae = `xxxx-4xxx-xxxx-xxxxxxxxxxxx`;
function E() {
  let e = ``;
  try {
    let t = window.crypto,
      n = new Uint16Array(31);
    t.getRandomValues(n);
    let r = 0;
    e = ae
      .replace(/[x]/g, (e) => {
        let t = n[r] % 16,
          i = e === `x` ? t : (t & 3) | 8;
        return (r++, i.toString(16));
      })
      .toUpperCase();
  } catch {
    e = ae
      .replace(/[x]/g, (e) => {
        let t = (Math.random() * 16) | 0;
        return (e === `x` ? t : (t & 3) | 8).toString(16);
      })
      .toUpperCase();
  }
  return `${oe()}-${e}`;
}
function oe() {
  let e = 0,
    t = 0;
  e = new Date().getTime() >>> 0;
  try {
    t = performance.now() >>> 0;
  } catch {
    t = 0;
  }
  return Math.abs(e + t)
    .toString(16)
    .toLowerCase()
    .padStart(8, `0`);
}
var se = `trekkie_storefront_page_view/1.4`,
  ce = `myshopify.dev`;
function le(e) {
  let t = e,
    { id: n, resource: r } = w(t.resourceId),
    i = r ? r.toLowerCase() : void 0;
  return [
    C(
      se,
      T(
        {
          pageType: t.pageType,
          customerId: parseInt(w(t.customerId).id || `0`),
          resourceType: i,
          resourceId: parseInt(n),
        },
        ue(t),
      ),
    ),
  ];
}
function ue(e) {
  return {
    appClientId: e.shopifySalesChannel
      ? re[e.shopifySalesChannel]
      : re.headless,
    isMerchantRequest: de(e.url),
    hydrogenSubchannelId: e.storefrontId || e.hydrogenSubchannelId || `0`,
    isPersistentCookie: e.hasUserConsent,
    uniqToken: e.uniqueToken,
    visitToken: e.visitToken,
    microSessionId: E(),
    microSessionCount: 1,
    url: e.url,
    path: e.path,
    search: e.search,
    referrer: e.referrer,
    title: e.title,
    shopId: parseInt(w(e.shopId).id),
    currency: e.currency,
    contentLanguage: e.acceptedLanguage || `en`,
  };
}
function de(e) {
  if (typeof e != `string`) return !1;
  let t = new URL(e).hostname;
  return t.indexOf(ce) !== -1 || t === `localhost`;
}
var D = `custom_storefront_customer_tracking/1.2`,
  fe = `page_rendered`,
  pe = `collection_page_rendered`,
  me = `product_page_rendered`,
  he = `product_added_to_cart`,
  ge = `search_submitted`;
function O(e) {
  return {
    canonical_url: e.canonicalUrl || e.url,
    customer_id: parseInt(w(e.customerId).id || `0`),
  };
}
function _e(e) {
  let t = e,
    n = O(t),
    r = t.pageType,
    i = [];
  switch ((i.push(C(D, T({ event_name: fe, ...n }, k(t)))), r)) {
    case S.collection:
      i.push(
        C(
          D,
          T(
            {
              event_name: pe,
              ...n,
              collection_name: t.collectionHandle,
              collection_id: parseInt(w(t.collectionId).id),
            },
            k(t),
          ),
        ),
      );
      break;
    case S.product:
      i.push(
        C(
          D,
          T(
            {
              event_name: me,
              ...n,
              products: A(t.products),
              total_value: t.totalValue,
            },
            k(t),
          ),
        ),
      );
      break;
    case S.search:
      i.push(
        C(D, T({ event_name: ge, ...n, search_string: t.searchString }, k(t))),
      );
      break;
  }
  return i;
}
function ve(e) {
  let t = e;
  return [C(D, T({ event_name: fe, ...O(t) }, k(t)))];
}
function ye(e) {
  let t = e;
  return [
    C(
      D,
      T(
        {
          event_name: pe,
          ...O(t),
          collection_name: t.collectionHandle,
          collection_id: parseInt(w(t.collectionId).id),
        },
        k(t),
      ),
    ),
  ];
}
function be(e) {
  let t = e;
  return [
    C(
      D,
      T(
        {
          event_name: me,
          ...O(t),
          products: A(t.products),
          total_value: t.totalValue,
        },
        k(t),
      ),
    ),
  ];
}
function xe(e) {
  let t = e;
  return [
    C(D, T({ event_name: ge, ...O(t), search_string: t.searchString }, k(t))),
  ];
}
function Se(e) {
  let t = e,
    n = w(t.cartId);
  return [
    C(
      D,
      T(
        {
          event_name: he,
          customerId: t.customerId,
          cart_token: n?.id ? `${n.id}` : null,
          total_value: t.totalValue,
          products: A(t.products),
          customer_id: parseInt(w(t.customerId).id || `0`),
        },
        k(t),
      ),
    ),
  ];
}
function k(e) {
  let t = e;
  return {
    source: e.shopifySalesChannel || ne.headless,
    asset_version_id: e.assetVersionId || `2026.4.3`,
    hydrogenSubchannelId: e.storefrontId || e.hydrogenSubchannelId || `0`,
    is_persistent_cookie: e.hasUserConsent,
    deprecated_visit_token: e.visitToken,
    unique_token: e.uniqueToken,
    event_time: Date.now(),
    event_id: E(),
    event_source_url: e.url,
    referrer: e.referrer,
    user_agent: e.userAgent,
    navigation_type: e.navigationType,
    navigation_api: e.navigationApi,
    shop_id: parseInt(w(e.shopId).id),
    currency: e.currency,
    ccpa_enforced: t.ccpaEnforced || !1,
    gdpr_enforced: t.gdprEnforced || !1,
    gdpr_enforced_as_string: t.gdprEnforced ? `true` : `false`,
    analytics_allowed: e.analyticsAllowed || !1,
    marketing_allowed: e.marketingAllowed || !1,
    sale_of_data_allowed: e.saleOfDataAllowed || !1,
  };
}
function A(e) {
  return e
    ? e.map((e) => {
        let t = T(
          {
            variant_gid: e.variantGid,
            category: e.category,
            sku: e.sku,
            product_id: parseInt(w(e.productGid).id),
            variant_id: parseInt(w(e.variantGid).id),
          },
          {
            product_gid: e.productGid,
            name: e.name,
            variant: e.variantName || ``,
            brand: e.brand,
            price: parseFloat(e.price),
            quantity: Number(e.quantity || 0),
          },
        );
        return JSON.stringify(t);
      })
    : [];
}
function j(e, t) {
  let { eventName: n, payload: r } = e;
  if (!r.hasUserConsent) return Promise.resolve();
  let i = [],
    a = r;
  return (
    n === x.PAGE_VIEW
      ? (i = i.concat(le(a), _e(a)))
      : n === x.ADD_TO_CART
        ? (i = i.concat(Se(r)))
        : n === x.PAGE_VIEW_2
          ? (i = i.concat(le(a), ve(a)))
          : n === x.COLLECTION_VIEW
            ? (i = i.concat(ye(a)))
            : n === x.PRODUCT_VIEW
              ? (i = i.concat(be(a)))
              : n === x.SEARCH_VIEW && (i = i.concat(xe(a))),
    i.length ? Te(i, t) : Promise.resolve()
  );
}
function Ce() {
  return typeof window > `u` || !window.navigator
    ? !1
    : /Chrome-Lighthouse/.test(window.navigator.userAgent);
}
var we = `sendShopifyAnalytics request is unsuccessful`;
function Te(e, t) {
  if (Ce()) return Promise.resolve();
  let n = { events: e, metadata: { event_sent_at_ms: Date.now() } };
  try {
    return fetch(
      t
        ? `https://${t}/.well-known/shopify/monorail/unstable/produce_batch`
        : `https://monorail-edge.shopifysvc.com/unstable/produce_batch`,
      {
        method: `post`,
        headers: { "content-type": `text/plain` },
        body: JSON.stringify(n),
      },
    )
      .then((e) => {
        if (!e.ok) throw Error(`Response failed`);
        return e.text();
      })
      .then((e) => {
        e &&
          JSON.parse(e).result.forEach((e) => {
            e.status !== 200 &&
              console.error(
                we,
                `

`,
                e.message,
              );
          });
      })
      .catch((e) => {
        console.error(we, e);
      });
  } catch {
    return Promise.resolve();
  }
}
function Ee() {
  if (ie(`getClientBrowserParameters`))
    return {
      uniqueToken: ``,
      visitToken: ``,
      url: ``,
      path: ``,
      search: ``,
      referrer: ``,
      title: ``,
      userAgent: ``,
      navigationType: ``,
      navigationApi: ``,
    };
  let [e, t] = ke(),
    n = b();
  return {
    uniqueToken: n.uniqueToken,
    visitToken: n.visitToken,
    url: location.href,
    path: location.pathname,
    search: location.search,
    referrer: document.referrer,
    title: document.title,
    userAgent: navigator.userAgent,
    navigationType: e,
    navigationApi: t,
  };
}
function De() {
  try {
    let e =
      performance?.getEntriesByType &&
      performance?.getEntriesByType(`navigation`);
    if (e && e[0]) {
      let e = window.performance.getEntriesByType(`navigation`)[0].type;
      return e && e.toString();
    }
  } catch {}
}
function Oe() {
  try {
    if (
      PerformanceNavigation &&
      performance?.navigation?.type !== null &&
      performance?.navigation?.type !== void 0
    ) {
      let e = performance.navigation.type;
      switch (e) {
        case PerformanceNavigation.TYPE_NAVIGATE:
          return `navigate`;
        case PerformanceNavigation.TYPE_RELOAD:
          return `reload`;
        case PerformanceNavigation.TYPE_BACK_FORWARD:
          return `back_forward`;
        default:
          return `unknown: ${e}`;
      }
    }
  } catch {}
}
function ke() {
  try {
    let e = `PerformanceNavigationTiming`,
      t = De();
    return (
      t || ((t = Oe()), (e = `performance.navigation`)),
      t ? [t, e] : [`unknown`, `unknown`]
    );
  } catch {}
  return [`error`, `error`];
}
var M = e(n(), 1),
  Ae = {};
function je(e, t) {
  // The local storefront preview does not use Shopify's injected consent UI.
  // Do not request these scripts: browser privacy blockers reject them and log
  // ERR_BLOCKED_BY_CLIENT even though the C4C storefront does not depend on them.
  if (e.includes(`/shopifycloud/consent-tracking-api/`) || e.includes(`/shopifycloud/privacy-banner/`)) {
    return Promise.resolve(!0);
  }
  let n = Ae[e];
  if (n) return n;
  let r = new Promise((n, r) => {
    let i = document.createElement(`script`);
    (t?.module ? (i.type = `module`) : (i.type = `text/javascript`),
      (i.src = e),
      (i.onload = () => {
        n(!0);
      }),
      (i.onerror = () => {
        r(!1);
      }),
      t?.in === `head`
        ? document.head.appendChild(i)
        : document.body.appendChild(i));
    let a = t?.attributes;
    a &&
      Object.keys(a).forEach((e) => {
        i.setAttribute(e, a[e]);
      });
  });
  return ((Ae[e] = r), r);
}
function N(e, t) {
  let [n, r] = (0, M.useState)(`loading`);
  return (
    (0, M.useEffect)(() => {
      je(e, t)
        .then(() => r(`done`))
        .catch(() => r(`error`));
    }, [e]),
    n
  );
}
var P = f(),
  Me = `/__shopify/shopifycloud/shop-js/v1.0/client.js`;
function Ne(e) {
  return e === `headless` || e === `hydrogen`;
}
function Pe({
  channel: e,
  variantIds: t,
  className: n,
  variantIdsAndQuantities: r,
  width: i,
  storeDomain: a,
}) {
  let o = p(),
    s = a || o?.storeDomain,
    c = N(Me),
    l = [],
    u;
  if (!s || s === m.storeDomain) throw Error(Fe);
  if (t && r) throw Error(Re);
  if (!t && !r) throw Error(Le);
  if (e)
    if (Ne(e)) u = e;
    else throw Error(ze);
  if (t)
    l = t.reduce((e, t) => {
      let n = w(t).id;
      return (n && e.push(n), e);
    }, []);
  else if (r)
    l = r.reduce((e, t) => {
      let n = w(t?.id).id;
      return (n && e.push(`${n}:${t?.quantity ?? 1}`), e);
    }, []);
  else throw Error(Le);
  if (l.length === 0) throw Error(Ie);
  return (0, P.jsx)(`div`, {
    className: n,
    style: i ? { "--shop-pay-button-width": i } : void 0,
    children:
      c === `done` &&
      (0, P.jsx)(`shop-pay-button`, {
        ...(u ? { channel: u } : {}),
        "store-url": s,
        variants: l.join(`,`),
      }),
  });
}
var Fe = `You must pass a "storeDomain" prop to the "ShopPayButton" component, or wrap it in a "ShopifyProvider" component.`,
  Ie = `You must pass in "variantIds" in the form of ["gid://shopify/ProductVariant/1"]`,
  Le = `You must pass in either "variantIds" or "variantIdsAndQuantities" to ShopPayButton`,
  Re = `You must provide either a variantIds or variantIdsAndQuantities prop, but not both in the ShopPayButton component`,
  ze = `Invalid channel attribution value. Must be either "headless" or "hydrogen"`;
function Be(e, t, n = {}) {
  let r = e + `=` + encodeURIComponent(t);
  return (
    n.expires && (r += `; Expires=` + new Date(n.expires).toUTCString()),
    n.maxage != null && n.maxage >= 0 && (r += `; Max-Age=` + (n.maxage | 0)),
    n.domain && (r += `; Domain=` + n.domain),
    n.path && (r += `; Path=` + n.path),
    n.samesite && (r += `; SameSite=` + n.samesite),
    (n.secure || n.samesite === `None`) && (r += `; Secure`),
    n.httponly && (r += `; HttpOnly`),
    r
  );
}
var Ve = 3600 * 24 * 360 * 1,
  He = 1800;
function Ue(e) {
  let {
      hasUserConsent: t,
      domain: n = ``,
      checkoutDomain: r = ``,
      storefrontAccessToken: i,
      fetchTrackingValues: a,
      ignoreDeprecatedCookies: o = !1,
    } = e || {},
    s = Ge({
      storefrontAccessToken: i,
      fetchTrackingValues: a,
      checkoutDomain: r,
    });
  return (
    (0, M.useEffect)(() => {
      if (o || !s) return;
      let e = n || window.location.host;
      if (r) {
        let t = r.split(`.`).reverse(),
          n = e.split(`.`).reverse(),
          i = [];
        (t.forEach((e, t) => {
          e === n[t] && i.push(e);
        }),
          (e = i.reverse().join(`.`)));
      }
      /^localhost/.test(e) && (e = ``);
      let i = e ? (/^\./.test(e) ? e : `.${e}`) : ``;
      if (t) {
        let e = b();
        if ((e.uniqueToken || e.visitToken || ``).startsWith(`00000000-`))
          return;
        (F(g, e.uniqueToken || E(), Ve, i), F(_, e.visitToken || E(), He, i));
      } else (F(g, ``, 0, i), F(_, ``, 0, i));
    }, [s, t, n, r, o]),
    s
  );
}
function F(e, t, n, r) {
  document.cookie = Be(e, t, {
    maxage: n,
    domain: r,
    samesite: `Lax`,
    path: `/`,
  });
}
async function We(e, t = ``) {
  let { uniqueToken: n, visitToken: r } = b(),
    i = await fetch(`${t.replace(/\/+$/, ``)}/api/unstable/graphql.json`, {
      method: `POST`,
      headers: {
        "Content-Type": `application/json`,
        ...(e && { "X-Shopify-Storefront-Access-Token": e }),
        ...(r || n ? { [v]: r, [ee]: n } : void 0),
      },
      body: JSON.stringify({
        query: `query ensureCookies { consentManagement { cookies(visitorConsent:{}) { cookieDomain } } }`,
      }),
    });
  if (!i.ok)
    throw Error(
      `Failed to fetch consent from browser: ${i.status} ${i.statusText}`,
    );
  (await i.json(), b());
}
function Ge({
  checkoutDomain: e,
  storefrontAccessToken: t,
  fetchTrackingValues: n = !1,
}) {
  let [r, i] = (0, M.useState)(!n),
    a = (0, M.useRef)(!1);
  return (
    (0, M.useEffect)(() => {
      if (!n) {
        i(!0);
        return;
      }
      a.current ||
        ((a.current = !0),
        We(t)
          .catch((n) => (e ? We(t, e) : Promise.reject(n)))
          .catch((e) => {
            console.warn(
              `[h2:warn:useShopifyCookies] Failed to fetch tracking values from browser: ` +
                (e instanceof Error ? e.message : String(e)),
            );
          })
          .finally(() => {
            i(!0);
          }));
    }, [e, n, t]),
    r
  );
}
t();
function I(e) {
  let { type: t, data: n = {}, customData: r } = e,
    a = i(),
    { publish: o, cart: s, prevCart: c, shop: l, customData: u } = X(),
    d = a.pathname + a.search,
    f = { ...n, customData: { ...u, ...r }, cart: s, prevCart: c, shop: l };
  return (
    (0, M.useEffect)(() => {
      l?.shopId && ((f = { ...f, url: window.location.href }), o(t, f));
    }, [o, d, l?.shopId]),
    null
  );
}
function Ke(e) {
  return (0, P.jsx)(I, { ...e, type: `page_viewed` });
}
function qe(e) {
  return (0, P.jsx)(I, { ...e, type: `product_viewed` });
}
function Je(e) {
  return (0, P.jsx)(I, { ...e, type: `collection_viewed` });
}
function Ye(e) {
  return (0, P.jsx)(I, { ...e, type: `cart_viewed` });
}
function Xe(e) {
  return (0, P.jsx)(I, { ...e, type: `search_viewed` });
}
function Ze(e) {
  return (0, P.jsx)(I, { ...e });
}
var L = {
    PAGE_VIEWED: `page_viewed`,
    PRODUCT_VIEWED: `product_viewed`,
    COLLECTION_VIEWED: `collection_viewed`,
    CART_VIEWED: `cart_viewed`,
    SEARCH_VIEWED: `search_viewed`,
    CART_UPDATED: `cart_updated`,
    PRODUCT_ADD_TO_CART: `product_added_to_cart`,
    PRODUCT_REMOVED_FROM_CART: `product_removed_from_cart`,
    CUSTOM_EVENT: `custom_`,
  },
  Qe = `_sfapi_proxy`,
  $e = `_server_tracking`;
function et(e) {
  if (typeof window > `u`) return !1;
  try {
    return !!window.performance
      .getEntriesByType(`navigation`)[0]
      ?.serverTiming?.some((t) => t.name === e);
  } catch {
    return !1;
  }
}
function tt() {
  return et(Qe);
}
function nt() {
  return et($e);
}
var rt = `/__shopify/shopifycloud/consent-tracking-api/v0.2/consent-tracking-api.js`,
  it = `/__shopify/shopifycloud/privacy-banner/storefront-banner.js`;
function R(e) {
  console.error(
    `[h2:error:useCustomerPrivacy] Unable to setup Customer Privacy API: Missing consent.${e} configuration.`,
  );
}
function at(e) {
  let {
      withPrivacyBanner: t = !1,
      onVisitorConsentCollected: n,
      onReady: i,
      checkoutDomain: a,
      storefrontAccessToken: o,
      country: s,
      locale: c,
      sameDomainForStorefrontApi: l,
    } = e,
    u = (0, M.useMemo)(() => l ?? tt(), [l]),
    d = Ue({
      fetchTrackingValues: (0, M.useMemo)(() => u && !nt(), [u]),
      storefrontAccessToken: o,
      ignoreDeprecatedCookies: !0,
    }),
    f = (0, M.useMemo)(b, [d]),
    { revalidate: p } = r();
  N(t ? it : rt, { attributes: { id: `customer-privacy-api` } });
  let {
      observing: m,
      setLoaded: h,
      apisLoaded: g,
    } = ct({ withPrivacyBanner: t }),
    _ = (0, M.useMemo)(() => {
      (a || R(`checkoutDomain`),
        o || R(`storefrontAccessToken`),
        (o.startsWith(`shpat_`) || o.length !== 32) &&
          console.error(
            `[h2:error:useCustomerPrivacy] It looks like you passed a private access token, make sure to use the public token`,
          ));
      let e = lt(a);
      return {
        checkoutRootDomain: u && typeof window < `u` ? window.location.host : a,
        storefrontRootDomain: e ? `.` + e : void 0,
        storefrontAccessToken: o,
        country: s,
        locale: c,
      };
    }, [R, a, o, s, c]);
  ((0, M.useEffect)(() => {
    let e = (e) => {
      let t = b();
      if (
        ((f.visitToken !== t.visitToken || f.uniqueToken !== t.uniqueToken) &&
          p().catch(() => {
            console.warn(
              `[h2:warn:useCustomerPrivacy] Revalidation failed after consent change.`,
            );
          }),
        n)
      ) {
        let t = z();
        if (t?.shouldShowBanner()) {
          let e = t.currentVisitorConsent();
          if (
            e &&
            e.marketing === `` &&
            e.analytics === `` &&
            e.preferences === ``
          )
            return;
        }
        n(e.detail);
      }
    };
    return (
      document.addEventListener(`visitorConsentCollected`, e),
      () => {
        document.removeEventListener(`visitorConsentCollected`, e);
      }
    );
  }, [n]),
    (0, M.useEffect)(() => {
      if (!t || m.current.privacyBanner) return;
      m.current.privacyBanner = !0;
      let e = window.privacyBanner || void 0;
      Object.defineProperty(window, "privacyBanner", {
        configurable: !0,
        get() {
          return e;
        },
        set(t) {
          typeof t == `object` &&
            t &&
            `showPreferences` in t &&
            `loadBanner` in t &&
            ((e = dt({ privacyBanner: t, config: _ })), h.privacyBanner());
        },
      });
    }, [t, _, dt, h.privacyBanner]),
    (0, M.useEffect)(() => {
      if (m.current.customerPrivacy) return;
      m.current.customerPrivacy = !0;
      let e = null,
        t = null,
        n = window.Shopify || void 0;
      Object.defineProperty(window, "Shopify", {
        configurable: !0,
        get() {
          return n;
        },
        set(r) {
          typeof r == `object` &&
            r &&
            Object.keys(r).length === 0 &&
            ((n = r),
            (e = { backendConsentEnabled: !0 }),
            Object.defineProperty(window.Shopify, "customerPrivacy", {
              configurable: !0,
              get() {
                return t ?? e;
              },
              set(e) {
                if (typeof e == `object` && e && `setTrackingConsent` in e) {
                  let r = e;
                  ((t = {
                    ...r,
                    setTrackingConsent: ut({ customerPrivacy: r, config: _ }),
                  }),
                    (n = { ...n, customerPrivacy: t }),
                    h.customerPrivacy());
                }
              },
            }));
        },
      });
    }, [_, ut, h.customerPrivacy]),
    (0, M.useEffect)(() => {
      if (!g || !d) return;
      let e = z();
      if (e && !e.cachedConsent) {
        let t = b();
        t.consent && (e.cachedConsent = t.consent);
      }
      if (t) {
        let e = B();
        e && e.loadBanner(_);
      }
      (st(), i?.());
    }, [g, d]));
  let v = { customerPrivacy: z() };
  return (t && (v.privacyBanner = B()), v);
}
var ot = !1;
function st() {
  if (ot) return;
  ot = !0;
  let e = new CustomEvent(`shopifyCustomerPrivacyApiLoaded`);
  document.dispatchEvent(e);
}
function ct({ withPrivacyBanner: e }) {
  let t = (0, M.useRef)({ customerPrivacy: !1, privacyBanner: !1 }),
    [n, r] = (0, M.useState)(e ? [!1, !1] : [!1]);
  return {
    observing: t,
    setLoaded: {
      customerPrivacy: () => {
        r(e ? (e) => [!0, e[1]] : () => [!0]);
      },
      privacyBanner: () => {
        e && r((e) => [e[0], !0]);
      },
    },
    apisLoaded: n.every(Boolean),
  };
}
function lt(e) {
  if (typeof window > `u`) return;
  let t = window.location.host,
    n = e.split(`.`).reverse(),
    r = t.split(`.`).reverse(),
    i = [];
  return (
    n.forEach((e, t) => {
      e === r[t] && i.push(e);
    }),
    i.reverse().join(`.`) || void 0
  );
}
function ut({ customerPrivacy: e, config: t }) {
  let n = e.setTrackingConsent,
    { locale: r, country: i, ...a } = t;
  function o(e, t) {
    n({ ...a, headlessStorefront: !0, ...e }, t);
  }
  return o;
}
function dt({ privacyBanner: e, config: t }) {
  let n = e.loadBanner,
    r = e.showPreferences;
  function i(e) {
    if (typeof e == `object`) {
      n({ ...t, ...e });
      return;
    }
    n(t);
  }
  function a(e) {
    if (typeof e == `object`) {
      r({ ...t, ...e });
      return;
    }
    r(t);
  }
  return { loadBanner: i, showPreferences: a };
}
function z() {
  try {
    let e = window.Shopify?.customerPrivacy;
    return e && `setTrackingConsent` in e ? e : null;
  } catch {
    return null;
  }
}
function B() {
  try {
    return window && window?.privacyBanner ? window.privacyBanner : null;
  } catch {
    return null;
  }
}
var ft = `2026.4.3`;
function pt() {
  let e = z();
  if (!e)
    throw Error(
      `Shopify Customer Privacy API not available. Must be used within a useEffect. Make sure to load the Shopify Customer Privacy API with useCustomerPrivacy() or <AnalyticsProvider>.`,
    );
  return e;
}
function mt({ consent: e, onReady: t, domain: n }) {
  let { subscribe: r, register: i, canTrack: a } = X(),
    [o, s] = (0, M.useState)(!1),
    [c, l] = (0, M.useState)(!1),
    [u, d] = (0, M.useState)(``),
    f = (0, M.useRef)(!1),
    { checkoutDomain: p, storefrontAccessToken: m, language: h } = e,
    { ready: g } = i(`Internal_Shopify_Analytics`);
  return (
    at({
      ...e,
      locale: h,
      checkoutDomain: p || `mock.shop`,
      storefrontAccessToken: m || `abcdefghijklmnopqrstuvwxyz123456`,
      onReady: () => !e.withPrivacyBanner && l(!0),
      onVisitorConsentCollected: (e) => {
        try {
          d(JSON.stringify(e));
        } catch {}
        l(!0);
      },
    }),
    Ue({
      hasUserConsent: (0, M.useMemo)(() => !c || a(), [c, a, u]),
      domain: n,
      checkoutDomain: p,
      fetchTrackingValues: !1,
      ignoreDeprecatedCookies: !c,
    }),
    (0, M.useEffect)(() => {
      f.current ||
        ((f.current = !0),
        r(L.PAGE_VIEWED, gt),
        r(L.PRODUCT_VIEWED, _t),
        r(L.COLLECTION_VIEWED, vt),
        r(L.SEARCH_VIEWED, yt),
        r(L.PRODUCT_ADD_TO_CART, bt),
        s(!0));
    }, [r]),
    (0, M.useEffect)(() => {
      o && c && (g(), t());
    }, [o, c, t]),
    null
  );
}
function V(e) {
  console.error(
    `[h2:error:ShopifyAnalytics] Unable to send Shopify analytics: Missing shop.${e} configuration.`,
  );
}
function H(e) {
  let t = pt(),
    n = t.analyticsProcessingAllowed();
  if (!e?.shop?.shopId) {
    V(`shopId`);
    return;
  }
  if (!e?.shop?.acceptedLanguage) {
    V(`acceptedLanguage`);
    return;
  }
  if (!e?.shop?.currency) {
    V(`currency`);
    return;
  }
  if (!e?.shop?.hydrogenSubchannelId) {
    V(`hydrogenSubchannelId`);
    return;
  }
  return {
    shopifySalesChannel: `hydrogen`,
    assetVersionId: ft,
    ...e.shop,
    hasUserConsent: n,
    ...Ee(),
    analyticsAllowed: t.analyticsProcessingAllowed(),
    marketingAllowed: t.marketingAllowed(),
    saleOfDataAllowed: t.saleOfDataAllowed(),
    ccpaEnforced: !t.saleOfDataAllowed(),
    gdprEnforced: !(t.marketingAllowed() && t.analyticsProcessingAllowed()),
  };
}
function ht(e, t) {
  if (t === null) return;
  let n = H(e);
  return n ? { ...n, cartId: t.id } : void 0;
}
var U = {};
function gt(e) {
  let t = H(e);
  t && (j({ eventName: x.PAGE_VIEW_2, payload: { ...t, ...U } }), (U = {}));
}
function _t(e) {
  let t = H(e);
  if (t && St({ type: `product`, products: e.products })) {
    let n = G(e.products);
    ((U = { pageType: S.product, resourceId: n[0].productGid }),
      (t = { ...t, ...U, products: G(e.products) }),
      j({ eventName: x.PRODUCT_VIEW, payload: t }));
  }
}
function vt(e) {
  let t = H(e);
  t &&
    ((U = { pageType: S.collection, resourceId: e.collection.id }),
    (t = {
      ...t,
      ...U,
      collectionHandle: e.collection.handle,
      collectionId: e.collection.id,
    }),
    j({ eventName: x.COLLECTION_VIEW, payload: t }));
}
function yt(e) {
  let t = H(e);
  t &&
    ((U = { pageType: S.search }),
    (t = { ...t, ...U, searchString: e.searchTerm }),
    j({ eventName: x.SEARCH_VIEW, payload: t }));
}
function bt(e) {
  let { cart: t, currentLine: n } = e,
    r = ht(e, t);
  !r || !n?.id || xt({ matchedLine: n, eventPayload: r });
}
function xt({ matchedLine: e, eventPayload: t }) {
  let n = {
    id: e.merchandise.product.id,
    variantId: e.merchandise.id,
    title: e.merchandise.product.title,
    variantTitle: e.merchandise.title,
    vendor: e.merchandise.product.vendor,
    price: e.merchandise.price.amount,
    quantity: e.quantity,
    productType: e.merchandise.product.productType,
    sku: e.merchandise.sku,
  };
  St({ type: `cart`, products: [n] }) &&
    j({ eventName: x.ADD_TO_CART, payload: { ...t, products: G([n]) } });
}
function W(e, t, n, r) {
  if (e === `cart`) {
    let e = `${n ? `merchandise` : `merchandise.product`}.${t}`;
    console.error(
      `[h2:error:ShopifyAnalytics] Can't set up cart analytics events because the \`cart.lines[].${e}\` value is missing from your GraphQL cart query. In your project, search for where \`fragment CartLine on CartLine\` is defined and make sure \`${e}\` is part of your cart query. Check the Hydrogen Skeleton template for reference: https://github.com/Shopify/hydrogen/blob/main/templates/skeleton/app/lib/fragments.ts#L25-L56.`,
    );
  } else {
    let e = `${r || t}`;
    console.error(
      `[h2:error:ShopifyAnalytics] Can't set up product view analytics events because the \`${e}\` is missing from your \`<Analytics.ProductView>\`. Make sure \`${e}\` is part of your products data prop. Check the Hydrogen Skeleton template for reference: https://github.com/Shopify/hydrogen/blob/main/templates/skeleton/app/routes/products.%24handle.tsx#L159-L165.`,
    );
  }
}
function St({ type: e, products: t }) {
  return !t || t.length === 0
    ? (W(e, ``, !1, `data.products`), !1)
    : (t.forEach((t) => {
        if (!t.id) return (W(e, `id`, !1), !1);
        if (!t.title) return (W(e, `title`, !1), !1);
        if (!t.price) return (W(e, `price.amount`, !0, `price`), !1);
        if (!t.vendor) return (W(e, `vendor`, !1), !1);
        if (!t.variantId) return (W(e, `id`, !0, `variantId`), !1);
        if (!t.variantTitle) return (W(e, `title`, !0, `variantTitle`), !1);
      }),
      !0);
}
function G(e) {
  return e.map((e) => {
    let t = {
      productGid: e.id,
      variantGid: e.variantId,
      name: e.title,
      variantName: e.variantTitle,
      brand: e.vendor,
      price: e.price,
      quantity: e.quantity || 1,
      category: e.productType,
    };
    return (
      e.sku && (t.sku = e.sku),
      e.productType && (t.category = e.productType),
      t
    );
  });
}
function Ct(e) {
  console.error(
    `[h2:error:CartAnalytics] Can't set up cart analytics events because the \`cart.${e}\` value is missing from your GraphQL cart query. In your project, search for where \`fragment CartApiQuery on Cart\` is defined and make sure \`${e}\` is part of your cart query. Check the Hydrogen Skeleton template for reference: https://github.com/Shopify/hydrogen/blob/main/templates/skeleton/app/lib/fragments.ts#L59.`,
  );
}
function wt({ cart: e, setCarts: t }) {
  let {
      publish: n,
      shop: r,
      customData: i,
      canTrack: a,
      cart: o,
      prevCart: s,
    } = X(),
    c = (0, M.useRef)(null);
  return (
    (0, M.useEffect)(() => {
      if (e)
        return (
          Promise.resolve(e).then((e) => {
            if (e && e.lines) {
              if (!e.id) {
                Ct(`id`);
                return;
              }
              if (!e.updatedAt) {
                Ct(`updatedAt`);
                return;
              }
            }
            t(({ cart: t, prevCart: n }) =>
              e?.updatedAt === t?.updatedAt
                ? { cart: t, prevCart: n }
                : { cart: e, prevCart: t },
            );
          }),
          () => {}
        );
    }, [t, e]),
    (0, M.useEffect)(() => {
      if (!o || !o?.updatedAt || o?.updatedAt === s?.updatedAt) return;
      let e;
      try {
        e = JSON.parse(localStorage.getItem(`cartLastUpdatedAt`) || ``);
      } catch {
        e = null;
      }
      if (o.id === e?.id && o.updatedAt === e?.updatedAt) return;
      let t = {
        eventTimestamp: Date.now(),
        cart: o,
        prevCart: s,
        shop: r,
        customData: i,
      };
      if (o.updatedAt === c.current) return;
      ((c.current = o.updatedAt),
        n(`cart_updated`, t),
        localStorage.setItem(
          `cartLastUpdatedAt`,
          JSON.stringify({ id: o.id, updatedAt: o.updatedAt }),
        ));
      let a = s?.lines ? h(s?.lines) : [],
        l = o.lines ? h(o.lines) : [];
      (a?.forEach((e) => {
        let r = l.filter((t) => e.id === t.id);
        if (r?.length === 1) {
          let i = r[0];
          e.quantity < i.quantity
            ? n(`product_added_to_cart`, { ...t, prevLine: e, currentLine: i })
            : e.quantity > i.quantity &&
              n(`product_removed_from_cart`, {
                ...t,
                prevLine: e,
                currentLine: i,
              });
        } else n(`product_removed_from_cart`, { ...t, prevLine: e });
      }),
        l?.forEach((e) => {
          let r = a.filter((t) => e.id === t.id);
          (!r || r.length === 0) &&
            n(`product_added_to_cart`, { ...t, currentLine: e });
        }));
    }, [o, s, n, r, i, a]),
    null
  );
}
var Tt = `/__shopify/shopifycloud/perf-kit/shopify-perf-kit-spa.min.js`;
function Et({ shop: e }) {
  let t = (0, M.useRef)(!1),
    { subscribe: n, register: r } = X(),
    { ready: i } = r(`Internal_Shopify_Perf_Kit`),
    a = N(Tt, {
      attributes: {
        id: `perfkit`,
        "data-application": `hydrogen`,
        "data-shop-id": w(e.shopId).id.toString(),
        "data-storefront-id": e.hydrogenSubchannelId,
        "data-monorail-region": `global`,
        "data-spa-mode": `true`,
        "data-resource-timing-sampling-rate": `100`,
      },
    });
  return (
    (0, M.useEffect)(() => {
      a !== `done` ||
        t.current ||
        ((t.current = !0),
        n(L.PAGE_VIEWED, () => {
          window.PerfKit?.navigate();
        }),
        n(L.PRODUCT_VIEWED, () => {
          window.PerfKit?.setPageType(`product`);
        }),
        n(L.COLLECTION_VIEWED, () => {
          window.PerfKit?.setPageType(`collection`);
        }),
        n(L.SEARCH_VIEWED, () => {
          window.PerfKit?.setPageType(`search`);
        }),
        n(L.CART_VIEWED, () => {
          window.PerfKit?.setPageType(`cart`);
        }),
        i());
    }, [n, i, a]),
    null
  );
}
var Dt = new Set(),
  Ot = (e) => {
    Dt.has(e) || (console.warn(e), Dt.add(e));
  },
  kt = new Set(),
  At = (e) => {
    kt.has(e) || (console.error(Error(e)), kt.add(e));
  },
  jt = (0, M.createContext)({
    canTrack: () => !1,
    cart: null,
    customData: {},
    prevCart: null,
    publish: () => {},
    shop: null,
    subscribe: () => {},
    register: () => ({ ready: () => {} }),
    customerPrivacy: null,
    privacyBanner: null,
  }),
  K = new Map(),
  q = {};
function Mt() {
  return Object.values(q).every(Boolean);
}
function Nt(e, t) {
  (K.has(e) || K.set(e, new Map()), K.get(e)?.set(t.toString(), t));
}
var J = new Map();
function Pt(e, t) {
  if (!Mt()) {
    J.set(e, t);
    return;
  }
  Ft(e, t);
}
function Ft(e, t) {
  (K.get(e) ?? new Map()).forEach((e, n) => {
    try {
      e(t);
    } catch (e) {
      typeof e == `object` && e instanceof Error
        ? console.error(`Analytics publish error`, e.message, n, e.stack)
        : console.error(`Analytics publish error`, e, n);
    }
  });
}
function It(e) {
  return (
    q.hasOwnProperty(e) || (q[e] = !1),
    {
      ready: () => {
        ((q[e] = !0),
          Mt() &&
            J.size > 0 &&
            (J.forEach((e, t) => {
              Ft(t, e);
            }),
            J.clear()));
      },
    }
  );
}
function Y() {
  try {
    return window.Shopify.customerPrivacy?.analyticsProcessingAllowed?.() ?? !1;
  } catch {}
  return !1;
}
function Lt(e, t) {
  return `[h2:error:Analytics.Provider] - ${e} is required. Make sure ${t} is defined in your environment variables. See https://h2o.fyi/analytics/consent to learn how to setup environment variables in the Shopify admin.`;
}
function Rt({
  canTrack: e,
  cart: t,
  children: n,
  consent: r,
  customData: i = {},
  shop: a = null,
  cookieDomain: o,
}) {
  let { shop: s } = zt(a),
    [c, l] = (0, M.useState)(!!e),
    [u, d] = (0, M.useState)(!1),
    [f, p] = (0, M.useState)({ cart: null, prevCart: null }),
    [m, h] = (0, M.useState)(e ? () => e : () => Y);
  s &&
    (/\/68817551382$/.test(s.shopId)
      ? Ot(
          `[h2:error:Analytics.Provider] - Mock shop is used. Analytics will not work properly.`,
        )
      : (r.checkoutDomain ||
          At(Lt(`consent.checkoutDomain`, `PUBLIC_CHECKOUT_DOMAIN`)),
        r.storefrontAccessToken ||
          At(
            Lt(`consent.storefrontAccessToken`, `PUBLIC_STOREFRONT_API_TOKEN`),
          ),
        r?.country || (r.country = `US`),
        r?.language || (r.language = `EN`),
        r.withPrivacyBanner === void 0 && (r.withPrivacyBanner = !1)));
  let g = (0, M.useMemo)(
    () => ({
      canTrack: m,
      ...f,
      customData: i,
      publish: m() ? Pt : () => {},
      shop: s,
      subscribe: Nt,
      register: It,
      customerPrivacy: z(),
      privacyBanner: B(),
    }),
    [
      c,
      m,
      f,
      f.cart?.updatedAt,
      f.prevCart,
      Pt,
      Nt,
      i,
      s,
      It,
      JSON.stringify(q),
      z,
      B,
    ],
  );
  return (0, P.jsxs)(jt.Provider, {
    value: g,
    children: [
      n,
      !!s && (0, P.jsx)(Ke, {}),
      !!s && !!t && (0, P.jsx)(wt, { cart: t, setCarts: p }),
      !!s &&
        (0, P.jsx)(mt, {
          consent: r,
          onReady: () => {
            (l(!0), h(e ? () => e : () => Y), d(!0));
          },
          domain: o,
        }),
      !!s && u && (0, P.jsx)(Et, { shop: s }),
    ],
  });
}
function X() {
  let e = (0, M.useContext)(jt);
  if (!e)
    throw Error(
      `[h2:error:useAnalytics] 'useAnalytics()' must be a descendent of <AnalyticsProvider/>`,
    );
  return e;
}
function zt(e) {
  let [t, n] = (0, M.useState)(null);
  return (
    (0, M.useEffect)(() => (Promise.resolve(e).then(n), () => {}), [n, e]),
    { shop: t }
  );
}
var Bt = {
    CartView: Ye,
    CollectionView: Je,
    CustomView: Ze,
    ProductView: qe,
    Provider: Rt,
    SearchView: Xe,
  },
  Vt = `cartFormInput`;
function Z({ children: e, action: t, inputs: n, route: r, fetcherKey: i }) {
  let a = o({ key: i });
  return (0, P.jsxs)(a.Form, {
    action: r || ``,
    method: `post`,
    children: [
      (t || n) &&
        (0, P.jsx)(`input`, {
          type: `hidden`,
          name: Vt,
          value: JSON.stringify({ action: t, inputs: n }),
        }),
      typeof e == `function` ? e(a) : e,
    ],
  });
}
((Z.INPUT_NAME = Vt),
  (Z.ACTIONS = {
    AttributesUpdateInput: `AttributesUpdateInput`,
    BuyerIdentityUpdate: `BuyerIdentityUpdate`,
    Create: `Create`,
    DiscountCodesUpdate: `DiscountCodesUpdate`,
    GiftCardCodesUpdate: `GiftCardCodesUpdate`,
    GiftCardCodesAdd: `GiftCardCodesAdd`,
    GiftCardCodesRemove: `GiftCardCodesRemove`,
    LinesAdd: `LinesAdd`,
    LinesRemove: `LinesRemove`,
    LinesUpdate: `LinesUpdate`,
    NoteUpdate: `NoteUpdate`,
    SelectedDeliveryOptionsUpdate: `SelectedDeliveryOptionsUpdate`,
    MetafieldsSet: `MetafieldsSet`,
    MetafieldDelete: `MetafieldDelete`,
    DeliveryAddressesAdd: `DeliveryAddressesAdd`,
    DeliveryAddressesUpdate: `DeliveryAddressesUpdate`,
    DeliveryAddressesRemove: `DeliveryAddressesRemove`,
    DeliveryAddressesReplace: `DeliveryAddressesReplace`,
  }));
function Ht(e) {
  let t = {};
  for (let n of e.entries()) {
    let r = n[0],
      i = e.getAll(r);
    ((t[r] = i.length > 1 ? i : n[1]),
      t[r] === `on` ? (t[r] = !0) : t[r] === `off` && (t[r] = !1));
  }
  let { cartFormInput: n, ...r } = t,
    { action: i, inputs: a } = n ? JSON.parse(String(n)) : {};
  return { action: i, inputs: { ...a, ...r } };
}
Z.getFormInput = Ht;
var Ut = `2026.4.3`,
  Wt = `__h_pending_`;
function Gt(e) {
  return Wt + e;
}
function Kt(e) {
  return e.startsWith(Wt);
}
function qt(e) {
  let t = d();
  if (!t || !t.length) return e;
  let n = e?.lines ? structuredClone(e) : { lines: { nodes: [] } },
    r = n.lines.nodes,
    i = !1;
  for (let { formData: e } of t) {
    if (!e) continue;
    let t = Z.getFormInput(e);
    if (t.action === Z.ACTIONS.LinesAdd)
      for (let e of t.inputs.lines) {
        if (!e.selectedVariant) {
          console.error(
            `[h2:error:useOptimisticCart] No selected variant was passed in the cart action. Make sure to pass the selected variant if you want to use an optimistic cart`,
          );
          continue;
        }
        let t = r.find((t) => t.merchandise.id === e.selectedVariant?.id);
        ((i = !0),
          t
            ? ((t.quantity = (t.quantity || 1) + (e.quantity || 1)),
              (t.isOptimistic = !0))
            : r.unshift({
                id: Gt(e.selectedVariant.id),
                merchandise: e.selectedVariant,
                isOptimistic: !0,
                quantity: e.quantity || 1,
              }));
      }
    else if (t.action === Z.ACTIONS.LinesRemove)
      for (let e of t.inputs.lineIds) {
        let t = r.findIndex((t) => t.id === e);
        if (t !== -1) {
          if (Kt(r[t].id)) {
            console.error(
              `[h2:error:useOptimisticCart] Tried to remove an optimistic line that has not been added to the cart yet`,
            );
            continue;
          }
          (r.splice(t, 1), (i = !0));
        } else
          console.warn(
            `[h2:warn:useOptimisticCart] Tried to remove line '${e}' but it doesn't exist in the cart`,
          );
      }
    else if (t.action === Z.ACTIONS.LinesUpdate)
      for (let e of t.inputs.lines) {
        let t = r.findIndex((t) => e.id === t.id);
        if (t > -1) {
          if (Kt(r[t].id)) {
            console.error(
              `[h2:error:useOptimisticCart] Tried to update an optimistic line that has not been added to the cart yet`,
            );
            continue;
          }
          ((r[t].quantity = e.quantity),
            r[t].quantity === 0 && r.splice(t, 1),
            (i = !0));
        } else
          console.warn(
            `[h2:warn:useOptimisticCart] Tried to update line '${e.id}' but it doesn't exist in the cart`,
          );
      }
  }
  return (
    i && (n.isOptimistic = i),
    (n.totalQuantity = r.reduce((e, t) => e + t.quantity, 0)),
    n
  );
}
(l(), l(), l(), l(), l(), l(), `${Ut}`);
var Jt = (0, M.createContext)(void 0);
Jt.Provider;
var Yt = () => (0, M.useContext)(Jt),
  Xt = (0, M.forwardRef)((e, t) => {
    let { waitForHydration: n, src: r, ...i } = e,
      a = Yt();
    return n
      ? (0, P.jsx)(Zt, { src: r, options: i })
      : (0, P.jsx)(`script`, {
          suppressHydrationWarning: !0,
          ...i,
          src: r,
          nonce: a,
          ref: t,
        });
  });
function Zt({ src: e, options: t }) {
  if (!e)
    throw Error(
      "`waitForHydration` with the Script component requires a `src` prop",
    );
  return (N(e, { attributes: t }), null);
}
function Qt({
  connection: e,
  children: t = () => (
    console.warn(`<Pagination> requires children to work properly`),
    null
  ),
  namespace: n = ``,
}) {
  let [r, o] = (0, M.useState)(!1),
    c = s(),
    l = i();
  (a(),
    (0, M.useEffect)(() => {
      c.state === `idle` && o(!1);
    }, [c.state]));
  let {
      endCursor: d,
      hasNextPage: f,
      hasPreviousPage: p,
      nextPageUrl: m,
      nodes: h,
      previousPageUrl: g,
      startCursor: _,
    } = $t(e, n),
    v = (0, M.useMemo)(
      () => ({
        ...l.state,
        pagination: {
          ...(l.state?.pagination || {}),
          [n]: {
            pageInfo: {
              endCursor: d,
              hasPreviousPage: p,
              hasNextPage: f,
              startCursor: _,
            },
            nodes: h,
          },
        },
      }),
      [d, f, p, _, h, n, l.state],
    );
  return t({
    state: v,
    hasNextPage: f,
    hasPreviousPage: p,
    isLoading: r,
    nextPageUrl: m,
    nodes: h,
    previousPageUrl: g,
    NextLink: (0, M.useMemo)(
      () =>
        (0, M.forwardRef)(function (e, t) {
          return f
            ? (0, M.createElement)(u, {
                preventScrollReset: !0,
                ...e,
                to: m,
                state: v,
                replace: !0,
                ref: t,
                onClick: () => o(!0),
              })
            : null;
        }),
      [f, m, v],
    ),
    PreviousLink: (0, M.useMemo)(
      () =>
        (0, M.forwardRef)(function (e, t) {
          return p
            ? (0, M.createElement)(u, {
                preventScrollReset: !0,
                ...e,
                to: g,
                state: v,
                replace: !0,
                ref: t,
                onClick: () => o(!0),
              })
            : null;
        }),
      [p, g, v],
    ),
  });
}
function Q(e, t) {
  let n = new URLSearchParams(e);
  return (
    Object.keys(t?.pagination || {}).forEach((e) => {
      let t = e === `` ? `` : `${e}_`,
        r = `${t}cursor`,
        i = `${t}direction`;
      (n.delete(r), n.delete(i));
    }),
    n.toString()
  );
}
function $(e) {
  throw Error(
    `The Pagination component requires ${"`" + e + "`"} to be a part of your query. See the guide on how to setup your query to include ${"`" + e + "`"}: https://shopify.dev/docs/custom-storefronts/hydrogen/data-fetching/pagination#setup-the-paginated-query`,
  );
}
function $t(e, t = ``) {
  (e.pageInfo || $(`pageInfo`),
    typeof e.pageInfo.startCursor > `u` && $(`pageInfo.startCursor`),
    typeof e.pageInfo.endCursor > `u` && $(`pageInfo.endCursor`),
    typeof e.pageInfo.hasNextPage > `u` && $(`pageInfo.hasNextPage`),
    typeof e.pageInfo.hasPreviousPage > `u` && $(`pageInfo.hasPreviousPage`));
  let n = s(),
    r = a(),
    { state: o, search: c, pathname: l } = i(),
    u = t ? `${t}_cursor` : `cursor`,
    d = t ? `${t}_direction` : `direction`,
    f = new URLSearchParams(c).get(d) === `previous`,
    p = (0, M.useMemo)(
      () =>
        !globalThis?.window?.__hydrogenHydrated || !o?.pagination?.[t]?.nodes
          ? h(e)
          : f
            ? [...h(e), ...(o.pagination[t].nodes || [])]
            : [...(o.pagination[t].nodes || []), ...h(e)],
      [o, e, t],
    ),
    m = (0, M.useMemo)(() => {
      let n = globalThis?.window?.__hydrogenHydrated,
        r = o?.pagination?.[t]?.pageInfo,
        i =
          !n || r?.startCursor === void 0
            ? e.pageInfo.startCursor
            : r.startCursor,
        a = !n || r?.endCursor === void 0 ? e.pageInfo.endCursor : r.endCursor,
        s =
          !n || r?.hasPreviousPage === void 0
            ? e.pageInfo.hasPreviousPage
            : r.hasPreviousPage,
        c =
          !n || r?.hasNextPage === void 0
            ? e.pageInfo.hasNextPage
            : r.hasNextPage;
      return (
        o?.pagination?.[t]?.nodes &&
          (f
            ? ((i = e.pageInfo.startCursor), (s = e.pageInfo.hasPreviousPage))
            : ((a = e.pageInfo.endCursor), (c = e.pageInfo.hasNextPage))),
        { startCursor: i, endCursor: a, hasPreviousPage: s, hasNextPage: c }
      );
    }, [
      f,
      o,
      t,
      e.pageInfo.hasNextPage,
      e.pageInfo.hasPreviousPage,
      e.pageInfo.startCursor,
      e.pageInfo.endCursor,
    ]),
    g = (0, M.useRef)({ params: Q(c, o), pathname: l });
  ((0, M.useEffect)(() => {
    window.__hydrogenHydrated = !0;
  }, []),
    (0, M.useEffect)(() => {
      let e = Q(c, o),
        t = g.current.params;
      (l !== g.current.pathname || e !== t) &&
        !(n.state === `idle` && !n.location) &&
        ((g.current = { pathname: l, params: Q(c, o) }),
        r(`${l}?${Q(c, o)}`, {
          replace: !0,
          preventScrollReset: !0,
          state: { nodes: void 0, pageInfo: void 0 },
        }));
    }, [l, c, o]));
  let _ = (0, M.useMemo)(() => {
      let e = new URLSearchParams(c);
      return (
        e.set(d, `previous`),
        m.startCursor && e.set(u, m.startCursor),
        `?${e.toString()}`
      );
    }, [c, m.startCursor]),
    v = (0, M.useMemo)(() => {
      let e = new URLSearchParams(c);
      return (
        e.set(d, `next`),
        m.endCursor && e.set(u, m.endCursor),
        `?${e.toString()}`
      );
    }, [c, m.endCursor]);
  return { ...m, previousPageUrl: _, nextPageUrl: v, nodes: p };
}
(0, M.lazy)(() => c(() => import(`./log-seo-tags-TY72EQWZ-BddnyHPq.js`), []));
function en(e) {
  return (0, P.jsx)(Pe, { channel: `hydrogen`, ...e });
}
export {
  Xt as a,
  Z as c,
  h as d,
  X as i,
  Yt as l,
  at as n,
  Qt as o,
  en as r,
  qt as s,
  Bt as t,
  N as u,
};
