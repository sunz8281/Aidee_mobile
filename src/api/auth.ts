import { apiClient } from './client';

export interface User {
  id: number;
  email: string;
  name: string;
  profileImage?: string;
}

export const authApi = {
  me: () => apiClient.get<User>('/auth/me'),
  refresh: () => apiClient.post('/auth/refresh'),
  logout: () => apiClient.post('/auth/logout'),
};
