import axios from "axios"
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
if (!API_BASE_URL) {
  console.warn(
    "VITE_API_BASE_URL не задан. Укажите его в файле .env, например:\nVITE_API_BASE_URL=https://api.example.com"
  )
}

const $mainApi = axios.create({
  baseURL: API_BASE_URL,
})

$mainApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

export default $mainApi