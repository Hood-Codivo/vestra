import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
import { WatchlistFilters, type StatusFilter } from '../components/watchlist/WatchlistFilters'
import { WatchlistCard } from '../components/watchlist/WatchlistCard'
import { SetAlertModal } from '../components/watchlist/SetAlertModal'
import { AddToWatchlistModal } from '../components/watchlist/AddToWatchlistModal'
import { initialWatchlist, type WatchlistItem } from '../data/watchlist'
import type { Opportunity } from '../data/opportunities'

function opportunityToWatchlistItem(opportunity: Opportunity): WatchlistItem {
  return {
    id: `wl-${opportunity.id}`,
    detailsId: opportunity.detailsId,
    name: opportunity.name,
    badge: opportunity.badge,
    status: 'Open',
    annualYield: opportunity.annualYield,
    yieldChangePp: 0,
    description: `${opportunity.type} instrument · Matures ${opportunity.maturesOn}.`,
    duration: opportunity.duration,
    minInvest: opportunity.minimum,
    riskLevel: opportunity.risk,
    subscriptionPercent: opportunity.subscriptionPercent,
    addedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    closesOn: opportunity.maturesOn,
  }
}

export function Watchlist() {
  const [items, setItems] = useState<WatchlistItem[]>(initialWatchlist)
  const [activeTab, setActiveTab] = useState<StatusFilter>('All')
  const [search, setSearch] = useState('')
  const [alertTarget, setAlertTarget] = useState<WatchlistItem | null>(null)
  const [isAddOpen, setIsAddOpen] = useState(false)

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesTab = activeTab === 'All' || item.status === activeTab
      const matchesSearch = item.name.toLowerCase().includes(search.trim().toLowerCase())
      return matchesTab && matchesSearch
    })
  }, [items, activeTab, search])

  const handleRemove = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id))

  const handleAdd = (opportunity: Opportunity) => {
    setItems((prev) => [opportunityToWatchlistItem(opportunity), ...prev])
    setIsAddOpen(false)
  }

  const handleSaveAlert = (rate: number) => {
    if (!alertTarget) return
    setItems((prev) =>
      prev.map((item) => (item.id === alertTarget.id ? { ...item, alertRate: rate } : item)),
    )
    setAlertTarget(null)
  }

  return (
    <DashboardLayout
      title={
        <span className="flex items-center gap-3">
          Watchlist
          <span className="rounded-full bg-vestra-accent/10 px-3 py-1 text-sm font-medium text-vestra-accent">
            {items.length} saved
          </span>
        </span>
      }
      subtitle="Track investment opportunities and set yield alerts"
      topbarActions={
        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 rounded-full bg-vestra-sidebar px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-vestra-sidebarDeep"
        >
          <Plus className="h-4 w-4" />
          Add to watchlist
        </button>
      }
    >
      <div className="space-y-6 pb-16">
        <WatchlistFilters
          activeTab={activeTab}
          onTabChange={setActiveTab}
          search={search}
          onSearchChange={setSearch}
          resultCount={filtered.length}
          totalCount={items.length}
        />

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item, i) => (
              <WatchlistCard
                key={item.id}
                item={item}
                index={i}
                onSetAlert={() => setAlertTarget(item)}
                onRemove={() => handleRemove(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-vestra-textDarkMuted">
              {items.length === 0
                ? "You haven't added anything to your watchlist yet."
                : 'No saved opportunities match your filters.'}
            </p>
          </div>
        )}
      </div>

      <SetAlertModal
        isOpen={alertTarget !== null}
        itemName={alertTarget?.name ?? ''}
        currentRate={alertTarget?.alertRate}
        onClose={() => setAlertTarget(null)}
        onSave={handleSaveAlert}
      />

      <AddToWatchlistModal
        isOpen={isAddOpen}
        watchedDetailsIds={items.map((item) => item.detailsId)}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAdd}
      />
    </DashboardLayout>
  )
}
