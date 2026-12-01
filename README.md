# Base Components - Vue 3 基础组件库

## 安装

```bash
npm install base-components
# or
yarn add base-components
# or
pnpm add base-components
```

## 使用

### 方式一：全局注册（推荐）

```ts
import { createApp } from 'vue'
import BaseComponents from 'base-components'
import 'base-components/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(BaseComponents)
app.mount('#app')
```

### 方式二：按需引入

```vue
<template>
  <MultiSegmentSlider :segments="segments" />
</template>

<script setup lang="ts">
import { MultiSegmentSlider } from 'base-components'
import 'base-components/style.css'

const segments = [
  { label: '平台', color: '#ffb800', percentage: 80 },
  { label: '物业', color: '#a855f7', percentage: 10 },
  { label: '店铺', color: '#165dff', percentage: 10 },
]
</script>
```

### 方式三：CDN 引入

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
  <script src="https://unpkg.com/base-components/dist/base-components.umd.js"></script>
  <link rel="stylesheet" href="https://unpkg.com/base-components/dist/style.css">
</head>
<body>
  <div id="app">
    <multi-segment-slider :segments="segments" />
  </div>
  <script>
    const { createApp } = Vue
    createApp({
      setup() {
        const segments = [
          { label: '平台', color: '#ffb800', percentage: 80 },
          { label: '物业', color: '#a855f7', percentage: 10 },
          { label: '店铺', color: '#165dff', percentage: 10 },
        ]
        return { segments }
      },
    }).use(BaseComponents).mount('#app')
  </script>
</body>
</html>
```

## 组件文档

### MultiSegmentSlider 多段颜色滑块

分段显示不同颜色的进度滑块，支持自定义段数、颜色、百分比，**支持拖拽调整各段宽度**。

#### Props

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `segments` | `Segment[]` | - | **必填** 分段配置数组 |
| `height` | `number` | `48` | 滑块高度（单位：px） |
| `showLabel` | `boolean` | `true` | 是否显示标签和百分比 |
| `labelColor` | `string` | `#ffffff` | 标签文字颜色 |
| `disabled` | `boolean` | `false` | 是否禁用拖拽 |
| `minPercentage` | `number` | `5` | 最小百分比，防止拖拽后某段消失 |

#### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `change` | `(segments: Segment[]) => void` | 拖拽结束后触发，返回更新后的分段数组 |

#### Segment 类型

```ts
interface Segment {
  color: string      // 分段背景颜色
  percentage: number // 百分比（总和自动归一化）
  label?: string     // 标签文字（可选）
}
```

#### 插槽

无

#### 示例

```vue
<template>
  <!-- 三分段 -->
  <MultiSegmentSlider
    :segments="[
      { label: '平台', color: '#ffb800', percentage: 80 },
      { label: '物业', color: '#a855f7', percentage: 10 },
      { label: '店铺', color: '#165dff', percentage: 10 },
    ]"
    :height="60"
  />

  <!-- 项目进度 -->
  <MultiSegmentSlider
    :segments="[
      { label: '完成', color: '#10b981', percentage: 60 },
      { label: '进行中', color: '#f59e0b', percentage: 25 },
      { label: '未开始', color: '#ef4444', percentage: 15 },
    ]"
  />

  <!-- 不显示标签 -->
  <MultiSegmentSlider
    :segments="[
      { color: '#000', percentage: 10 },
      { color: '#333', percentage: 10 },
      { color: '#666', percentage: 10 },
      { color: '#999', percentage: 10 },
      { color: '#ccc', percentage: 10 },
    ]"
    :show-label="false"
  />

  <!-- 可拖拽调整 -->
  <MultiSegmentSlider
    :segments="segments"
    :height="70"
    @change="handleChange"
  />
</template>
```

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建组件库
npm run build

# 预览构建结果
npm run preview
```

## 许可证

MIT
