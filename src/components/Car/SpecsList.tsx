import type { Car } from '../../types/car'
import { SPEC_GROUPS } from '../../data/comparison'
import { getSpecValue, getBooleanValue } from '../../utils/comparison'

function formatValue(value: number | string | boolean | null, unit: string): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'boolean') return value ? '✔' : '✖'
  if (unit) return `${value} ${unit}`
  return String(value)
}

export default function SpecsList({ car }: { car: Car }) {
  return (
    <div className="space-y-6">
      {SPEC_GROUPS.map((group) => {
        const hasAnyValue = group.fields.some((field) => {
          const isBool = field.key.startsWith('safety.') || field.key === 'performance.turbo' || field.key === 'performance.supercharger'
          if (isBool) return true
          if (field.key.includes('fuel_type') || field.key.includes('drive_type') || field.key.includes('transmission')) {
            const parts = field.key.split('.')
            let v: unknown = car
            for (const p of parts) v = (v as Record<string, unknown>)?.[p]
            return typeof v === 'string' && v.length > 0
          }
          return getSpecValue(car, field.key) !== null
        })

        if (!hasAnyValue) return null

        return (
          <div key={group.title} className="rounded-xl bg-surface border border-border overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center gap-2">
              <span>{group.icon}</span>
              <h3 className="font-semibold">{group.title}</h3>
            </div>
            <div className="divide-y divide-border">
              {group.fields.map((field) => {
                let value: number | string | boolean | null = null
                if (field.key.startsWith('safety.') || field.key === 'performance.turbo' || field.key === 'performance.supercharger') {
                  value = getBooleanValue(car, field.key)
                } else if (field.key.includes('fuel_type') || field.key.includes('drive_type') || field.key.includes('transmission')) {
                  const parts = field.key.split('.')
                  let v: unknown = car
                  for (const p of parts) v = (v as Record<string, unknown>)?.[p]
                  value = typeof v === 'string' ? v : null
                } else {
                  value = getSpecValue(car, field.key)
                }

                if (value === null || value === undefined) return null

                return (
                  <div key={field.label} className="px-6 py-3 flex justify-between items-center">
                    <span className="text-text-secondary text-sm">{field.label}</span>
                    <span className="font-mono text-sm text-text-primary">
                      {formatValue(value, field.unit)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
