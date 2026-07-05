import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { TldrResult } from '../../utils/comparison'

export default function TldrSection({ tldr, carAName, carBName }: { tldr: TldrResult; carAName: string; carBName: string }) {
  const [openA, setOpenA] = useState(true)
  const [openB, setOpenB] = useState(true)

  return (
    <div className="rounded-xl bg-surface border border-border overflow-hidden">
      {/* Car A advantages */}
      <div>
        <button
          onClick={() => setOpenA(!openA)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-surface-elevated/50 transition-colors"
        >
          <span className="font-semibold text-sm text-text-primary">Why is {carAName} better than {carBName}?</span>
          {openA ? <ChevronUp size={18} className="text-text-muted" /> : <ChevronDown size={18} className="text-text-muted" />}
        </button>
        {openA && (
          <div className="px-6 pb-4 space-y-2">
            {tldr.advantagesA.map((adv, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-success mt-0.5 flex-shrink-0 font-bold">✓</span>
                <span>{adv.text}</span>
              </div>
            ))}
            {tldr.advantagesA.length === 0 && (
              <p className="text-sm text-text-muted">No clear advantages found.</p>
            )}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Car B advantages */}
      <div>
        <button
          onClick={() => setOpenB(!openB)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-surface-elevated/50 transition-colors"
        >
          <span className="font-semibold text-sm text-text-primary">Why is {carBName} better than {carAName}?</span>
          {openB ? <ChevronUp size={18} className="text-text-muted" /> : <ChevronDown size={18} className="text-text-muted" />}
        </button>
        {openB && (
          <div className="px-6 pb-4 space-y-2">
            {tldr.advantagesB.map((adv, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-success mt-0.5 flex-shrink-0 font-bold">✓</span>
                <span>{adv.text}</span>
              </div>
            ))}
            {tldr.advantagesB.length === 0 && (
              <p className="text-sm text-text-muted">No clear advantages found.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
