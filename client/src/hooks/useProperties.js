import { useState, useEffect, useCallback } from 'react'
import { getProperties, getMyProperties } from '../api/properties'

export default function useProperties({ myOnly = false, params = {} } = {}) {
  const [properties, setProperties] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)
  const [total,      setTotal]      = useState(0)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = myOnly
        ? await getMyProperties()
        : await getProperties(params)

      if (Array.isArray(data)) {
        setProperties(data)
        setTotal(data.length)
      } else {
        setProperties(data.properties || [])
        setTotal(data.total || 0)
      }
    } catch (err) {
      setError(err?.message || 'Failed to load properties')
    } finally {
      setLoading(false)
    }
  }, [myOnly, JSON.stringify(params)])

  useEffect(() => { fetch() }, [fetch])

  return { properties, loading, error, total, refetch: fetch }
}