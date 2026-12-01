import type { App } from 'vue'
import MultiSegmentSlider from './MultiSegmentSlider.vue'
import type { Segment, Props } from './MultiSegmentSlider.vue'

export type { Segment, Props }

MultiSegmentSlider.install = (app: App) => {
  app.component(MultiSegmentSlider.name!, MultiSegmentSlider)
  return app
}

export default MultiSegmentSlider as typeof MultiSegmentSlider & {
  install: (app: App) => App
}
