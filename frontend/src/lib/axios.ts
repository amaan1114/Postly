import axios, { type InternalAxiosRequestConfig } from 'axios'

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}

const authEndpoints = new Set([
  '/users/signup',
  '/users/signin',
  '/users/refresh',
])
let refreshPromise: Promise<unknown> | null = null

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config as RetryableRequestConfig | undefined
    const requestPath = request?.url?.split('?')[0] ?? ''
    const isAuthRequest = [...authEndpoints].some((endpoint) =>
      requestPath.endsWith(endpoint),
    )

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      isAuthRequest
    ) {
      return Promise.reject(error)
    }

    request._retry = true
    const currentRefresh =
      refreshPromise ?? (refreshPromise = axiosInstance.post('/users/refresh'))

    try {
      await currentRefresh
    } catch (refreshError) {
      return Promise.reject(refreshError)
    } finally {
      if (refreshPromise === currentRefresh) {
        refreshPromise = null
      }
    }

    return axiosInstance(request)
  },
)

export default axiosInstance