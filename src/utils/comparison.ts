import type { Car } from '../types/car'

export type Winner = 'a' | 'b' | 'draw' | null

export function compareNumeric(
  a: number | null,
  b: number | null,
  invert: boolean = false
): Winner {
  if (a === null || b === null) return null
  if (a === b) return 'draw'
  const aWins = invert ? a < b : a > b
  return aWins ? 'a' : 'b'
}

export function getSpecValue(car: Car, key: string): number | null {
  const parts = key.split('.')
  let value: unknown = car
  for (const part of parts) {
    if (value && typeof value === 'object') {
      value = (value as Record<string, unknown>)[part]
    } else {
      return null
    }
  }
  if (typeof value === 'boolean') return null
  return typeof value === 'number' ? value : null
}

export function getBooleanValue(car: Car, key: string): boolean | null {
  const parts = key.split('.')
  let value: unknown = car
  for (const part of parts) {
    if (value && typeof value === 'object') {
      value = (value as Record<string, unknown>)[part]
    } else {
      return null
    }
  }
  return typeof value === 'boolean' ? value : null
}

export function getBarWidth(value: number | null, max: number): number {
  if (value === null || max === 0) return 0
  return Math.round((value / max) * 100)
}

export interface TldrItem {
  text: string
  forCar: 'a' | 'b'
}

export interface TldrResult {
  carAName: string
  carBName: string
  advantagesA: TldrItem[]
  advantagesB: TldrItem[]
  scoreA: number
  scoreB: number
}
