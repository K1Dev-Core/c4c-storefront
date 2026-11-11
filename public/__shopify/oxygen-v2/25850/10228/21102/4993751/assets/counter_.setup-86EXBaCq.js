import { H as e, a as t } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as n } from "./jsx-runtime-DiK4U9sA.js";
import { t as r } from "./Icon-CCB7glW2.js";
import { t as i } from "./production-Nazhcks5.js";
import { t as a } from "./ExternalLink-wWXKRR-_.js";
import { D as o, O as s, a as c, o as l } from "./utils-Cq_W-JDE.js";
import { n as u, r as d, t as f } from "./disclosure-BUXb1dTU.js";
import { t as p } from "./CounterLayout-6ddEUD0D.js";
import { t as m } from "./Toggle-B0x1nkPj.js";
import { n as h } from "./AccordionItem-DbiJxgo2.js";
var g = n();
function _({ children: e }) {
  return (0, g.jsxs)(`div`, {
    className: `md:mx-8 inline-flex bg-[#f4f4f4] rounded-full px-5 py-2 my-2`,
    children: [
      (0, g.jsx)(r, {
        name: `blue-light`,
        className: `mr-3 self-center shrink-0`,
        alt: `Blue light`,
      }),
      (0, g.jsx)(`span`, {
        className: `inline-flex items-center text-sm text-left mr-2`,
        children: e,
      }),
    ],
  });
}
var v = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-setup-1-C2j7t3E3.png`,
  y = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-setup-2-Bl0jEi7N.png`,
  b = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-setup-3-DIeMODm7.png`,
  x = ({ children: e, open: t }) =>
    (0, g.jsxs)(d, {
      className: h.general.disclosureButtonWrapper,
      children: [
        (0, g.jsx)(`h3`, {
          className: `${h.general.disclosureButtonText} ${t && `group-hover:text-inherit`}`,
          children: e,
        }),
        (0, g.jsx)(m, {
          open: t,
          wrapperClassName: h.general.disclosureButtonToggle.wrapperClassName,
          strokeClassName: h.general.disclosureButtonToggle.strokeClassName,
        }),
      ],
    }),
  S = ({ children: e }) =>
    (0, g.jsxs)(`li`, {
      className: `flex items-center mb-4`,
      children: [
        (0, g.jsx)(`span`, {
          className: `inline-block mr-4 w-[16px] h-[18px]`,
          children: (0, g.jsx)(r, { name: `check-setup` }),
        }),
        (0, g.jsx)(`span`, { className: `inline-block`, children: e }),
      ],
    }),
  C = ({ className: e = ``, title: t, children: n }) =>
    (0, g.jsxs)(`li`, {
      className: `mb-4 ${e}`,
      children: [
        (0, g.jsxs)(`div`, {
          className: `flex items-center`,
          children: [
            (0, g.jsx)(`span`, {
              className: `inline-block mr-4 w-[16px] h-[18px]`,
              children: (0, g.jsx)(r, { name: `check-setup` }),
            }),
            (0, g.jsx)(`span`, {
              className: `text-h6 inline-block`,
              children: t,
            }),
          ],
        }),
        (0, g.jsx)(`div`, { className: `ml-13`, children: n }),
      ],
    });
function w() {
  return (0, g.jsxs)(`div`, {
    className: `max-w-(--breakpoint-md) mx-auto underline-links`,
    children: [
      (0, g.jsx)(u, {
        children: ({ open: e }) =>
          (0, g.jsxs)(`div`, {
            className: `${h.general.disclosure} ${e ? `grid-rows-[min-content_1fr]` : ``}`,
            children: [
              (0, g.jsxs)(x, {
                open: e,
                children: [
                  (0, g.jsx)(`b`, { children: `Step 1:` }),
                  ` Create a Smiirl account`,
                ],
              }),
              (0, g.jsx)(f, {
                className: h.setup.disclosurePanel,
                static: !0,
                "aria-hidden": !e,
                children: (0, g.jsxs)(`div`, {
                  className: h.setup.disclosurePanelContent,
                  children: [
                    (0, g.jsx)(`p`, {
                      className: `italic md:px-8 mb-5`,
                      children: `Smiirl is our official Shopify Counter hardware partner. Creating an account will allow you to connect your Shopify Counter to your Shopify store.`,
                    }),
                    (0, g.jsxs)(`ul`, {
                      className: `md:px-8`,
                      children: [
                        (0, g.jsxs)(S, {
                          children: [
                            `Create an account at`,
                            ` `,
                            (0, g.jsx)(`a`, {
                              href: `https://my.smiirl.com`,
                              target: `_blank`,
                              rel: `noreferrer`,
                              "aria-describedby": `NewWindowExternalSite`,
                              children: `my.smiirl.com`,
                            }),
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Check your inbox for a “Complete your Smiirl account registration” email and select `,
                            (0, g.jsx)(`b`, {
                              children: `Activate my account`,
                            }),
                            ` to create a new password.`,
                          ],
                        }),
                      ],
                    }),
                    (0, g.jsx)(_, {
                      children: `It may take a few minutes to receive the email. Please check your spam folder if you don’t see it.`,
                    }),
                  ],
                }),
              }),
            ],
          }),
      }),
      (0, g.jsx)(u, {
        children: ({ open: e }) =>
          (0, g.jsxs)(`div`, {
            className: `${h.general.disclosure} ${e ? `grid-rows-[min-content_1fr]` : ``}`,
            children: [
              (0, g.jsxs)(x, {
                open: e,
                children: [
                  (0, g.jsx)(`b`, { children: `Step 2:` }),
                  ` Connect your Shopify Counter`,
                ],
              }),
              (0, g.jsx)(f, {
                className: h.setup.disclosurePanel,
                static: !0,
                "aria-hidden": !e,
                children: (0, g.jsxs)(`div`, {
                  className: h.setup.disclosurePanelContent,
                  children: [
                    (0, g.jsxs)(`ul`, {
                      className: `md:px-8`,
                      children: [
                        (0, g.jsx)(C, {
                          title: `Pair device`,
                          children: (0, g.jsxs)(`ul`, {
                            className: `list-disc`,
                            children: [
                              (0, g.jsxs)(`li`, {
                                className: `mt-3`,
                                children: [
                                  `Once logged into your Smiirl account, click on`,
                                  ` `,
                                  (0, g.jsx)(`b`, { children: `Install` }),
                                  ` on the My Counters page.`,
                                ],
                              }),
                              (0, g.jsxs)(`li`, {
                                className: `mt-2`,
                                children: [
                                  `Enter your unique Counter ID in the space provided and select `,
                                  (0, g.jsx)(`b`, { children: `Save` }),
                                  `. It’s located at the back of the Counter and in the user guide.`,
                                ],
                              }),
                            ],
                          }),
                        }),
                        (0, g.jsx)(C, {
                          className: `mt-6`,
                          title: `Connect to your internet network`,
                          children: (0, g.jsxs)(`ul`, {
                            className: `list-disc`,
                            children: [
                              (0, g.jsx)(`li`, {
                                className: `mt-3`,
                                children: `Choose your preferred internet connection (Via Wi-Fi or Via Ethernet), then follow the guided steps on the Smiirl site to connect.`,
                              }),
                              ` `,
                              (0, g.jsx)(`li`, {
                                className: `mt-2`,
                                children: `Plug in your Counter and select your preferred internet connection (via Wi-Fi or Ethernet) on Smiirl. Follow their remaining guided steps to connect.`,
                              }),
                            ],
                          }),
                        }),
                        (0, g.jsx)(_, {
                          children: `Connecting to the internet takes a few minutes. When connected, all flaps will go from blank to striped.`,
                        }),
                        (0, g.jsx)(C, {
                          className: `mt-6`,
                          title: `Find your unique Counter identifier and token `,
                          children: (0, g.jsxs)(`ul`, {
                            className: `list-disc`,
                            children: [
                              (0, g.jsxs)(`li`, {
                                className: `mt-3`,
                                children: [
                                  `Once connected to your network, a confirmation screen will appear. Select `,
                                  (0, g.jsx)(`b`, {
                                    children: `Link My Counter`,
                                  }),
                                  ` to link it to your Shopify Store data. You can also go to the My Counters page and select `,
                                  (0, g.jsx)(`b`, { children: `Settings` }),
                                  ` for the selected Counter to begin this step.`,
                                ],
                              }),
                              ` `,
                              (0, g.jsxs)(`li`, {
                                className: `mt-2`,
                                children: [
                                  `In your Counter Settings under`,
                                  ` `,
                                  (0, g.jsx)(`b`, {
                                    children: `“YOUR DATA - JSON URL”`,
                                  }),
                                  `, select `,
                                  (0, g.jsx)(`b`, { children: `Options` }),
                                  `, then select `,
                                  (0, g.jsx)(`b`, { children: `Push Number` }),
                                  `.`,
                                ],
                              }),
                              (0, g.jsxs)(`li`, {
                                className: `mt-2`,
                                children: [
                                  `Find your `,
                                  (0, g.jsx)(`b`, {
                                    children: `Counter’s identifier and token`,
                                  }),
                                  `. Keep this tab open, you’ll need these numbers to install the Shopify Counter App.`,
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, g.jsxs)(`div`, {
                      className: `flex flex-col md:flex-row justify-between mt-6`,
                      children: [
                        (0, g.jsx)(`img`, {
                          src: v,
                          alt: `Shopify Counter setup`,
                          className: `block w-full md:w-1/2 md:mt-5`,
                        }),
                        (0, g.jsx)(`img`, {
                          src: y,
                          alt: `Shopify Counter setup`,
                          className: `block w-full md:w-1/2 md:mt-5`,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
      }),
      (0, g.jsx)(u, {
        children: ({ open: e }) =>
          (0, g.jsxs)(`div`, {
            className: `${h.general.disclosure} ${e ? `grid-rows-[min-content_1fr]` : ``}`,
            children: [
              (0, g.jsxs)(x, {
                open: e,
                children: [
                  (0, g.jsx)(`b`, { children: `Step 3:` }),
                  ` Install the Shopify Counter App and sync your store data`,
                ],
              }),
              (0, g.jsx)(f, {
                className: h.setup.disclosurePanel,
                static: !0,
                "aria-hidden": !e,
                children: (0, g.jsxs)(`div`, {
                  className: h.setup.disclosurePanelContent,
                  children: [
                    (0, g.jsxs)(`ul`, {
                      className: `md:px-8`,
                      children: [
                        (0, g.jsxs)(S, {
                          children: [
                            `Add the`,
                            ` `,
                            (0, g.jsx)(`a`, {
                              href: `https://apps.shopify.com/shopify-counter`,
                              target: `_blank`,
                              rel: `noreferrer`,
                              "aria-describedby": `NewWindowExternalSite`,
                              children: `Shopify Counter app`,
                            }),
                            ` `,
                            `to your store by selecting `,
                            (0, g.jsx)(`b`, { children: `Install` }),
                            `.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Log in to your Shopify admin and select `,
                            (0, g.jsx)(`b`, { children: `Install app` }),
                            ` `,
                            `to authorize the use of the app.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Once your app is installed, select `,
                            (0, g.jsx)(`b`, { children: `Set up your device` }),
                            `.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Name your Counter in the `,
                            (0, g.jsx)(`b`, { children: `Title` }),
                            ` field.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Paste your `,
                            (0, g.jsx)(`b`, {
                              children: `Counter’s identifier and token`,
                            }),
                            ` from Step 2.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Choose the `,
                            (0, g.jsx)(`b`, { children: `Data to display` }),
                            ` and the`,
                            ` `,
                            (0, g.jsx)(`b`, {
                              children: `Timeframe to display`,
                            }),
                            `. Select `,
                            (0, g.jsx)(`b`, { children: `Save` }),
                            `.`,
                          ],
                        }),
                        (0, g.jsx)(S, {
                          children: `Your Shopify Counter should now display your live store data!`,
                        }),
                      ],
                    }),
                    (0, g.jsx)(_, {
                      children: `Connecting to the internet takes a few minutes. When connected, all flaps will go from blank to striped.`,
                    }),
                    (0, g.jsx)(`img`, {
                      src: b,
                      alt: `Shopify Counter setup`,
                      className: `block mx-auto md:w-[70%] mt-5`,
                    }),
                  ],
                }),
              }),
            ],
          }),
      }),
    ],
  });
}
function T() {
  return (0, g.jsxs)(`div`, {
    className: `max-w-(--breakpoint-md) mx-auto underline-links`,
    children: [
      (0, g.jsx)(u, {
        children: ({ open: e }) =>
          (0, g.jsxs)(`div`, {
            className: `${h.general.disclosure} ${e ? `grid-rows-[min-content_1fr]` : ``}`,
            children: [
              (0, g.jsxs)(x, {
                open: e,
                children: [
                  (0, g.jsx)(`b`, { children: `Step 1:` }),
                  ` Install the new Shopify Counter App`,
                ],
              }),
              (0, g.jsx)(f, {
                className: h.setup.disclosurePanel,
                static: !0,
                "aria-hidden": !e,
                children: (0, g.jsx)(`div`, {
                  className: h.setup.disclosurePanelContent,
                  children: (0, g.jsxs)(`ul`, {
                    className: `md:px-8`,
                    children: [
                      (0, g.jsxs)(S, {
                        children: [
                          `Add the new`,
                          ` `,
                          (0, g.jsx)(`a`, {
                            href: `https://apps.shopify.com/shopify-counter`,
                            target: `_blank`,
                            rel: `noreferrer`,
                            "aria-describedby": `NewWindowExternalSite`,
                            children: `Shopify Counter app`,
                          }),
                          ` `,
                          `to your store by selecting `,
                          (0, g.jsx)(`b`, { children: `Install` }),
                          `.`,
                        ],
                      }),
                      (0, g.jsxs)(S, {
                        children: [
                          `Log in to your Shopify admin and select `,
                          (0, g.jsx)(`b`, { children: `Install` }),
                          ` app to authorize the use of the app.`,
                        ],
                      }),
                      (0, g.jsxs)(S, {
                        children: [
                          `Once your app is installed, select `,
                          (0, g.jsx)(`b`, { children: `Set up your device` }),
                          `. Keep this tab open.`,
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
      }),
      (0, g.jsx)(u, {
        children: ({ open: e }) =>
          (0, g.jsxs)(`div`, {
            className: `${h.general.disclosure} ${e ? `grid-rows-[min-content_1fr]` : ``}`,
            children: [
              (0, g.jsxs)(x, {
                open: e,
                children: [
                  (0, g.jsx)(`b`, { children: `Step 2:` }),
                  ` Connect your Shopify Counter`,
                ],
              }),
              (0, g.jsx)(f, {
                className: h.setup.disclosurePanel,
                static: !0,
                "aria-hidden": !e,
                children: (0, g.jsxs)(`div`, {
                  className: h.setup.disclosurePanelContent,
                  children: [
                    (0, g.jsxs)(`ul`, {
                      className: `md:px-8`,
                      children: [
                        (0, g.jsxs)(S, {
                          children: [
                            `In a separate tab, log in to your`,
                            ` `,
                            (0, g.jsx)(`a`, {
                              href: `https://my.smiirl.com`,
                              target: `_blank`,
                              rel: `noreferrer`,
                              "aria-describedby": `NewWindowExternalSite`,
                              children: `Smiirl`,
                            }),
                            ` `,
                            `account.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Go to the My Counters page and select `,
                            (0, g.jsx)(`b`, { children: `Settings` }),
                            ` for the Counter you are connecting.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `In your Counter Settings under `,
                            (0, g.jsx)(`b`, {
                              children: `“YOUR DATA - JSON URL”`,
                            }),
                            `, select `,
                            (0, g.jsx)(`b`, { children: `Options` }),
                            `, then select `,
                            (0, g.jsx)(`b`, { children: `Push Number` }),
                            `.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Find your `,
                            (0, g.jsx)(`b`, {
                              children: `Counter’s identifier and token`,
                            }),
                            `. Keep this tab open, you’ll need these numbers to install the Shopify Counter App.`,
                          ],
                        }),
                      ],
                    }),
                    (0, g.jsxs)(`div`, {
                      className: `flex flex-col md:flex-row justify-between mt-6`,
                      children: [
                        (0, g.jsx)(`img`, {
                          src: v,
                          alt: `Shopify Counter setup`,
                          className: `block w-full md:w-1/2 md:mt-5`,
                        }),
                        (0, g.jsx)(`img`, {
                          src: y,
                          alt: `Shopify Counter setup`,
                          className: `block w-full md:w-1/2 md:mt-5`,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
      }),
      (0, g.jsx)(u, {
        children: ({ open: e }) =>
          (0, g.jsxs)(`div`, {
            className: `${h.general.disclosure} ${e ? `grid-rows-[min-content_1fr]` : ``}`,
            children: [
              (0, g.jsxs)(x, {
                open: e,
                children: [
                  (0, g.jsx)(`b`, { children: `Step 3:` }),
                  ` Sync your store data`,
                ],
              }),
              (0, g.jsx)(f, {
                className: h.setup.disclosurePanel,
                static: !0,
                "aria-hidden": !e,
                children: (0, g.jsxs)(`div`, {
                  className: h.setup.disclosurePanelContent,
                  children: [
                    (0, g.jsxs)(`ul`, {
                      className: `md:px-8`,
                      children: [
                        (0, g.jsx)(S, {
                          children: `Return to your new Shopify Counter App set-up screen from Step 1.`,
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Name your Counter in the `,
                            (0, g.jsx)(`b`, { children: `Title` }),
                            ` field.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Paste your `,
                            (0, g.jsx)(`b`, {
                              children: `Counter’s identifier and token`,
                            }),
                            ` from Step 2.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Select the `,
                            (0, g.jsx)(`b`, { children: `Data to display` }),
                            `, and the`,
                            ` `,
                            (0, g.jsx)(`b`, {
                              children: `Timeframe to display`,
                            }),
                            ` and select `,
                            (0, g.jsx)(`b`, { children: `Save` }),
                            `.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Paste your `,
                            (0, g.jsx)(`b`, {
                              children: `Counter’s identifier and token`,
                            }),
                            ` from Step 2.`,
                          ],
                        }),
                        (0, g.jsxs)(S, {
                          children: [
                            `Choose the `,
                            (0, g.jsx)(`b`, { children: `Data to display` }),
                            ` and the`,
                            (0, g.jsx)(`b`, {
                              children: `Timeframe to display`,
                            }),
                            `. Select `,
                            (0, g.jsx)(`b`, { children: `Save` }),
                            `.`,
                          ],
                        }),
                        (0, g.jsx)(S, {
                          children: `Your Shopify Counter should now display your live store data!`,
                        }),
                      ],
                    }),
                    (0, g.jsx)(_, {
                      children: `Hold off on unplugging the Counter. It may take a few minutes for orders to appear.`,
                    }),
                    (0, g.jsx)(`img`, {
                      src: b,
                      alt: `Shopify Counter setup`,
                      className: `block mx-auto md:w-[70%] mt-5`,
                    }),
                  ],
                }),
              }),
            ],
          }),
      }),
    ],
  });
}
function E() {
  return (0, g.jsx)(`div`, {
    className: `max-w-(--breakpoint-md) mx-auto`,
    children: (0, g.jsx)(`div`, {
      className: `relative after:absolute after:bottom-0 after:h-px after:w-screen after:bg-black after:-left-4 sm:after:content-none sm:border-b sm:border-black py-6 md:py-8`,
      children: (0, g.jsxs)(`div`, {
        className: `group w-full flex justify-between items-center leading-5 accordion-link-out`,
        children: [
          (0, g.jsxs)(`div`, {
            className: `text-left underline-links group-hover:text-dark-gray pr-8 null`,
            children: [
              (0, g.jsx)(`p`, {
                className: `text-h4 font-bold mb-2`,
                children: `Having trouble?`,
              }),
              ` `,
              (0, g.jsxs)(`p`, {
                className: `text-h5`,
                children: [
                  `Visit our`,
                  ` `,
                  (0, g.jsx)(t, {
                    to: `/counter/faqs`,
                    className: `font-normal`,
                    children: `FAQs`,
                  }),
                  ` `,
                  `or email`,
                  ` `,
                  (0, g.jsx)(a, {
                    to: `mailto:supply@shopify.com`,
                    className: `font-normal`,
                    children: `supply@shopify.com`,
                  }),
                ],
              }),
            ],
          }),
          (0, g.jsx)(r, { name: `link-out-arrow`, className: `shrink-0` }),
        ],
      }),
    }),
  });
}
var D = `/__shopify/oxygen-v2/25850/10228/21102/4993751/assets/counter-setup-banner-BnHgBfYZ.webp`,
  O = () => {
    let e = `Shop the Shopify Counter | Setup`,
      t = `Get the Shopify Counter and more fresh merch on ${o}, the store by the commerce community, for the commerce community.`,
      n = `/__shopify/s/files/1/0458/4836/3030/files/OGimg_Shopify_Counter-1200x630-min.jpg?v=1689177225`,
      r = c(e, t, n, `${s}/counter/setup`),
      i = l(e, t, n);
    return [{ title: e }, { name: `description`, content: t }, ...r, ...i];
  },
  k = e(function () {
    return (0, g.jsxs)(g.Fragment, {
      children: [
        (0, g.jsx)(p, {
          children: (0, g.jsxs)(`div`, {
            className: `wrapper mb-20`,
            children: [
              (0, g.jsx)(`h1`, {
                className: `text-[33px] sm:text-h1 font-grtsk-bold-tera mt-12 md:mt-16 mb-5 max-w-(--breakpoint-md) mx-auto`,
                children: `Set up your Shopify Counter`,
              }),
              (0, g.jsx)(`p`, {
                className: `text-h5 max-w-(--breakpoint-md) mx-auto mt-2`,
                children: `Follow the steps below to display your live store data on your Shopify Counter.`,
              }),
              (0, g.jsx)(`div`, {
                className: `relative w-full max-w-(--breakpoint-md) aspect-180/79 mx-auto mt-6 mb-14 md:my-16`,
                children: (0, g.jsx)(`img`, {
                  src: D,
                  alt: ``,
                  className: `absolute top-0 left-0 w-full animate-fade-in`,
                }),
              }),
              (0, g.jsx)(`h2`, {
                className: `text-h2 mb-6 max-w-(--breakpoint-md) mx-auto`,
                children: `Instructions for new Shopify Counter users`,
              }),
              (0, g.jsx)(w, {}),
              (0, g.jsx)(E, {}),
              (0, g.jsx)(`h2`, {
                className: `text-h2 mt-20 mb-6 max-w-(--breakpoint-md) mx-auto`,
                children: `Instructions for existing Shopify Counter users transitioning to the new app`,
              }),
              (0, g.jsx)(`p`, {
                className: `italic text-h6 text-dark-gray max-w-(--breakpoint-md) mx-auto mb-6`,
                children: `We have rebuilt the Shopify Counter App from the ground up for a more seamless experience. If you were using the app prior to March 2025, please follow these instructions to upgrade to the new app in order to maintain service and improve functionality as the original Shopify Counter App will retire on March 1, 2026.`,
              }),
              (0, g.jsxs)(`p`, {
                className: `italic text-h6 text-dark-gray max-w-(--breakpoint-md) mx-auto mb-6 underline-links`,
                children: [
                  `For more information, please visit our`,
                  ` `,
                  (0, g.jsx)(t, { to: `/faqs#product-info`, children: `FAQs` }),
                  `.`,
                ],
              }),
              (0, g.jsx)(T, {}),
              (0, g.jsx)(E, {}),
            ],
          }),
        }),
        (0, g.jsx)(i.CustomView, {
          type: `custom_page_viewed`,
          data: { pageName: `counter/setup` },
        }),
      ],
    });
  });
export { k as default, O as meta };
