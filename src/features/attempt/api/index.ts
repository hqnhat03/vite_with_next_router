import axiosInstance, { type ApiResponse, type PaginatedData } from '@/lib/axios';
import {
  type AttemptDetail,
  type AttemptListItem,
  type GetAttemptListParams,
  type AttemptResultDetail,
  type GetAttemptParams,
  type GetAttemptResultParams,
  type SaveAttemptAnswerPayload,
  type SubmitAttemptPayload,
  type SubmitAttemptResult,
} from '../attempt.dataHelper';

export const attemptApi = {
  getAttempts: async (
    params?: GetAttemptListParams,
  ): Promise<ApiResponse<PaginatedData<AttemptListItem>>> => {
    return axiosInstance.get('/student/attempts', { params });
  },
  getAttempt: async (params: GetAttemptParams): Promise<ApiResponse<AttemptDetail>> => {
    return axiosInstance.get('/student/attempts/detail', { params });
  },
  getAttemptResult: async (
    params: GetAttemptResultParams
  ): Promise<ApiResponse<AttemptResultDetail>> => {
    return axiosInstance.get('/student/attempts/result', { params });
  },
  saveAnswer: async (payload: SaveAttemptAnswerPayload): Promise<ApiResponse<null>> => {
    return axiosInstance.post('/student/attempts/answer', payload);
  },
  submitAttempt: async (payload: SubmitAttemptPayload): Promise<ApiResponse<SubmitAttemptResult>> => {
    return axiosInstance.post('/student/attempts/submit', payload);
  },
};
