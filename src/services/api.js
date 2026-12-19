import axios from 'axios';

// Change this to your computer's IP address when testing on real phone
// Example: http://192.168.1.10:5000/api
const API_BASE = 'http://192.168.1.100:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;