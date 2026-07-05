export interface CarPerformance {
  horsepower: number | null
  torque_lbft: number | null
  cylinders: number | null
  displacement_l: number | null
  turbo: boolean
  supercharger: boolean
  zero_to_60_s: number | null
}

export interface CarEfficiency {
  city_mpg: number | null
  highway_mpg: number | null
  combined_mpg: number | null
  co2_g_mi: number | null
  annual_fuel_cost: number | null
  fuel_type: string | null
  ev_range_mi: number | null
  mpge: number | null
}

export interface CarDimensions {
  length_in: number | null
  width_in: number | null
  height_in: number | null
  wheelbase_in: number | null
  curb_weight_lbs: number | null
  gvwr_lbs: number | null
  cargo_cuft: number | null
  seating: number | null
  doors: number | null
}

export interface CarDrivetrain {
  drive_type: string | null
  transmission: string | null
  start_stop: boolean
}

export interface CarSafety {
  front_airbags: boolean
  side_airbags: boolean
  knee_airbags: boolean
  abs: boolean
  tpms: boolean
  stability_control: boolean
}

export interface Car {
  id: string
  slug: string
  make: string
  model: string
  year: number
  trim: string
  category: string
  image: string
  performance: CarPerformance
  efficiency: CarEfficiency
  dimensions: CarDimensions
  drivetrain: CarDrivetrain
  safety: CarSafety
  vehicle_class: string
}

export interface CarDatabase {
  cars: Car[]
}

export interface SpecField {
  label: string
  key: string
  unit: string
  invert: boolean
}

export interface SpecGroup {
  title: string
  icon: string
  fields: SpecField[]
}
