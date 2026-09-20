import { CalendarClock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { GetEquityOrder } from '../../lib/api/orders'
import { WITHDRAWALS_ENABLED, WITHDRAWALS_UNAVAILABLE_MESSAGE } from '../../lib/features'
import { formatMoneyFull } from '../opportunities/tokenFormat'
import { upcomingMaturities } from './dashboardMetrics'

export function UpcomingMaturitiesCard({ orders }: { orders: GetEquityOrder[] }) {
  const navigate = useNavigate()
  const maturities = upcomingMaturities(orders).slice(0, 5)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm font-inter md:p-6">
      <h3 className="text-lg font-semibold text-vestra-textDark">Upcoming Maturities</h3>

      {maturities.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center py-6 text-center">
          <CalendarClock className="h-6 w-6 text-vestra-textDarkMuted" />
          <p className="mt-3 text-sm text-vestra-textDarkMuted">
            Investments approaching maturity will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {maturities.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-vestra-textDark">{item.title}</p>
                <span className="shrink-0 rounded-full bg-vestra-accent/10 px-2 py-0.5 text-xs font-medium text-vestra-accent">
                  {item.daysLeft}d
                </span>
              </div>

              <div className="mt-3 flex justify-between text-xs text-vestra-textDarkMuted">
                <div>
                  <p className="uppercase tracking-wider">Matures</p>
                  <p className="mt-0.5 text-sm font-medium text-vestra-textDark">
                    {new Date(item.maturesOn).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="uppercase tracking-wider">Payout</p>
                  <p className="mt-0.5 text-sm font-medium text-vestra-textDark">
                    {formatMoneyFull(item.payout, item.currency)}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => navigate(`/invest/${item.tokenId}`)}
                  className="rounded-lg bg-vestra-sidebar py-2 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
                >
                  Reinvest
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/wallet')}
                  disabled={!WITHDRAWALS_ENABLED}
                  title={WITHDRAWALS_ENABLED ? undefined : WITHDRAWALS_UNAVAILABLE_MESSAGE}
                  className="rounded-lg border border-slate-200 py-2 text-sm font-medium text-vestra-textDark transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
                >
                  Withdraw
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
