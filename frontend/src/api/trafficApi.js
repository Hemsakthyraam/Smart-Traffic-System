import axios from 'axios';

const API_BASE = 'http://localhost:8080/api/traffic';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

export const predictTraffic = async (data) => {
  const response = await api.post('/predict', data);
  return response.data;
};

export const getPredictionHistory = async () => {
  const response = await api.get('/');
  return response.data;
};
