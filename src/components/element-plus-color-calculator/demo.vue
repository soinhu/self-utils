<script setup lang="ts">
import { ref } from 'vue'
import ElementPlusColorCalculator from './ElementPlusColorCalculator.vue'

const primary = ref('#409eff')
</script>

<template>
  <div class="element-plus-color-demo">
    <p class="element-plus-color-demo__lead">
      Element Plus 使用一套固定的调色规则生成主题色阶，避免同一主色在不同场景下出现视觉偏差。
      这里可以直接输入 primary，右侧会按相同规则算出 light 和 dark 变量。
    </p>

    <section class="element-plus-color-demo__section">
      <h2>主色</h2>
      <p>
        默认主色是 `#409eff`。对应的结果会包含 `#79bbff`、`#a0cfff`、`#c6e2ff`、`#d9ecff`、`#ecf5ff`
        和 `#337ecc`。
      </p>

      <ElementPlusColorCalculator v-model="primary" />
    </section>
  </div>
</template>

<style scoped>
.element-plus-color-demo {
  display: grid;
  gap: 28px;
}

.element-plus-color-demo__lead,
.element-plus-color-demo__section p {
  max-width: 880px;
  margin: 0;
  color: #4b5563;
  font-size: 15px;
  line-height: 1.85;
}

.element-plus-color-demo__section {
  display: grid;
  gap: 18px;
}

.element-plus-color-demo__section h2 {
  margin: 0;
  color: #1f2937;
  font-size: 20px;
  line-height: 1.2;
}
</style>
