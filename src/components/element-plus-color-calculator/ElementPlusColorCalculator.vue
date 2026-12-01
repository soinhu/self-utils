<script setup lang="ts">
import { computed, ref } from 'vue'
import './element-plus-color-calculator.css'
import {
  generateElementPlusColorVars,
  normalizeHexColor,
  type ElementPlusColorVar,
} from './color'

export interface Props {
  modelValue?: string
  lightLevels?: number[]
}

defineOptions({
  name: 'ElementPlusColorCalculator',
})

const props = withDefaults(defineProps<Props>(), {
  modelValue: '#409eff',
  lightLevels: () => [3, 5, 7, 8, 9],
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
  (event: 'copy', value: string, item?: ElementPlusColorVar): void
}>()

const colorInput = ref(props.modelValue)
const copiedText = ref('')
let copyTimer = 0

const normalizedPrimary = computed(() => normalizeHexColor(colorInput.value))
const colorVars = computed(() => {
  return generateElementPlusColorVars(colorInput.value, props.lightLevels)
})

const cssText = computed(() => {
  return `:root {\n${colorVars.value
    .map(item => `  ${item.name}: ${item.color};`)
    .join('\n')}\n}`
})

const colorPickerValue = computed(() => normalizedPrimary.value || '#409eff')

const errorMessage = computed(() => {
  return normalizedPrimary.value ? '' : '请输入 3 位或 6 位十六进制颜色，例如 #409eff。'
})

const updateColor = (value: string) => {
  colorInput.value = value
  const normalized = normalizeHexColor(value)

  if (normalized) {
    emit('update:modelValue', normalized)
  }
}

const writeClipboard = async (value: string) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

const copyValue = async (value: string, item?: ElementPlusColorVar) => {
  await writeClipboard(value)
  copiedText.value = item ? `${item.name}: ${item.color}` : 'CSS 变量已复制'
  emit('copy', value, item)
  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copiedText.value = ''
  }, 1600)
}
</script>

<template>
  <section class="su-el-color-calculator">
    <div class="su-el-color-calculator__panel">
      <aside class="su-el-color-calculator__controls">
        <p class="su-el-color-calculator__eyebrow">
          输入 Element Plus 的 primary 色值，即可得到与主题变量一致的 light / dark 色阶。
        </p>

        <label class="su-el-color-calculator__field">
          <span class="su-el-color-calculator__label">Primary</span>
          <span class="su-el-color-calculator__input-row">
            <input
              class="su-el-color-calculator__picker"
              type="color"
              :value="colorPickerValue"
              aria-label="选择 primary 颜色"
              @input="updateColor(($event.target as HTMLInputElement).value)"
            >
            <input
              class="su-el-color-calculator__input"
              :value="colorInput"
              spellcheck="false"
              placeholder="#409eff"
              aria-label="输入 primary 十六进制颜色"
              @input="updateColor(($event.target as HTMLInputElement).value)"
            >
          </span>
        </label>

        <div class="su-el-color-calculator__error" role="status">
          {{ errorMessage }}
        </div>

        <div class="su-el-color-calculator__formula">
          <span class="su-el-color-calculator__formula-title">计算规则</span>
          <pre class="su-el-color-calculator__formula-code"><code>light-N = mix(#fff, primary, N * 10%)
dark-2  = mix(#000, primary, 20%)</code></pre>
        </div>
      </aside>

      <div class="su-el-color-calculator__results">
        <div class="su-el-color-calculator__toolbar">
          <h2 class="su-el-color-calculator__title">Element Plus 主题变量</h2>
          <button
            class="su-el-color-calculator__copy-all"
            type="button"
            :disabled="!colorVars.length"
            @click="copyValue(cssText)"
          >
            复制 CSS
          </button>
        </div>

        <div class="su-el-color-calculator__grid">
          <button
            v-for="item in colorVars"
            :key="item.name"
            class="su-el-color-calculator__item"
            type="button"
            :title="`复制 ${item.color}`"
            @click="copyValue(item.color, item)"
          >
            <span class="su-el-color-calculator__var">{{ item.name }}</span>
            <span class="su-el-color-calculator__color">
              <span
                class="su-el-color-calculator__swatch"
                :style="{ backgroundColor: item.color }"
              />
              {{ item.color }}
            </span>
            <span class="su-el-color-calculator__item-formula">{{ item.formula }}</span>
          </button>
        </div>

        <div class="su-el-color-calculator__css" aria-label="生成的 CSS 变量">
          <pre><code>{{ cssText }}</code></pre>
        </div>
      </div>
    </div>

    <div v-if="copiedText" class="su-el-color-calculator__toast" role="status">
      已复制：{{ copiedText }}
    </div>
  </section>
</template>

