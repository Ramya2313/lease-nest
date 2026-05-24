import api from './axios'

export const getRentalRequests = async (params = {}) => {
  const { data } = await api.get('/api/rentals', { params })
  return data
}

export const getRentalById = async (id) => {
  const { data } = await api.get(`/api/rentals/${id}`)
  return data
}

export const requestRental = async (propertyId, payload) => {
  // payload: { moveInDate, duration, message }
  const { data } = await api.post(`/api/rentals/request/${propertyId}`, payload)
  return data
}

export const approveRental = async (id) => {
  const { data } = await api.put(`/api/rentals/${id}/approve`)
  return data
}

export const rejectRental = async (id, reason) => {
  const { data } = await api.put(`/api/rentals/${id}/reject`, { reason })
  return data
}

export const cancelRental = async (id) => {
  const { data } = await api.put(`/api/rentals/${id}/cancel`)
  return data
}

export const getMyRentals = async () => {
  const { data } = await api.get('/api/rentals/my')
  return data
}