import type { GetEquityTransaction } from '../../lib/api/transactions'

// The wallet page only tracks currency-denominated movements. PURCHASE/SALE
// rows from /transactions/me only store a unit count (not a currency value -
// same limitation documented on the Transactions page), so they're excluded
// here rather than shown as a misleading naira amount.
const CREDIT_TYPES = new Set(['DEPOSIT'])
const DEBIT_TYPES = new Set(['WITHDRAWAL', 'INVESTMENT'])

export function isWalletMovement(tx: GetEquityTransaction) {
  return CREDIT_TYPES.has(tx.type) || DEBIT_TYPES.has(tx.type)
}

export function isCreditMovement(tx: GetEquityTransaction) {
  return CREDIT_TYPES.has(tx.type)
}

export function walletMovements(transactions: GetEquityTransaction[]) {
  return transactions
    .filter(isWalletMovement)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function totalFunded(transactions: GetEquityTransaction[]) {
  return transactions.filter((tx) => tx.type === 'DEPOSIT').reduce((sum, tx) => sum + tx.amount, 0)
}

export function totalWithdrawn(transactions: GetEquityTransaction[]) {
  return transactions.filter((tx) => tx.type === 'WITHDRAWAL').reduce((sum, tx) => sum + tx.amount, 0)
}

export function netThisMonth(transactions: GetEquityTransaction[]) {
  const now = new Date()
  const inThisMonth = walletMovements(transactions).filter((tx) => {
    const d = new Date(tx.createdAt)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
  })
  return inThisMonth.reduce((sum, tx) => sum + (isCreditMovement(tx) ? tx.amount : -tx.amount), 0)
}

const REFERENCE_PREFIX: Record<string, string> = {
  DEPOSIT: 'FND',
  WITHDRAWAL: 'WTH',
  INVESTMENT: 'INV',
}

export function shortReference(tx: GetEquityTransaction) {
  const prefix = REFERENCE_PREFIX[tx.type] ?? tx.type.slice(0, 3)
  const tail = tx.reference.replace(/[^A-Z0-9]/gi, '').slice(-6).toUpperCase()
  return `${prefix}-${tail}`
}

const TITLE_BY_TYPE: Record<string, string> = {
  DEPOSIT: 'Bank Transfer',
  WITHDRAWAL: 'Withdrawal',
  INVESTMENT: 'Investment',
}

export function movementTitle(tx: GetEquityTransaction) {
  if (tx.type === 'INVESTMENT' && tx.rawData?.data?.token?.name) {
    return `Investment — ${tx.rawData.data.token.name}`
  }
  return TITLE_BY_TYPE[tx.type] ?? tx.type
}

function maskedAccount(accountNumber?: string) {
  if (!accountNumber || accountNumber.length < 4) return null
  return `···${accountNumber.slice(-4)}`
}

export function movementSubtitle(tx: GetEquityTransaction) {
  const date = new Date(tx.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const virtualAccount = tx.rawData?.data?.virtualAccount
  if (tx.type === 'DEPOSIT' && virtualAccount?.bankName) {
    const masked = maskedAccount(virtualAccount.accountNumber)
    return `${virtualAccount.bankName}${masked ? ` ${masked}` : ''} · ${date}`
  }
  if (tx.type === 'INVESTMENT') {
    return `Sent to portfolio · ${date}`
  }
  return `${TITLE_BY_TYPE[tx.type] ?? tx.type} · ${date}`
}
