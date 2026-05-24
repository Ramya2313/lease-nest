import api from './axios'

export const getLeases = async (params = {}) => {
  const { data } = await api.get('/api/leases', { params })
  return data
}

export const getLeaseById = async (id) => {
  const { data } = await api.get(`/api/leases/${id}`)
  return data
}

export const getMyLease = async () => {
  const { data } = await api.get('/api/leases/my')
  return data
}

export const createLease = async (payload) => {
  const { data } = await api.post('/api/leases', payload)
  return data
}

export const terminateLease = async (id, reason) => {
  const { data } = await api.put(`/api/leases/${id}/terminate`, { reason })
  return data
}

export const renewLease = async (id, payload) => {
  const { data } = await api.put(`/api/leases/${id}/renew`, payload)
  return data
}