import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    // The design kit (public/assets) is plain CSS and DOM-scanning scripts. Pages link with plain <a> so every
    // page is a full load and the kit's scripts run on it; its stylesheets are linked as files, in their order.
    rules: { "@next/next/no-html-link-for-pages": "off", "@next/next/no-css-tags": "off" },
  },
  { ignores: [".next/**", "out/**", "public/**", "next-env.d.ts", ".taste-skill/**", "shots/**"] },
];

export default config;
