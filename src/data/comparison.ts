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

export const SPEC_DESCRIPTIONS: Record<string, string> = {
  'performance.horsepower': 'Horsepower measures the engine\'s power output. More horsepower generally means faster acceleration and higher top speed.',
  'performance.torque_lbft': 'Torque is the rotational force produced by the engine. Higher torque provides stronger pulling power and quicker acceleration from a stop.',
  'performance.zero_to_60_s': 'The time it takes for the vehicle to accelerate from 0 to 60 mph. Lower times indicate quicker acceleration.',
  'performance.cylinders': 'The number of cylinders in the engine. More cylinders typically mean more power but also higher fuel consumption.',
  'performance.displacement_l': 'Engine displacement is the total volume of all cylinders. Larger displacement generally produces more power and torque.',
  'performance.turbo': 'A turbocharger forces more air into the engine, increasing power output without significantly increasing engine size.',
  'performance.supercharger': 'A supercharger is a belt-driven compressor that forces more air into the engine for increased power output.',
  'efficiency.city_mpg': 'Fuel economy rating for city driving conditions, measured in miles per gallon. Higher numbers mean lower fuel costs in urban areas.',
  'efficiency.highway_mpg': 'Fuel economy rating for highway driving conditions, measured in miles per gallon. Higher numbers mean lower fuel costs on long trips.',
  'efficiency.combined_mpg': 'Combined fuel economy rating from the EPA. It represents a mix of 55% city and 45% highway driving.',
  'efficiency.co2_g_mi': 'Tailpipe CO₂ emissions in grams per mile. Lower numbers mean a cleaner vehicle with less environmental impact.',
  'efficiency.annual_fuel_cost': 'Estimated annual fuel cost based on EPA fuel economy ratings and average fuel prices.',
  'efficiency.ev_range_mi': 'The estimated range of an electric vehicle on a full charge, measured in miles.',
  'efficiency.mpge': 'Miles per gallon equivalent for electric and plug-in hybrid vehicles. It represents how far a vehicle can travel on the energy equivalent of one gallon of gasoline.',
  'efficiency.fuel_type': 'The type of fuel the vehicle uses, such as regular gasoline, premium gasoline, diesel, or electricity.',
  'dimensions.length_in': 'The overall length of the vehicle from front bumper to rear bumper. Affects maneuverability and parking ease.',
  'dimensions.width_in': 'The overall width of the vehicle excluding side mirrors. Impacts interior shoulder room and ease of parking.',
  'dimensions.height_in': 'The overall height of the vehicle from the ground to the highest point of the roof.',
  'dimensions.wheelbase_in': 'The distance between the centers of the front and rear wheels. A longer wheelbase typically provides a smoother ride and more interior space.',
  'dimensions.curb_weight_lbs': 'The weight of the vehicle with standard equipment and a full tank of fuel. Lighter vehicles generally have better fuel economy and handling.',
  'dimensions.gvwr_lbs': 'Gross Vehicle Weight Rating — the maximum allowable total weight of the vehicle including passengers, cargo, and fluids.',
  'dimensions.cargo_cuft': 'The total cargo volume behind the rear seats, measured in cubic feet. More cargo space means greater utility.',
  'dimensions.seating': 'The maximum number of passengers the vehicle can seat, including the driver.',
  'dimensions.doors': 'The total number of side doors on the vehicle.',
  'drivetrain.drive_type': 'Which wheels receive power from the engine — front-wheel drive, rear-wheel drive, all-wheel drive, or four-wheel drive.',
  'drivetrain.transmission': 'The type and number of gears in the transmission. More gears can improve both performance and fuel efficiency.',
  'safety.front_airbags': 'Front airbags deploy in the event of a frontal collision to protect the driver and front passenger from impact.',
  'safety.side_airbags': 'Side airbags deploy from the seats or doors to protect occupants during side-impact collisions.',
  'safety.knee_airbags': 'Knee airbags deploy below the dashboard to protect the driver\'s and front passenger\'s knees in a collision.',
  'safety.abs': 'Anti-lock Braking System prevents the wheels from locking up during hard braking, helping the driver maintain steering control.',
  'safety.stability_control': 'Electronic Stability Control helps prevent skidding and loss of control by automatically applying brakes to individual wheels.',
}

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
