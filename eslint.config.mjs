import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: ["sanity-backend/**", ".next/**"] },
  ...nextCoreWebVitals,
  {
    // New in eslint-plugin-react-hooks 7; flags existing hydration-guard effects.
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
];

export default config;
