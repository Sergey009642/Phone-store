import axios from 'axios';
import { Product, User, RegisterData } from '../types';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const productsApi = {
  getAllProducts: async (): Promise<{ products: Product[] }> => {
    const response = await api.get('/products/category/smartphones');
    return response.data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  searchProducts: async (query: string): Promise<{ products: Product[] }> => {
    const response = await api.get(`/products/search?q=${query}`);
    return response.data;
  },

  getProductsByCategory: async (category: string): Promise<{ products: Product[] }> => {
    const response = await api.get(`/products/category/${category}`);
    return response.data;
  },
};

export const authApi = {
  login: async (email: string, password: string): Promise<User> => {
    const response = await api.post('/auth/login', {
      username: email,
      password: password,
    });
    return response.data;
  },

  register: async (userData: RegisterData): Promise<User> => {
    // Since dummyjson doesn't have real registration, we'll simulate it
    const response = await api.post('/users/add', {
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      password: userData.password,
    });
    return { ...response.data, token: 'dummy-token' };
  },
};

export default api;