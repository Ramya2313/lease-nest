import axios from "axios";

const API = "http://localhost:5000/api/dashboard";

export const getDashboardSummary = () => {
  return axios.get(`${API}/summary`);
};