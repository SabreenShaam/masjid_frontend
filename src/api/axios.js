import axios from 'axios'
import { getAccessToken, logout } from '../lib/auth'


const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
    withCredentials: false,
})


api.interceptors.request.use(cfg => {
    const token = getAccessToken()
    if (token) cfg.headers.Authorization = `Bearer ${token}`
    return cfg
})


api.interceptors.response.use(
    r => r,
    err => {
        if (err.response && err.response.status === 401) {
            logout()
            window.location = '/login'
        }
        return Promise.reject(err)
    }
)


export default api