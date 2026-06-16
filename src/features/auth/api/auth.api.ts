import axiosInstance, { type ApiResponse } from '@/lib/axios';
import { type LoginRequest, type LoginResponse, type RegisterRequest } from '../auth.dataHelper';

export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    return axiosInstance.post('/student/login', data);
  },
  register: async (data: RegisterRequest): Promise<ApiResponse<null>> => {
    return axiosInstance.post('/student/register', data);
  },
};
