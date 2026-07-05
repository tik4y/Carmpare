import { useMemo } from 'react'
import type { Car } from '../types/car'
import { getCarBySlug } from '../data/cars'
import { generateTldr } from '../data/comparison'

export function useComparison(slugA: string, slugB: string, cars: Car[]) {
  return useMemo(() => {
    const carA = getCarBySlug(slugA, cars)
    const carB = getCarBySlug(slugB, cars)

    if (!carA || !carB) return { carA: null, carB: null, tldr: null }

    const tldr = generateTldr(carA, carB)
    return { carA, carB, tldr }
  }, [slugA, slugB, cars])
}
