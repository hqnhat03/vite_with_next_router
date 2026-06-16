import { useQuery, useMutation } from '@tanstack/react-query';
import { mockTestApi } from '../api';
import type { GetMockTestsParams, MockTest, GetMockTestDetailParams, MockTestDetail, StartMockTestPayload, StartMockTestResponse } from '../mock-test.dataHelper';
import type { ApiResponse, PaginatedData } from '@/lib/axios';

export const useMockTests = (params?: GetMockTestsParams) => {
  return useQuery<ApiResponse<PaginatedData<MockTest>>, Error>({
    queryKey: ['mock-tests', params],
    queryFn: () => mockTestApi.getMockTests(params),
  });
};

export const useMockTestDetail = (params: GetMockTestDetailParams, enabled: boolean = true) => {
  return useQuery<ApiResponse<MockTestDetail>, Error>({
    queryKey: ['mock-test-detail', params.id],
    queryFn: () => mockTestApi.getMockTestDetail(params),
    enabled: !!params.id && enabled,
  });
};

export const useStartMockTest = () => {
  return useMutation<ApiResponse<StartMockTestResponse>, Error, StartMockTestPayload>({
    mutationFn: (payload) => mockTestApi.startMockTest(payload),
  });
};
