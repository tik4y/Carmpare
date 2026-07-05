import type { Car, SpecGroup } from '../types/car'
import { compareNumeric, getSpecValue, type TldrResult } from '../utils/comparison'

export const SPEC_GROUPS: SpecGroup[] = [
  {
    title: 'Performance',
    icon: '⚡',
    fields: [
      { label: 'Horsepower', key: 'performance.horsepower', unit: 'hp', invert: false },
      { label: 'Torque', key: 'performance.torque_lbft', unit: 'lb-ft', invert: false },
      { label: '0-60 mph', key: 'performance.zero_to_60_s', unit: 's', invert: true },
      { label: 'Cylinders', key: 'performance.cylinders', unit: '', invert: false },
      { label: 'Displacement', key: 'performance.displacement_l', unit: 'L', invert: false },
      { label: 'Turbo', key: 'performance.turbo', unit: '', invert: false },
      { label: 'Supercharger', key: 'performance.supercharger', unit: '', invert: false },
    ],
  },
  {
    title: 'Efficiency',
    icon: '⛽',
    fields: [
      { label: 'City MPG', key: 'efficiency.city_mpg', unit: 'mpg', invert: false },
      { label: 'Highway MPG', key: 'efficiency.highway_mpg', unit: 'mpg', invert: false },
      { label: 'Combined MPG', key: 'efficiency.combined_mpg', unit: 'mpg', invert: false },
      { label: 'CO₂ Emissions', key: 'efficiency.co2_g_mi', unit: 'g/mi', invert: true },
      { label: 'Annual Fuel Cost', key: 'efficiency.annual_fuel_cost', unit: '$', invert: true },
      { label: 'EV Range', key: 'efficiency.ev_range_mi', unit: 'mi', invert: false },
      { label: 'MPGe', key: 'efficiency.mpge', unit: 'MPGe', invert: false },
      { label: 'Fuel Type', key: 'efficiency.fuel_type', unit: '', invert: false },
    ],
  },
  {
    title: 'Dimensions',
    icon: '📐',
    fields: [
      { label: 'Length', key: 'dimensions.length_in', unit: 'in', invert: false },
      { label: 'Width', key: 'dimensions.width_in', unit: 'in', invert: false },
      { label: 'Height', key: 'dimensions.height_in', unit: 'in', invert: false },
      { label: 'Wheelbase', key: 'dimensions.wheelbase_in', unit: 'in', invert: false },
      { label: 'Curb Weight', key: 'dimensions.curb_weight_lbs', unit: 'lbs', invert: true },
      { label: 'GVWR', key: 'dimensions.gvwr_lbs', unit: 'lbs', invert: false },
      { label: 'Cargo Volume', key: 'dimensions.cargo_cuft', unit: 'cu ft', invert: false },
      { label: 'Seating', key: 'dimensions.seating', unit: '', invert: false },
      { label: 'Doors', key: 'dimensions.doors', unit: '', invert: false },
    ],
  },
  {
    title: 'Drivetrain',
    icon: '🔧',
    fields: [
      { label: 'Drive Type', key: 'drivetrain.drive_type', unit: '', invert: false },
      { label: 'Transmission', key: 'drivetrain.transmission', unit: '', invert: false },
    ],
  },
  {
    title: 'Safety',
    icon: '🛡️',
    fields: [
      { label: 'Front Airbags', key: 'safety.front_airbags', unit: '', invert: false },
      { label: 'Side Airbags', key: 'safety.side_airbags', unit: '', invert: false },
      { label: 'Knee Airbags', key: 'safety.knee_airbags', unit: '', invert: false },
      { label: 'ABS', key: 'safety.abs', unit: '', invert: false },
      { label: 'Stability Control', key: 'safety.stability_control', unit: '', invert: false },
    ],
  },
]

export function generateTldr(carA: Car, carB: Car): TldrResult {
  const advantagesA: TldrResult['advantagesA'] = []
  const advantagesB: TldrResult['advantagesB'] = []
  let scoreA = 0
  let scoreB = 0

  for (const group of SPEC_GROUPS) {
    for (const field of group.fields) {
      if (field.key.includes('fuel_type') || field.key.includes('drive_type') || 
          field.key.includes('transmission')) continue
      
      // Skip boolean fields — handled above
      if (field.key.startsWith('safety.') || field.key === 'performance.turbo' || 
          field.key === 'performance.supercharger') continue

      const valA = getSpecValue(carA, field.key)
      const valB = getSpecValue(carB, field.key)
      const winner = compareNumeric(valA, valB, field.invert)

      if (winner === 'a') {
        scoreA++
        if (valA !== null && valB !== null && field.unit) {
          advantagesA.push({
            text: `Better ${field.label.toLowerCase()} (${valA} vs ${valB} ${field.unit})`,
            forCar: 'a',
          })
        } else {
          advantagesA.push({ text: `Better ${field.label.toLowerCase()}`, forCar: 'a' })
        }
      } else if (winner === 'b') {
        scoreB++
        if (valA !== null && valB !== null && field.unit) {
          advantagesB.push({
            text: `Better ${field.label.toLowerCase()} (${valB} vs ${valA} ${field.unit})`,
            forCar: 'b',
          })
        } else {
          advantagesB.push({ text: `Better ${field.label.toLowerCase()}`, forCar: 'b' })
        }
      }
    }
  }

  return {
    carAName: `${carA.make} ${carA.model}`,
    carBName: `${carB.make} ${carB.model}`,
    advantagesA: advantagesA.slice(0, 4),
    advantagesB: advantagesB.slice(0, 4),
    scoreA,
    scoreB,
  }
}
