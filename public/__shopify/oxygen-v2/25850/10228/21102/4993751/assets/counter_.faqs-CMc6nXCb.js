import { H as e } from "./chunk-QUQL4437-88Fksy1x.js";
import { t } from "./jsx-runtime-DiK4U9sA.js";
import { t as n } from "./Icon-CCB7glW2.js";
import { t as r } from "./production-Nazhcks5.js";
import { t as i } from "./ExternalLink-wWXKRR-_.js";
import { D as a, O as o, a as s, b as c, o as l } from "./utils-Cq_W-JDE.js";
import { t as u } from "./CounterLayout-6ddEUD0D.js";
import { t as d } from "./Accordion-69VwOflb.js";
var f = t();
function p() {
  return (0, f.jsx)(`div`, {
    className: `underline-links`,
    ...c.page,
    children: m.map((e, t) =>
      (0, f.jsx)(
        d,
        {
          title: e.title,
          items: e.items,
          openFirstItem: t === 0,
          isFaq: `page`,
        },
        e.title,
      ),
    ),
  });
}
var m = [
    {
      title: `Getting started`,
      items: [
        {
          title: `I’ve just received my Counter, what should I do now?`,
          description: [
            `Get started! You can get your Shopify Counter up and running by going to [set up](/counter/setup) for step-by-step instructions and a video tutorial.`,
          ],
        },
        {
          title: `Does the Shopify Counter have a speaker?`,
          description: [
            `The Shopify Counter does not have a speaker, but does make an audible sound when the flaps flip over with new orders and sales.`,
          ],
        },
        {
          title: `How quickly does Shopify Counter update?`,
          description: [
            `You can set up your sales and order counter to update your numbers in real-time, up to every 24 hours, and everything in between. Easily manage how often your Counter updates in your my.smiirl.com account.`,
          ],
        },
      ],
    },
    {
      title: `Payments`,
      items: [
        {
          title: `Can I pay for Shopify Counter in installments?`,
          description: [
            `You can buy your Counter now and pay later by using Shop Pay Installments (US only), which will split your purchase into 4 equal payments with no interest or fees. If you need help using Shop Pay Installments, check out the [Shop Pay Installments Help Center](https://shoppay.affirm.com/help/s/) for more information.`,
          ],
        },
        {
          title: `Will I be charged duties for my Counter order?`,
          description: [
            `We ship your order from the United States. Most duties, customs fees, and taxes are calculated and collected right at checkout, so there are no surprises. Still, occasionally, some countries may add extra charges when your package arrives. If that happens, the local carrier will notify you, and you’ll be responsible for paying those fees to complete delivery.`,
          ],
        },
      ],
    },
    {
      title: `Shipping and returns`,
      items: [
        {
          title: `When will I receive my Counter?`,
          description: [
            `Your order will ship within 2 to 3 business days. Once your order is processed, you’ll receive a tracking number that’ll make it easy to keep an eye on your package.`,
          ],
        },
        {
          title: `Where do you ship Shopify Counter?`,
          description: [
            `Currently, we ship worldwide with the exception of the following countries:`,
            `Afghanistan, Åland Islands, Ascension Island, Belarus, Bhutan, British Indian Ocean Territory, Central African Republic, Christmas Island, Cocos (Keeling) Islands, Congo - Brazzaville, Congo - Kinshasa, Côte d’Ivoire, Eritrea, French Southern Territories, Iraq, Isle of Man, Kosovo, Lebanon, Liberia, Libya, Mali, Myanmar (Burma), Niger, Norfolk Island, Palestinian Territories, Pitcairn Islands, Russia, Saint Martin, Somalia, South Georgia & South Sandwich Islands, South Sudan, St. Helena, St. Pierre & Miquelon, Sudan, Svalbard & Jan Mayen, Tajikistan, Tokelau, Tristan da Cunha, Turkey, Turkmenistan, Ukraine, U.S. Outlying Islands, Vatican City, Venezuela, Wallis & Futuna, Western Sahara, Yemen, Zimbabwe.`,
          ],
        },
        {
          title: `Can I return my Counter?`,
          description: [
            `The Shopify Counter is non-returnable or refundable after purchase but has a limited 2-year manufacturer warranty. Please contact <shopifycounter@smiirl.com> for any warranty inquiries.`,
          ],
        },
      ],
    },
    {
      title: `Technical`,
      items: [
        {
          title: `Does Shopify Counter work with a 5GHz Wi-Fi connection?`,
          description: [
            `Shopify Counter is only able to connect to a 2.4GHz Wi-Fi network. If you are having trouble connecting to your local network, make sure your router is configured with 2.4GHz enabled.`,
          ],
        },
        {
          title: `My Counter is displaying a different number than the order number in my Shopify admin.`,
          description: [
            `Make sure your Counter is set to display the same timeframe as your admin, by going to the Counter app in your admin.`,
            `By default, Shopify orders start at 1,000 so if your order number is 5,000, for example, your total orders would be 4,000.`,
          ],
        },
        {
          title: `Can my Counter display different data?`,
          description: [
            `Yes, Shopify Counter can display orders or sales. You can change your display setting through the Counter app connected to your Shopify admin.`,
          ],
        },
        {
          title: `Can my Counter display order or sales data from more than one of my stores?`,
          description: [
            `Not yet, but we’re working on it! Check back soon for updates.`,
          ],
        },
        {
          title: `Does my Counter start from 0 or does it count the sales/orders I already have on my account?`,
          description: [
            `Once you have your Counter set up, it will count the sales or orders already accumulated during the timeframe you choose.`,
          ],
        },
      ],
    },
  ],
  h = () => {
    let e = `Shop the Shopify Counter | FAQs`,
      t = `Get the Shopify Counter and more fresh merch on ${a}, the store by the commerce community, for the commerce community.`,
      n = `/__shopify/s/files/1/0458/4836/3030/files/OGimg_Shopify_Counter-1200x630-min.jpg?v=1689177225`,
      r = s(e, t, n, `${o}/counter/faqs`),
      i = l(e, t, n);
    return [{ title: e }, { name: `description`, content: t }, ...r, ...i];
  },
  g = e(function () {
    return (0, f.jsxs)(f.Fragment, {
      children: [
        (0, f.jsx)(u, {
          children: (0, f.jsxs)(`div`, {
            className: `wrapper mb-20`,
            children: [
              (0, f.jsx)(`h1`, {
                className: `text-h1 font-grtsk-bold-tera mt-12 md:mt-16 max-w-(--breakpoint-md) mx-auto`,
                children: `FAQs`,
              }),
              (0, f.jsx)(p, {}),
              (0, f.jsx)(`div`, {
                className: `max-w-(--breakpoint-md) mx-auto`,
                children: (0, f.jsx)(`div`, {
                  className: `relative after:absolute after:bottom-0 after:h-px after:w-screen after:bg-black after:-left-4 sm:after:content-none sm:border-b sm:border-black py-6 md:py-8`,
                  children: (0, f.jsxs)(i, {
                    to: `mailto:supply@shopify.com`,
                    className: `group w-full flex justify-between items-center leading-5 accordion-link-out`,
                    children: [
                      (0, f.jsxs)(`h3`, {
                        className: `text-left text-h4 group-hover:text-dark-gray pr-8 null`,
                        children: [
                          (0, f.jsx)(`b`, { children: `Need more help?` }),
                          ` Get in touch.`,
                        ],
                      }),
                      (0, f.jsx)(n, {
                        name: `link-out-arrow`,
                        className: `shrink-0`,
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        }),
        (0, f.jsx)(r.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `counter/faqs` },
        }),
      ],
    });
  });
export { g as default, h as meta };
