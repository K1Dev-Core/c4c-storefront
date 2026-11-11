import { a as e } from "./rolldown-runtime-CNC7AqOf.js";
import { K as t, O as n } from "./chunk-QUQL4437-88Fksy1x.js";
import { t as r } from "./jsx-runtime-DiK4U9sA.js";
import { n as i, t as a } from "./ErrorMessage-CoTG8Sjn.js";
var o = e(t(), 1),
  s = r(),
  c = {
    general: {
      form: `relative w-full md:w-[32rem]`,
      fieldset: `relative flex flex-col md:flex-row md:items-center`,
      input: `relative w-full bg-black text-white input-round border-middle-gray active:border-light-gray`,
      button: `w-full h-[87%] md:h-[88%] mt-4 sm:border sm:border-transparent text-black px-12 py-3 sm:py-4 lg:enabled:transition-colors lg:enabled:hover:bg-orchid lg:enabled:active:bg-[#ecceff] sm:mt-0 sm:max-w-max sm:absolute sm:bottom-[4px] sm:right-[4px] flex justify-center items-center bg-white text-black text-lg md:text-xl font-medium`,
      error: `absolute left-6 bottom-0 translate-y-[150%] text-body-sm`,
      submitText: `Sign up`,
    },
    popup: {
      form: `relative w-full`,
      fieldset: `relative`,
      input: `relative w-full bg-transparent text-black placeholder:text-dark-gray input-round p-3 border border-black active:border-light-gray`,
      button: `w-full mt-4 border-2 border-transparent text-black px-10 py-3 flex justify-center items-center bg-black text-white text-lg leading-[22px] font-medium lg:enabled:transition-colors lg:enabled:hover:bg-neutral-900 lg:enabled:active:bg-neutral-900`,
      error: `absolute left-3 bottom-1/2 translate-y-[50%] text-body-sm text-black!`,
      submitText: `Subscribe`,
    },
  };
function l({
  product: e = null,
  options: t = null,
  theme: r = `general`,
  setFormSubmitted: l,
}) {
  let u = n(),
    d = (0, o.useRef)(null);
  return (
    (0, o.useEffect)(() => {
      u.state === `idle` && u.data != null && u.data.ok && l(!0);
    }, [u, l]),
    (0, s.jsxs)(u.Form, {
      method: `post`,
      action: `/api/subscribe`,
      className: c[r].form,
      onSubmit: () => {
        d.current && (d.current.value = new Date().toISOString());
      },
      children: [
        (0, s.jsxs)(`fieldset`, {
          className: c[r].fieldset,
          children: [
            (0, s.jsx)(`input`, {
              type: `email`,
              name: `email`,
              placeholder: `Enter your email`,
              className: c[r].input,
            }),
            ` `,
            (0, s.jsx)(`input`, {
              type: `hidden`,
              name: `date`,
              value: ``,
              ref: d,
            }),
            e &&
              (0, s.jsx)(`input`, {
                type: `hidden`,
                name: `product`,
                value: e,
              }),
            t &&
              (0, s.jsx)(`input`, {
                type: `hidden`,
                name: `options`,
                value: t,
              }),
            (0, s.jsx)(i, {
              className: c[r].button,
              isSubmitting: u.state !== `idle`,
              submitText: c[r].submitText,
            }),
          ],
        }),
        u.state === `idle` &&
          u.data != null &&
          u.data.error &&
          (0, s.jsx)(a, {
            text: u.data.error,
            className: c[r].error,
            errorIcon: r === `popup`,
          }),
      ],
    })
  );
}
export { l as t };
