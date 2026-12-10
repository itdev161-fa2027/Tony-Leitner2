import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers['x-auth-token'] = token;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const registerUser = async (name, email, password) => {
  const response = await api.post('/users', { name, email, password });
  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await api.post('/auth', { email, password });
  return response.data;
};

export const getPosts = async (category) => {
  const response = await api.get('/posts', {
    params: category && category !== 'All' ? { category } : {}
  });
  return response.data;
};

export const getPostById = async (id) => {
  const response = await api.get(`/posts/${id}`);
  return response.data;
};

export const createPost = async (title, body, category) => {
  const response = await api.post('/posts', { title, body, category });
  return response.data;
};

export const updatePost = async (id, title, body, category) => {
  const response = await api.put(`/posts/${id}`, { title, body, category });
  return response.data;
};

export const deletePost = async (id) => {
  const response = await api.delete(`/posts/${id}`);
  return response.data;
};
