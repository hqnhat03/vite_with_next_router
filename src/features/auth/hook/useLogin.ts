import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authApi } from '../api/auth.api';
import { type LoginRequest, type LoginResponse } from '../auth.dataHelper';
import { type ApiResponse } from '@/lib/axios';
import { useUserStore } from '@/store/useUserStore';
import { useTranslation } from 'react-i18next';

type AuthMutationError = ApiResponse<unknown> | Error;

export const useLogin = () => {
  const { setAccessToken } = useUserStore();
  const { t } = useTranslation();

  return useMutation<ApiResponse<LoginResponse>, AuthMutationError, LoginRequest>({
    mutationFn: (data) => authApi.login(data),
    onSuccess: (response) => {
      const token = response.data?.token;

      if (token) {
        // Lưu vào Zustand store (store tự gọi setAccessToken utility và persist vào localStorage)
        setAccessToken(token);
      }

      toast.success(response.message || t('auth.login.success', 'Login successful!'));
    },
    onError: (error) => {
      const message =
        error?.message || t('auth.login.errorFallback', 'Login failed. Please check your credentials.');
      toast.error(message);
    },
  });
};
