import { format, parseISO, isValid } from 'date-fns'

/**
 * Format a date string or Date object to DD-MM-YYYY
 * @param {string|Date} date
 * @returns {string}
 */
export function formatDate(date) {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? parseISO(date) : date
    if (!isValid(d)) return '—'
    return format(d, 'dd-MM-yyyy')
  } catch {
    return '—'
  }
}

/**
 * Format to more readable "Jun 1, 2025"
 */
export function formatDateLong(date) {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? parseISO(date) : date
    if (!isValid(d)) return '—'
    return format(d, 'MMM d, yyyy')
  } catch {
    return '—'
  }
}

/**
 * Format to month-year only "Jun 2025"
 */
export function formatMonthYear(date) {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? parseISO(date) : date
    if (!isValid(d)) return '—'
    return format(d, 'MMM yyyy')
  } catch {
    return '—'
  }
}

/**
 * Format datetime "01-06-2025, 14:30"
 */
export function formatDateTime(date) {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? parseISO(date) : date
    if (!isValid(d)) return '—'
    return format(d, 'dd-MM-yyyy, HH:mm')
  } catch {
    return '—'
  }
}