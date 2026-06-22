const eslintConfigFactory = require('@enhanced-dom/lint').eslintConfigFactory

module.exports = eslintConfigFactory({
  ignore: ['**/*.d.ts', '**/*.config.js', '**/*.config.cjs'],
  include: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
})
