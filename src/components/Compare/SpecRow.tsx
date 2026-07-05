import type { Car, SpecField } from '../../types/car'
import { getSpecValue, getBooleanValue, getBarWidth, compareNumeric } from '../../utils/comparison'
import { SPEC_DESCRIPTIONS } from '../../data/comparison'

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

function getStringValue(car: Car, key: string): string | null {
  const parts = key.split('.')
  let value: unknown = car
  for (const p of parts) {
    value = (value as Record<string, unknown>)?.[p]
  }
  return typeof value === 'string' ? value : null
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

  const description = SPEC_DESCRIPTIONS[field.key] || null

  // Boolean row
  if (isBoolean) {
    const valA = getBooleanValue(carA, field.key)
    const valB = getBooleanValue(carB, field.key)
    if (valA === null && valB === null) return null

    return (
      <div className="py-3 border-b border-border last:border-b-0">
        {/* Label in all-caps */}
        <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
          {field.label}
        </div>
        {/* Values with car names */}
        <div className="flex gap-4">
          <div className="flex-1 flex items-center gap-1.5 text-sm">
            {valA ? (
              <span className="text-success font-bold">✔</span>
            ) : (
              <span className="text-text-muted">✖</span>
            )}
            <span className="text-text-primary text-xs">{carA.make} {carA.model}</span>
          </div>
          <div className="flex-1 flex items-center gap-1.5 text-sm">
            {valB ? (
              <span className="text-success font-bold">✔</span>
            ) : (
              <span className="text-text-muted">✖</span>
            )}
            <span className="text-text-primary text-xs">{carB.make} {carB.model}</span>
          </div>
        </div>
        {/* Description */}
        {description && (
          <p className="text-xs text-text-muted mt-1.5 leading-relaxed">{description}</p>
        )}
      </div>
    )
  }

  // String field row
  if (isStringField) {
    const strA = getStringValue(carA, field.key)
    const strB = getStringValue(carB, field.key)
    if (!strA && !strB) return null

    return (
      <div className="py-3 border-b border-border last:border-b-0">
        {/* Label in all-caps */}
        <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
          {field.label}
        </div>
        {/* String values */}
        <div className="flex gap-4">
          <span className="flex-1 text-sm text-text-primary">{strA || '—'}</span>
          <span className="flex-1 text-sm text-text-primary">{strB || '—'}</span>
        </div>
        {/* Description */}
        {description && (
          <p className="text-xs text-text-muted mt-1.5 leading-relaxed">{description}</p>
        )}
      </div>
    )
  }

  // Numeric field row
  const valA = getSpecValue(carA, field.key)
  const valB = getSpecValue(carB, field.key)
  if (valA === null && valB === null) return null

  const maxVal = Math.max(valA ?? 0, valB ?? 0)
  const widthA = getBarWidth(valA, maxVal)
  const widthB = getBarWidth(valB, maxVal)
  const winner = compareNumeric(valA, valB, field.invert)

  return (
    <div className="py-3 border-b border-border last:border-b-0">
      {/* Label in all-caps */}
      <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
        {field.label}
      </div>
      {/* Numeric values */}
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-text-primary">
              {formatNumeric(valA, field.unit)}
            </span>
            {winner === 'a' && <span className="text-success text-xs font-bold">✓</span>}
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-text-primary">
              {formatNumeric(valB, field.unit)}
            </span>
            {winner === 'b' && <span className="text-success text-xs font-bold">✓</span>}
          </div>
        </div>
      </div>
      {/* Bars below values */}
      <div className="flex gap-4 mt-1.5">
        <div className={`flex-1 h-2 rounded-full overflow-hidden ${maxVal === 0 ? 'bg-gray-100' : 'bg-gray-100'}`}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${widthA}%`,
              backgroundColor: winner === 'a' ? '#2FB344' : '#206BC4',
            }}
          />
        </div>
        <div className={`flex-1 h-2 rounded-full overflow-hidden ${maxVal === 0 ? 'bg-gray-100' : 'bg-gray-100'}`}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${widthB}%`,
              backgroundColor: winner === 'b' ? '#2FB344' : '#AE3EC9',
            }}
          />
        </div>
      </div>
      {/* Description */}
      {description && (
        <p className="text-xs text-text-muted mt-1.5 leading-relaxed">{description}</p>
      )}
    </div>
  )
}
