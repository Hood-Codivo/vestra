interface OrderPaginationProps {
  total: number
}

// The GetEquity orders endpoint ignores `page`/`limit` query params and always
// returns the same full result set, so paging controls are disabled rather
// than shipping Prev/Next buttons that silently do nothing. Flip this back on
// once the backend's pagination is fixed.
export function OrderPagination({ total }: OrderPaginationProps) {
  if (total === 0) return null

  return (
    <p
      title="The data source doesn't support paging through results yet"
      className="text-center text-xs text-vestra-textDarkMuted/70"
    >
      Showing all {total.toLocaleString('en-US')} orders
    </p>
  )
}
