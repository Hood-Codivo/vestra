export type OpportunityType = 'T-Bill' | 'Bond' | 'Sukuk'
export type OpportunityBadge = "Gov't Backed" | 'Green Asset' | 'Shariah Compliant'

export const opportunityBadgeStyles: Record<OpportunityBadge, string> = {
  "Gov't Backed": 'bg-slate-100 text-vestra-textDark',
  'Green Asset': 'bg-vestra-teal/10 text-vestra-teal',
  'Shariah Compliant': 'bg-vestra-accent/10 text-vestra-accent',
}

export interface Opportunity {
  id: string
  detailsId: string
  name: string
  type: OpportunityType
  badge: OpportunityBadge
  maturesOn: string
  maturesOnDate: string
  annualYield: number
  duration: string
  minimum: string
  minimumValue: number
  risk: string
  subscriptionPercent: number
}

export interface FeaturedOpportunity {
  detailsId: string
  name: string
  description: string
  annualYield: string
  duration: string
  minimum: string
}

export const featuredOpportunity: FeaturedOpportunity = {
  detailsId: 'ntb',
  name: '91-Day Treasury Bills',
  description:
    'Short-term Federal Government of Nigeria debt instrument with guaranteed capital protection and competitive yields.',
  annualYield: '18.5%',
  duration: '91 days',
  minimum: '₦100K',
}

export const opportunities: Opportunity[] = [
  {
    id: 'ntb-91',
    detailsId: 'ntb',
    name: '91-Day Treasury Bills',
    type: 'T-Bill',
    badge: "Gov't Backed",
    maturesOn: 'Sep 29, 2025',
    maturesOnDate: '2025-09-29',
    annualYield: 18.5,
    duration: '91 days',
    minimum: '₦100K',
    minimumValue: 100_000,
    risk: 'Very Low',
    subscriptionPercent: 72,
  },
  {
    id: 'ntb-182',
    detailsId: 'ntb',
    name: '182-Day Treasury Bills',
    type: 'T-Bill',
    badge: "Gov't Backed",
    maturesOn: 'Dec 28, 2025',
    maturesOnDate: '2025-12-28',
    annualYield: 17.8,
    duration: '182 days',
    minimum: '₦100K',
    minimumValue: 100_000,
    risk: 'Very Low',
    subscriptionPercent: 61,
  },
  {
    id: 'green-infra-bond',
    detailsId: 'green-infra-bond',
    name: 'Green Infrastructure Bond',
    type: 'Bond',
    badge: 'Green Asset',
    maturesOn: 'Jun 30, 2030',
    maturesOnDate: '2030-06-30',
    annualYield: 16.8,
    duration: '5 years',
    minimum: '₦1,000K',
    minimumValue: 1_000_000,
    risk: 'Low-Med',
    subscriptionPercent: 39,
  },
  {
    id: 'sukuk-3',
    detailsId: 'sukuk-3',
    name: 'Sukuk Bond Series 3',
    type: 'Sukuk',
    badge: 'Shariah Compliant',
    maturesOn: 'Jul 15, 2026',
    maturesOnDate: '2026-07-15',
    annualYield: 15.2,
    duration: '2 years',
    minimum: '₦250K',
    minimumValue: 250_000,
    risk: 'Low',
    subscriptionPercent: 84,
  },
  {
    id: 'fgn-bond-2027',
    detailsId: 'fgn-bond',
    name: 'FGN Bond 2027',
    type: 'Bond',
    badge: "Gov't Backed",
    maturesOn: 'Jul 1, 2027',
    maturesOnDate: '2027-07-01',
    annualYield: 14.75,
    duration: '3 years',
    minimum: '₦500K',
    minimumValue: 500_000,
    risk: 'Low',
    subscriptionPercent: 58,
  },
  {
    id: 'fgn-savings-bond',
    detailsId: 'fgn-savings-bond',
    name: 'FGN Savings Bond',
    type: 'Bond',
    badge: "Gov't Backed",
    maturesOn: 'Jun 30, 2026',
    maturesOnDate: '2026-06-30',
    annualYield: 12.9,
    duration: '2 years',
    minimum: '₦5K',
    minimumValue: 5_000,
    risk: 'Very Low',
    subscriptionPercent: 91,
  },
]
