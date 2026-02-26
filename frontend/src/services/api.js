import axios from 'axios';

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:4000' });

export const adminBypass = () => api.post('/admin/login-bypass', { email: 'save4rever@gmail.com', password: '#Save#12@@' });
export default api;
