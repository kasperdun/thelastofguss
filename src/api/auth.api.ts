import { apiClient } from './client';
import { API_ENDPOINTS } from '../config/api.config';
import type { AuthResponse, LoginCredentials, User } from '../types';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse, LoginCredentials>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
  },

  getCurrentUser: async (): Promise<User> => {
    return apiClient.get<User>(API_ENDPOINTS.AUTH.ME);
  },

  logout: async (): Promise<{ success: boolean }> => {
    return apiClient.post<{ success: boolean }>(API_ENDPOINTS.AUTH.LOGOUT);
  },
};

