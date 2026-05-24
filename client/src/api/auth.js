import axios from 'axios';

// Set up the base URL for your backend server
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const loginUser = async (data) => {
  const response = await API.post('/auth/login', data);
  return response.data;
};

export const registerUser = async (data) => {
  const response = await API.post('/auth/register', data);
  return response.data;
};

const authAPI = { loginUser, registerUser };
export default authAPI;