import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "amplify/**",
      // Amplify codegen output — regenerated, not hand-edited.
      "src/API.ts",
      "src/graphql/**",
      "src/models/**",
      "amplify-codegen-temp/**",
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
];

export default eslintConfig;
