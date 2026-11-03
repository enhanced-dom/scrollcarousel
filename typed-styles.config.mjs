import webpackConfigFactory from '@enhanced-dom/webpack'
import path from 'path'

export default (_, argv) => {
  const willExport = argv.mode !== 'none'
  return webpackConfigFactory.configs.typedStylesConfigFactory({
    raw: true,
    filePaths: ['./src/scrollcarousel.webcomponent.pcss'],
    outputPath: willExport ? path.resolve('./dist') : undefined,
  })
}