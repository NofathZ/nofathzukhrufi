import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

// Flat config: Next.js 16 removed `next lint`, so `eslint .` is the lint entry
// point now. Same rules as the old `.eslintrc.json` (next/core-web-vitals).
export default defineConfig([
  ...nextVitals,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);
