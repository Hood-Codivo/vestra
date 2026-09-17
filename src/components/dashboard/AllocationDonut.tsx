import { PieChart } from 'lucide-react'
import type { GetEquityMemberTokenBalance } from '../../lib/api/tokens'
import { allocationByHolding } from '../portfolio/holdingFormat'

const SIZE = 160
const STROKE = 26
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function AllocationDonut({ holdings }: { holdings: GetEquityMemberTokenBalance[] }) {
  const segments = allocationByHolding(holdings)
  let offset = 0

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm font-inter md:p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-vestra-textDarkMuted">
        Portfolio Allocation
      </p>

      {segments.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center py-6 text-center">
          <PieChart className="h-6 w-6 text-vestra-textDarkMuted" />
          <p className="mt-3 text-sm text-vestra-textDarkMuted">
            Your holdings will be broken down here once you invest.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-6 flex justify-center">
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
              <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
                {segments.map((segment) => {
                  const dash = (segment.percent / 100) * CIRCUMFERENCE
                  const circle = (
                    <circle
                      key={segment.label}
                      cx={SIZE / 2}
                      cy={SIZE / 2}
                      r={RADIUS}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth={STROKE}
                      strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
                      strokeDashoffset={-offset}
                    />
                  )
                  offset += dash
                  return circle
                })}
              </g>
            </svg>
          </div>

          <ul className="mt-6 space-y-3">
            {segments.map((segment) => (
              <li key={segment.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-vestra-textDark">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: segment.color }}
                  />
                  {segment.label}
                </span>
                <span className="font-medium text-vestra-textDark">{segment.percent}%</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
