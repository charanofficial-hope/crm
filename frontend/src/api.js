import axios from 'axios'

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, ''),
})

export const authTokenStorageKey = 'crm.authToken'
export const authUserNameStorageKey = 'crm.authUserName'

export function isApiError(error) {
  return axios.isAxiosError(error)
}

export function getAuthConfig() {
  const token = globalThis.localStorage?.getItem(authTokenStorageKey)
  return token ? { headers: { Authorization: `Bearer ${token}` } } : null
}

export default api