import type { Car } from '../../types/car'

interface RadarAxis {
  key: string
  label: string
  invert: boolean
}

const AXES: RadarAxis[] = [
  { key: 'performance.horsepower', label: 'HP', invert: false },
  { key: 'efficiency.combined_mpg', label: 'MPG', invert: false },
  { key: 'efficiency.annual_fuel_cost', label: 'Fuel Cost', invert: true },
  { key: 'dimensions.curb_weight_lbs', label: 'Weight', invert: true },
  { key: 'efficiency.co2_g_mi', label: 'CO₂', invert: true },
]

function getValue(car: Car, key: string): number {
  const parts = key.split('.')
  let v: unknown = car
  for (const p of parts) v = (v as Record<string, unknown>)?.[p]
  return typeof v === 'number' ? v : 0
}

export default function RadarChart({ carA, carB }: { carA: Car; carB: Car }) {
  const size = 280
  const center = size / 2
  const radius = 110
  const levels = 5
  const angleSlice = (2 * Math.PI) / AXES.length

  const computePolygonPoints = (car: Car) => {
    return AXES.map((axis, i) => {
      const valA = getValue(carA, axis.key)
      const valB = getValue(carB, axis.key)
      const maxVal = Math.max(valA, valB) || 1

      let normalized: number
      if (axis.invert) {
        const minVal = Math.min(valA, valB)
        const carVal = getValue(car, axis.key)
        normalized = carVal === 0 ? 0 : (minVal / Math.max(carVal, 1))
      } else {
        normalized = getValue(car, axis.key) / maxVal
      }

      const angle = angleSlice * i - Math.PI / 2
      const x = center + radius * normalized * Math.cos(angle)
      const y = center + radius * normalized * Math.sin(angle)
      return { x, y }
    })
  }

  const pointsA = computePolygonPoints(carA)
  const pointsB = computePolygonPoints(carB)

  const polygonPath = (points: { x: number; y: number }[]) =>
    points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'

  return (
    <div className="rounded-xl bg-surface border border-border p-6">
      <h3 className="font-semibold mb-4 text-center">Radar Comparison</h3>
      <div className="flex justify-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Grid circles */}
          {Array.from({ length: levels }).map((_, level) => {
            const r = (radius / levels) * (level + 1)
            return (
              <circle
                key={level}
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke="#DEE2E6"
                strokeWidth="1"
              />
            )
          })}

          {/* Axis lines and labels */}
          {AXES.map((axis, i) => {
            const angle = angleSlice * i - Math.PI / 2
            const x = center + radius * Math.cos(angle)
            const y = center + radius * Math.sin(angle)
            const labelX = center + (radius + 25) * Math.cos(angle)
            const labelY = center + (radius + 25) * Math.sin(angle)
            return (
              <g key={axis.label}>
                <line x1={center} y1={center} x2={x} y2={y} stroke="#DEE2E6" strokeWidth="1" />
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#495057"
                  fontSize="11"
                  fontFamily="system-ui, -apple-system, sans-serif"
                >
                  {axis.label}
                </text>
              </g>
            )
          })}

          {/* Car A polygon */}
          <path d={polygonPath(pointsA)} fill="#206BC4" fillOpacity={0.15} stroke="#206BC4" strokeWidth="2" />
          {/* Car B polygon */}
          <path d={polygonPath(pointsB)} fill="#AE3EC9" fillOpacity={0.15} stroke="#AE3EC9" strokeWidth="2" />

          {/* Points */}
          {pointsA.map((p, i) => (
            <circle key={`a-${i}`} cx={p.x} cy={p.y} r="4" fill="#206BC4" />
          ))}
          {pointsB.map((p, i) => (
            <circle key={`b-${i}`} cx={p.x} cy={p.y} r="4" fill="#AE3EC9" />
          ))}
        </svg>
      </div>
      {/* Legend */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-bar-left" />
          <span className="text-xs text-text-secondary">{carA.make} {carA.model}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-bar-right" />
          <span className="text-xs text-text-secondary">{carB.make} {carB.model}</span>
        </div>
      </div>
    </div>
  )
}
