export interface RgbColor {
  r: number
  g: number
  b: number
}

export interface ElementPlusColorVar {
  name: string
  color: string
  formula: string
  type: 'base' | 'light' | 'dark'
  level?: number
}

const clampChannel = (value: number) => {
  return Math.min(255, Math.max(0, Math.round(value)))
}

export const normalizeHexColor = (color: string) => {
  const value = color.trim().replace(/^#/, '')

  if (/^[0-9a-fA-F]{3}$/.test(value)) {
    return `#${value.split('').map(char => char + char).join('')}`.toLowerCase()
  }

  if (/^[0-9a-fA-F]{6}$/.test(value)) {
    return `#${value}`.toLowerCase()
  }

  return null
}

export const hexToRgb = (color: string): RgbColor | null => {
  const normalized = normalizeHexColor(color)

  if (!normalized) return null

  const value = normalized.slice(1)

  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  }
}

export const rgbToHex = ({ r, g, b }: RgbColor) => {
  return `#${[r, g, b]
    .map(channel => clampChannel(channel).toString(16).padStart(2, '0'))
    .join('')}`
}

export const mixColor = (firstColor: string, secondColor: string, weight: number) => {
  const first = hexToRgb(firstColor)
  const second = hexToRgb(secondColor)

  if (!first || !second) {
    throw new Error('mixColor only supports 3-digit or 6-digit hex colors.')
  }

  const ratio = Math.min(100, Math.max(0, weight)) / 100

  return rgbToHex({
    r: first.r * ratio + second.r * (1 - ratio),
    g: first.g * ratio + second.g * (1 - ratio),
    b: first.b * ratio + second.b * (1 - ratio),
  })
}

export const generateElementPlusColorVars = (
  primary: string,
  lightLevels: number[] = [3, 5, 7, 8, 9],
) => {
  const normalizedPrimary = normalizeHexColor(primary)

  if (!normalizedPrimary) {
    return []
  }

  const vars: ElementPlusColorVar[] = [
    {
      name: '--el-color-primary',
      color: normalizedPrimary,
      formula: 'primary',
      type: 'base',
    },
  ]

  lightLevels.forEach(level => {
    vars.push({
      name: `--el-color-primary-light-${level}`,
      color: mixColor('#ffffff', normalizedPrimary, level * 10),
      formula: `mix(#fff, primary, ${level * 10}%)`,
      type: 'light',
      level,
    })
  })

  vars.push({
    name: '--el-color-primary-dark-2',
    color: mixColor('#000000', normalizedPrimary, 20),
    formula: 'mix(#000, primary, 20%)',
    type: 'dark',
    level: 2,
  })

  return vars
}

