import axios from 'axios';
import { IUser } from '../models/User';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const signup = async (userData: IUser) => {
  const response = await axios.post(`${API_URL}/auth/signup`, userData);
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const login = async (userData: IUser) => {
  const response = await axios.post(`${API_URL}/auth/login`, userData);
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    return JSON.parse(userStr);
  }
  return null;
};

const authService = {
  signup,
  login,
  logout,
  getCurrentUser,
};

export default authService;
