<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ElementPlusColorCalculatorDemo from './components/element-plus-color-calculator/demo.vue'
import MultiSegmentSliderDemo from './components/multi-segment-slider/demo.vue'

interface DemoRoute {
  path: string
  title: string
  description: string
  pageTitle: string
  component: typeof ElementPlusColorCalculatorDemo
}

interface DemoGroup {
  title: string
  items: DemoRoute[]
}

const groups: DemoGroup[] = [
  {
    title: 'Overview 组件总览',
    items: [
      {
        path: '/element-plus-color',
        title: 'Color 色彩',
        description: '计算 Element Plus 的 primary 及 light / dark 色阶',
        pageTitle: 'Color 色彩 - Self Utils',
        component: ElementPlusColorCalculatorDemo,
      },
      {
        path: '/multi-segment-slider',
        title: 'Slider 多段滑块',
        description: '展示并拖拽调整多段颜色比例',
        pageTitle: 'Slider 多段滑块 - Self Utils',
        component: MultiSegmentSliderDemo,
      },
    ],
  },
]

const routes = groups.flatMap(group => group.items)
const currentPath = ref(window.location.pathname)

const activeRoute = computed(() => {
  return routes.find(route => route.path === currentPath.value) ?? routes[0]
})

const activeGroupTitle = computed(() => {
  return groups.find(group => group.items.some(item => item.path === activeRoute.value.path))?.title ?? ''
})

const navigateTo = (path: string) => {
  if (path === currentPath.value) return

  window.history.pushState(null, '', path)
  currentPath.value = path
}

const syncPath = () => {
  currentPath.value = window.location.pathname
}

watch(
  activeRoute,
  route => {
    document.title = route.pageTitle
  },
  { immediate: true },
)

onMounted(() => {
  if (!routes.some(route => route.path === window.location.pathname)) {
    window.history.replaceState(null, '', routes[0].path)
    currentPath.value = routes[0].path
  }

  window.addEventListener('popstate', syncPath)
})

onBeforeUnmount(() => {
  window.removeEventListener('popstate', syncPath)
})
</script>

<template>
  <div class="docs-shell">
    <aside class="docs-shell__sidebar">
      <div class="docs-shell__brand">
        <div class="docs-shell__brand-badge">Self Utils</div>
        <h1>组件演示</h1>
        <p>左侧选组件，右侧实时看 demo。</p>
      </div>

      <div v-for="group in groups" :key="group.title" class="docs-shell__group">
        <h2>{{ group.title }}</h2>
        <button
          v-for="route in group.items"
          :key="route.path"
          class="docs-shell__link"
          :class="{ 'is-active': route.path === activeRoute.path }"
          type="button"
          @click="navigateTo(route.path)"
        >
          <span>{{ route.title }}</span>
        </button>
      </div>
    </aside>

    <main class="docs-shell__content">
      <header class="docs-shell__header">
        <p class="docs-shell__eyebrow">{{ activeGroupTitle }}</p>
        <h2>{{ activeRoute.title }}</h2>
        <p>{{ activeRoute.description }}</p>
      </header>

      <section class="docs-shell__demo">
        <component :is="activeRoute.component" />
      </section>
    </main>
  </div>
</template>

