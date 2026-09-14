import type { OpportunityBadge } from './opportunities'

export type WatchlistStatus = 'Open' | 'Closing Soon' | 'Closed'

export interface WatchlistItem {
  id: string
  detailsId: string
  name: string
  badge: OpportunityBadge
  status: WatchlistStatus
  annualYield: number
  yieldChangePp: number
  description: string
  duration: string
  minInvest: string
  riskLevel: string
  subscriptionPercent: number
  subscriptionNote?: string
  addedOn: string
  closesOn: string
  alertRate?: number
}

export const initialWatchlist: WatchlistItem[] = [
  {
    id: 'wl-ntb-91',
    detailsId: 'ntb',
    name: '91-Day Treasury Bills',
    badge: "Gov't Backed",
    status: 'Open',
    annualYield: 18.5,
    yieldChangePp: 0.7,
    description:
      'Short-term government securities issued by the DMO with competitive market-determined yields.',
    duration: '91 days',
    minInvest: '₦100K',
    riskLevel: 'Very Low',
    subscriptionPercent: 72,
    addedOn: 'Jun 10, 2025',
    closesOn: 'Jul 15, 2025',
    alertRate: 19,
  },
  {
    id: 'wl-fgn-bond-2027',
    detailsId: 'fgn-bond',
    name: 'FGN Bond 2027',
    badge: "Gov't Backed",
    status: 'Open',
    annualYield: 14.75,
    yieldChangePp: 0,
    description:
      'Federal Government of Nigeria 3-year fixed-rate bond with semi-annual coupon payments.',
    duration: '3 years',
    minInvest: '₦500K',
    riskLevel: 'Low',
    subscriptionPercent: 58,
    addedOn: 'May 28, 2025',
    closesOn: 'Sep 30, 2025',
  },
  {
    id: 'wl-sukuk-3',
    detailsId: 'sukuk-3',
    name: 'Sukuk Bond Series 3',
    badge: 'Shariah Compliant',
    status: 'Closing Soon',
    annualYield: 15.2,
    yieldChangePp: 0.3,
    description:
      'Non-interest bearing sovereign Sukuk instrument compliant with Shariah principles.',
    duration: '2 years',
    minInvest: '₦250K',
    riskLevel: 'Low',
    subscriptionPercent: 84,
    addedOn: 'Jun 1, 2025',
    closesOn: 'Jul 5, 2025',
  },
  {
    id: 'wl-green-infra',
    detailsId: 'green-infra-bond',
    name: 'Green Infrastructure Bond',
    badge: 'Green Asset',
    status: 'Open',
    annualYield: 16.8,
    yieldChangePp: 0.6,
    description:
      'Long-term green bond financing renewable energy and sustainable infrastructure projects.',
    duration: '5 years',
    minInvest: '₦1M',
    riskLevel: 'Low-Med',
    subscriptionPercent: 39,
    addedOn: 'Jun 18, 2025',
    closesOn: 'Dec 31, 2025',
    alertRate: 17.5,
  },
  {
    id: 'wl-fmbn-mortgage',
    detailsId: 'fmbn-mortgage-bond',
    name: 'FMBN Mortgage Bond',
    badge: "Gov't Backed",
    status: 'Closed',
    annualYield: 13.5,
    yieldChangePp: 0,
    description:
      'Federal Mortgage Bank of Nigeria bond supporting affordable housing development.',
    duration: '4 years',
    minInvest: '₦500K',
    riskLevel: 'Low',
    subscriptionPercent: 100,
    subscriptionNote: 'Almost full',
    addedOn: 'May 15, 2025',
    closesOn: 'Jun 20, 2025',
  },
]
