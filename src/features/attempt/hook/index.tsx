import { useMutation, useQuery } from '@tanstack/react-query';
import type { ApiResponse, PaginatedData } from '@/lib/axios';
import { attemptApi } from '../api';
import type {
  AttemptDetail,
  AttemptListItem,
  GetAttemptListParams,
  AttemptResultDetail,
  GetAttemptParams,
  GetAttemptResultParams,
  SaveAttemptAnswerPayload,
  SubmitAttemptPayload,
  SubmitAttemptResult,
} from '../attempt.dataHelper';

export const useAttempts = (params?: GetAttemptListParams) => {
  return useQuery<ApiResponse<PaginatedData<AttemptListItem>>, Error>({
    queryKey: ['attempts', params],
    queryFn: () => attemptApi.getAttempts(params),
  });
};

export const useAttempt = (params: GetAttemptParams, enabled: boolean = true) => {
  return useQuery<ApiResponse<AttemptDetail>, Error>({
    queryKey: ['attempt', params.test_submission_id],
    queryFn: () => attemptApi.getAttempt(params),
    enabled: !!params.test_submission_id && enabled,
  });
};

export const useAttemptResult = (params: GetAttemptResultParams, enabled: boolean = true) => {
  return useQuery<ApiResponse<AttemptResultDetail>, Error>({
    queryKey: ['attempt-result', params.test_submission_id],
    queryFn: () => attemptApi.getAttemptResult(params),
    enabled: !!params.test_submission_id && enabled,
  });
};

export const useSaveAttemptAnswer = () => {
  return useMutation<ApiResponse<null>, Error, SaveAttemptAnswerPayload>({
    mutationFn: (payload) => attemptApi.saveAnswer(payload),
  });
};

export const useSubmitAttempt = () => {
  return useMutation<ApiResponse<SubmitAttemptResult>, Error, SubmitAttemptPayload>({
    mutationFn: (payload) => attemptApi.submitAttempt(payload),
  });
};
