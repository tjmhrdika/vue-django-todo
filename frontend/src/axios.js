import axios from "axios"
import { useRouter } from "vue-router"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status === 401) {
      const refresh = localStorage.getItem("refresh")
      if (refresh) {
        try {
          const res = await axios.post(`${import.meta.env.VITE_API_URL}/jwt/refresh/`, {
            refresh,
          })
          localStorage.setItem("access", res.data.access)
          error.config.headers.Authorization = `Bearer ${res.data.access}`
          return api.request(error.config)
        } catch (err) {
          await useRouter().push({path: '/logout'})
        }
      }
    }
    return Promise.reject(error)
  }
)

export default api