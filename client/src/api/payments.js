import api from './axios'

export const getPayments = async (params = {}) => {
  const { data } = await api.get('/api/payments', { params })
  return data
}

export const getPaymentById = async (id) => {
  const { data } = await api.get(`/api/payments/${id}`)
  return data
}

export const payRent = async (payload) => {
  // payload: { leaseId, amount, method, transactionRef }
  const { data } = await api.post('/api/payments/pay', payload)
  return data
}

export const getMyPayments = async () => {
  const { data } = await api.get('/api/payments/my')
  return data
}

export const getPaymentStats = async () => {
  const { data } = await api.get('/api/payments/stats')
  return data
}