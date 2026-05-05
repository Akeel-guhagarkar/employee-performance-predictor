import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const api = {
  getDashboardStats: () => axios.get(`${API_BASE_URL}/dashboard-stats`),
  getEmployees: (limit = 50) => axios.get(`${API_BASE_URL}/employees?limit=${limit}`),
  getEmployeeDetails: (id) => axios.get(`${API_BASE_URL}/employee/${id}`),
  getFairnessMetrics: () => axios.get(`${API_BASE_URL}/fairness-metrics`),
};
