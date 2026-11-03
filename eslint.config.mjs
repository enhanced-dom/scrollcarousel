import { eslintConfigFactory } from '@enhanced-dom/lint'

export default eslintConfigFactory({
  ignore: ['**/*.d.ts', '**/*.config.js', '**/*.config.cjs', '**/*.config.mjs'],
  include: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
})
