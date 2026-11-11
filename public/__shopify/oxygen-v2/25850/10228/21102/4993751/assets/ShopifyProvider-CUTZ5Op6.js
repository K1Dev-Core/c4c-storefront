import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
var r = `2026-04`,
  i = e(t(), 1);
n();
var a = {
    storeDomain: `test`,
    storefrontToken: `abc123`,
    storefrontApiVersion: r,
    countryIsoCode: `US`,
    languageIsoCode: `EN`,
    getStorefrontApiUrl() {
      return ``;
    },
    getPublicTokenHeaders() {
      return {};
    },
    getShopifyDomain() {
      return ``;
    },
  },
  o = (0, i.createContext)(a);
function s() {
  let e = (0, i.useContext)(o);
  if (!e) throw Error(`'useShop()' must be a descendent of <ShopifyProvider/>`);
  return e;
}
export { s as n, a as t };
