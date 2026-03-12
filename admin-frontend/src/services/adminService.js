import api from './api'

export const adminService = {
  async registerAdmin(data) {
    const response = await api.post('/admin/register', data)
    if (response.data.token) {
      sessionStorage.setItem('token', response.data.token)
      sessionStorage.setItem('user', JSON.stringify(response.data.user))
    }
    return response.data
  },
}
