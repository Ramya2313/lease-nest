import { useState, useEffect, useCallback } from 'react'
import { getRentalRequests, getMyRentals } from '../api/rentals'

export default function useRentals({ myOnly = false, params = {} } = {}) {
  const [rentals,  setRentals]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = myOnly
        ? await getMyRentals()
        : await getRentalRequests(params)
      setRentals(Array.isArray(data) ? data : data.rentals || [])
    } catch (err) {
      setError(err?.message || 'Failed to load rental requests')
    } finally {
      setLoading(false)
    }
  }, [myOnly, JSON.stringify(params)])

  useEffect(() => { fetch() }, [fetch])

  return { rentals, loading, error, refetch: fetch }
}