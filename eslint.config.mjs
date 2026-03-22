/**
 * Minimal ESLint flat config (ESLint 9 + Next 14 plugin stack can conflict on react-hooks).
 * Run `npm run typecheck` and `npm run build` for production gates.
 * Re-enable full next/core-web-vitals when eslint-plugin-react-hooks supports ESLint 9 in your tree.
 */
/** @type {import("eslint").Linter.Config[]} */
export default [
  {
    ignores: [".next/**", "out/**", "build/**", "node_modules/**", "next-env.d.ts"],
  },
];
