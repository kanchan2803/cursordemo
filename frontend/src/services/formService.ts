import axios from 'axios';
import authService from './authService';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const generateForm = async (prompt: string, title: string, description: string) => {
  const user = authService.getCurrentUser();
  if (!user || !user.token) {
    throw new Error('User not logged in');
  }

  const response = await axios.post(
    `${API_URL}/forms/generate`,
    { prompt, title, description },
    {
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    }
  );
  return response.data;
};

const getForm = async (id: string) => {
  const response = await axios.get(`${API_URL}/forms/${id}`);
  return response.data;
};

const submitForm = async (id: string, data: any) => {
  const formData = new FormData();
  for (const key in data) {
    formData.append(key, data[key]);
  }

  const response = await axios.post(`${API_URL}/forms/${id}/submit`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

const getForms = async () => {
  const user = authService.getCurrentUser();
  if (!user || !user.token) {
    throw new Error('User not logged in');
  }

  const response = await axios.get(`${API_URL}/forms`, {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });
  return response.data;
};

const getSubmissions = async (id: string) => {
  const user = authService.getCurrentUser();
  if (!user || !user.token) {
    throw new Error('User not logged in');
  }

  const response = await axios.get(`${API_URL}/forms/${id}/submissions`, {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });
  return response.data;
};

const formService = {
  generateForm,
  getForm,
  submitForm,
  getForms,
  getSubmissions,
};

export default formService;
