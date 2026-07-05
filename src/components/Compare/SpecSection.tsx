import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { Car } from '../../types/car'
import type { SpecGroup } from '../../types/car'
import SpecRow from './SpecRow'

interface SpecSectionProps {
  group: SpecGroup
  carA: Car
  carB: Car
}

const INITIAL_VISIBLE = 5

export default function SpecSection({ group, carA, carB }: SpecSectionProps) {
  const [open, setOpen] = useState(true)
  const [showAll, setShowAll] = useState(false)

  const hasMore = group.fields.length > INITIAL_VISIBLE
  const visibleFields = showAll ? group.fields : group.fields.slice(0, INITIAL_VISIBLE)

  return (
    <div className="rounded-xl bg-surface border border-border overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-4 flex items-center gap-2 hover:bg-surface-elevated/50 transition-colors"
      >
        <span>{group.icon}</span>
        <h3 className="font-semibold flex-1 text-left">{group.title}</h3>
        {open ? <ChevronUp size={18} className="text-text-muted" /> : <ChevronDown size={18} className="text-text-muted" />}
      </button>
      {open && (
        <div className="px-6 pb-4">
          {visibleFields.map((field) => (
            <SpecRow key={field.key} field={field} carA={carA} carB={carB} />
          ))}
          {hasMore && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-3 text-sm font-medium text-primary hover:underline"
            >
              {showAll ? 'Show less' : `Show more (${group.fields.length - INITIAL_VISIBLE} more)`}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
