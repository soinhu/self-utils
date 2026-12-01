<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import '../../styles/variables.css'
import './multi-segment-slider.css'

export interface Segment {
  color: string
  percentage: number
  label?: string
}

export interface Props {
  segments: Segment[]
  height?: number
  showLabel?: boolean
  labelColor?: string
  disabled?: boolean
  minPercentage?: number
}

const props = withDefaults(defineProps<Props>(), {
  height: 48,
  showLabel: true,
  labelColor: '#ffffff',
  disabled: false,
  minPercentage: 5,
})

const emit = defineEmits<{
  (e: 'change', segments: Segment[]): void
}>()

const localSegments = ref([...props.segments])
const draggingIndex = ref<number | null>(null)
const containerRef = ref<HTMLElement | null>(null)
const startX = ref(0)
const startPercentages = ref({ left: 0, right: 0 })

const totalPercentage = computed(() => {
  return localSegments.value.reduce((sum, seg) => sum + seg.percentage, 0)
})

const getSegmentWidth = (percentage: number) => {
  return `${(percentage / totalPercentage.value) * 100}%`
}

const getTotalPercentage = () => {
  return localSegments.value.reduce((sum, seg) => sum + seg.percentage, 0)
}

const handleMouseDown = (index: number, e: MouseEvent) => {
  if (props.disabled || index >= localSegments.value.length - 1) return
  draggingIndex.value = index
  startX.value = e.clientX
  startPercentages.value = {
    left: localSegments.value[index].percentage,
    right: localSegments.value[index + 1].percentage,
  }
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
  e.preventDefault()
}

const handleTouchStart = (index: number, e: TouchEvent) => {
  if (props.disabled || index >= localSegments.value.length - 1) return
  draggingIndex.value = index
  startX.value = e.touches[0].clientX
  startPercentages.value = {
    left: localSegments.value[index].percentage,
    right: localSegments.value[index + 1].percentage,
  }
  document.addEventListener('touchmove', handleTouchMove, { passive: false })
  document.addEventListener('touchend', handleTouchEnd)
  e.preventDefault()
}

const handleMouseMove = (e: MouseEvent) => {
  if (draggingIndex.value === null || !containerRef.value) return
  updateSegments(e.clientX)
}

const handleTouchMove = (e: TouchEvent) => {
  if (draggingIndex.value === null || !containerRef.value) return
  updateSegments(e.touches[0].clientX)
  e.preventDefault()
}

const updateSegments = (clientX: number) => {
  if (draggingIndex.value === null || !containerRef.value) return
  const index = draggingIndex.value
  const containerRect = containerRef.value.getBoundingClientRect()
  const deltaX = clientX - startX.value
  const containerWidth = containerRect.width
  const deltaPercent = (deltaX / containerWidth) * getTotalPercentage()

  let newLeft = startPercentages.value.left + deltaPercent
  let newRight = startPercentages.value.right - deltaPercent

  if (newLeft < props.minPercentage) {
    const adjust = props.minPercentage - newLeft
    newLeft = props.minPercentage
    newRight += adjust
  } else if (newRight < props.minPercentage) {
    const adjust = props.minPercentage - newRight
    newRight = props.minPercentage
    newLeft += adjust
  }

  localSegments.value[index].percentage = newLeft
  localSegments.value[index + 1].percentage = newRight
  emit('change', [...localSegments.value])
}

const handleMouseUp = () => {
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
  draggingIndex.value = null
}

const handleTouchEnd = () => {
  document.removeEventListener('touchmove', handleTouchMove)
  document.removeEventListener('touchend', handleTouchEnd)
  draggingIndex.value = null
}

onUnmounted(() => {
  handleMouseUp()
  handleTouchEnd()
})

const isDragging = computed(() => draggingIndex.value !== null)
</script>

<template>
  <div
    ref="containerRef"
    class="su-multi-segment-slider"
    :style="{ height: `${height}px`, borderRadius: `${height / 2}px` }"
    :class="{ 'is-dragging': isDragging }"
  >
    <template v-for="(segment, index) in localSegments" :key="index">
      <div
        class="slider-segment"
        :style="{
          backgroundColor: segment.color,
          width: getSegmentWidth(segment.percentage),
          borderTopLeftRadius: index === 0 ? `${height / 2}px` : '0',
          borderBottomLeftRadius: index === 0 ? `${height / 2}px` : '0',
          borderTopRightRadius: index === localSegments.length - 1 ? `${height / 2}px` : '0',
          borderBottomRightRadius: index === localSegments.length - 1 ? `${height / 2}px` : '0',
        }"
      >
        <span
          v-if="showLabel"
          class="segment-label"
          :style="{ color: labelColor }"
        >
          {{ segment.label || '' }} {{ segment.percentage.toFixed(0) }}%
        </span>
      </div>
      <div
        v-if="index < localSegments.length - 1 && !disabled"
        class="drag-handle"
        :class="{ dragging: draggingIndex === index }"
        :style="{ height: `${height}px` }"
        @mousedown="handleMouseDown(index, $event)"
        @touchstart="handleTouchStart(index, $event)"
      >
        <div class="drag-handle-inner"></div>
      </div>
    </template>
  </div>
</template>


