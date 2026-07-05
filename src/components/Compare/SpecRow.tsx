import type { Car, SpecField } from '../../types/car'
import { getSpecValue, getBooleanValue, getBarWidth, compareNumeric } from '../../utils/comparison'

interface SpecRowProps {
  field: SpecField
  carA: Car
  carB: Car
}

function formatNumeric(value: number | null, unit: string): string {
  if (value === null) return '—'
  if (unit) return `${value} ${unit}`
  return String(value)
}

export default function SpecRow({ field, carA, carB }: SpecRowProps) {
  const isBoolean =
    field.key.startsWith('safety.') ||
    field.key === 'performance.turbo' ||
    field.key === 'performance.supercharger' ||
    field.key === 'drivetrain.start_stop'

  const isStringField =
    field.key.includes('fuel_type') ||
    field.key.includes('drive_type') ||
    field.key.includes('transmission')

  if (isBoolean) {
    const valA = getBooleanValue(carA, field.key)
    const valB = getBooleanValue(carB, field.key)
    if (valA === null && valB === null) return null

    return (
      <div className="flex items-center py-3 border-b border-border last:border-b-0">
        <span className="w-40 flex-shrink-0 text-sm text-text-secondary">{field.label}</span>
        <div className="flex-1 flex">
          <span className="flex-1 text-center text-sm font-mono">
            {valA ? <span className="text-success">✔</span> : <span className="text-text-muted">✖</span>}
          </span>
          <span className="flex-1 text-center text-sm font-mono">
            {valB ? <span className="text-success">✔</span> : <span className="text-text-muted">✖</span>}
          </span>
        </div>
      </div>
    )
  }

  if (isStringField) {
    const parts = field.key.split('.')
    let valA: unknown = carA
    let valB: unknown = carB
    for (const p of parts) {
      valA = (valA as Record<string, unknown>)?.[p]
      valB = (valB as Record<string, unknown>)?.[p]
    }
    const strA = typeof valA === 'string' ? valA : null
    const strB = typeof valB === 'string' ? valB : null
    if (!strA && !strB) return null

    return (
      <div className="flex items-center py-3 border-b border-border last:border-b-0">
        <span className="w-40 flex-shrink-0 text-sm text-text-secondary">{field.label}</span>
        <div className="flex-1 flex">
          <span className="flex-1 text-center text-sm font-mono text-text-primary">{strA || '—'}</span>
          <span className="flex-1 text-center text-sm font-mono text-text-primary">{strB || '—'}</span>
        </div>
      </div>
    )
  }

  const valA = getSpecValue(carA, field.key)
  const valB = getSpecValue(carB, field.key)
  if (valA === null && valB === null) return null

  const maxVal = Math.max(valA ?? 0, valB ?? 0)
  const widthA = getBarWidth(valA, maxVal)
  const widthB = getBarWidth(valB, maxVal)
  const winner = compareNumeric(valA, valB, field.invert)

  return (
    <div className="py-3 border-b border-border last:border-b-0">
      <div className="flex items-center mb-1.5">
        <span className="w-40 flex-shrink-0 text-sm text-text-secondary">{field.label}</span>
        <div className="flex-1 flex gap-8">
          <div className="flex-1 flex items-center gap-2">
            <span className="text-sm font-mono text-text-primary min-w-[60px] text-right">
              {formatNumeric(valA, field.unit)}
            </span>
            {winner === 'a' && <span className="text-success text-xs font-bold">✓</span>}
          </div>
          <div className="flex-1 flex items-center gap-2">
            <span className="text-sm font-mono text-text-primary min-w-[60px] text-right">
              {formatNumeric(valB, field.unit)}
            </span>
            {winner === 'b' && <span className="text-success text-xs font-bold">✓</span>}
          </div>
        </div>
      </div>
      <div className="flex gap-8 ml-40">
        <div className="flex-1 h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${widthA}%`,
              backgroundColor: winner === 'a' ? '#22C55E' : '#3B82F6',
            }}
          />
        </div>
        <div className="flex-1 h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${widthB}%`,
              backgroundColor: winner === 'b' ? '#22C55E' : '#8B5CF6',
            }}
          />
        </div>
      </div>
    </div>
  )
}
