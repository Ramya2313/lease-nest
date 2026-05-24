import api from './axios'

export const getProperties = async (params = {}) => {
  const { data } = await api.get('/api/properties', { params })
  return data  // { properties: [], total, page }
}

export const getPropertyById = async (id) => {
  const { data } = await api.get(`/api/properties/${id}`)
  return data
}

export const addProperty = async (payload) => {
  // payload is FormData (supports image upload)
  const { data } = await api.post('/api/properties', payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const updateProperty = async (id, payload) => {
  const { data } = await api.put(`/api/properties/${id}`, payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const deleteProperty = async (id) => {
  const { data } = await api.delete(`/api/properties/${id}`)
  return data
}

export const getMyProperties = async () => {
  const { data } = await api.get('/api/properties/my')
  return data
}