import axios from 'axios'

// 创建axios实例
const api = axios.create({
  // 基础URL将根据环境变量设置
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8888',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里添加token等认证信息
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.error('API错误:', error)
    return Promise.reject(error)
  }
)

export default api