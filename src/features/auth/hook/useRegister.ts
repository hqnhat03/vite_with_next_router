import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiResponse } from "@/lib/axios";
import { useTranslation } from "react-i18next";
import { authApi } from "../api/auth.api";
import type { RegisterRequest } from "../auth.dataHelper";

type AuthMutationError = ApiResponse<unknown> | Error;

export const useRegister = () => {
  const { t } = useTranslation();

  return useMutation<ApiResponse<null>, AuthMutationError, RegisterRequest>({
    mutationFn: (data) => authApi.register(data),
    onSuccess: (response) => {
      toast.success(response.message || t("auth.signup.success", "Sign up successful!"));
    },
  });
};
