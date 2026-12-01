import type { App } from 'vue'
import MultiSegmentSlider from './multi-segment-slider'
import ElementPlusColorCalculator, {
  generateElementPlusColorVars,
  hexToRgb,
  mixColor,
  normalizeHexColor,
  rgbToHex,
} from './element-plus-color-calculator'

export type { Segment, Props } from './multi-segment-slider/MultiSegmentSlider.vue'
export type {
  ElementPlusColorVar,
  RgbColor,
} from './element-plus-color-calculator'

const components = [
  MultiSegmentSlider,
  ElementPlusColorCalculator,
]

const install = (app: App) => {
  components.forEach(component => {
    app.component(component.name!, component)
  })
}

export {
  ElementPlusColorCalculator,
  generateElementPlusColorVars,
  hexToRgb,
  install,
  mixColor,
  MultiSegmentSlider,
  normalizeHexColor,
  rgbToHex,
}

export default {
  install,
  version: '1.0.0',
}

