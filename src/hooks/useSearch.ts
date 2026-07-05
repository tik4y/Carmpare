import { useState, useMemo } from 'react'
import type { Car } from '../types/car'
import { searchCars } from '../data/cars'

export function useSearch(cars: Car[]) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    if (query.length < 2) return []
    return searchCars(query, cars).slice(0, 20)
  }, [query, cars])

  return { query, setQuery, results }
}
