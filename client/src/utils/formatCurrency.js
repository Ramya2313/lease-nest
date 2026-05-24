/**
 * Format a number as Indian Rupee currency  e.g. ₹15,000
 * @param {number|string} amount
 * @param {boolean} compact - if true, use compact notation e.g. ₹1.5L
 */
export function formatCurrency(amount, compact = false) {
  if (amount === null || amount === undefined || amount === '') return '₹0'
  const num = Number(amount)
  if (isNaN(num)) return '₹0'

  if (compact) {
    if (num >= 1_00_00_000) return `₹${(num / 1_00_00_000).toFixed(2)}Cr`
    if (num >= 1_00_000)    return `₹${(num / 1_00_000).toFixed(2)}L`
    if (num >= 1_000)       return `₹${(num / 1_000).toFixed(1)}K`
    return `₹${num}`
  }

  return new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num)
}

/**
 * Parse a ₹-formatted string back to a number
 */
export function parseCurrency(str) {
  if (!str) return 0
  return Number(String(str).replace(/[₹,\s]/g, '')) || 0
}