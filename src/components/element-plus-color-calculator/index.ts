import type { App } from 'vue'
import ElementPlusColorCalculator from './ElementPlusColorCalculator.vue'

export type {
  ElementPlusColorVar,
  RgbColor,
} from './color'
export {
  generateElementPlusColorVars,
  hexToRgb,
  mixColor,
  normalizeHexColor,
  rgbToHex,
} from './color'
export type { Props } from './ElementPlusColorCalculator.vue'

ElementPlusColorCalculator.install = (app: App) => {
  app.component(ElementPlusColorCalculator.name!, ElementPlusColorCalculator)
  return app
}

export default ElementPlusColorCalculator as typeof ElementPlusColorCalculator & {
  install: (app: App) => App
}

