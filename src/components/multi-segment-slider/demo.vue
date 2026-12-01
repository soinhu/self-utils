<script setup lang="ts">
import { ref } from 'vue'
import MultiSegmentSlider from './MultiSegmentSlider.vue'
import type { Segment } from './MultiSegmentSlider.vue'

const example1: Segment[] = [
  { label: '平台', color: '#ffb800', percentage: 80 },
  { label: '物业', color: '#a855f7', percentage: 10 },
  { label: '店铺', color: '#165dff', percentage: 10 },
]

const example2: Segment[] = [
  { label: '完成', color: '#10b981', percentage: 60 },
  { label: '进行中', color: '#f59e0b', percentage: 25 },
  { label: '未开始', color: '#ef4444', percentage: 15 },
]

const example3: Segment[] = [
  { label: 'A', color: '#3b82f6', percentage: 25 },
  { label: 'B', color: '#8b5cf6', percentage: 25 },
  { label: 'C', color: '#ec4899', percentage: 25 },
  { label: 'D', color: '#f97316', percentage: 25 },
]

const example4: Segment[] = [
  { color: '#000000', percentage: 10 },
  { color: '#1a1a1a', percentage: 10 },
  { color: '#333333', percentage: 10 },
  { color: '#4d4d4d', percentage: 10 },
  { color: '#666666', percentage: 10 },
  { color: '#808080', percentage: 10 },
  { color: '#999999', percentage: 10 },
  { color: '#b3b3b3', percentage: 10 },
  { color: '#cccccc', percentage: 10 },
  { color: '#e6e6e6', percentage: 10 },
]

const example5: Segment[] = [
  { label: '好评', color: '#22c55e', percentage: 75 },
  { label: '中评', color: '#f59e0b', percentage: 15 },
  { label: '差评', color: '#ef4444', percentage: 10 },
]

const draggableSegments = ref<Segment[]>([
  { label: '红队', color: '#ef4444', percentage: 40 },
  { label: '蓝队', color: '#3b82f6', percentage: 35 },
  { label: '黄队', color: '#fbbf24', percentage: 25 },
])

const handleChange = (segments: Segment[]) => {
  draggableSegments.value = segments
}
</script>

<template>
  <div class="multi-segment-demo">
    <p class="multi-segment-demo__lead">
      适合做比例分布、状态拆分、颜色分段展示，也支持拖拽调整相邻区间的占比。
    </p>

    <section class="multi-segment-demo__section">
      <h2>三分段</h2>
      <MultiSegmentSlider :segments="example1" :height="60" />
    </section>

    <section class="multi-segment-demo__section">
      <h2>项目进度</h2>
      <MultiSegmentSlider :segments="example2" :height="48" />
    </section>

    <section class="multi-segment-demo__section">
      <h2>四分段均分</h2>
      <MultiSegmentSlider :segments="example3" :height="56" />
    </section>

    <section class="multi-segment-demo__section">
      <h2>灰度分布</h2>
      <MultiSegmentSlider :segments="example4" :height="32" :show-label="false" />
    </section>

    <section class="multi-segment-demo__section">
      <h2>评价分布</h2>
      <MultiSegmentSlider :segments="example5" :height="80" label-color="#fff" />
    </section>

    <section class="multi-segment-demo__section">
      <h2>可拖拽调整</h2>
      <MultiSegmentSlider
        :segments="draggableSegments"
        :height="70"
        @change="handleChange"
      />
    </section>
  </div>
</template>

<style scoped>
.multi-segment-demo {
  display: grid;
  gap: 18px;
}

.multi-segment-demo__lead {
  margin: 0;
  color: #4b5563;
  font-size: 15px;
  line-height: 1.85;
}

.multi-segment-demo__section {
  display: grid;
  gap: 16px;
  padding: 22px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
}

.multi-segment-demo__section h2 {
  margin: 0;
  color: #334155;
  font-size: 18px;
  line-height: 1.3;
}
</style>
