import { useState, useEffect, useCallback } from 'react'
import { getPayments, getMyPayments, getPaymentStats } from '../api/payments'

export default function usePayments({ myOnly = false, withStats = false, params = {} } = {}) {
  const [payments, setPayments] = useState([])
  const [stats,    setStats]    = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [payData, statsData] = await Promise.all([
        myOnly ? getMyPayments() : getPayments(params),
        withStats ? getPaymentStats() : Promise.resolve(null),
      ])
      setPayments(Array.isArray(payData) ? payData : payData.payments || [])
      if (statsData) setStats(statsData)
    } catch (err) {
      setError(err?.message || 'Failed to load payments')
    } finally {
      setLoading(false)
    }
  }, [myOnly, withStats, JSON.stringify(params)])

  useEffect(() => { fetch() }, [fetch])

  return { payments, stats, loading, error, refetch: fetch }
}