import axiosInstance, { type ApiResponse, type PaginatedData } from '@/lib/axios';
import { type MockTest, type GetMockTestsParams, type MockTestDetail, type GetMockTestDetailParams, type StartMockTestPayload, type StartMockTestResponse } from '../mock-test.dataHelper';

export const mockTestApi = {
  getMockTests: async (params?: GetMockTestsParams): Promise<ApiResponse<PaginatedData<MockTest>>> => {
    return axiosInstance.get('/student/mock-tests', { params });
  },

  getMockTestDetail: async (params: GetMockTestDetailParams): Promise<ApiResponse<MockTestDetail>> => {
    return axiosInstance.get('/student/mock-tests/detail', { params });
  },

  startMockTest: async (payload: StartMockTestPayload): Promise<ApiResponse<StartMockTestResponse>> => {
    return axiosInstance.post('/student/mock-tests/start', payload);
  },
};
