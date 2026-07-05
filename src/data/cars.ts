import type { Car, CarDatabase } from '../types/car'

let cachedCars: Car[] | null = null

export async function loadCars(): Promise<Car[]> {
  if (cachedCars) return cachedCars
  const response = await fetch('./data/cars.json')
  const data: CarDatabase = await response.json()
  cachedCars = data.cars
  return cachedCars
}

export function getCarBySlug(slug: string, cars: Car[]): Car | undefined {
  return cars.find((c) => c.slug === slug)
}

export function getCarById(id: string, cars: Car[]): Car | undefined {
  return cars.find((c) => c.id === id)
}

export function searchCars(query: string, cars: Car[]): Car[] {
  const q = query.toLowerCase()
  return cars.filter(
    (c) =>
      c.make.toLowerCase().includes(q) ||
      c.model.toLowerCase().includes(q) ||
      `${c.make} ${c.model}`.toLowerCase().includes(q)
  )
}

export function getCarsByCategory(category: string, cars: Car[]): Car[] {
  return cars.filter((c) => c.category === category)
}

export function getUniqueMakes(cars: Car[]): string[] {
  return [...new Set(cars.map((c) => c.make))].sort()
}

export function getUniqueCategories(cars: Car[]): string[] {
  return [...new Set(cars.map((c) => c.category))].sort()
}
