import axios from 'axios';

const api = axios.create({
  baseURL: 'https://voice-agent-for-interview-schedulin-delta.vercel.app/api',
});

export default api;
