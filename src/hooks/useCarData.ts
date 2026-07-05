import { useState, useEffect } from 'react'
import type { Car } from '../types/car'
import { loadCars } from '../data/cars'

export function useCarData() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadCars()
      .then(setCars)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { cars, loading, error }
}
